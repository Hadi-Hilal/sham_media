@section('title' , __('Edit Client Category'))

@section('toolbar')
    @php
        $breadcrumbItems = [
            ['label' => 'Dashboard', 'url' => route('admin.dashboard.index')],
            ['label' => 'Client Categories', 'url' => route('admin.client_categories.index')],
            ['label' => 'Edit Client Category'],
        ];
    @endphp
    <x-admin.breadcrumb :pageTitle="__('Edit Client Category')" :breadcrumbItems="$breadcrumbItems"/>
    <div class="d-flex align-items-center gap-2 gap-lg-3"></div>
@endsection

@section('js')
@endsection

<x-admin-layout>
    <x-admin.create-card title="Edit Client Category" :formUrl="route('admin.client_categories.update', $client_category->id)">
        @method('PUT')

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3"><i class="bi bi-translate text-primary mx-1 "></i>{{ __('Name') }}
                    <span class="text-danger">*</span></div>
            </div>
            <div class="col-xl-9 fv-row">
                <input type="text" class="form-control form-control-solid" name="name"
                       value="{{ old('name', $client_category->getTranslation('name', app()->getLocale(), false)) }}"
                       placeholder="{{ __('Name') }}" required/>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{ __('Url') }}</div>
            </div>
            <div class="col-xl-9 fv-row">
                <input type="text" class="form-control form-control-solid" value="{{ $client_category->slug }}" readonly>
            </div>
        </div>
    </x-admin.create-card>
</x-admin-layout>
