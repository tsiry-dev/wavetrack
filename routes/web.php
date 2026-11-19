<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard/dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/wave.php';
require __DIR__.'/category.php';
require __DIR__.'/presentation.php';
require __DIR__.'/techno.php';
