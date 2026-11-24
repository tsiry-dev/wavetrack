<?php

use App\Http\Controllers\RolePermissions\ListRoleController;
use App\Http\Controllers\RolePermissions\StoreRoleController;
use Illuminate\Support\Facades\Route;


Route::prefix('/roles')
    ->middleware(['auth', 'role:admin'])
    ->as('role.')
    ->group(function() {

   Route::get('', ListRoleController::class)->name('index');
   Route::post('', StoreRoleController::class)->name('store');
  
});