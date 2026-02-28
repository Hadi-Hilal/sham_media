<?php

namespace Modules\Project\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Modules\Base\Models\Seo;
use Modules\Base\Models\Settings;
use Modules\Project\Models\Project;
use Modules\Services\Models\Service;
use Modules\Testimonial\Enums\TestimonialStatus;
use Modules\Testimonial\Models\Testimonial;

class ProjectController extends Controller
{
    public function index(Request $request)
    {
        $serviceFilter = $request->query('service');
        
        $projectsQuery = Project::where('status', 'Published')
            ->with('service');
        
        // Filter by service if provided
        if ($serviceFilter && $serviceFilter !== 'all') {
            $projectsQuery->whereHas('service', function ($query) use ($serviceFilter) {
                $query->where('slug', $serviceFilter)
                    ->orWhere('id', $serviceFilter);
            });
        }
        
        $projects = $projectsQuery
            ->latest()
            ->paginate(12)
            ->withQueryString() // Preserve query parameters in pagination links
            ->through(function (Project $project) {
                return [
                    'id' => $project->id,
                    'title' => $project->title,
                    'slug' => $project->slug,
                    'image_link' => $project->image_link,
                    'description' => $project->description,
                    'created_at' => $project->created_at->format('d M Y'),
                    'created_at_formatted' => $project->created_at->format('d M Y'),
                    'service' => $project->service ? [
                        'id' => $project->service->id,
                        'title' => $project->service->title,
                        'slug' => $project->service->slug,
                    ] : null,
                ];
            });

        // Get all unique services from projects
        $serviceIds = Project::where('status', 'Published')
            ->whereNotNull('service_id')
            ->distinct()
            ->pluck('service_id')
            ->filter();

        $services = Service::whereIn('id', $serviceIds)
            ->published()
            ->get()
            ->map(function ($service) {
                return [
                    'id' => $service->id,
                    'title' => $service->title,
                    'slug' => $service->slug,
                ];
            });

        // Get all testimonials
        $testimonials = Testimonial::whereIn('status', [
            TestimonialStatus::APPROVED->value,
            'Published',
        ])
            ->latest()
            ->get()
            ->map(function ($testimonial) {
                return [
                    'id' => $testimonial->id,
                    'name' => $testimonial->name,
                    'position' => $testimonial->position,
                    'quote' => $testimonial->quote,
                    'url' => $testimonial->url,
                    'avatar_link' => $testimonial->avatar_link,
                    'rating' => $testimonial->rating ?? 5,
                ];
            });

        return Inertia::render('Project::ProjectIndex', [
            'projects' => $projects,
            'services' => $services,
            'testimonials' => $testimonials,
        ]);
    }

    public function show(string $slug)
    {
        $project = Project::where('status', 'Published')
            ->where('slug', $slug)
            ->with(['service', 'client'])
            ->firstOrFail();

        if (! session()->has('project_'.$project->id)) {
            $project->increment('visits');
            session()->put('project_'.$project->id, true);
        }

        $baseTitle = Seo::where('key', 'website_name')->value('value');
        $settings = Settings::pluck('value', 'key');

        $rawDescription = $project->description ?? $project->content;
        $plainDescription = Str::limit(trim(strip_tags((string) $rawDescription)), 160, '...');

        $metaImage = $project->image_link ?: $settings->get('meta_img');

        $meta = [
            'title' => $project->title.($baseTitle ? " | {$baseTitle}" : ''),
            'description' => $plainDescription,
            'robots' => 'index, follow',
            'canonical' => url()->current(),
            'og' => [
                'title' => $project->title.($baseTitle ? " | {$baseTitle}" : ''),
                'description' => $plainDescription,
                'image' => $metaImage,
            ],
            'twitter' => [
                'title' => $project->title.($baseTitle ? " | {$baseTitle}" : ''),
                'description' => $plainDescription,
                'image' => $metaImage,
            ],
        ];

        $relatedProjects = Project::where('status', 'Published')
            ->where('id', '!=', $project->id)
            ->when($project->service_id, function ($query) use ($project) {
                $query->where('service_id', $project->service_id);
            })
            ->with(['client', 'service'])
            ->latest()
            ->limit(3)
            ->get()
            ->map(function (Project $related) {
                return [
                    'id' => $related->id,
                    'title' => $related->title,
                    'slug' => $related->slug,
                    'image_link' => $related->image_link,
                    'description' => $related->description,
                    'delivery_date' => $related->delivery_date?->format('d M Y'),
                    'location' => $related->location,
                    'service' => $related->service ? [
                        'id' => $related->service->id,
                        'title' => $related->service->title,
                        'slug' => $related->service->slug,
                    ] : null,
                    'client' => $related->client ? [
                        'id' => $related->client->id,
                        'name' => $related->client->name,
                        'image_link' => $related->client->image ? asset('storage/'.$related->client->image) : null,
                        'link' => $related->client->link,
                    ] : null,
                ];
            });

        return Inertia::render('Project::ProjectShow', [
            'project' => [
                'id' => $project->id,
                'title' => $project->title,
                'slug' => $project->slug,
                'image_link' => $project->image_link,
                'slides_links' => $project->slides_links,
                'description' => $project->description,
                'content' => $project->content,
                'keywords' => $project->keywords,
                'delivery_date' => $project->delivery_date?->format('d M Y'),
                'delivery_date_raw' => $project->delivery_date?->toDateString(),
                'location' => $project->location,
                'created_at' => $project->created_at->format('d M Y'),
                'created_at_formatted' => $project->created_at->format('d M Y'),
                'service' => $project->service ? [
                    'id' => $project->service->id,
                    'title' => $project->service->title,
                    'slug' => $project->service->slug,
                ] : null,
                'client' => $project->client ? [
                    'id' => $project->client->id,
                    'name' => $project->client->name,
                    'image_link' => $project->client->image ? asset('storage/'.$project->client->image) : null,
                    'link' => $project->client->link,
                ] : null,
            ],
            'relatedProjects' => $relatedProjects,
            'meta' => $meta,
        ]);
    }
}
