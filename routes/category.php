<?php

use App\Http\Controllers\Category\ListCategoryController;
use Illuminate\Support\Facades\Route;


Route::prefix('/categories')
    ->middleware(['auth', 'role:admin'])
    ->as('categories.')
    ->group(function() {


    Route::get('', ListCategoryController::class)->name('index');

  
});