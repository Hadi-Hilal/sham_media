<?php

namespace Modules\Project\Repositories\Project;

use Illuminate\Pagination\LengthAwarePaginator;
use Modules\Project\Models\Project;

interface ProjectRepository
{
    public function all(array $columns = ['*']): LengthAwarePaginator;

    public function find(int $id, array $columns = ['*']): ?Project;

    public function store(array $data): mixed;

    public function update(array $data, Project $project): mixed;

    public function deleteMulti(array $ids): ?bool;
}
