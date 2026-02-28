@section('title' , __('Add New Branch'))

@section('toolbar')
    @php
        $breadcrumbItems = [
            ['label' => 'Dashboard', 'url' => route('admin.dashboard.index')],
            ['label' => 'Branches', 'url' => route('admin.branches.index')],
            ['label' => 'Add New Branch'],
        ];
    @endphp
    <x-admin.breadcrumb :pageTitle="__('Add New Branch')" :breadcrumbItems="$breadcrumbItems"/>
    <div class="d-flex align-items-center gap-2 gap-lg-3"></div>
@endsection

<x-admin-layout>
    <x-admin.create-card title="Add New Branch" :formUrl="route('admin.branches.store')">
        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3"><i class="bi bi-translate text-primary mx-1 "></i>{{__('Name')}} <span class="text-danger">*</span></div>
            </div>
            <div class="col-xl-9 fv-row">
                <input type="text" class="form-control form-control-solid" name="name" value="{{old('name')}}" placeholder="{{__('Name')}}"/>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3"><i class="bi bi-translate text-primary mx-1 "></i>{{__('City')}} <span class="text-danger">*</span></div>
            </div>
            <div class="col-xl-9 fv-row">
                <input type="text" class="form-control form-control-solid" name="city" value="{{old('city')}}" placeholder="{{__('City')}}"/>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3"><i class="bi bi-translate text-primary mx-1 "></i>{{__('Address')}}</div>
            </div>
            <div class="col-xl-9 fv-row">
                <textarea class="form-control form-control-solid" name="address" rows="3" placeholder="{{__('Address')}}">{{old('address')}}</textarea>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3"><i class="bi bi-telephone text-primary mx-1 "></i>{{__('Phone')}}</div>
            </div>
            <div class="col-xl-9 fv-row">
                <input type="text" class="form-control form-control-solid" name="phone" value="{{old('phone')}}" placeholder="{{__('Phone')}}"/>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3"><i class="bi bi-geo-alt text-primary mx-1 "></i>{{__('Location (OpenStreetMap)')}}</div>
            </div>
            <div class="col-xl-9 fv-row">
                <div class="row">
                    <div class="col-md-6 mb-3 mb-md-0">
                        <label class="form-label">{{__('Latitude')}}</label>
                        <input type="text" step="0.0000001" class="form-control form-control-solid" name="lat" value="{{ old('lat') }}" placeholder="34.8021"/>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label">{{__('Longitude')}}</label>
                        <input type="text" step="0.0000001" class="form-control form-control-solid" name="lng" value="{{ old('lng') }}" placeholder="38.9968"/>
                    </div>
                </div>
                <div class="text-muted mt-2">
                    {{__('Tip: open OpenStreetMap, right-click the location, and copy the coordinates.')}}
                </div>
            </div>
        </div>
    </x-admin.create-card>
</x-admin-layout>



