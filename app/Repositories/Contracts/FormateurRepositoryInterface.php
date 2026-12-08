<?php

namespace App\Repositories\Contracts;

use App\DTOs\Formateurs\CreateFormateurDto;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface FormateurRepositoryInterface
{
    public function sendInvitation(string $email): string;
    public function create(CreateFormateurDto $data): User;
    public function invalidateInvitation(string $token): void;
    public function findAll(?string $search = null): LengthAwarePaginator;
    public function delete(int $id): bool;

   
}
