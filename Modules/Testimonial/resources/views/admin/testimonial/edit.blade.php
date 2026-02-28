@section('title' , __('Edit Testimonial'))

@section('toolbar')
    @php
        $breadcrumbItems = [
            ['label' => 'Dashboard', 'url' => route('admin.dashboard.index')],
            ['label' => 'Testimonials', 'url' => route('admin.testimonials.index')],
            ['label' => 'Edit Testimonial']
        ];
    @endphp
    <x-admin.breadcrumb :pageTitle="__('Edit Testimonial')" :breadcrumbItems="$breadcrumbItems"/>
    <div class="d-flex align-items-center gap-2 gap-lg-3">
    </div>
@endsection
@section('js')
@endsection
{{-- @extends('admin-layout') --}}
<x-admin-layout>
    <x-admin.create-card title="Edit Testimonial" :formUrl="route('admin.testimonials.update', $testimonial->id)">
        @method('PUT')
        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{__('Name')}} <span class="text-danger">*</span></div>
            </div>
            <div class="col-xl-9 fv-row">
                <input type="text" class="form-control form-control-solid" name="name" value="{{old('name', $testimonial->name)}}" placeholder="" required/>
            </div>
        </div>
        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{__('Position')}}</div>
            </div>
            <div class="col-xl-9 fv-row">
                <input type="text" class="form-control form-control-solid" name="position" value="{{old('position', $testimonial->position)}}" placeholder=""/>
            </div>
        </div>
        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{__('Quote')}} <span class="text-danger">*</span></div>
            </div>
            <div class="col-xl-9 fv-row">
                <textarea class="form-control form-control-solid" name="quote" rows="3" required>{{old('quote', $testimonial->quote)}}</textarea>
            </div>
        </div>
        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{__('Rating')}} <span class="text-danger">*</span></div>
            </div>
            <div class="col-xl-9 fv-row">
                <input type="number" min="1" max="5" class="form-control form-control-solid"
                       name="rating" value="{{old('rating', $testimonial->rating)}}" required/>
            </div>
        </div>
        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{__('Status')}}</div>
            </div>
            <div class="col-xl-9 fv-row">
                <select class="form-select form-select-solid" name="status" required>
                    @foreach(\Modules\Testimonial\Enums\TestimonialStatus::cases() as $status)
                        <option value="{{ $status->value }}" @selected(old('status', $testimonial->status) === $status->value)>
                            {{ __($status->value) }}
                        </option>
                    @endforeach
                </select>
            </div>
        </div>
    </x-admin.create-card>
</x-admin-layout>
