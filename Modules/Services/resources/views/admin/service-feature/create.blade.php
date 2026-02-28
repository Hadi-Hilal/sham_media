@section('title', __('Add New Service Feature'))

@section('toolbar')
    @php
        $breadcrumbItems = [
            ['label' => 'Dashboard', 'url' => route('admin.dashboard.index')],
            ['label' => 'Services', 'url' => route('admin.services.index')],
            ['label' => $service->title, 'url' => route('admin.services.edit', $service->id)],
            ['label' => 'Service Features', 'url' => route('admin.services.features.index', $service->id)],
            ['label' => 'Add New Feature'],
        ];
    @endphp
    <x-admin.breadcrumb :pageTitle="__('Add New Service Feature')" :breadcrumbItems="$breadcrumbItems"/>
    <div class="d-flex align-items-center gap-2 gap-lg-3"></div>
@endsection

<x-admin-layout>
    <x-admin.create-card title="Add New Service Feature" :formUrl="route('admin.services.features.store', $service->id)">

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{__('Icon')}} <span class="text-danger">*</span></div>
            </div>
            <div class="col-xl-9 fv-row">
                <input type="hidden" name="icon" id="selected-icon" value="{{old('icon', 'fas fa-check-circle')}}" required/>
                
                <!-- Icon Preview -->
                <div class="mb-3">
                    <div id="icon-preview" class="text-center p-4 bg-light rounded border">
                        <i class="fas fa-check-circle fa-3x text-primary" id="icon-preview-icon"></i>
                        <p class="mt-2 mb-0 text-muted small" id="icon-preview-text">fas fa-check-circle</p>
                    </div>
                </div>

                <!-- Icon Picker Grid -->
                <div class="icon-picker-container">
                    <div class="mb-2">
                        <input type="text" id="icon-search" class="form-control form-control-solid mb-3" 
                               placeholder="{{__('Search icons...')}}" />
                    </div>
                    <div class="icon-grid" id="icon-grid">
                        @php
                            $icons = [
                                'fas fa-check-circle', 'fas fa-star', 'fas fa-heart', 'fas fa-thumbs-up',
                                'fas fa-lightbulb', 'fas fa-rocket', 'fas fa-gem', 'fas fa-trophy',
                                'fas fa-shield-alt', 'fas fa-cog', 'fas fa-chart-line', 'fas fa-users',
                                'fas fa-mobile-alt', 'fas fa-laptop', 'fas fa-cloud', 'fas fa-lock',
                                'fas fa-unlock', 'fas fa-bolt', 'fas fa-fire', 'fas fa-leaf',
                                'fas fa-globe', 'fas fa-paper-plane', 'fas fa-envelope', 'fas fa-phone',
                                'fas fa-camera', 'fas fa-video', 'fas fa-music', 'fas fa-paint-brush',
                                'fas fa-code', 'fas fa-database', 'fas fa-server', 'fas fa-network-wired',
                                'fas fa-shopping-cart', 'fas fa-credit-card', 'fas fa-wallet', 'fas fa-chart-bar',
                                'fas fa-briefcase', 'fas fa-handshake', 'fas fa-user-tie', 'fas fa-graduation-cap',
                                'fas fa-book', 'fas fa-newspaper', 'fas fa-calendar', 'fas fa-clock',
                                'fas fa-map-marker-alt', 'fas fa-home', 'fas fa-building', 'fas fa-warehouse',
                                'fas fa-truck', 'fas fa-shipping-fast', 'fas fa-box', 'fas fa-archive',
                                'fas fa-tools', 'fas fa-wrench', 'fas fa-screwdriver', 'fas fa-hammer',
                                'fas fa-puzzle-piece', 'fas fa-cube', 'fas fa-cubes', 'fas fa-layer-group',
                                'fas fa-palette', 'fas fa-image', 'fas fa-images', 'fas fa-film',
                                'fas fa-headphones', 'fas fa-microphone', 'fas fa-volume-up', 'fas fa-bell',
                                'fas fa-flag', 'fas fa-flag-checkered', 'fas fa-medal', 'fas fa-award',
                                'fas fa-certificate', 'fas fa-badge', 'fas fa-ribbon', 'fas fa-crown',
                            ];
                        @endphp
                        @foreach($icons as $icon)
                            <div class="icon-item" data-icon="{{$icon}}" title="{{$icon}}">
                                <i class="{{$icon}} fa-2x"></i>
                            </div>
                        @endforeach
                    </div>
                </div>
            </div>
        </div>
        
        <style>
            .icon-picker-container {
                border: 1px solid #e4e6ef;
                border-radius: 8px;
                padding: 15px;
                background: #f9f9f9;
            }
            .icon-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(60px, 1fr));
                gap: 10px;
                max-height: 400px;
                overflow-y: auto;
                padding: 10px;
                background: white;
                border-radius: 6px;
            }
            .icon-item {
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 12px;
                border: 2px solid #e4e6ef;
                border-radius: 8px;
                cursor: pointer;
                transition: all 0.2s ease;
                background: white;
                text-align: center;
            }
            .icon-item:hover {
                border-color: #009ef7;
                background: #f1faff;
                transform: translateY(-2px);
                box-shadow: 0 4px 8px rgba(0, 158, 247, 0.15);
            }
            .icon-item.selected {
                border-color: #009ef7;
                background: #f1faff;
                box-shadow: 0 0 0 3px rgba(0, 158, 247, 0.1);
            }
            .icon-item i {
                color: #5e6278;
            }
            .icon-item:hover i,
            .icon-item.selected i {
                color: #009ef7;
            }
            #icon-preview {
                min-height: 120px;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
            }
        </style>
        
        <script>
            document.addEventListener('DOMContentLoaded', function() {
                const iconInput = document.querySelector('#selected-icon');
                const preview = document.querySelector('#icon-preview-icon');
                const previewText = document.querySelector('#icon-preview-text');
                const iconItems = document.querySelectorAll('.icon-item');
                const searchInput = document.querySelector('#icon-search');
                const iconGrid = document.querySelector('#icon-grid');
                
                // Set initial selected icon
                const initialIcon = iconInput.value || 'fas fa-check-circle';
                iconInput.value = initialIcon;
                preview.className = initialIcon + ' fa-3x text-primary';
                previewText.textContent = initialIcon;
                
                // Select initial icon in grid
                iconItems.forEach(item => {
                    if (item.dataset.icon === initialIcon) {
                        item.classList.add('selected');
                    }
                });
                
                // Handle icon selection
                iconItems.forEach(item => {
                    item.addEventListener('click', function() {
                        const selectedIcon = this.dataset.icon;
                        
                        // Update hidden input
                        iconInput.value = selectedIcon;
                        
                        // Update preview
                        preview.className = selectedIcon + ' fa-3x text-primary';
                        previewText.textContent = selectedIcon;
                        
                        // Update selected state
                        iconItems.forEach(i => i.classList.remove('selected'));
                        this.classList.add('selected');
                    });
                });
                
                // Handle search
                if (searchInput) {
                    searchInput.addEventListener('input', function() {
                        const searchTerm = this.value.toLowerCase();
                        iconItems.forEach(item => {
                            const iconClass = item.dataset.icon.toLowerCase();
                            if (iconClass.includes(searchTerm)) {
                                item.style.display = 'flex';
                            } else {
                                item.style.display = 'none';
                            }
                        });
                    });
                }
            });
        </script>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3"><i class="bi bi-translate text-primary mx-1 "></i>{{__('Title')}}
                    <span class="text-danger">*</span></div>
            </div>
            <div class="col-xl-9 fv-row">
                <input type="text" class="form-control form-control-solid" name="title" value="{{old('title')}}"
                       placeholder="{{__('Title')}}" required/>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3"><i class="bi bi-translate text-primary mx-1 "></i>{{__('Description')}}</div>
            </div>
            <div class="col-xl-9 fv-row">
                <textarea name="description" class="form-control form-control-solid" rows="5"
                          placeholder="{{__('Description')}}">{{old('description')}}</textarea>
            </div>
        </div>

        <div class="row mb-8">
            <div class="col-xl-3">
                <div class="fs-6 fw-bold mt-2 mb-3">{{__('Order')}}</div>
            </div>
            <div class="col-xl-9 fv-row">
                <input type="number" min="0" class="form-control form-control-solid" name="ordering"
                       value="{{ old('ordering', 0) }}" placeholder="{{__('Order')}}"/>
            </div>
        </div>

    </x-admin.create-card>
</x-admin-layout>
