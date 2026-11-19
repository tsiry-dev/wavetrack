<?php

namespace App\DTOs\Categories;

use App\Http\Requests\Categories\ListCategoryRequest;

final readonly class ListCategoryData
{
    public function __construct(
        public ?string $search = null,
        public int $perPage = 9,
    ) {}

    public static function fromRequest(ListCategoryRequest $request): self
    {
        $validated = $request->validated();

        return new self(
            search: $validated['search'] ?? null,
        );
    }
}