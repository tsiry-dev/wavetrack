<?php

namespace App\Services;

use App\DTOs\Categories\ListCategoryData;
use App\Repositories\Contracts\CategoryRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

final class CategoryService
{
    /**
     * Create a new class instance.
     */
    public function __construct(
        private readonly CategoryRepositoryInterface $categoryInterface
    ){}

    public function paginate(ListCategoryData $filters): LengthAwarePaginator
    {
        return $this->categoryInterface->paginate($filters);
    }

    public function findAll(): Collection
    {
        return $this->categoryInterface->findAll();
    }
}
