<?php

namespace App\Repositories\Eloquent;

use App\DTOs\Categories\ListCategoryData;
use App\DTOs\Formateurs\CreateFormateurDto;
use App\Models\Category;
use App\Models\User;
use App\Repositories\Contracts\FormateurRepositoryInterface;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;

class FormateurRepository implements FormateurRepositoryInterface
{
    public function sendInvitation(string $email): string
    {
        $token = Str::random(64);

        Cache::put(
            'formateur_invitation:' . hash('sha256', $token),
            ['email' => $email],
            now()->addMinutes(30)
        );

        return $token;
    }

    public function invalidateInvitation(string $token): void
    {
        Cache::forget(
            'formateur_invitation:' . hash('sha256', $token)
        );
    }

    public function create(CreateFormateurDto $data): User
    {
        
        $formateur = User::create([
            ...$data->toArray(),
            'email_verified_at' => now(),
            'remember_token' => Str::random(10),
        ]);

        // Attribution du rôle avec Spatie Laravel Permission
        $formateur->assignRole('formateur');

        return $formateur;
    }
   
}
