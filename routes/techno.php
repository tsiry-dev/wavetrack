<?php

use App\Http\Controllers\Technos\CreateTechnoController;
use App\Http\Controllers\Technos\DeleteTechnoController;
use App\Http\Controllers\Technos\ListTechnoController;
use App\Http\Controllers\Technos\UpdateTechnoController;
use Illuminate\Support\Facades\Route;


Route::prefix('/technos')
    ->middleware('auth')
    ->as('technos.')
    ->group(function() {

   Route::get('', ListTechnoController::class)->name('index');
   Route::post('', CreateTechnoController::class)->name('create');
   Route::put('/{techno}', UpdateTechnoController::class)->name('update');
   Route::delete('/{techno}', DeleteTechnoController::class)->name('delete');
  
});