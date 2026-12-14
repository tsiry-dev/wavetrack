<?php

namespace App\Repositories\Eloquent;

use App\DTOs\Categories\ListCategoryData;
use App\Models\Category;
use App\Repositories\Contracts\CategoryRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Override;

class CategoryRepository implements CategoryRepositoryInterface
{
    #[Override]
    public function paginate(ListCategoryData $filters): LengthAwarePaginator
    {
        return Category::query()
               ->when($filters->search, fn (Builder $query, string $search) => $query->where('name', 'like', "%{$search}%"))
               ->latest('created_at')
               ->paginate($filters->perPage)
               ->withQueryString();
    }

    #[Override]
    public function findAll(): Collection
    {
        return Category::latest()->get();
    }
   
}
