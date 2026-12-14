<?php

namespace App\Repositories\Eloquent;

use App\DTOs\Categories\ListCategoryData;
use App\DTOs\Formateurs\CreateFormateurDto;
use App\Models\Category;
use App\Models\User;
use App\Repositories\Contracts\FormateurRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;
use Override;

class FormateurRepository implements FormateurRepositoryInterface
{

    #[Override]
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

    #[Override]
    public function invalidateInvitation(string $token): void
    {
        Cache::forget(
            'formateur_invitation:' . hash('sha256', $token)
        );
    }

    #[Override]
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

    #[Override]
    public function findAll(?string $search = null): LengthAwarePaginator
    {
        return User::role('formateur')
            ->select(['id', 'firstname', 'lastname', 'email', 'phone', 'created_at'])
            ->when($search, function ($query, $search) {
                $query->where(function ($query) use ($search) {
                    $query->where('firstname', 'like', "%{$search}%")
                        ->orWhere('lastname', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('phone', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->paginate(9)
            ->withQueryString();
    }

    #[Override]
    public function delete(int $id): bool
    {
        $formateur = User::role('formateur')
            ->findOrFail($id);

        return $formateur->delete();
    }

   
}
