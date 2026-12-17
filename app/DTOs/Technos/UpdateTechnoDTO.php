<?php

namespace App\DTOs\Technos;

use Illuminate\Http\UploadedFile;

class UpdateTechnoDTO
{
    public function __construct(
        public readonly ?UploadedFile $logo,
        public readonly string $title,
        public readonly string $slug,
        public readonly string $description,
        public ?string $logoPath = null,
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            logo: $data['logo'] ?? null,
            title: $data['title'],
            slug: $data['slug'],
            description: $data['description'],
        );
    }

    public function toArray(): array
    {
        $data = [
            'title' => $this->title,
            'slug' => $this->slug,
            'description' => $this->description,
        ];

        if ($this->logoPath !== null) {
            $data['logo'] = $this->logoPath;
        }

        return $data;
    }
}