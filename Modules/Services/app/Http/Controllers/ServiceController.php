<?php

namespace Modules\Services\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Modules\Base\Models\Seo;
use Modules\Base\Models\Settings;
use Modules\Project\Models\Project;
use Modules\SearchEngine\Models\SearchKeyword;
use Modules\Services\Models\Pricing;
use Modules\Services\Models\Service;
use Modules\Services\Models\ServiceCategory;

class ServiceController extends Controller
{
    public function index(Request $request)
    {

        $query = Service::published()
            ->with('category')
            ->orderBy('ordering')
            ->orderByDesc('created_at');

        // Search functionality
        if ($request->has('search') && $request->search) {
            $search = mb_strtolower(trim($request->search), 'UTF-8');
            $locales = array_keys(config('laravellocalization.supportedLocales', ['en' => [], 'ar' => []]));
            $query->where(function ($q) use ($search, $locales) {
                $firstLocale = true;
                foreach ($locales as $loc) {
                    if ($firstLocale) {
                        $q->whereRaw("LOWER(JSON_UNQUOTE(JSON_EXTRACT(title, '$.{$loc}'))) LIKE ?", ["%{$search}%"])
                            ->orWhereRaw("LOWER(JSON_UNQUOTE(JSON_EXTRACT(description, '$.{$loc}'))) LIKE ?", ["%{$search}%"])
                            ->orWhereRaw("LOWER(JSON_UNQUOTE(JSON_EXTRACT(content, '$.{$loc}'))) LIKE ?", ["%{$search}%"]);
                        $firstLocale = false;
                    } else {
                        $q->orWhereRaw("LOWER(JSON_UNQUOTE(JSON_EXTRACT(title, '$.{$loc}'))) LIKE ?", ["%{$search}%"])
                            ->orWhereRaw("LOWER(JSON_UNQUOTE(JSON_EXTRACT(description, '$.{$loc}'))) LIKE ?", ["%{$search}%"])
                            ->orWhereRaw("LOWER(JSON_UNQUOTE(JSON_EXTRACT(content, '$.{$loc}'))) LIKE ?", ["%{$search}%"]);
                    }
                }
            });

            // Track search keyword
            if (! empty($search)) {
                $keyword = SearchKeyword::firstOrNew(['keyword' => $search]);
                $keyword->count = ($keyword->count ?? 0) + 1;
                $keyword->save();
            }
        }

        // Category filter
        if ($request->has('category') && $request->category) {
            $query->whereHas('category', function ($q) use ($request) {
                $q->where('slug', $request->category);
            });
        }

        $services = $query->paginate(12)->through(function ($service) {
            return [
                'id' => $service->id,
                'title' => $service->title,
                'slug' => $service->slug,
                'image_link' => $service->image_link,
                'description' => $service->description,
                'created_at' => $service->created_at->format('d M Y'),
                'category' => $service->category ? [
                    'id' => $service->category->id,
                    'title' => $service->category->title,
                    'slug' => $service->category->slug,
                ] : null,
            ];
        });

        $categories = ServiceCategory::withCount(['services' => function ($q) {
            $q->where('status', 'Published');
        }])->get()->map(function ($category) {
            return [
                'id' => $category->id,
                'title' => $category->title,
                'slug' => $category->slug,
                'services_count' => $category->services_count,
            ];
        });

        // Recent services for sidebar
        $recentServices = Service::published()
            ->orderBy('ordering')
            ->orderByDesc('created_at')
            ->limit(6)
            ->get()
            ->map(function ($service) {
                return [
                    'id' => $service->id,
                    'title' => $service->title,
                    'slug' => $service->slug,
                    'image_link' => $service->image_link,
                    'created_at' => $service->created_at->format('d M Y'),
                ];
            });

        return Inertia::render('Services::ServiceIndex', [
            'services' => $services,
            'categories' => $categories,
            'recentServices' => $recentServices,
            'filters' => [
                'search' => $request->search,
                'category' => $request->category,
            ],
        ]);
    }

    public function show($slug)
    {
        $service = Service::published()
            ->where('slug', $slug)
            ->with(['category', 'features' => function ($q) {
                $q->orderBy('ordering');
            }])
            ->firstOrFail();

        // Increment visits
        if (! session()->has('service_'.$service->id)) {
            $service->increment('visits');
            session()->put('service_'.$service->id, true);
        }

        // Related services (same category, excluding current)
        $relatedServices = Service::published()
            ->where('service_category_id', $service->service_category_id)
            ->where('id', '!=', $service->id)
            ->orderBy('ordering')
            ->orderByDesc('created_at')
            ->limit(3)
            ->get();

        // If not enough related services, get recent ones
        if ($relatedServices->count() < 3) {
            $additionalServices = Service::published()
                ->where('id', '!=', $service->id)
                ->whereNotIn('id', $relatedServices->pluck('id'))
                ->orderBy('ordering')
                ->orderByDesc('created_at')
                ->limit(3 - $relatedServices->count())
                ->get();
            $relatedServices = $relatedServices->merge($additionalServices);
        }

        // Categories for sidebar
        $categories = ServiceCategory::withCount(['services' => function ($q) {
            $q->where('status', 'Published');
        }])->get()->map(function ($category) {
            return [
                'id' => $category->id,
                'title' => $category->title,
                'slug' => $category->slug,
                'services_count' => $category->services_count,
            ];
        });

        // Recent services for sidebar
        $recentServices = Service::published()
            ->where('id', '!=', $service->id)
            ->orderBy('ordering')
            ->orderByDesc('created_at')
            ->limit(6)
            ->get()
            ->map(function ($service) {
                return [
                    'id' => $service->id,
                    'title' => $service->title,
                    'slug' => $service->slug,
                    'image_link' => $service->image_link,
                    'created_at' => $service->created_at->format('d M Y'),
                ];
            });

        // Previous and next services
        $currentOrdering = $service->ordering ?? 0;

        $previousService = Service::published()
            ->where(function ($q) use ($service, $currentOrdering) {
                $q->where('ordering', '<', $currentOrdering)
                    ->orWhere(function ($q) use ($service, $currentOrdering) {
                        $q->where('ordering', $currentOrdering)
                            ->where('id', '<', $service->id);
                    });
            })
            ->orderBy('ordering', 'desc')
            ->orderBy('id', 'desc')
            ->first();

        $nextService = Service::published()
            ->where(function ($q) use ($service, $currentOrdering) {
                $q->where('ordering', '>', $currentOrdering)
                    ->orWhere(function ($q) use ($service, $currentOrdering) {
                        $q->where('ordering', $currentOrdering)
                            ->where('id', '>', $service->id);
                    });
            })
            ->orderBy('ordering')
            ->orderBy('id')
            ->first();

        // Build dynamic meta data for this service
        $seo = Seo::pluck('value', 'key');
        $settings = Settings::pluck('value', 'key');

        $baseTitle = $seo->get('website_name');
        $serviceTitle = (string) $service->title;

        $rawDescription = $service->description ?? $service->content ?? $seo->get('website_desc');
        $plainDescription = Str::limit(trim(strip_tags((string) $rawDescription)), 160, '...');

        $metaImage = $service->image_link ?: $settings->get('meta_img');

        $meta = [
            'title' => $serviceTitle.($baseTitle ? " | {$baseTitle}" : ''),
            'description' => $plainDescription,
            'robots' => 'index, follow',
            'canonical' => url()->current(),
            'og' => [
                'title' => $serviceTitle.($baseTitle ? " | {$baseTitle}" : ''),
                'description' => $plainDescription,
                'image' => $metaImage,
            ],
            'twitter' => [
                'title' => $serviceTitle.($baseTitle ? " | {$baseTitle}" : ''),
                'description' => $plainDescription,
                'image' => $metaImage,
            ],
        ];

        // Related projects and their unique clients
        $projects = Project::where('status', 'Published')
            ->where('service_id', $service->id)
            ->with('client')

            ->latest()
            ->get();

        $relatedProjects = $projects->take(3)->map(function (Project $project) {
            return [
                'id' => $project->id,
                'title' => $project->title,
                'slug' => $project->slug,
                'image_link' => $project->image_link,
                'delivery_date' => $project->delivery_date?->format('d M Y'),
                'location' => $project->location,
                'client' => $project->client ? [
                    'id' => $project->client->id,
                    'name' => $project->client->name,
                    'image_link' => $project->client->image ? asset('storage/'.$project->client->image) : null,
                    'link' => $project->client->link,
                ] : null,
            ];
        });

        $pricingPlans = Pricing::with('features')
            ->where('service_id', $service->id)
            ->orderByDesc('is_recommended')
            ->orderBy('price')
            ->get()
            ->map(function (Pricing $pricing) {
                return [
                    'id' => $pricing->id,
                    'title' => $pricing->title,
                    'description' => $pricing->description,
                    'billing_cycle' => $pricing->billing_cycle,
                    'price' => $pricing->price,
                    'is_recommended' => $pricing->is_recommended,
                    'features' => $pricing->features->map(function ($feature) {
                        $label = '';
                        if (method_exists($feature, 'getTranslation')) {
                            $label = (string) $feature->getTranslation('name', app()->getLocale(), true);
                        }
                        if ($label === '') {
                            $translations = method_exists($feature, 'getTranslations')
                                ? $feature->getTranslations('name')
                                : [];
                            if (is_array($translations) && $translations) {
                                $label = (string) reset($translations);
                            }
                        }

                        return [
                            'id' => $feature->id,
                            'name' => $feature->name,
                            'label' => $label,
                            'is_included' => $feature->is_included,
                        ];
                    }),
                ];
            });

        return Inertia::render('Services::ServiceShow', [
            'service' => [
                'id' => $service->id,
                'title' => $service->title,
                'slug' => $service->slug,
                'image_link' => $service->image_link,
                'description' => $service->description,
                'content' => $service->content,
                'keywords' => $service->keywords,
                'created_at' => $service->created_at->format('d M Y'),
                'created_at_formatted' => $service->created_at->format('d M Y'),
                'category' => $service->category ? [
                    'id' => $service->category->id,
                    'name' => $service->category->name,
                    'slug' => $service->category->slug,
                ] : null,
                'features' => $service->features->map(function ($feature) {
                    return [
                        'id' => $feature->id,
                        'title' => $feature->title,
                        'description' => $feature->description,
                        'icon' => $feature->icon,
                        'ordering' => $feature->ordering,
                    ];
                }),
            ],
            'relatedServices' => $relatedServices->map(function ($service) {
                return [
                    'id' => $service->id,
                    'title' => $service->title,
                    'slug' => $service->slug,
                    'description' => $service->description,
                    'image_link' => $service->image_link,
                    'created_at' => $service->created_at->format('d M Y'),
                ];
            }),
            'relatedProjects' => $relatedProjects,
            'pricingPlans' => $pricingPlans,
            'categories' => $categories,
            'recentServices' => $recentServices,
            'previousService' => $previousService ? [
                'id' => $previousService->id,
                'title' => $previousService->title,
                'slug' => $previousService->slug,
            ] : null,
            'nextService' => $nextService ? [
                'id' => $nextService->id,
                'title' => $nextService->title,
                'slug' => $nextService->slug,
            ] : null,
            'meta' => $meta,
        ]);
    }
}
