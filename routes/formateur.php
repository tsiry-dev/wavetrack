<?php

use App\Http\Controllers\Formateurs\CreateFormateurController;
use App\Http\Controllers\Formateurs\DeleteFormateurController;
use App\Http\Controllers\Formateurs\ListFormateurController;
use App\Http\Controllers\Formateurs\RegisterFormateurController;
use App\Http\Controllers\Formateurs\SendFormateurInvitationController;
use App\Http\Controllers\Formateurs\ShowFormateurController;
use Illuminate\Support\Facades\Route;


Route::prefix('/formateurs')
    ->middleware(['auth', 'role:admin'])
    ->as('formateurs.')
    ->group(function() {


    Route::get('', ListFormateurController::class)->name('index');

    Route::post('/invitation', SendFormateurInvitationController::class)
        ->name('invitation');

    Route::delete('/{formateur}', DeleteFormateurController::class)
        ->name('destroy');

    Route::get('/{id}', ShowFormateurController::class)
        ->name('show');
  
});




Route::get('/formateurs/register/{token}', function (string $token) {
    $invitation = \Illuminate\Support\Facades\Cache::get(
        'formateur_invitation:' . hash('sha256', $token)
    );

    abort_unless($invitation, 403, 'Invitation expirée ou invalide.');

    return inertia('auth/formateur-register', [
        'token' => $token,
        'email' => $invitation['email'],
    ]);
})->name('formateurs.register');

Route::post('/formateurs',RegisterFormateurController::class)
    ->name('formateurs.store');