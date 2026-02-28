<?php

namespace Modules\Team\Repositories;

use Exception;
use Illuminate\Support\Collection;
use Log;
use Modules\Core\Traits\ExceptionHandlerTrait;
use Modules\Core\Traits\FileTrait;
use Modules\Team\Models\Team;

class TeamRepository
{
    use ExceptionHandlerTrait, FileTrait;

    private string $avatarUploadPath = 'teams';

    public function all(array $columns = ['*']): Collection
    {
        return Team::all($columns);
    }

    public function find($id): ?Team
    {
        return Team::find($id);
    }

    public function store(array $data): mixed
    {
        return $this->execute(function () use ($data) {
            $teamData = $this->prepareTeamData($data);
            Team::create($teamData);
            session()->flushMessage(true);
        });
    }

    private function prepareTeamData(array $data, ?string $existingImage = null): array
    {
        $path = $this->handleImageUpload($data, $existingImage);
        $transName = [app()->getLocale() => $data['name']];
        $transPosition = [app()->getLocale() => $data['position']];

        foreach (otherLangs() as $lang) {
            try {
                $transName[$lang] = autoGoogleTranslator($lang, $data['name'] ?? '');
                $transPosition[$lang] = autoGoogleTranslator($lang, $data['position'] ?? '');
            } catch (Exception $e) {
                Log::error($e->getMessage());
            }
        }

        return array_merge($data, [
            'avatar' => $path,
            'name' => $transName,
            'position' => $transPosition,
        ]);
    }

    /**
     * Prepare team data for update without auto translation.
     * Only the current locale is updated; other locales are preserved.
     */
    private function prepareTeamUpdateData(array $data, Team $team): array
    {
        $path = $this->handleImageUpload($data, $team->avatar);

        $locale = app()->getLocale();

        $transName = $team->getTranslations('name');
        $transPosition = $team->getTranslations('position');

        $transName[$locale] = $data['name'] ?? ($transName[$locale] ?? '');
        $transPosition[$locale] = $data['position'] ?? ($transPosition[$locale] ?? '');

        return array_merge($data, [
            'avatar' => $path,
            'name' => $transName,
            'position' => $transPosition,
        ]);
    }

    private function handleImageUpload(array $data, ?string $existingImage = null): ?string
    {
        return $data['avatar']
            ? $this->upload($data['avatar'], $this->avatarUploadPath, null, $existingImage)
            : $existingImage;
    }

    public function update(array $data, Team $team): mixed
    {
        return $this->execute(function () use ($data, $team) {
            $teamData = $this->prepareTeamUpdateData($data, $team);
            $team->update($teamData);
            session()->flushMessage(true);

            return true;
        });
    }

    public function deleteMulti(array $ids): ?bool
    {
        return $this->execute(function () use ($ids) {
            $images = Team::whereIn('id', $ids)->pluck('avatar')->filter()->toArray();
            Team::destroy($ids);
            $this->deleteFile($images);
            session()->flushMessage(true);

            return true;
        });
    }
}
