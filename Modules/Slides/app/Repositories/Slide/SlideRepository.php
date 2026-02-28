<?php

namespace Modules\Slides\Repositories\Slide;

use Illuminate\Pagination\LengthAwarePaginator;
use Modules\Slides\Models\Slide;

interface SlideRepository
{
    public function all(array $columns = ['*']): LengthAwarePaginator;

    public function find(int $id, array $columns = ['*']): ?Slide;

    public function store(array $data): mixed;

    public function update(array $data, Slide $slide): mixed;

    public function deleteMulti(array $ids): ?bool;
}
