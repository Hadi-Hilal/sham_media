<?php

namespace Modules\Services\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class PricingUpdateRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'service_id' => ['required', 'exists:services,id'],
            'title' => ['required'],
            'description' => ['nullable'],
            'billing_cycle' => ['required', 'in:monthly,yearly'],
            'price' => ['required', 'numeric', 'min:0'],
            'is_recommended' => ['nullable', 'boolean'],
            'features' => ['nullable', 'array'],
            'features.*.name' => ['nullable'],
            'features.*.is_included' => ['nullable', 'boolean'],
        ];
    }
}
