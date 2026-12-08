<?php

namespace App\DTOs\Formateurs;

final readonly class DeleteFormateurDTO
{
    public function __construct(
        public int $id,
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            id: (int) $data['id'],
        );
    }
}
