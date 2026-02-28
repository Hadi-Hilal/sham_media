@if(isset($modal) && $modal)
@php
    $langs = config('translatable.locales', ['en']);
@endphp
<!-- Edit Category Modal -->
<div class="modal fade" id="editCategoryModal{{$shop_category->id}}" tabindex="-1" aria-labelledby="editCategoryModalLabel{{$shop_category->id}}" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-content">
            <form action="{{ route('admin.shop_categories.update', $shop_category->id) }}" method="POST">
                @csrf
                @method('PUT')
                <div class="modal-header">
                    <h5 class="modal-title" id="editCategoryModalLabel{{$shop_category->id}}">{{ __('Edit Category') }}</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    @foreach($langs as $lang)
                        <div class="mb-3">
                            <label for="name_{{$lang}}" class="form-label">{{ __('Name') }} ({{ strtoupper($lang) }})</label>
                            <input type="text" class="form-control" name="name[{{$lang}}]" value="{{ $shop_category->getTranslation('name', $lang, false) }}" required>
                        </div>
                    @endforeach
                    <div class="mb-3">
                        <label for="slug" class="form-label">{{ __('Slug') }}</label>
                        <input type="text" class="form-control" name="slug" value="{{$shop_category->slug}}" required readonly>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">{{ __('Close') }}</button>
                    <button type="submit" class="btn btn-primary">{{ __('Save Changes') }}</button>
                </div>
            </form>
        </div>
    </div>
</div>
@endif 











