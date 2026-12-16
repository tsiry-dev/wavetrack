<?php

use App\Http\Controllers\PageTestController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard/dashboard')->name('dashboard');
});


Route::get('/page-test', [PageTestController::class, 'pageTest'])->name('page.test');


require __DIR__.'/settings.php';
require __DIR__.'/wave.php';
require __DIR__.'/formateur.php';
require __DIR__.'/category.php';
require __DIR__.'/presentation.php';
require __DIR__.'/techno.php';
require __DIR__.'/role_permission.php';
require __DIR__.'/student.php';
require __DIR__.'/attendance.php';


Route::get('/debug-upload', function () {
    return response()->json([
        'php_ini' => php_ini_loaded_file(),
        'upload_max_filesize' => ini_get('upload_max_filesize'),
        'post_max_size' => ini_get('post_max_size'),
        'memory_limit' => ini_get('memory_limit'),
    ]);
});