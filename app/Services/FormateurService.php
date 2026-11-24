<?php

namespace App\Services;

use App\DTOs\Formateurs\CreateFormateurDto;
use App\DTOs\Formateurs\SendFormateurInvitationDto;
use App\Mail\Formateurs\FormateurInvitationMail;
use App\Models\User;
use App\Repositories\Contracts\FormateurRepositoryInterface;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;

final class FormateurService
{
    public function __construct(
        private FormateurRepositoryInterface $repository
    ) {}

    public function sendInvitation(SendFormateurInvitationDto $data): void
    {
        $token = $this->repository->sendInvitation($data->email);

        $url = route('formateurs.register', [
            'token' => $token,
        ]);

        Mail::to($data->email)->send(
            new FormateurInvitationMail($url)
        );
    }

    public function create(CreateFormateurDto $dto, string $token): User
    {
        return DB::transaction(function () use ($dto, $token) {
            $trainer = $this->repository->create($dto);
            $trainer->assignRole('formateur');
            $this->repository->invalidateInvitation($token);
            return $trainer;
        });
    }
}