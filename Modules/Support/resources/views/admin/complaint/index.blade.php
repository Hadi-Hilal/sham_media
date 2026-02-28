@section('title' , __('Complaints'))

@section('toolbar')
    @php
        $breadcrumbItems = [
            ['label' => 'Dashboard', 'url' => route('admin.dashboard.index')],
            ['label' => 'Complaints'],
        ];
    @endphp
    <x-admin.breadcrumb :pageTitle="__('Complaints')" :breadcrumbItems="$breadcrumbItems"/>
    <div class="d-flex align-items-center gap-2 gap-lg-3">
        <form method="GET" action="{{ route('admin.complaints.index') }}" class="d-flex align-items-center me-2">
            <label class="me-2">{{ __('Status') }}</label>
            <select name="status" class="form-select form-select-sm" onchange="this.form.submit()">
                <option value="">{{ __('All') }}</option>
                <option value="pending" @selected(($status ?? '') === 'pending')>{{ __('pending') }}</option>
                <option value="resolved" @selected(($status ?? '') === 'resolved')>{{ __('resolved') }}</option>
            </select>
        </form>
        <a href="{{ route('admin.complaints.export', ['status' => $status ?? '']) }}" class="btn btn-sm btn-primary">
            <i class="bi bi-file-earmark-excel"></i> {{ __('Export to Excel') }}
        </a>
    </div>
@endsection
@section('js')
<script>
	function blockIp(ip) {
		var form = document.createElement('form');
		form.method = 'POST';
		form.action = '{{ route('admin.firewall.block') }}';
		var token = document.createElement('input');
		token.type = 'hidden';
		token.name = '_token';
		token.value = '{{ csrf_token() }}';
		var ipInput = document.createElement('input');
		ipInput.type = 'hidden';
		ipInput.name = 'ip';
		ipInput.value = ip;
		form.appendChild(token);
		form.appendChild(ipInput);
		document.body.appendChild(form);
		form.submit();
	}

	function resolveComplaint(id) {
		var form = document.createElement('form');
		form.method = 'POST';
		form.action = '{{ route('admin.complaints.resolve', ':id') }}'.replace(':id', id);
		var token = document.createElement('input');
		token.type = 'hidden';
		token.name = '_token';
		token.value = '{{ csrf_token() }}';
		form.appendChild(token);
		document.body.appendChild(form);
		form.submit();
	}
</script>
@endsection
<x-admin-layout>
    <x-admin.table :model="$model" search="Search In Complaints" :form-url="route('admin.complaints.deleteMulti')">
        <thead>
        <tr class="text-start text-muted fw-bold fs-7 gs-0">
            <th class="w-10px pe-2" data-orderable="false">
                <div class="form-check form-check-sm form-check-custom form-check-solid me-3">
                    <input class="form-check-input" type="checkbox" data-kt-check="true"
                           data-kt-check-target="#dataTable .form-check-input" value="1"/>
                </div>
            </th>
            <th class="min-w-150px">{{__('Details')}}</th>
            <th class="min-w-100px">{{__('Branch')}}</th>
            <th class="min-w-100px">{{__('Status')}}</th>
            <th class="min-w-100px">{{__('Resolved At')}}</th>
            <th class="min-w-100px">{{__('Created At')}}</th>
            <th class="min-w-50px text-end rounded-end"></th>
        </thead>
        <tbody class="text-gray-600 fw-semibold">
        @foreach($model as $complaint)
            <tr>
                <td>
                    <div class="form-check form-check-sm form-check-custom form-check-solid">
                        <input class="form-check-input" type="checkbox" name="ids[]" value="{{$complaint->id}}"/>
                    </div>
                </td>
                <td>
                    <div class="d-flex flex-column">
                        <span class="text-gray-800 mb-1">
                            {{$complaint->name}} @if($complaint->mobile) - <a class="text-hover-primary text-gray-500" target="_blank" href="tel:{{$complaint->mobile}}">{{$complaint->mobile}}</a> @endif
                        </span>
                    </div>
                </td>
                <td>{{$complaint->branch?->name}}</td>
                <td>
                    <span class="badge badge-light-{{$complaint->status == 'resolved' ? 'success' : 'warning'}} fs-7 fw-bold">
                        {{ __($complaint->status) }}
                    </span>
                </td>
                <td>
                    {{$complaint->resolved_at}}
                </td>
                <td>
                    {{$complaint->created_at->diffForHumans() }}
                </td>
                <td class="text-end">
                    <div class="d-flex justify-content-end align-items-center">
                        <button type="button" class="btn btn-sm btn-light-primary me-2" data-bs-toggle="modal" data-bs-target="#complaintModal{{ $complaint->id }}">
                            <i class="bi bi-eye"></i> {{ __('View Details') }}
                        </button>
                        @if(!empty($complaint->ip_address) && !$complaint->blocked)
                            <button type="button" class="btn btn-sm btn-danger me-2" onclick="blockIp('{{ $complaint->ip_address }}')">
                                <i class="bi bi-lock"></i> {{ __('Block IP') }}
                            </button>
                        @elseif($complaint->blocked)
                            <span class="badge badge-light-danger fs-7 fw-bold me-2">{{ __('Blocked') }}</span>
                        @endif
                        @if($complaint->status === 'pending')
                            <button type="button" class="btn btn-sm btn-success" onclick="resolveComplaint('{{ $complaint->id }}')">
                                <i class="bi bi-check2-circle"></i> {{ __('Resolve') }}
                            </button>
                        @endif
                    </div>
                </td>
            </tr>

            <!-- Complaint Details Modal -->
            <div class="modal fade" id="complaintModal{{ $complaint->id }}" tabindex="-1" aria-labelledby="complaintModalLabel{{ $complaint->id }}" aria-hidden="true">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="complaintModalLabel{{ $complaint->id }}">{{ __('Complaint Details') }}</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <strong>{{ __('Name') }}:</strong>
                                    <p>{{ $complaint->name }}</p>
                                </div>
                                <div class="col-md-6">
                                    <strong>{{ __('Mobile') }}:</strong>
                                    <p><a href="tel:{{ $complaint->mobile }}" target="_blank">{{ $complaint->mobile ?? '-' }}</a></p>
                                </div>
                            </div>
                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <strong>{{ __('Branch') }}:</strong>
                                    <p>{{ $complaint->branch?->name ?? 'N/A' }}</p>
                                </div>
                                <div class="col-md-6">
                                    <strong>{{ __('Status') }}:</strong>
                                    <p><span class="badge badge-light-{{ $complaint->status == 'resolved' ? 'success' : 'warning' }}">{{ ucfirst($complaint->status) }}</span></p>
                                </div>
                            </div>
                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <strong>{{ __('IP Address') }}:</strong>
                                    <p><a href="https://whatismyipaddress.com/ip/{{ $complaint->ip_address }}" target="_blank">{{ $complaint->ip_address }}</a></p>
                                </div>
                                <div class="col-md-6">
                                    <strong>{{ __('Blocked') }}:</strong>
                                    <p><span class="badge badge-light-{{ $complaint->blocked ? 'danger' : 'success' }}">{{ $complaint->blocked ? __('Yes') : __('No') }}</span></p>
                                </div>
                            </div>
                            <div class="mb-3">
                                <strong>{{ __('Description') }}:</strong>
                                <div class="bg-light p-3 rounded" style="max-height: 300px; overflow-y: auto;">
                                    {{ $complaint->description }}
                                </div>
                            </div>
                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <strong>{{ __('Created At') }}:</strong>
                                    <p>{{ $complaint->created_at->format('Y-m-d H:i:s') }}</p>
                                </div>
                                <div class="col-md-6">
                                    <strong>{{ __('Resolved At') }}:</strong>
                                    <p>{{ $complaint->resolved_at ? $complaint->resolved_at->format('Y-m-d H:i:s') : '-' }}</p>
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">{{ __('Close') }}</button>
                            @if(!empty($complaint->ip_address) && !$complaint->blocked)
                                <button type="button" class="btn btn-danger me-2" onclick="blockIp('{{ $complaint->ip_address }}')">
                                    <i class="bi bi-lock"></i> {{ __('Block IP') }}
                                </button>
                            @endif
                            @if($complaint->status === 'pending')
                                <button type="button" class="btn btn-success" onclick="resolveComplaint('{{ $complaint->id }}')">
                                    <i class="bi bi-check2-circle"></i> {{ __('Resolve') }}
                                </button>
                            @endif
                        </div>
                    </div>
                </div>
            </div>
        @endforeach
        </tbody>
    </x-admin.table>
</x-admin-layout>


