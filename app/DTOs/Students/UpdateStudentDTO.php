<?php

namespace App\DTOs\Students;

use App\Enums\StudentStatus;
use Illuminate\Http\UploadedFile;

final class UpdateStudentDTO 
{
     public function __construct(
        public readonly string $firstname,       
        public readonly string $lastname,
        public readonly string $email,
        public readonly ?string $phone,
        public readonly StudentStatus $status,
        public readonly ?UploadedFile $image,
        public ?string $imagePath,
        public readonly int $userId,
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            firstname: $data['firstname'],
            lastname: $data['lastname'],
            email: $data['email'],
            phone: $data['phone'] ?? null,
            status: StudentStatus::from($data['status']),
            image: $data['image'] ?? null,
            imagePath: $data['imagePath'] ?? null,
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
            'status' => $this->status,
            'image' => $this->image,
            'imagePath' => $this->imagePath,
            'userId' => $this->userId,
        ];
    }
}