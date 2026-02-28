<?php

namespace Modules\Testimonial\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Modules\Testimonial\Enums\TestimonialStatus;
use Modules\Testimonial\Models\Testimonial;
use Modules\Testimonial\Repositories\TestimonialRepository;

class TestimonialController extends Controller
{
    protected TestimonialRepository $testimonialRepository;

    public function __construct(TestimonialRepository $testimonialRepository)
    {
        $this->testimonialRepository = $testimonialRepository;
        $this->setActive('testimonials');
    }

    public function index()
    {
        $model = Testimonial::latest()
            ->get(['id', 'name', 'position', 'url', 'avatar', 'quote', 'status', 'rating', 'email', 'created_at']);

        return view('testimonial::admin.testimonial.index', compact('model'));
    }

    public function approve(Testimonial $testimonial): RedirectResponse
    {
        $testimonial->update([
            'status' => TestimonialStatus::APPROVED->value,
        ]);
        session()->flushMessage(true, __('Testimonial approved.'));

        return back();
    }

    public function cancel(Testimonial $testimonial): RedirectResponse
    {
        $testimonial->update([
            'status' => TestimonialStatus::CANCELED->value,
        ]);
        session()->flushMessage(true, __('Testimonial canceled.'));

        return back();
    }

    public function edit(Testimonial $testimonial)
    {
        return view('testimonial::admin.testimonial.edit', compact('testimonial'));
    }

    public function update(Request $request, Testimonial $testimonial): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:255'],
            'position' => ['nullable', 'string', 'max:255'],
            'quote' => ['required', 'string', 'min:5', 'max:2000'],
            'rating' => ['required', 'integer', 'min:1', 'max:5'],
            'status' => ['required', 'in:'.implode(',', array_map(
                static fn (TestimonialStatus $status) => $status->value,
                TestimonialStatus::cases()
            ))],
        ]);

        $data['avatar'] = $request->file('avatar');
        $this->testimonialRepository->update($data, $testimonial);
        session()->flushMessage(true, __('Testimonial updated.'));

        return redirect()->route('admin.testimonials.index');
    }

    public function destroy(Testimonial $testimonial): RedirectResponse
    {
        $this->testimonialRepository->deleteMulti([$testimonial->id]);

        return back();
    }
}
