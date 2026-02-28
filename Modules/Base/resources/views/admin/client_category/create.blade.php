@section('title' , __('Add New Client Category'))

@section('toolbar')
    @php
        $breadcrumbItems = [
            ['label' => 'Dashboard', 'url' => route('admin.dashboard.index')],
            ['label' => 'Client Categories', 'url' => route('admin.client_categories.index')],
            ['label' => 'Add New Client Category'],
        ];
    @endphp
    <x-admin.breadcrumb :pageTitle="__('Add New Client Category')" :breadcrumbItems="$breadcrumbItems"/>
    <div class="d-flex align-items-center gap-2 gap-lg-3"></div>
@endsection

@section('js')
@endsection

<x-admin-layout>
    <x-admin.create-card title="Add New Client Category" :formUrl="route('admin.client_categories.store')">
        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3"><i class="bi bi-translate text-primary mx-1 "></i>{{ __('Name') }}
                    <span class="text-danger">*</span></div>
            </div>
            <div class="col-xl-9 fv-row">
                <input type="text" class="form-control form-control-solid" name="name" value="{{ old('name') }}"
                       placeholder="{{ __('Name') }}" required/>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{ __('Url') }} <span class="text-danger">*</span></div>
            </div>
            <div class="col-xl-9 fv-row">
                <input type="text" id="gslug" name="gslug" class="form-control form-control-solid mb-3 mb-lg-0"
                       placeholder="" value="{{ old('slug') }}"/>
                <input type="hidden" name="slug" value="{{ old('slug') }}" id="slug">
                <div class="my-3" id="link">{{ old('slug') }}</div>
            </div>
        </div>
    </x-admin.create-card>
</x-admin-layout>
