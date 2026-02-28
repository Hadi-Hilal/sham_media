<?php

namespace Modules\Project\Repositories\Project;

use Config;
use Exception;
use Illuminate\Pagination\LengthAwarePaginator;
use Log;
use Modules\Core\Traits\ExceptionHandlerTrait;
use Modules\Core\Traits\FileTrait;
use Modules\Project\Models\Project;

class ProjectModelRepository implements ProjectRepository
{
    use ExceptionHandlerTrait, FileTrait;

    private string $projectUploadPath = 'projects';

    private string $projectSlidesUploadPath = 'projects/slides';

    public function all(array $columns = ['*']): LengthAwarePaginator
    {
        return Project::with(['service', 'client'])
            ->select($columns)
            ->latest()
            ->paginate(Config::get('core.page_size', 10));
    }

    public function find(int $id, array $columns = ['*']): ?Project
    {
        return Project::find($id, $columns);
    }

    public function store(array $data): mixed
    {
        return $this->execute(function () use ($data) {
            $projectData = $this->prepareProjectData($data);
            Project::create($projectData);
            cache()->forget('projects');
            session()->flushMessage(true);
        });
    }

    public function update(array $data, Project $project): mixed
    {
        return $this->execute(function () use ($data, $project) {
            $projectData = $this->prepareProjectUpdateData($data, $project);
            $project->update($projectData);
            cache()->forget('projects');
            session()->flushMessage(true);

            return true;
        });
    }

    public function deleteMulti(array $ids): ?bool
    {
        return $this->execute(function () use ($ids) {
            $projects = Project::whereIn('id', $ids)->get(['image', 'slides']);
            Project::destroy($ids);

            $images = $projects->pluck('image')->filter()->toArray();
            foreach ($images as $image) {
                $this->deleteFile($image);
            }

            $slides = $projects->pluck('slides')->filter()->flatten()->toArray();
            $this->deleteSlides($slides);

            cache()->forget('projects');
            session()->flushMessage(true);

            return true;
        });
    }

    private function prepareProjectData(array $data, ?string $existingImage = null): array
    {
        $path = $this->handleImageUpload($data, $existingImage);
        $slides = $this->handleSlidesUpload($data);
        $keywords = $this->parseKeywords($data['keywords'] ?? null);

        $transTitle = [app()->getLocale() => $data['title']];
        $transDesc = [app()->getLocale() => ($data['description'] ?? '')];
        $transKeywords = [app()->getLocale() => $keywords];
        $transContent = [app()->getLocale() => $data['content']];

        foreach (otherLangs() as $lang) {
            try {
                $transTitle[$lang] = autoGoogleTranslator($lang, $data['title'] ?? '');
                $transDesc[$lang] = autoGoogleTranslator($lang, $data['description'] ?? '');
                $transKeywords[$lang] = autoGoogleTranslator($lang, $keywords ?? '');
                $transContent[$lang] = autoGoogleTranslator($lang, $data['content'] ?? '');
            } catch (Exception $exception) {
                Log::error($exception->getMessage());
            }
        }

        return array_merge($data, [
            'image' => $path,
            'slides' => $slides,
            'title' => $transTitle,
            'description' => $transDesc,
            'content' => $transContent,
            'keywords' => $transKeywords,
            'featured' => (int) $data['featured'],
        ]);
    }

    /**
     * Prepare project data for update without auto translation.
     * Only the current locale is updated; other locales are preserved.
     */
    private function prepareProjectUpdateData(array $data, Project $project): array
    {
        $path = $this->handleImageUpload($data, $project->image, true);
        $slides = $this->handleSlidesUpload($data, $project->slides ?? []);
        $keywords = $this->parseKeywords($data['keywords'] ?? null);

        $locale = app()->getLocale();
        $transTitle = $project->getTranslations('title');
        $transDesc = $project->getTranslations('description');
        $transKeywords = $project->getTranslations('keywords');
        $transContent = $project->getTranslations('content');

        $transTitle[$locale] = $data['title'] ?? ($transTitle[$locale] ?? '');
        $transDesc[$locale] = $data['description'] ?? ($transDesc[$locale] ?? '');
        $transKeywords[$locale] = $keywords ?? ($transKeywords[$locale] ?? '');
        $transContent[$locale] = $data['content'] ?? ($transContent[$locale] ?? '');

        return array_merge($data, [
            'image' => $path,
            'slides' => $slides,
            'title' => $transTitle,
            'description' => $transDesc,
            'content' => $transContent,
            'keywords' => $transKeywords,
            'featured' => (int) $data['featured'],
        ]);
    }

    private function handleImageUpload(array $data, ?string $existingImage = null, bool $forceUniqueName = false): ?string
    {
        return $data['image']
            ? $this->upload(
                $data['image'],
                $this->projectUploadPath,
                $forceUniqueName ? null : ($data['slug'] ?? null),
                $existingImage
            )
            : $existingImage;
    }

    private function handleSlidesUpload(array $data, ?array $existingSlides = null): ?array
    {
        if (empty($data['slides'])) {
            return $existingSlides;
        }

        if (! empty($existingSlides)) {
            $this->deleteSlides($existingSlides);
        }

        $slides = [];
        foreach ($data['slides'] as $slide) {
            $slides[] = $this->upload($slide, $this->projectSlidesUploadPath);
        }

        return array_values(array_filter($slides));
    }

    private function deleteSlides(array $slides): void
    {
        foreach ($slides as $slide) {
            $this->deleteFile($slide);
        }
    }

    private function parseKeywords(?string $keywordsInput): string
    {
        if (! $keywordsInput) {
            return '';
        }
        $decoded = json_decode($keywordsInput, true);

        return $decoded ? implode(', ', array_column($decoded, 'value')) : '';
    }
}
