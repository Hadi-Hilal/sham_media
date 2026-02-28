@section('title' , __('Services Pricing'))

@section('toolbar')
    @php
        $breadcrumbItems = [
            ['label' => 'Dashboard', 'url' => route('admin.dashboard.index')],
            ['label' => 'Services Pricing'],
        ];
    @endphp
    <x-admin.breadcrumb :pageTitle="__('Services Pricing')" :breadcrumbItems="$breadcrumbItems"/>
    <div class="d-flex align-items-center gap-2 gap-lg-3">
        <a class="btn btn-sm fw-bold  btn-primary" href="{{ route('admin.services.pricings.create') }}">
            {{ __('Add Services Pricing') }} <i class="bi bi-plus-lg mx-1"></i>
        </a>
    </div>
@endsection
@section('js')
@endsection

<x-admin-layout>
    <x-admin.table :model="$model" search="Search In Services Pricing">
        <thead>
        <tr class="text-start text-muted fw-bold fs-7 gs-0">
            <th class="min-w-150px">{{ __('Service') }}</th>
            <th class="min-w-150px">{{ __('Title') }}</th>
            <th class="min-w-100px">{{ __('Billing Cycle') }}</th>
            <th class="min-w-100px">{{ __('Price') }}</th>
            <th class="min-w-100px">{{ __('Recommended') }}</th>
            <th class="min-w-120px">{{ __('Created At') }}</th>
            <th class="min-w-100px text-end rounded-end"></th>
        </tr>
        </thead>
        <tbody class="text-gray-600 fw-semibold">
        @foreach($model as $pricing)
            <tr>
                <td>{{ $pricing->service?->title ?? __('--') }}</td>
                <td>{{ $pricing->title }}</td>
                <td>{{ ucfirst($pricing->billing_cycle) }}</td>
                <td>{{ $pricing->price }}</td>
                <td>
                    {{ $pricing->is_recommended ? __('Yes') : __('No') }}
                    @if($pricing->is_recommended)
                        <i class="bi bi-check-circle-fill text-success"></i>
                    @else
                        <i class="bi bi-x-circle-fill text-danger"></i>
                    @endif
                </td>
                <td>{{ $pricing->created_at->diffForHumans() }}</td>
                <td class="text-end">
                    <a href="{{ route('admin.services.pricings.edit', $pricing->id) }}"
                       class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1">
                        <i class="ki-duotone ki-message-edit fs-1">
                            <span class="path1"></span>
                            <span class="path2"></span>
                        </i>
                    </a>
                    <form method="post" action="{{ route('admin.services.pricings.destroy', $pricing->id) }}"
                          class="d-inline"
                          onsubmit="return confirm('{{ __('This action cannot be undone.') }}')">
                        @csrf
                        @method('DELETE')
                        <button type="submit" class="btn btn-sm btn-light-danger">
                            {{ __('Delete') }}
                        </button>
                    </form>
                </td>
            </tr>
        @endforeach
        </tbody>
    </x-admin.table>
</x-admin-layout>
