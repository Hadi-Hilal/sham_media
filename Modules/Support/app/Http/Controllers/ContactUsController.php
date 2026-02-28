<?php

namespace Modules\Support\app\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\User;
use Cache;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Modules\Base\Models\Branch;
use Modules\Base\Models\Faq;
use Modules\Support\app\Mail\ComplaintNotification;
use Modules\Support\app\Mail\ContactFormNotification;
use Modules\Support\Models\Complaint;
use Modules\Support\Models\ContactForm;
use Modules\Support\Models\Subscriber;

class ContactUsController extends Controller
{
    public function index()
    {

        $branches = Cache::rememberForever('branches', function () {
            return Branch::all();
        });

        $faqs = Cache::rememberForever('faqs_home', function () {
            return Faq::orderBy('rank')->get(['id', 'question', 'answer', 'rank']);
        });

        return Inertia::render('Support::Index', [
            'branches' => $branches,
            'faqs' => $faqs,
        ]);
    }

    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'name' => 'required|string|max:255',
                'email' => 'required|email|max:255',
                'mobile' => 'required|string|max:255',
                'subject' => 'required|string|max:255',
                'message' => 'required|string|min:10',
            ], [
                'name.required' => __('The name field is required.'),
                'email.required' => __('The email field is required.'),
                'email.email' => __('Please enter a valid email address.'),
                'mobile.required' => __('The phone field is required.'),
                'subject.required' => __('The subject field is required.'),
                'message.required' => __('The message field is required.'),
            ]);

            $contactForm = ContactForm::create([
                'name' => $validated['name'],
                'email' => $validated['email'],
                'mobile' => $validated['mobile'],
                'subject' => $validated['subject'],
                'message' => $validated['message'],
                'ip_address' => $request->ip(),
                'blocked' => false,
            ]);

            // Send email notification to all admins
            try {
                $admins = User::where('type', 'admin')->whereNotNull('email')->get();

                if ($admins->isEmpty()) {
                    Log::warning('No admin users with email addresses found for contact form notification');
                } else {
                    Log::info('Sending contact form notification to '.$admins->count().' admin(s)');
                    foreach ($admins as $admin) {
                        if (! empty($admin->email)) {
                            Mail::to($admin->email)->send(new ContactFormNotification($contactForm));
                            Log::info('Contact form notification sent to: '.$admin->email);
                        }
                    }
                }
            } catch (\Exception $e) {
                // Log error but don't fail the request
                Log::error('Failed to send contact form notification email: '.$e->getMessage(), [
                    'trace' => $e->getTraceAsString(),
                ]);
            }

            session()->flushMessage(true, __('Thank you for contacting us! We will get back to you soon.'));

            return back();
        } catch (\Illuminate\Validation\ValidationException $e) {
            session()->flushMessage(false);

            return back()->withErrors($e->errors())->withInput();
        } catch (\Exception $e) {
            session()->flushMessage(false, __('An error occurred. Please try again later.'));

            return back()->withErrors(['message' => __('An error occurred. Please try again later.')])->withInput();
        }
    }

    public function subscribe(Request $request)
    {
        try {
            $validated = $request->validate([
                'email' => 'required|email|max:255|unique:subscribers,email',
            ], [
                'email.required' => __('The email field is required.'),
                'email.email' => __('Please enter a valid email address.'),
                'email.unique' => __('This email is already subscribed.'),
            ]);

            Subscriber::create([
                'email' => $validated['email'],
                'ip_address' => $request->ip(),
                'lang' => app()->getLocale(),
                'blocked' => false,
            ]);
            session()->flushMessage(true, __('Thank you for subscribing to our newsletter!'));

            return back();
        } catch (\Illuminate\Validation\ValidationException $e) {
            session()->flushMessage(false);

            return back()->withErrors($e->errors())->withInput();
        } catch (\Exception $e) {
            session()->flushMessage(false, __('An error occurred. Please try again later.'));

            return back()->withErrors(['email' => __('An error occurred. Please try again later.')])->withInput();
        }
    }

    public function storeComplaint(Request $request)
    {
        try {
            $validated = $request->validate([
                'name' => 'required|string|max:255',
                'mobile' => 'required|string|max:255',
                'branch_id' => 'required|exists:branches,id',
                'description' => 'required|string',
            ], [
                'name.required' => __('The name field is required.'),
                'mobile.required' => __('The phone field is required.'),
                'branch_id.required' => __('The branch field is required.'),
                'branch_id.exists' => __('The selected branch is invalid.'),
                'description.required' => __('The description field is required.'),
            ]);

            $complaint = Complaint::create([
                'name' => $validated['name'],
                'mobile' => $validated['mobile'],
                'branch_id' => $validated['branch_id'],
                'description' => $validated['description'],
                'ip_address' => $request->ip(),
                'status' => 'pending',
                'blocked' => false,
            ]);

            // Load the branch relationship for the email
            $complaint->load('branch');

            // Send email notification to all admins
            try {
                $admins = User::where('type', 'admin')->whereNotNull('email')->get();

                if ($admins->isEmpty()) {
                    Log::warning('No admin users with email addresses found for complaint notification');
                } else {
                    Log::info('Sending complaint notification to '.$admins->count().' admin(s)');
                    foreach ($admins as $admin) {
                        if (! empty($admin->email)) {
                            Mail::to($admin->email)->send(new ComplaintNotification($complaint));
                            Log::info('Complaint notification sent to: '.$admin->email);
                        }
                    }
                }
            } catch (\Exception $e) {
                // Log error but don't fail the request
                Log::error('Failed to send complaint notification email: '.$e->getMessage(), [
                    'trace' => $e->getTraceAsString(),
                ]);
            }

            session()->flushMessage(true, __('Thank you for submitting your complaint! We will review it and get back to you soon.'));

            return back();
        } catch (\Illuminate\Validation\ValidationException $e) {
            session()->flushMessage(false);

            return back()->withErrors($e->errors())->withInput();
        } catch (\Exception $e) {
            session()->flushMessage(false, __('An error occurred. Please try again later.'));

            return back()->withErrors(['description' => __('An error occurred. Please try again later.')])->withInput();
        }
    }
}
