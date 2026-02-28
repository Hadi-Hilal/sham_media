@section('title' , __('Slides'))

@section('toolbar')
    @php
        $breadcrumbItems = [
            ['label' => 'Dashboard', 'url' => route('admin.dashboard.index')],
            ['label' => 'Slides', 'url' => route('admin.slides.index')],
        ];
    @endphp
    <x-admin.breadcrumb :pageTitle="__('Edit Slide')" :breadcrumbItems="$breadcrumbItems"/>
@endsection

<x-admin-layout>
    <x-admin.create-card title="Edit Slide" :formUrl="route('admin.slides.update' , $slide->id)">
        @method('PUT')
        {{-- Image first with image component --}}
        <div class="row mb-7">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">
                    <span class="required">{{ __('Image') }}</span>
                </div>
            </div>
            <div class="col-xl-9 fv-row">
                <!--begin::Image input-->
                <div class="image-input image-input-outline" data-kt-image-input="true"
                     style="background-image: url('{{ asset('images/default.jpg') }}')">
                    <!--begin::Preview existing avatar-->
                    <div class="image-input-wrapper w-500px h-250px bgi-position-center"
                         style="background-size: 75%; background-image: url({{ $slide->image ? asset('storage/'.$slide->image) : asset('images/default.jpg') }})"></div>
                    <!--end::Preview existing avatar-->
                    <!--begin::Label-->
                    <label
                        class="btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-white shadow"
                        data-kt-image-input-action="change" data-bs-toggle="tooltip" title="Change image">
                        <i class="bi bi-pencil-fill fs-7"></i>
                        <!--begin::Inputs-->
                        <input type="file" name="image" accept=".png, .jpg, .jpeg, .webp"/>
                        <input type="hidden" name="image_remove"/>
                        <!--end::Inputs-->
                    </label>
                    <!--end::Label-->
                    <!--begin::Cancel-->
                    <span class="btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-white shadow"
                          data-kt-image-input-action="cancel" data-bs-toggle="tooltip" title="Cancel image">
                        <i class="bi bi-x fs-2"></i>
                    </span>
                    <!--end::Cancel-->
                    <!--begin::Remove-->
                    <span class="btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-white shadow"
                          data-kt-image-input-action="remove" data-bs-toggle="tooltip" title="Remove image">
                        <i class="bi bi-x fs-2"></i>
                    </span>
                    <!--end::Remove-->
                </div>
                <!--end::Image input-->
                <div class="form-text">1200px * 600px</div>
            </div>
        </div>

        <div class="row mb-7">
            <div class="col-md-6 fv-row mb-5">
                <label class="fw-semibold fs-6 mb-2">{{__('Title')}}</label>
                <input type="text" class="form-control form-control-solid" name="title"
                       value="{{ old('title', $slide->title) }}"
                       placeholder="{{__('Enter slide title')}}"/>
            </div>
            <div class="col-md-6 fv-row mb-5">
                <label class="fw-semibold fs-6 mb-2">{{__('Text')}}</label>
                <input type="text" class="form-control form-control-solid" name="text"
                       value="{{ old('text', $slide->text) }}"
                       placeholder="{{__('Enter slide text')}}"/>
            </div>

            <div class="col-md-6 fv-row mb-5">
                <label class="required fw-semibold fs-6 mb-2">{{__('Rank')}}</label>
                <input type="number" min="1" class="form-control form-control-solid" name="rank"
                       value="{{ old('rank', $slide->rank) }}"
                       placeholder="{{__('Enter display order (1 = first)')}}"/>
            </div>
            <div class="col-md-6 fv-row mb-5">
                <label class="fw-semibold fs-6 mb-2">{{__('Button Text')}}</label>
                <input type="text" class="form-control form-control-solid" name="btn_text"
                       value="{{ old('btn_text', $slide->btn_text) }}"
                       placeholder="{{__('Enter button text')}}"/>
            </div>
            <div class="col-md-6 fv-row mb-5">
                <label class="fw-semibold fs-6 mb-2">{{__('Button Link')}}</label>
                <input type="text" class="form-control form-control-solid" name="btn_link"
                       value="{{ old('btn_link', $slide->btn_link) }}"
                       placeholder="https://example.com"/>
            </div>

            <div class="col-md-6 fv-row mb-5">
                <label class="fw-semibold fs-6 mb-2">{{__('Status')}}</label>
                <div class="form-check form-switch form-check-custom form-check-solid mt-2">
                    <input class="form-check-input" type="checkbox" name="publish" id="publish"
                           @checked($slide->status === 'Published')>
                    <label class="form-check-label" for="publish">
                        {{ __('Published') }}
                    </label>
                </div>
            </div>
        </div>
    </x-admin.create-card>
</x-admin-layout>


