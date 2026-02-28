@section('title' , __('Projects'))

@section('toolbar')
    @php
        $breadcrumbItems = [
            ['label' => 'Dashboard', 'url' => route('admin.dashboard.index')],
            ['label' => 'Projects'],
        ];
    @endphp
    <x-admin.breadcrumb :pageTitle="__('Projects')" :breadcrumbItems="$breadcrumbItems"/>
    <div class="d-flex align-items-center gap-2 gap-lg-3">
        <a class="btn btn-sm fw-bold btn-primary" href="{{route('admin.projects.create')}}">
            {{__('Add New Project')}} <i class="bi bi-plus-lg mx-1"></i>
        </a>
    </div>
@endsection
@section('js')
@endsection
<x-admin-layout>
    <x-admin.table :model="$model" search="Search In Projects" :form-url="route('admin.projects.deleteMulti')">
        <thead>
        <tr class="text-start text-muted fw-bold fs-7 gs-0">
            <th class="w-10px pe-2" data-orderable="false">
                <div class="form-check form-check-sm form-check-custom form-check-solid me-3">
                    <input class="form-check-input" type="checkbox" data-kt-check="true"
                           data-kt-check-target="#dataTable .form-check-input" value="1"/>
                </div>
            </th>
            <th class="min-w-100px">{{__('Image')}}</th>
            <th class="min-w-150px">{{__('Service')}}<br/>{{__('Client')}}</th>
            <th class="min-w-150px">{{__('Title')}}</th>
            <th class="min-w-60px">{{__('Featured')}}</th>
            <th class="min-w-60px">{{__('Status')}}</th>
            <th class="min-w-60px">{{__('Created At')}}</th>
            <th class="min-w-60px"><i class="bi bi-eye text-primary fa-2x"></i></th>
            <th class="min-w-60px text-end rounded-end"></th>
        </thead>
        <tbody class="text-gray-600 fw-semibold">
        @foreach($model as $project)
            <tr>
                <td>
                    <div class="form-check form-check-sm form-check-custom form-check-solid">
                        <input class="form-check-input" type="checkbox" name="ids[]" value="{{$project->id}}"/>
                    </div>
                </td>
                <td>
                    <div class="d-flex align-items-center">
                        <a href="{{$project->image_link}}" target="_blank">
                            <img src="{{$project->image_link}}" alt="{{$project->title}}" class="img-fluid h-75px"/>
                        </a>
                    </div>
                </td>
                <td>
                    <div class="text-muted">{{ $project->service?->title }}</div>
                    <div class="text-muted">{{ $project->client?->name }}</div>
                </td>
                <td>
                    <h5 class="fw-bolder text-hover-primary mb-1 fs-6">{{$project->title}}</h5>
                </td>
                <td>
                    {{$project->featured ? __('Yes') : __('No')}}
                    @if($project->featured)
                        <i class="bi bi-check-circle-fill text-success"></i>
                    @else
                        <i class="bi bi-x-circle-fill text-danger"></i>
                    @endif
                </td>
                <td>
                    <span
                        class="badge badge-light-{{$project->status == 'Published' ? 'success' : 'warning'}} fs-7 fw-bold">{{__($project->status)}}</span>
                </td>
                <td>
                    {{$project->created_at->diffForHumans()}}
                </td>
                <td>
                    {{$project->visits}}
                </td>
                <td>
                    <a href="{{route('admin.projects.edit' , $project->id)}}"
                       class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1">
                        <i class="ki-duotone ki-message-edit fs-1">
                            <span class="path1"></span>
                            <span class="path2"></span>
                        </i>
                    </a>
                </td>
            </tr>
        @endforeach
        </tbody>
    </x-admin.table>
</x-admin-layout>
