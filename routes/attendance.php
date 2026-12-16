<?php

use App\Http\Controllers\Attendances\DeleteAttendanceController;
use App\Http\Controllers\Attendances\StoreAttendanceController;
use Illuminate\Support\Facades\Route;

Route::prefix('/attendances')
    ->middleware(['auth', 'role:admin|formateur'])
    ->as('attendances.')
    ->group(function() {


    Route::post('', StoreAttendanceController::class)->name('store');
    Route::delete('/{id}', DeleteAttendanceController::class)->name('delete');

  
});