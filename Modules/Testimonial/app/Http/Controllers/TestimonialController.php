<?php

namespace Modules\Testimonial\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Modules\Core\Traits\FileTrait;
use Modules\Testimonial\Enums\TestimonialStatus;
use Modules\Testimonial\Models\Testimonial;

class TestimonialController extends Controller
{
    use FileTrait;

    public function index()
    {
        $testimonials = Testimonial::where('status', TestimonialStatus::APPROVED)
            ->latest()
            ->paginate(9)
            ->through(function (Testimonial $testimonial) {
                return [
                    'id' => $testimonial->id,
                    'name' => $testimonial->name,
                    'position' => $testimonial->position,
                    'quote' => $testimonial->quote,
                    'url' => $testimonial->url,
                    'avatar_link' => $testimonial->avatar_link,
                    'rating' => $testimonial->rating,
                ];
            });

        return Inertia::render('Testimonial::Index', [
            'testimonials' => $testimonials,
        ]);
    }

    public function rateUs()
    {
        return Inertia::render('Testimonial::RateUs');
    }

    public function submit(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:255'],
            'email' => ['nullable', 'email', 'max:255'],
            'position' => ['nullable', 'string', 'max:255'],
            'quote' => ['required', 'string', 'min:5', 'max:2000'],
            'rating' => ['required', 'integer', 'min:1', 'max:5'],

        ]);

        $locale = app()->getLocale();
        $transName = [$locale => $validated['name']];
        $transPosition = [$locale => ($validated['position'] ?? '')];
        $transQuote = [$locale => $validated['quote']];
        foreach (otherLangs() as $lang) {
            try {
                $transName[$lang] = autoGoogleTranslator($lang, $validated['name'], $locale);
                $transPosition[$lang] = autoGoogleTranslator($lang, $validated['position'] ?? '', $locale);
                $transQuote[$lang] = autoGoogleTranslator($lang, $validated['quote'], $locale);
            } catch (\Exception $e) {
                Log::error($e->getMessage());
            }
        }
        $testimonial = Testimonial::create([
            'name' => $transName,
            'position' => $transPosition,
            'quote' => $transQuote,
            'url' => null,
            'email' => $validated['email'] ?? null,
            'rating' => $validated['rating'],
            'status' => TestimonialStatus::PENDING->value,
            'avatar' => null,
        ]);

        if (config('testimonial.notify_admins')) {
            $this->notifyAdmins($testimonial, $validated);
        }

        return response()->json([
            'message' => __('Thank you for your feedback! Your testimonial is pending approval.'),
        ], 201);
    }

    private function notifyAdmins(Testimonial $testimonial, array $validated): void
    {
        try {
            $admins = User::where('type', 'admin')->whereNotNull('email')->pluck('email')->filter();
            if ($admins->isEmpty()) {
                Log::warning('No admin users with email addresses found for testimonial notification');

                return;
            }

            $subject = 'New Testimonial Submission';
            $body = "A new testimonial was submitted.\n\n"
                ."Name: {$validated['name']}\n"
                ."Rating: {$validated['rating']}/5\n"
                .'Email: '.($validated['email'] ?? 'N/A')."\n"
                .'Position: '.($validated['position'] ?? 'N/A')."\n"
                .'URL: '.($validated['url'] ?? 'N/A')."\n"
                ."Quote: {$validated['quote']}\n"
                ."Status: {$testimonial->status}\n";

            foreach ($admins as $email) {
                Mail::raw($body, function ($message) use ($email, $subject) {
                    $message->to($email)->subject($subject);
                });
            }
        } catch (\Exception $e) {
            Log::error('Failed to send testimonial notification email: '.$e->getMessage(), [
                'trace' => $e->getTraceAsString(),
            ]);
        }
    }
}
