<?php

namespace App\Http\Controllers\Category;

use App\DTOs\Categories\ListCategoryData;
use App\Http\Controllers\Controller;
use App\Http\Requests\Categories\ListCategoryRequest;
use App\Services\CategoryService;
use Inertia\Inertia;

class ListCategoryController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(ListCategoryRequest $request, CategoryService $categoryService)
    {

        $categories = $categoryService->paginate(ListCategoryData::fromRequest($request));

        return Inertia::render('categories/category-list', [
            'categories' => $categories,
            'search' => $request->search,
        ]);
    }
}
