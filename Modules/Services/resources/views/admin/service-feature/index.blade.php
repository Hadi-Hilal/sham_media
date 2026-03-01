@section('title', __('Service Features'))

@section('toolbar')
    @php
        $breadcrumbItems = [
            ['label' => 'Dashboard', 'url' => route('admin.dashboard.index')],
            ['label' => 'Services', 'url' => route('admin.services.index')],
            ['label' => $service->title, 'url' => route('admin.services.edit', $service->id)],
            ['label' => 'Service Features'],
        ];
    @endphp
    <x-admin.breadcrumb :pageTitle="__('Service Features')" :breadcrumbItems="$breadcrumbItems"/>
    <div class="d-flex align-items-center gap-2 gap-lg-3">
        <a class="btn btn-sm fw-bold btn-primary" href="{{route('admin.services.features.create', $service->id)}}">
            {{__('Add New Feature')}} <i class="bi bi-plus-lg mx-1"></i>
        </a>
    </div>
@endsection

<x-admin-layout>
    <x-admin.table :model="$features" search="Search In Service Features" :form-url="route('admin.services.features.deleteMulti', $service->id)">
        <thead>
        <tr class="text-start text-muted fw-bold fs-7 gs-0">
            <th class="w-10px pe-2" data-orderable="false">
                <div class="form-check form-check-sm form-check-custom form-check-solid me-3">
                    <input class="form-check-input" type="checkbox" data-kt-check="true"
                           data-kt-check-target="#dataTable .form-check-input" value="1"/>
                </div>
            </th>
            <th class="min-w-100px">{{__('Icon')}}</th>
            <th class="min-w-200px">{{__('Title')}}</th>
            <th class="min-w-200px">{{__('Description')}}</th>
            <th class="min-w-50px">{{__('Order')}}</th>
            <th class="min-w-50px">{{__('Created At')}}</th>
            <th class="min-w-50px text-end rounded-end"></th>
        </thead>
        <tbody class="text-gray-600 fw-semibold">
        @foreach($features as $feature)
            <tr>
                <td>
                    <div class="form-check form-check-sm form-check-custom form-check-solid">
                        <input class="form-check-input" type="checkbox" name="ids[]" value="{{$feature->id}}"/>
                    </div>
                </td>
                <td>
                    <i class="{{$feature->icon ?? 'fas fa-check-circle'}} fa-2x text-primary"></i>
                </td>
                <td>{{$feature->title}}</td>
                <td>{{Str::limit($feature->description, 100)}}</td>
                <td>{{$feature->ordering}}</td>
                <td>{{$feature->created_at->format('Y-m-d')}}</td>
                <td class="text-end">
                    <a href="{{route('admin.services.features.edit', [$service->id, $feature->id])}}"
                       class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1">
                        <i class="bi bi-pencil-fill fs-3"></i>
                    </a>
                    <button
                        type="submit"
                        form="delete-feature-{{$feature->id}}"
                        class="btn btn-icon btn-bg-light btn-active-color-danger btn-sm"
                        onclick="return confirm('{{__('Are you sure?')}}')"
                    >
                        <i class="bi bi-trash-fill fs-3"></i>
                    </button>
                </td>
            </tr>
        @endforeach
        </tbody>
    </x-admin.table>

    @foreach($features as $feature)
        <form
            id="delete-feature-{{$feature->id}}"
            action="{{route('admin.services.features.destroy', [$service->id, $feature->id])}}"
            method="POST"
            class="d-none"
        >
            @csrf
            @method('DELETE')
        </form>
    @endforeach
</x-admin-layout>
