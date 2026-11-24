<?php

namespace App\DTOs\Formateurs;

class CreateFormateurDto
{
    public function __construct(
        public string $firstname,       
        public string $lastname,
        public string $email,
        public ?string $phone,
        public string $password,
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            firstname: $data['firstname'],
            lastname: $data['lastname'],
            email: $data['email'],
            phone: $data['phone'] ?? null,
            password: $data['password'],
        );
    }

    public function toArray(): array
    {
        return [
            'firstname' => $this->firstname,
            'lastname' => $this->lastname,
            'email' => $this->email,
            'phone' => $this->phone,
            'password' => $this->password,
        ];
    }
}