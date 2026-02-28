@section('title', $pricing->title)

@section('toolbar')
    @php
        $breadcrumbItems = [
            ['label' => 'Dashboard', 'url' => route('admin.dashboard.index')],
            ['label' => 'Services Pricing', 'url' => route('admin.services.pricings.index')],
            ['label' => $pricing->title]
        ];
    @endphp
    <x-admin.breadcrumb :pageTitle="$pricing->title" :breadcrumbItems="$breadcrumbItems"/>
    <div class="d-flex align-items-center gap-2 gap-lg-3"></div>
@endsection
@section('js')
    <script>
        document.addEventListener('DOMContentLoaded', function () {
            const container = document.getElementById('pricing-features');
            const addButton = document.getElementById('add-feature');
            const template = document.getElementById('feature-template');

            if (!container || !template) {
                return;
            }

            let index = parseInt(container.dataset.index || '0', 10);

            const addFeature = () => {
                const html = template.innerHTML.replace(/__INDEX__/g, index);
                const wrapper = document.createElement('div');
                wrapper.innerHTML = html.trim();
                container.appendChild(wrapper.firstChild);
                index += 1;
                container.dataset.index = index.toString();
            };

            if (addButton) {
                addButton.addEventListener('click', addFeature);
            }

            container.addEventListener('click', function (event) {
                const target = event.target.closest('[data-remove-feature]');
                if (!target) {
                    return;
                }
                event.preventDefault();
                const row = target.closest('[data-feature-row]');
                if (row) {
                    row.remove();
                }
            });
        });
    </script>
@endsection

<x-admin-layout>
    <x-admin.create-card title="Edit Services Pricing" :formUrl="route('admin.services.pricings.update', $pricing->id)">
        @method('PUT')

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{ __('Service') }} <span class="text-danger">*</span></div>
            </div>
            <div class="col-xl-9 fv-row">
                <select name="service_id" class="form-select form-select-solid" required>
                    <option value="">{{ __('Select Service') }}</option>
                    @foreach($services as $service)
                        <option value="{{ $service->id }}"
                            @selected(old('service_id', $pricing->service_id) == $service->id)>
                            {{ $service->title }}
                        </option>
                    @endforeach
                </select>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">
                    <i class="bi bi-translate text-primary mx-1 "></i>{{ __('Title') }} <span class="text-danger">*</span>
                </div>
            </div>
            <div class="col-xl-9 fv-row">
                <input type="text" class="form-control form-control-solid" name="title"
                       value="{{ old('title', $pricing->title) }}" placeholder="{{ __('Title') }}"/>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">
                    <i class="bi bi-translate text-primary mx-1 "></i>{{ __('Description') }}
                </div>
            </div>
            <div class="col-xl-9 fv-row">
                <textarea name="description" class="form-control form-control-solid" rows="3"
                          placeholder="{{ __('Description') }}">{{ old('description', $pricing->description) }}</textarea>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{ __('Billing Cycle') }} <span class="text-danger">*</span></div>
            </div>
            <div class="col-xl-9 fv-row">
                <select name="billing_cycle" class="form-select form-select-solid" required>
                    <option value="monthly" @selected(old('billing_cycle', $pricing->billing_cycle) === 'monthly')>
                        {{ __('Monthly') }}
                    </option>
                    <option value="yearly" @selected(old('billing_cycle', $pricing->billing_cycle) === 'yearly')>
                        {{ __('Yearly') }}
                    </option>
                </select>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{ __('Price') }} <span class="text-danger">*</span></div>
            </div>
            <div class="col-xl-9 fv-row">
                <input type="number" min="0" step="0.01" class="form-control form-control-solid" name="price"
                       value="{{ old('price', $pricing->price) }}" placeholder="{{ __('Price') }}"/>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{ __('Recommended') }}</div>
            </div>
            <div class="col-xl-9 fv-row">
                <div class="form-check form-switch form-check-custom form-check-solid me-10">
                    <input class="form-check-input h-30px w-50px" type="checkbox" name="is_recommended" value="1"
                           @checked(old('is_recommended', $pricing->is_recommended)) id="pricingRecommendedSwitch"/>
                </div>
            </div>
        </div>

        <div class="row mb-6">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{ __('Features') }}</div>
            </div>
            <div class="col-xl-9 fv-row">
                @php
                    $features = old('features');
                    if (!is_array($features)) {
                        $features = $pricing->features->map(function ($feature) {
                            return [
                                'name' => $feature->name,
                                'is_included' => $feature->is_included,
                            ];
                        })->toArray();
                    }
                    if (count($features) === 0) {
                        $features = [['name' => '', 'is_included' => true]];
                    }
                @endphp

                <div id="pricing-features" data-index="{{ count($features) }}">
                    @foreach($features as $index => $feature)
                        @php
                            $nameValue = $feature['name'] ?? '';
                            if (is_array($nameValue)) {
                                $nameValue = $nameValue[app()->getLocale()] ?? reset($nameValue) ?? '';
                            }
                            $includedValue = $feature['is_included'] ?? true;
                        @endphp
                        <div class="row mb-4 align-items-center" data-feature-row>
                            <div class="col-lg-7">
                                <input type="text" class="form-control form-control-solid"
                                       name="features[{{ $index }}][name]"
                                       value="{{ $nameValue }}"
                                       placeholder="{{ __('Feature name') }}">
                            </div>
                            <div class="col-lg-3">
                                <div class="form-check form-switch form-check-custom form-check-solid">
                                    <input class="form-check-input h-30px w-50px" type="checkbox"
                                           name="features[{{ $index }}][is_included]" value="1"
                                           @checked($includedValue)>
                                </div>
                            </div>
                            <div class="col-lg-2 text-end">
                                <button type="button" class="btn btn-sm btn-light-danger" data-remove-feature>
                                    {{ __('Remove') }}
                                </button>
                            </div>
                        </div>
                    @endforeach
                </div>

                <button type="button" class="btn btn-sm btn-light-primary" id="add-feature">
                    {{ __('Add Feature') }}
                </button>
            </div>
        </div>

        <template id="feature-template">
            <div class="row mb-4 align-items-center" data-feature-row>
                <div class="col-lg-7">
                    <input type="text" class="form-control form-control-solid"
                           name="features[__INDEX__][name]"
                           placeholder="{{ __('Feature name') }}">
                </div>
                <div class="col-lg-3">
                    <div class="form-check form-switch form-check-custom form-check-solid">
                        <input class="form-check-input h-30px w-50px" type="checkbox"
                               name="features[__INDEX__][is_included]" value="1" checked>
                    </div>
                </div>
                <div class="col-lg-2 text-end">
                    <button type="button" class="btn btn-sm btn-light-danger" data-remove-feature>
                        {{ __('Remove') }}
                    </button>
                </div>
            </div>
        </template>
    </x-admin.create-card>
</x-admin-layout>
