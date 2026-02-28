<?php

namespace Modules\Project\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ProjectStoreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'img' => ['required', 'image', 'mimes:jpeg,jpg,png,gif,webp', 'max:2048'],
//            'slides' => ['required', 'array', 'min:2'],
//            'slides.*' => ['image', 'mimes:jpeg,jpg,png,gif,webp', 'max:2048'],
            'service_id' => ['required', 'exists:services,id'],
            'client_id' => ['nullable', 'exists:clients,id'],
            'title' => ['required', 'string', 'min:2', 'max:255'],
            'slug' => ['required', 'string', 'min:2', 'max:255', 'unique:projects,slug'],
            'description' => ['nullable', 'string', 'max:255'],
            'content' => ['required', 'string'],
            'keywords' => ['nullable', 'string', 'max:255'],
            'delivery_date' => ['nullable', 'date'],
            'location' => ['nullable', 'string', 'max:255'],
        ];
    }
}
