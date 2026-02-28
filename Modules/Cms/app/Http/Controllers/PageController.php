<?php

namespace Modules\Cms\Http\Controllers;

use App\Http\Controllers\Controller;
use Modules\Base\Models\Client;
use Modules\Base\Models\ClientCategory;
use Modules\Base\Support\Meta;
use Modules\Cms\Models\Page;
use Modules\Testimonial\Enums\TestimonialStatus;
use Modules\Testimonial\Models\Testimonial;

class PageController extends Controller
{
    public function view($slug)
    {
        $page = Page::published()->where('slug', $slug)->firstOrFail();
        if (! session()->has('page') || session('page') !== $page->id) {
            $page->visits++;
            $page->save();
            session()->put('page', $page->id);
        }

        $meta = (new Meta)
            ->title($page->title)
            ->description($page->description)
            ->ogImage($page->image_link)
            ->twitterImage($page->image_link)
            ->toArray();

        return $this->inertia('Cms::PageShow', [
            'custom_page' => $page,
            'banner' => $page->image_link,
        ], $meta);
    }

    public function about_us()
    {
        // Get testimonials
        $testimonials = Testimonial::whereIn('status', [
            TestimonialStatus::APPROVED->value,
            'Published',
        ])
            ->latest()
            ->take(3)
            ->get(['id', 'name', 'position', 'url', 'avatar', 'quote', 'status', 'rating', 'created_at'])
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

        return $this->inertia('Cms::AboutUs', [
            'testimonials' => [
                'data' => $testimonials,
                'links' => [],
                'last_page' => 1,
            ],
        ]);
    }

    public function our_clients()
    {
        $clients = Client::orderBy('created_at', 'desc')
            ->get(['id', 'image', 'name', 'link', 'client_category_id']);

        $clientCategories = ClientCategory::orderBy('name->'.app()->getLocale())
            ->get(['id', 'name']);

        $meta = (new Meta)
            ->title('Our Clients')
            ->description('A selection of partners and brands who trust Sham Media with their advertising and printing needs.')
            ->toArray();

        return $this->inertia('Cms::OurClients', [
            'clients' => $clients,
            'client_categories' => $clientCategories,
        ], $meta);
    }
}
