<?php

use App\Http\Controllers\Waves\ListWaveController;
use App\Http\Controllers\Waves\ShowWaveController;
use App\Http\Controllers\Waves\StoreWaveController;
use Illuminate\Support\Facades\Route;


Route::prefix('/waves')
    // ->middleware(['auth', 'role:admin|formateur'])
    ->middleware(['auth'])
    ->as('waves.')
    ->group(function() {

   Route::get('', ListWaveController::class)->name('index');
   Route::get('/{slug}', ShowWaveController::class)->name('show');
   Route::post('', StoreWaveController::class)->name('store');
  
});