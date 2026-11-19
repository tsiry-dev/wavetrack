<?php

use App\Http\Controllers\Waves\ListWaveController;
use Illuminate\Support\Facades\Route;


Route::prefix('/waves')
    ->middleware('auth')
    ->as('waves.')
    ->group(function() {

   Route::get('', ListWaveController::class)->name('index');
  
});