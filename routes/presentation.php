<?php

use App\Http\Controllers\Presentations\ListPresentationController;
use Illuminate\Support\Facades\Route;


Route::prefix('/presentation')
    ->middleware('auth')
    ->as('presentations.')
    ->group(function() {

   Route::get('', ListPresentationController::class)->name('index');
  
});