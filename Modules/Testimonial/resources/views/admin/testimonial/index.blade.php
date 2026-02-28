{{-- @extends('admin-layout') --}}

@section('title' , __('Testimonials'))

@section('toolbar')
    @php
        $breadcrumbItems = [
            ['label' => 'Dashboard', 'url' => route('admin.dashboard.index')],
            ['label' => 'Testimonials'],
        ];
    @endphp
    <x-admin.breadcrumb :pageTitle="__('Testimonials')" :breadcrumbItems="$breadcrumbItems"/>
    <div class="d-flex align-items-center gap-2 gap-lg-3"></div>
@endsection
@section('js')
@endsection
<x-admin-layout>
    <x-admin.table :model="$model" search="Search In Testimonials"  >
        <thead>
        <tr class="text-start text-muted fw-bold fs-7 gs-0">

            <th class="min-w-70px">{{__('Name')}} / {{__('Position')}}</th>
            <th class="min-w-70px">{{__('Rating')}}</th>
            <th class="min-w-70px">{{__('Quote')}}</th>
            <th class="min-w-70p">{{__('Status')}}</th>
            <th class="min-w-70px">{{__('Created At')}}</th>
            <th class="min-w-70px text-end rounded-end"></th>
        </tr>
        </thead>
        <tbody class="text-gray-600 fw-semibold">
        @foreach($model as $testimonial)
            <tr>

                <td>{{$testimonial->name}} / {{$testimonial->position ?? '---'}}</td>
                <td>{{$testimonial->rating}} / 5</td>
                <td>
                    <button type="button" class="btn btn-sm btn-primary" data-bs-toggle="modal"
                            data-bs-target="#testimonial-quote-{{ $testimonial->id }}">
                        {{ __('View Quote') }}
                    </button>
                    <div class="modal fade" id="testimonial-quote-{{ $testimonial->id }}" tabindex="-1"
                         aria-hidden="true">
                        <div class="modal-dialog modal-dialog-centered">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <h5 class="modal-title">{{ __('Quote') }}</h5>
                                    <button type="button" class="btn-close" data-bs-dismiss="modal"
                                            aria-label="{{ __('Close') }}"></button>
                                </div>
                                <div class="modal-body">
                                    {{ $testimonial->getTranslation('quote', app()->getLocale()) }}
                                </div>
                            </div>
                        </div>
                    </div>
                </td>
                <td>
                    <span
                        class="badge badge-light-{{$testimonial->status === 'Approved' ? 'success': 'warning'}} fs-7 fw-bold">
                        {{ __($testimonial->status) }}
                    </span>
                </td>
                <td>{{$testimonial->created_at->diffForHumans() }}</td>
                <td>
                    <a href="{{ route('admin.testimonials.edit', $testimonial->id) }}"
                       class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1" title="{{ __('Edit') }}">
                        <i class="ki-duotone ki-message-edit fs-1">
                            <span class="path1"></span>
                            <span class="path2"></span>
                        </i>
                    </a>
                    @if($testimonial->status != 'Approved')
                        <form method="post" action="{{ route('admin.testimonials.approve', $testimonial->id) }}"
                              class="d-inline">
                            @csrf
                            <button type="submit" class="btn btn-sm btn-success me-1">
                                {{ __('Approve') }}
                            </button>
                        </form>
                    @endif
                    @if($testimonial->status != 'Canceled')
                        <form method="post" action="{{ route('admin.testimonials.cancel', $testimonial->id) }}"
                              class="d-inline">
                            @csrf
                            <button type="submit" class="btn btn-sm btn-danger">
                                {{ __('Cancel') }}
                            </button>
                        </form>
                    @endif
                    <form method="post" action="{{ route('admin.testimonials.destroy', $testimonial->id) }}"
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
