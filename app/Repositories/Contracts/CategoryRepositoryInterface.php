<?php

namespace App\Repositories\Contracts;

use App\DTOs\Categories\ListCategoryData;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

interface CategoryRepositoryInterface
{
    public function paginate(ListCategoryData $filters): LengthAwarePaginator;
    public function findAll(): Collection;
}
