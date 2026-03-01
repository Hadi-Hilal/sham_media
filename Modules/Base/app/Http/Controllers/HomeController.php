<?php

namespace Modules\Base\Http\Controllers;

use App\Http\Controllers\Controller;
use Cache;
use Inertia\Inertia;
use Modules\Base\Models\Client;
use Modules\Base\Models\Faq;
use Modules\Cms\Models\Blog;
use Modules\Project\Models\Project;
use Modules\Services\Models\Service;
use Modules\Services\Models\ServiceCategory;
use Modules\Slides\Models\Slide;
use Modules\Testimonial\Enums\TestimonialStatus;
use Modules\Testimonial\Models\Testimonial;

class HomeController extends Controller
{
    public function index()
    {
        $posts = Cache::rememberForever('blogs', function () {
            return Blog::featured()->with('category')->latest()->get();
        });

        $services = Cache::rememberForever('services', function () {
            return Service::featured()->get();
        });

        $serviceCategories = ServiceCategory::withCount(['services' => function ($q) {
            $q->where('status', 'Published');
        }])
            ->orderBy('id')
            ->get()
            ->map(function ($category) {
                return [
                    'id' => $category->id,
                    'title' => $category->title,
                    'slug' => $category->slug,
                    'description' => $category->description,
                    'image_link' => $category->image_link,
                    'services_count' => $category->services_count,
                ];
            });

        $slides = Cache::rememberForever('slides_home', function () {
            return Slide::where('status', 'Published')
                ->orderBy('rank')
                ->latest()
                ->get();
        });

        $clients = Cache::rememberForever('clients_home', function () {
            return Client::latest()->take(20)->get(['id', 'image', 'name', 'link', 'created_at']);
        });

        $faqs =  collect();

        $testimonials = Testimonial::whereIn('status', [
            TestimonialStatus::APPROVED->value,
            'Published',
        ])
            ->latest()
            ->take(6)
            ->get(['id', 'name', 'position', 'url', 'avatar', 'quote', 'status', 'rating', 'created_at']);


            $projects = Project::where('status', 'Published')
                ->with(['service'])
                ->latest()
                ->take(9)
                ->where('featured' , true)
                ->get()
                ->map(function ($project) {
                    $service = $project->service;

                    return [
                        'id' => $project->id,
                        'title' => $project->title,
                        'description' => $project->description,
                        'content' => $project->content,
                        'slug' => $project->slug,
                        'image_link' => $project->image_link,
                        'service' => $service ? [
                            'id' => $service->id,
                            'title' => $service->title,
                            'slug' => $service->slug,
                        ] : null,
                    ];
                });


        return Inertia::render('Base::Index', [
            'posts' => $posts,
            'services' => $services,
            'serviceCategories' => $serviceCategories,
            'slides' => $slides,
            'clients' => $clients,
            'faqs' => $faqs,
            'testimonials' => $testimonials,
            'projects' => $projects,
        ]);
    }
}
