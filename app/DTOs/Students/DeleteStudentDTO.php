<?php

namespace App\DTOs\Students;

final class DeleteStudentDTO 
{
     public function __construct(
        public readonly int $userId,
        public readonly int $waveId,
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            userId: $data['userId'],
            waveId: $data['waveId']
        );
    }

    public function toArray(): array
    {
        return [
            'userId' => $this->userId,
            'waveId' => $this->waveId,
        ];
    }
}