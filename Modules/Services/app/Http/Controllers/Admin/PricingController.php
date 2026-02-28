<?php

namespace Modules\Services\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Modules\Services\Http\Requests\PricingStoreRequest;
use Modules\Services\Http\Requests\PricingUpdateRequest;
use Modules\Services\Models\Pricing;
use Modules\Services\Models\Service;
use Stichoza\GoogleTranslate\GoogleTranslate;

class PricingController extends Controller
{
    public function __construct()
    {
        $this->setActive('services');
        $this->setActive('pricings');
    }

    public function index()
    {
        $model = Pricing::with('service:id,title')
            ->latest()
            ->get(['id', 'service_id', 'title', 'billing_cycle', 'price', 'is_recommended', 'created_at']);

        return view('services::admin.pricing.index', compact('model'));
    }

    public function create()
    {
        $services = Service::select('id', 'title')->latest()->get();

        return view('services::admin.pricing.create', compact('services'));
    }

    public function store(PricingStoreRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['is_recommended'] = $request->boolean('is_recommended');

        $pricing = Pricing::create($data);
        $this->syncFeatures($pricing, $request->input('features', []));

        return redirect()->route('admin.services.pricings.index');
    }

    public function edit(Pricing $pricing)
    {
        $services = Service::select('id', 'title')->latest()->get();
        $pricing->load('features');

        return view('services::admin.pricing.edit', compact('pricing', 'services'));
    }

    public function update(PricingUpdateRequest $request, Pricing $pricing): RedirectResponse
    {
        $data = $request->validated();
        $data['is_recommended'] = $request->boolean('is_recommended');

        $pricing->update($data);
        $this->syncFeatures($pricing, $request->input('features', []));

        return redirect()->route('admin.services.pricings.index');
    }

    public function destroy(Pricing $pricing): RedirectResponse
    {
        $pricing->delete();

        return back();
    }

    private function syncFeatures(Pricing $pricing, array $features): void
    {
        $pricing->features()->delete();

        $payload = [];
        foreach ($features as $feature) {
            $name = $feature['name'] ?? null;
            $translations = $this->buildFeatureTranslations($name);
            if (! $translations) {
                continue;
            }
            $payload[] = [
                'name' => $translations,
                'is_included' => ! empty($feature['is_included']),
            ];
        }

        if ($payload) {
            $pricing->features()->createMany($payload);
        }
    }

    private function buildFeatureTranslations(string|array|null $name): array
    {
        $locales = array_keys(config('laravellocalization.supportedLocales', ['en' => [], 'ar' => []]));
        $sourceLocale = app()->getLocale();
        $translations = [];

        if (is_array($name)) {
            $translations = array_filter($name, static fn ($value) => $value !== null && $value !== '');
            $sourceLocale = array_key_first($translations) ?: $sourceLocale;
            $baseText = (string) ($translations[$sourceLocale] ?? reset($translations) ?? '');
        } else {
            $baseText = is_string($name) ? trim($name) : '';
        }

        if ($baseText === '') {
            return [];
        }

        $translations[$sourceLocale] = $baseText;
        $translator = null;

        foreach ($locales as $locale) {
            if ($locale === $sourceLocale || ! empty($translations[$locale])) {
                continue;
            }
            try {
                $translator ??= new GoogleTranslate;
                $translator->setSource($sourceLocale);
                $translator->setTarget($locale);
                $translations[$locale] = $translator->translate($baseText);
            } catch (\Throwable $e) {
                $translations[$locale] = $baseText;
            }
        }

        return $translations;
    }
}
