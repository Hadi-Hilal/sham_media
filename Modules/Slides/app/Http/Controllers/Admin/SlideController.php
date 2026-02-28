<?php

namespace Modules\Slides\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Modules\Core\Http\Requests\DeleteMultiRequest;
use Modules\Slides\Models\Slide;
use Modules\Slides\Repositories\Slide\SlideRepository;

class SlideController extends Controller
{
    protected SlideRepository $slideRepository;

    public function __construct(SlideRepository $slideRepository)
    {
        $this->slideRepository = $slideRepository;
        $this->setActive('cms');
        $this->setActive('slides');
    }

    public function index()
    {
        $model = $this->slideRepository->all([
            'id',
            'image',
            'rank',
            'title',
            'text',
            'btn_text',
            'btn_link',
            'status',
            'created_at',
        ]);

        return view('slides::admin.slide.index', compact('model'));
    }

    public function create()
    {
        return view('slides::admin.slide.create');
    }

    public function store(Request $request): RedirectResponse
    {
        $data = [
            'rank' => $request->input('rank'),
            'title' => $request->input('title'),
            'text' => $request->input('text'),
            'btn_text' => $request->input('btn_text'),
            'btn_link' => $request->input('btn_link'),
            'status' => $request->has('publish') ? 'Published' : 'Archived',
            'image' => $request->file('image'),
        ];

        $this->slideRepository->store($data);

        return redirect()->route('admin.slides.index');
    }

    public function edit(Slide $slide)
    {
        return view('slides::admin.slide.edit', compact('slide'));
    }

    public function update(Request $request, Slide $slide): RedirectResponse
    {
        $data = [
            'rank' => $request->input('rank'),
            'title' => $request->input('title'),
            'text' => $request->input('text'),
            'btn_text' => $request->input('btn_text'),
            'btn_link' => $request->input('btn_link'),
            'status' => $request->has('publish') ? 'Published' : 'Archived',
            'image' => $request->file('image'),
        ];

        $this->slideRepository->update($data, $slide);

        return redirect()->route('admin.slides.index');
    }

    public function deleteMulti(DeleteMultiRequest $request): RedirectResponse
    {
        $this->slideRepository->deleteMulti($request->input('ids', []));

        return back();
    }
}
