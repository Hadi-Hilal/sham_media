<?php

namespace Modules\Services\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Exception;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Log;
use Modules\Core\Http\Requests\DeleteMultiRequest;
use Modules\Services\Models\Service;
use Modules\Services\Models\ServiceFeature;

class ServiceFeatureController extends Controller
{

    public function __construct()
    {
        $this->setActive('services');
        $this->setActive('service-features');
    }

    public function index(Service $service)
    {
        $features = ServiceFeature::where('service_id', $service->id)
            ->orderBy('ordering')
            ->latest()
            ->get();

        return view('services::admin.service-feature.index', compact('service', 'features'));
    }

    public function create(Service $service)
    {
        return view('services::admin.service-feature.create', compact('service'));
    }

    public function store(Request $request, Service $service): RedirectResponse
    {
        $request->validate([
            'title' => ['required', 'string', 'min:2'],
            'description' => ['nullable', 'string'],
            'icon' => ['nullable', 'string', 'max:255'],
            'ordering' => ['nullable', 'integer', 'min:0'],
        ]);

        $data = [
            'title' => $request->input('title'),
            'description' => $request->input('description'),
            'icon' => $request->input('icon', 'fas fa-check-circle'),
            'ordering' => (int) ($request->input('ordering', 0)),
        ];

        $this->prepareTranslatable($data);
        $data['service_id'] = $service->id;

        ServiceFeature::create($data);

        session()->flushMessage(true);

        return redirect()->route('admin.services.features.index', $service->id);
    }

    public function edit(Service $service, ServiceFeature $feature)
    {
        // Ensure feature belongs to the service
        if ($feature->service_id !== $service->id) {
            abort(404);
        }

        return view('services::admin.service-feature.edit', compact('service', 'feature'));
    }

    public function update(Request $request, Service $service, ServiceFeature $feature): RedirectResponse
    {
        // Ensure feature belongs to the service
        if ($feature->service_id !== $service->id) {
            abort(404);
        }

        $request->validate([
            'title' => ['required', 'string', 'min:2'],
            'description' => ['nullable', 'string'],
            'icon' => ['nullable', 'string', 'max:255'],
            'ordering' => ['nullable', 'integer', 'min:0'],
        ]);

        $data = [
            'title' => $request->input('title'),
            'description' => $request->input('description'),
            'icon' => $request->input('icon', $feature->icon ?? 'fas fa-check-circle'),
            'ordering' => (int) ($request->input('ordering', 0)),
        ];

        $this->prepareTranslatable($data, $feature);

        $feature->update($data);

        session()->flushMessage(true);

        return redirect()->route('admin.services.features.index', $service->id);
    }

    public function destroy(Service $service, ServiceFeature $feature): RedirectResponse
    {
        // Ensure feature belongs to the service
        if ($feature->service_id !== $service->id) {
            abort(404);
        }

        $feature->delete();

        session()->flushMessage(true);

        return back();
    }

    public function deleteMulti(DeleteMultiRequest $request, Service $service): RedirectResponse
    {
        $ids = $request->input('ids');

        ServiceFeature::whereIn('id', $ids)->where('service_id', $service->id)->delete();

        session()->flushMessage(true);

        return back();
    }

    private function prepareTranslatable(array &$data, ?ServiceFeature $existing = null): void
    {
        $locale = app()->getLocale();
        $otherLangs = otherLangs();

        // Title
        $titleValue = $data['title'] ?? '';
        if (is_string($titleValue)) {
            $transTitle = [$locale => $titleValue];
            if ($existing) {
                $existingTitles = $existing->getTranslations('title');
                $transTitle = array_merge($existingTitles, $transTitle);
            }
            foreach ($otherLangs as $lang) {
                if (empty($transTitle[$lang])) {
                    try {
                        $transTitle[$lang] = autoGoogleTranslator($lang, $titleValue);
                    } catch (Exception $e) {
                        Log::error($e->getMessage());
                        $transTitle[$lang] = $titleValue;
                    }
                }
            }
            $data['title'] = $transTitle;
        }

        // Description
        $descValue = $data['description'] ?? '';
        if (is_string($descValue) && $descValue !== '') {
            $transDesc = [$locale => $descValue];
            if ($existing) {
                $existingDescs = $existing->getTranslations('description');
                $transDesc = array_merge($existingDescs, $transDesc);
            }
            foreach ($otherLangs as $lang) {
                if (empty($transDesc[$lang])) {
                    try {
                        $transDesc[$lang] = autoGoogleTranslator($lang, $descValue);
                    } catch (Exception $e) {
                        Log::error($e->getMessage());
                        $transDesc[$lang] = $descValue;
                    }
                }
            }
            $data['description'] = $transDesc;
        } elseif ($existing && empty($descValue)) {
            $data['description'] = $existing->getTranslations('description');
        }
    }

}
