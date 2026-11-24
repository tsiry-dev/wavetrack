<?php

namespace App\DTOs\Formateurs;

class SendFormateurInvitationDto
{
    public function __construct(
        public readonly string $email,
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            email: $data['email'],
        );
    }
}