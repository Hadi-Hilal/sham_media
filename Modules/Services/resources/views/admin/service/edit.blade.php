@section('title', $service->title)

@section('toolbar')
    @php
        $breadcrumbItems = [
            ['label' => 'Dashboard', 'url' => route('admin.dashboard.index')],
            ['label' => 'Services', 'url' => route('admin.services.index')],
            ['label' => $service->title]
        ];
    @endphp
    <x-admin.breadcrumb :pageTitle="$service->title" :breadcrumbItems="$breadcrumbItems"/>
    <div class="d-flex align-items-center gap-2 gap-lg-3">
    </div>
@endsection
@section('js')
    @include('base::shared._tinymce')
    <script>
        $(document).ready(function (e) {
            var input1 = document.querySelector("#kt_tagify_1");
            new Tagify(input1);
        });
    </script>
@endsection

<x-admin-layout>
    <x-admin.create-card title="Edit Service" :formUrl="route('admin.services.update' , $service->id)">
        @method('PUT')

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{__('Image')}} <span class="text-danger">*</span></div>
            </div>
            <div class="col-xl-9 fv-row">
                <div class="image-input image-input-outline " data-kt-image-input="true"
                     style="background-image: url('{{$service->image_link}}')">
                    <div class="image-input-wrapper w-500px h-250px bgi-position-center"
                         style="background-size: 75%; background-image: url({{$service->image_link}})"></div>
                    <label class="btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-white shadow"
                           data-kt-image-input-action="change" data-bs-toggle="tooltip" title="Change avatar">
                        <i class="bi bi-pencil-fill fs-7"></i>
                        <input type="file" name="img" accept=".png, .jpg, .jpeg, .webp"/>
                        <input type="hidden" name="avatar_remove"/>
                    </label>
                    <span class="btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-white shadow"
                          data-kt-image-input-action="cancel" data-bs-toggle="tooltip" title="Cancel avatar">
                        <i class="bi bi-x fs-2"></i>
                    </span>
                    <span class="btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-white shadow"
                          data-kt-image-input-action="remove" data-bs-toggle="tooltip" title="Remove avatar">
                        <i class="bi bi-x fs-2"></i>
                    </span>
                </div>
                  <div class="form-text">270px * 350px</div>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{__('Service Category')}}</div>
            </div>
            <div class="col-xl-9 fv-row">
                <select name="service_category_id" class="form-select form-select-solid">
                    <option value="">{{ __('Select') }}</option>
                    @foreach($categories as $cat)
                        <option
                            value="{{ $cat->id }}" @selected(old('service_category_id', $service->service_category_id) == $cat->id)>{{ $cat->title }}</option>
                    @endforeach
                </select>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3"><i class="bi bi-translate text-primary mx-1 "></i>{{__('Title')}}
                    <span class="text-danger">*</span></div>
            </div>
            <div class="col-xl-9 fv-row">
                <input type="text" class="form-control form-control-solid" name="title"
                       value="{{old('title' , $service->title)}}"
                       placeholder="{{__('Title')}}"/>
            </div>
        </div>


        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3"><i
                        class="bi bi-translate text-primary mx-1 "></i>{{__('Short Description')}} <span
                        class="text-danger">*</span></div>
            </div>
            <div class="col-xl-9 fv-row">
                <p class="text-success fw-bold mb-1">{{__('This Description Very Important For SEO Should Be Between 150-160 characters')}}</p>
                <input type="text" class="form-control form-control-solid" name="description" id="description"
                       value="{{old('description' , $service->description)}}"
                       placeholder="{{__('Short Description')}}..."/>
                <small class="text-muted" id="wordCountDisplay"></small>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3"><i class="bi bi-translate text-primary mx-1 "></i>{{__('Content')}}
                    <span class="text-danger">*</span></div>
            </div>
            <div class="col-xl-9 fv-row">
                <textarea name="content" class="form-control form-control-solid "
                          id="tinymce">{!! old('content', $service->content) !!}</textarea>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3"><i class="bi bi-translate text-primary mx-1 "></i>{{__('Keywords')}}
                    <span class="text-danger">*</span></div>
            </div>
            <div class="col-xl-9 fv-row">
                <input class="form-control" value="{{old('keywords', $service->keywords)}}" name="keywords"
                       id="kt_tagify_1"/>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{__('Publish Status')}}</div>
            </div>
            <div class="col-xl-9 fv-row">
                <div class="form-check form-switch form-check-custom form-check-solid me-10">
                    <input class="form-check-input h-30px w-50px"
                           @checked(old('status', $service->status) == 'Published') type="checkbox" name="status"
                           id="flexSwitch30x50"/>
                </div>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{__('Featured')}}</div>
            </div>
            <div class="col-xl-9 fv-row">
                <div class="form-check form-switch form-check-custom form-check-solid me-10">
                    <input class="form-check-input h-30px w-50px"
                           @checked(old('featured',$service->featured )) type="checkbox"
                           name="featured"
                           id="flexSwitch30x50"/>
                </div>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{__('Order')}}</div>
            </div>
            <div class="col-xl-9 fv-row">
                <input type="number" min="0" class="form-control form-control-solid" name="ordering"
                       value="{{ old('ordering', $service->ordering ?? 0) }}" placeholder="{{__('Order')}}"/>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{__('Service Features')}}</div>
            </div>
            <div class="col-xl-9 fv-row">
                <div class="d-flex align-items-center gap-3">
                    <a href="{{route('admin.services.features.index', $service->id)}}" class="btn btn-sm btn-light-primary">
                        <i class="bi bi-list-ul mx-1"></i> {{__('Manage Features')}}
                    </a>
                    <a href="{{route('admin.services.features.create', $service->id)}}" class="btn btn-sm btn-primary">
                        <i class="bi bi-plus-lg mx-1"></i> {{__('Add New Feature')}}
                    </a>
                </div>
                @php
                    $features = $service->features()->orderBy('ordering')->get();
                @endphp
                @if($features->count() > 0)
                    <div class="mt-4">
                        <p class="text-muted mb-2">{{__('Current Features')}}: {{$features->count()}}</p>
                        <div class="row g-3">
                            @foreach($features->take(3) as $feature)
                                <div class="col-md-4">
                                    <div class="card">
                                        <div class="card-body p-3 text-center">
                                            <i class="{{$feature->icon ?? 'fas fa-check-circle'}} fa-3x text-primary mb-2"></i>
                                            <h6 class="card-title mb-1">{{$feature->title}}</h6>
                                            <p class="card-text text-muted small mb-0">{{Str::limit($feature->description, 50)}}</p>
                                        </div>
                                    </div>
                                </div>
                            @endforeach
                        </div>
                        @if($features->count() > 3)
                            <p class="text-muted mt-2 small">{{__('And')}} {{$features->count() - 3}} {{__('more features')}}...</p>
                        @endif
                    </div>
                @else
                    <p class="text-muted mt-2">{{__('No features added yet')}}</p>
                @endif
            </div>
        </div>

    </x-admin.create-card>
</x-admin-layout>
