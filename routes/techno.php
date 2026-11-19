<?php

use App\Http\Controllers\Technos\ListTechnoController;
use Illuminate\Support\Facades\Route;


Route::prefix('/technos')
    ->middleware('auth')
    ->as('technos.')
    ->group(function() {

   Route::get('', ListTechnoController::class)->name('index');
  
});