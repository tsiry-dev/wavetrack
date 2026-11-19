<?php

namespace App\Repositories\Contracts;

use App\DTOs\Categories\ListCategoryData;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface CategoryRepositoryInterface
{
    public function paginate(ListCategoryData $filters): LengthAwarePaginator;
}
