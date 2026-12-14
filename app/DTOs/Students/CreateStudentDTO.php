<?php

namespace App\DTOs\Students;

use Illuminate\Http\UploadedFile;

final class CreateStudentDTO 
{
     public function __construct(
        public readonly string $firstname,       
        public readonly string $lastname,
        public readonly string $email,
        public readonly ?string $phone,
        public readonly ?UploadedFile $image,
        public ?string $imagePath,
        public readonly int $waveId,
        public readonly int $userId,
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            firstname: $data['firstname'],
            lastname: $data['lastname'],
            email: $data['email'],
            phone: $data['phone'] ?? null,
            image: $data['image'] ?? null,
            imagePath: $data['imagePath'] ?? null,
            waveId: $data['waveId'],
            userId: $data['userId'],
        );
    }

    public function toArray(): array
    {
        return [
            'firstname' => $this->firstname,
            'lastname' => $this->lastname,
            'email' => $this->email,
            'phone' => $this->phone,
            'image' => $this->image,
            'imagePath' => $this->imagePath,
            'waveId' => $this->waveId,
            'userId' => $this->userId,
        ];
    }
}