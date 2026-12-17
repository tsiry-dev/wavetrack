<?php

namespace App\DTOs\Technos;

use Illuminate\Http\UploadedFile;

class CreateTechnoDTO
{

    public function __construct(
        public readonly int $student_id,
        public readonly ?UploadedFile $logo,
        public readonly string $title,
        public readonly string $slug,
        public readonly string $description,
        public ?string $logoPath = null,
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            student_id: $data['student_id'],
            logo: $data['logo'],
            title: $data['title'],
            slug: $data['slug'],
            description: $data['description'],
        );
    }

    public function toArray(): array
    {
        return [
            'logo' => $this->logoPath,
            'student_id' => $this->student_id,
            'title' => $this->title,
            'slug' => $this->slug,
            'description' => $this->description,
        ];
    }
}
