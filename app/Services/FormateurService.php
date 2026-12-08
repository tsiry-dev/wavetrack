<?php

namespace App\Services;

use App\DTOs\Formateurs\CreateFormateurDto;
use App\DTOs\Formateurs\DeleteFormateurDTO;
use App\DTOs\Formateurs\SendFormateurInvitationDto;
use App\Events\Formateurs\FormateurCreated;
use App\Mail\Formateurs\FormateurInvitationMail;
use App\Models\User;
use App\Repositories\Contracts\FormateurRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;

final class FormateurService
{
    public function __construct(
        private FormateurRepositoryInterface $formateurRepository
    ) {}

    public function sendInvitation(SendFormateurInvitationDto $data): void
    {
        $token = $this->formateurRepository->sendInvitation($data->email);

        $url = route('formateurs.register', [
            'token' => $token,
        ]);

        Mail::to($data->email)->send(
            new FormateurInvitationMail($url)
        );
    }

    public function create(CreateFormateurDto $dto, string $token): User
    {
        $trainer = DB::transaction(function () use ($dto, $token) {
            $trainer = $this->formateurRepository->create($dto);

            $this->formateurRepository->invalidateInvitation($token);

            return $trainer;
        });

        // Déclenchement après validation de la transaction
        FormateurCreated::dispatch();

        return $trainer;
    }

    public function findAll(?string $search = null): LengthAwarePaginator 
    {
        return $this->formateurRepository->findAll($search);
    }

    public function delete(DeleteFormateurDTO $dto): bool
    {
        return DB::transaction(function () use ($dto) {
            return $this->formateurRepository->delete($dto->id);
        });
    }
}