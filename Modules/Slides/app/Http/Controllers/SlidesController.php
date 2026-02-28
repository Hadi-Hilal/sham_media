<?php

namespace Modules\Slides\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Modules\Slides\Models\Slide;

class SlidesController extends Controller
{
    /**
     * Display a listing of the published slides.
     */
    public function index(): JsonResponse
    {
        $slides = Slide::where('status', 'Published')
            ->latest()
            ->get([
                'id',
                'image',
                'title',
                'text',
                'btn_text',
                'btn_link',
                'status',
                'created_at',
            ]);

        return response()->json($slides);
    }

    /**
     * Store a newly created slide.
     */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'image' => ['nullable', 'string'],
            'title' => ['required', 'string'],
            'text' => ['nullable', 'string'],
            'btn_text' => ['nullable', 'string'],
            'btn_link' => ['nullable', 'string'],
            'status' => ['required', 'string'],
        ]);

        $slide = Slide::create($data);

        return response()->json($slide, 201);
    }

    /**
     * Display the specified slide.
     */
    public function show(Slide $slide): JsonResponse
    {
        return response()->json($slide);
    }

    /**
     * Update the specified slide.
     */
    public function update(Request $request, Slide $slide): JsonResponse
    {
        $data = $request->validate([
            'image' => ['nullable', 'string'],
            'title' => ['sometimes', 'string'],
            'text' => ['sometimes', 'string'],
            'btn_text' => ['sometimes', 'string'],
            'btn_link' => ['sometimes', 'string'],
            'status' => ['sometimes', 'string'],
        ]);

        $slide->update($data);

        return response()->json($slide);
    }

    /**
     * Remove the specified slide.
     */
    public function destroy(Slide $slide): JsonResponse
    {
        $slide->delete();

        return response()->json(null, 204);
    }
}
