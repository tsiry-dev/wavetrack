<?php

use App\Http\Controllers\Students\CreateStudentController;
use App\Http\Controllers\Students\ListStudentController;
use Illuminate\Support\Facades\Route;


Route::prefix('/students')
    // ->middleware(['auth', 'role:admin|formateur'])
    ->middleware(['auth'])
    ->as('students.')
    ->group(function() {

   Route::post('', CreateStudentController::class)->name('store');
   Route::get('', ListStudentController::class)->name('index');
  
});