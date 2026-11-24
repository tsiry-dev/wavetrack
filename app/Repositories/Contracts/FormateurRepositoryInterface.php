<?php

namespace App\Repositories\Contracts;

use App\DTOs\Formateurs\CreateFormateurDto;
use App\Models\User;

interface FormateurRepositoryInterface
{
    public function sendInvitation(string $email): string;
    public function create(CreateFormateurDto $data): User;
    public function invalidateInvitation(string $token): void;
   
}
