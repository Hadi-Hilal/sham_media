<?php

namespace Modules\Slides\Repositories\Slide;

use Config;
use Exception;
use Illuminate\Pagination\LengthAwarePaginator;
use Log;
use Modules\Core\Traits\ExceptionHandlerTrait;
use Modules\Core\Traits\FileTrait;
use Modules\Slides\Models\Slide;

class SlideModelRepository implements SlideRepository
{
    use ExceptionHandlerTrait, FileTrait;

    private string $uploadPath = 'slides';

    public function all(array $columns = ['*']): LengthAwarePaginator
    {
        return Slide::select($columns)
            ->orderBy('rank')
            ->latest()
            ->paginate(Config::get('core.page_size', 10));
    }

    public function find(int $id, array $columns = ['*']): ?Slide
    {
        return Slide::find($id, $columns);
    }

    public function store(array $data): mixed
    {
        return $this->execute(function () use ($data) {
            $slideData = $this->prepareSlideData($data);
            Slide::create($slideData);
            cache()->forget('slides_home');
            session()->flushMessage(true);
        });
    }

    private function prepareSlideData(array $data, ?string $existingImage = null): array
    {
        $path = $this->handleImageUpload($data, $existingImage);

        $locale = app()->getLocale();
        $cleanData = $data;

        $transTitle = null;
        $transText = null;
        $transBtnText = null;

        // Only build translations when a non-empty value is provided.
        if (! empty(trim((string) ($data['title'] ?? '')))) {
            $transTitle = [$locale => $data['title']];
            foreach (otherLangs() as $lang) {
                try {
                    $transTitle[$lang] = autoGoogleTranslator($lang, $data['title']);
                } catch (Exception $e) {
                    Log::error($e->getMessage());
                }
            }
        } else {
            // If no title was provided, don't persist an empty string
            unset($cleanData['title']);
        }

        if (! empty(trim((string) ($data['text'] ?? '')))) {
            $transText = [$locale => $data['text']];
            foreach (otherLangs() as $lang) {
                try {
                    $transText[$lang] = autoGoogleTranslator($lang, $data['text']);
                } catch (Exception $e) {
                    Log::error($e->getMessage());
                }
            }
        } else {
            unset($cleanData['text']);
        }

        if (! empty(trim((string) ($data['btn_text'] ?? '')))) {
            $transBtnText = [$locale => $data['btn_text']];
            foreach (otherLangs() as $lang) {
                try {
                    $transBtnText[$lang] = autoGoogleTranslator($lang, $data['btn_text']);
                } catch (Exception $e) {
                    Log::error($e->getMessage());
                }
            }
        } else {
            unset($cleanData['btn_text']);
        }

        $payload = array_merge($cleanData, [
            'image' => $path,
        ]);

        if ($transTitle !== null) {
            $payload['title'] = $transTitle;
        }

        if ($transText !== null) {
            $payload['text'] = $transText;
        }

        if ($transBtnText !== null) {
            $payload['btn_text'] = $transBtnText;
        }

        return $payload;
    }

    /**
     * Prepare slide data for update without auto translation.
     * Only the current locale is updated; other locales are preserved.
     */
    private function prepareSlideUpdateData(array $data, Slide $slide): array
    {
        $path = $this->handleImageUpload($data, $slide->image);

        $locale = app()->getLocale();
        $cleanData = $data;

        $transTitle = $slide->getTranslations('title');
        $transText = $slide->getTranslations('text');
        $transBtnText = $slide->getTranslations('btn_text');

        // If a non-empty value is provided, update that locale; otherwise keep existing.
        if (! empty(trim((string) ($data['title'] ?? '')))) {
            $transTitle[$locale] = $data['title'];
        } else {
            unset($cleanData['title']);
        }

        if (! empty(trim((string) ($data['text'] ?? '')))) {
            $transText[$locale] = $data['text'];
        } else {
            unset($cleanData['text']);
        }

        if (! empty(trim((string) ($data['btn_text'] ?? '')))) {
            $transBtnText[$locale] = $data['btn_text'];
        } else {
            unset($cleanData['btn_text']);
        }

        $payload = array_merge($cleanData, [
            'image' => $path,
        ]);

        // Only include translation fields when we actually modified them,
        // so we don't overwrite with empty arrays.
        if (array_key_exists($locale, $transTitle)) {
            $payload['title'] = $transTitle;
        }

        if (array_key_exists($locale, $transText)) {
            $payload['text'] = $transText;
        }

        if (array_key_exists($locale, $transBtnText)) {
            $payload['btn_text'] = $transBtnText;
        }

        return $payload;
    }

    private function handleImageUpload(array $data, ?string $existingImage = null): ?string
    {
        return $data['image']
            ? $this->upload($data['image'], $this->uploadPath, null, $existingImage)
            : $existingImage;
    }

    public function update(array $data, Slide $slide): mixed
    {
        return $this->execute(function () use ($data, $slide) {
            $slideData = $this->prepareSlideUpdateData($data, $slide);
            $slide->update($slideData);
            cache()->forget('slides_home');
            session()->flushMessage(true);

            return true;
        });
    }

    public function deleteMulti(array $ids): ?bool
    {
        return $this->execute(function () use ($ids) {
            $images = Slide::whereIn('id', $ids)->pluck('image')->filter()->toArray();
            Slide::destroy($ids);
            $this->deleteFile($images);
            session()->flushMessage(true);

            return true;
        });
    }
}
