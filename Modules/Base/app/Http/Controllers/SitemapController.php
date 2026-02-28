<?php

namespace Modules\Base\Http\Controllers;

use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\URL;
use Modules\Cms\Models\Blog;
use Modules\Cms\Models\Page;
use Modules\Services\Models\Service;
use Modules\Shop\Models\Product;

class SitemapController extends Controller
{
    /**
     * Generate a dynamic XML sitemap.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $locales = ['en', 'ar'];

        $urls = [];

        // Helper function to create URL with language prefix
        // Always use 'en' as primary, with 'ar' as alternate
        $createUrl = function ($path, $lastmod = null, $changefreq = null, $priority = null) use ($locales) {
            $urlEntry = [
                'loc' => URL::to('/en'.$path),
                'lastmod' => $lastmod ?? now()->toAtomString(),
                'changefreq' => $changefreq,
                'priority' => $priority,
                'alternates' => [],
            ];

            // Add alternate language versions
            foreach ($locales as $lang) {
                $urlEntry['alternates'][] = [
                    'lang' => $lang,
                    'url' => URL::to('/'.$lang.$path),
                ];
            }

            return $urlEntry;
        };

        // Home page
        $urls[] = $createUrl('/', null, 'daily', '1.0');

        // Static "About Us" page
        $urls[] = $createUrl('/about-us', null, 'monthly', '0.8');

        // Static "Contact Us" page
        $urls[] = $createUrl('/contact-us', null, 'monthly', '0.8');

        // Static pages (about-us, etc.) via Page model
        try {
            if (class_exists(Page::class)) {
                Page::published()->select(['slug', 'updated_at'])->chunk(200, function ($pages) use (&$urls, $createUrl) {
                    foreach ($pages as $page) {
                        $urls[] = $createUrl(
                            '/p/'.$page->slug,
                            optional($page->updated_at)->toAtomString(),
                            'weekly',
                            '0.7'
                        );
                    }
                });
            }
        } catch (\Throwable $e) {
            // Fail silently; don't break sitemap if module is missing
        }

        // Blog index + posts
        try {
            if (class_exists(Blog::class)) {
                $urls[] = $createUrl('/blogs', null, 'daily', '0.9');

                Blog::published()->select(['slug', 'updated_at'])->chunk(200, function ($posts) use (&$urls, $createUrl) {
                    foreach ($posts as $post) {
                        $urls[] = $createUrl(
                            '/blog/'.$post->slug,
                            optional($post->updated_at)->toAtomString(),
                            'weekly',
                            '0.8'
                        );
                    }
                });
            }
        } catch (\Throwable $e) {
            // ignore
        }

        // Services index + detail
        try {
            if (class_exists(Service::class)) {
                $urls[] = $createUrl('/services', null, 'weekly', '0.8');

                Service::published()->select(['slug', 'updated_at'])->chunk(200, function ($services) use (&$urls, $createUrl) {
                    foreach ($services as $service) {
                        $urls[] = $createUrl(
                            '/service/'.$service->slug,
                            optional($service->updated_at)->toAtomString(),
                            'weekly',
                            '0.7'
                        );
                    }
                });
            }
        } catch (\Throwable $e) {
            // ignore
        }

        // Products (shop) if enabled
        // try {
        //     if (class_exists(Product::class)) {
        //         Product::select(['slug', 'updated_at'])->where('status', 'Published')->chunk(200, function ($products) use (&$urls) {
        //             foreach ($products as $product) {
        //                 $urls[] = [
        //                     'loc' => URL::to('/shop/' . $product->slug),
        //                     'lastmod' => optional($product->updated_at)->toAtomString(),
        //                     'changefreq' => 'weekly',
        //                     'priority' => '0.6',
        //                 ];
        //             }
        //         });
        //     }
        // } catch (\Throwable $e) {
        //     // ignore
        // }

        // Generate XML using DOMDocument for proper formatting
        $dom = new \DOMDocument('1.0', 'UTF-8');
        $dom->formatOutput = true;

        $urlset = $dom->createElement('urlset');
        $urlset->setAttribute('xmlns', 'http://www.sitemaps.org/schemas/sitemap/0.9');
        $urlset->setAttribute('xmlns:xhtml', 'http://www.w3.org/1999/xhtml');
        $dom->appendChild($urlset);

        foreach ($urls as $url) {
            $urlElement = $dom->createElement('url');
            $urlset->appendChild($urlElement);

            $loc = $dom->createElement('loc', htmlspecialchars($url['loc'], ENT_XML1, 'UTF-8'));
            $urlElement->appendChild($loc);

            if (! empty($url['lastmod'])) {
                $lastmod = $dom->createElement('lastmod', htmlspecialchars($url['lastmod'], ENT_XML1, 'UTF-8'));
                $urlElement->appendChild($lastmod);
            }

            if (! empty($url['changefreq'])) {
                $changefreq = $dom->createElement('changefreq', htmlspecialchars($url['changefreq'], ENT_XML1, 'UTF-8'));
                $urlElement->appendChild($changefreq);
            }

            if (! empty($url['priority'])) {
                $priority = $dom->createElement('priority', htmlspecialchars($url['priority'], ENT_XML1, 'UTF-8'));
                $urlElement->appendChild($priority);
            }

            if (! empty($url['alternates'])) {
                foreach ($url['alternates'] as $alternate) {
                    $link = $dom->createElementNS('http://www.w3.org/1999/xhtml', 'xhtml:link');
                    $link->setAttribute('rel', 'alternate');
                    $link->setAttribute('hreflang', htmlspecialchars($alternate['lang'], ENT_XML1, 'UTF-8'));
                    $link->setAttribute('href', htmlspecialchars($alternate['url'], ENT_XML1, 'UTF-8'));
                    $urlElement->appendChild($link);
                }
            }
        }

        $xml = $dom->saveXML();

        return response($xml)
            ->withHeaders([
                'Content-Type' => 'application/xml; charset=UTF-8',
                'X-Content-Type-Options' => 'nosniff',
            ]);
    }
}
