<?php

namespace Modules\Base\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Exception;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Log;
use Modules\Base\Models\ClientCategory;
use Modules\Core\Http\Requests\DeleteMultiRequest;

class ClientCategoryController extends Controller
{
    public function __construct()
    {
        $this->setActive('settings');
        $this->setActive('client_categories');
    }

    public function index()
    {
        $model = ClientCategory::latest()->paginate(config('core.page_size', 10));

        return view('base::admin.client_category.index', compact('model'));
    }

    public function create()
    {
        return view('base::admin.client_category.create');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'min:2'],
            'slug' => ['required', 'string', 'max:255', 'unique:client_categories,slug'],
        ]);

        $data = [
            'name' => $validated['name'],
            'slug' => $validated['slug'],
        ];

        $this->prepareTranslatable($data);
        ClientCategory::create($data);
        session()->flushMessage(true);

        return redirect()->route('admin.client_categories.index');
    }

    public function edit(ClientCategory $client_category)
    {
        return view('base::admin.client_category.edit', compact('client_category'));
    }

    public function update(Request $request, ClientCategory $client_category): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'min:2'],
        ]);

        $data = [
            'name' => $validated['name'],
            'slug' => $client_category->slug,
        ];

        $this->prepareTranslatable($data, $client_category);
        $client_category->update($data);
        session()->flushMessage(true);

        return redirect()->route('admin.client_categories.index');
    }

    public function deleteMulti(DeleteMultiRequest $request): RedirectResponse
    {
        ClientCategory::destroy($request->input('ids', []));
        session()->flushMessage(true);

        return back();
    }

    private function prepareTranslatable(array &$data, ?ClientCategory $clientCategory = null): void
    {
        $field = 'name';
        $locale = app()->getLocale();
        $value = $data[$field] ?? '';

        if ($clientCategory) {
            $translations = $clientCategory->getTranslations($field);
            $translations[$locale] = $value;
        } else {
            $translations = [$locale => $value];

            foreach (otherLangs() as $lang) {
                try {
                    $translations[$lang] = autoGoogleTranslator($lang, $value);
                } catch (Exception $e) {
                    Log::error($e->getMessage());
                }
            }
        }

        $data[$field] = $translations;
    }
}
