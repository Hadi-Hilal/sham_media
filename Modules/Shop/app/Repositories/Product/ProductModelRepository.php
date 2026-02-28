<?php

namespace Modules\Shop\Repositories\Product;

use Config;
use Exception;
use Illuminate\Pagination\LengthAwarePaginator;
use Log;
use Modules\Core\Traits\ExceptionHandlerTrait;
use Modules\Core\Traits\FileTrait;
use Modules\Shop\Models\Product;

class ProductModelRepository implements ProductRepository
{
    use ExceptionHandlerTrait, FileTrait;

    private string $uploadPath = 'products';

    public function all(array $columns = ['*']): LengthAwarePaginator
    {
        return Product::select($columns)
            ->latest()
            ->paginate(Config::get('core.page_size', 10));
    }

    public function find(int $id, array $columns = ['*']): ?Product
    {
        return Product::find($id, $columns);
    }

    public function store(array $data): mixed
    {
        return $this->execute(function () use ($data) {
            $productData = $this->prepareProductData($data);
            Product::create($productData);
            session()->flushMessage(true);
        });
    }

    private function prepareProductData(array $data, ?string $existingImage = null): array
    {
        $path = $this->handleImageUpload($data, $existingImage);
        $keywords = $this->parseKeywords($data['keywords'] ?? '');

        $transTitle = [app()->getLocale() => $data['title']];
        $transDesc = [app()->getLocale() => $data['description'] ?? ''];
        $transKeywords = [app()->getLocale() => $keywords];
        $transContent = [app()->getLocale() => $data['content'] ?? ''];
        foreach (otherLangs() as $lang) {
            try {
                $transTitle[$lang] = autoGoogleTranslator($lang, $data['title'] ?? '');
                $transDesc[$lang] = autoGoogleTranslator($lang, $data['description'] ?? '');
                $transKeywords[$lang] = autoGoogleTranslator($lang, $keywords ?? '');
                $transContent[$lang] = autoGoogleTranslator($lang, $data['content'] ?? '');
            } catch (Exception $e) {
                Log::error($e->getMessage());
            }
        }

        return array_merge($data, [
            'image' => $path,
            'title' => $transTitle,
            'description' => $transDesc,
            'content' => $transContent,
            'keywords' => $transKeywords,
            'status' => $data['status'],
            'featured' => (int) ($data['featured'] ?? false),
        ]);
    }

    /**
     * Prepare product data for update without auto translation.
     * Only the current locale is updated; other locales are preserved.
     */
    private function prepareProductUpdateData(array $data, Product $product): array
    {
        $path = $this->handleImageUpload($data, $product->image);
        $keywords = $this->parseKeywords($data['keywords'] ?? '');

        $locale = app()->getLocale();

        $transTitle = $product->getTranslations('title');
        $transDesc = $product->getTranslations('description');
        $transKeywords = $product->getTranslations('keywords');
        $transContent = $product->getTranslations('content');

        $transTitle[$locale] = $data['title'] ?? ($transTitle[$locale] ?? '');
        $transDesc[$locale] = $data['description'] ?? ($transDesc[$locale] ?? '');
        $transKeywords[$locale] = $keywords ?? ($transKeywords[$locale] ?? '');
        $transContent[$locale] = $data['content'] ?? ($transContent[$locale] ?? '');

        return array_merge($data, [
            'image' => $path,
            'title' => $transTitle,
            'description' => $transDesc,
            'content' => $transContent,
            'keywords' => $transKeywords,
            'status' => $data['status'],
            'featured' => (int) ($data['featured'] ?? $product->featured),
        ]);
    }

    private function handleImageUpload(array $data, ?string $existingImage = null): ?string
    {
        return $data['image']
            ? $this->upload($data['image'], $this->uploadPath, $data['slug'], $existingImage)
            : $existingImage;
    }

    private function parseKeywords(?string $keywordsInput): string
    {
        if (! $keywordsInput) {
            return '';
        }
        $decoded = json_decode($keywordsInput, true);

        return $decoded ? implode(', ', array_column($decoded, 'value')) : '';
    }

    public function update(array $data, Product $product): mixed
    {
        return $this->execute(function () use ($data, $product) {
            $productData = $this->prepareProductUpdateData($data, $product);
            $product->update($productData);
            session()->flushMessage(true);

            return true;
        });
    }

    public function deleteMulti(array $ids): ?bool
    {
        return $this->execute(function () use ($ids) {
            $images = Product::whereIn('id', $ids)->pluck('image')->filter()->toArray();
            Product::destroy($ids);
            foreach ($images as $image) {
                $this->deleteFile($image);
            }
            session()->flushMessage(true);

            return true;
        });
    }
}
