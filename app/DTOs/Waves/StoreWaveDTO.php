<?php

namespace App\DTOs\Waves;

use App\Enums\WaveStatus;

class StoreWaveDTO
{
    public function __construct(
        public readonly string $title,
        public readonly ?string $description,
        public readonly ?string $startDate,
        public readonly ?string $endDate,
        public readonly WaveStatus $status,
        public readonly int $categoryId,
        public readonly int $userId,
    ) {}

    public static function fromArray(array $data, int $userId): self
    {
        return new self(
            title: $data['title'],
            description: $data['description'] ?? null,
            startDate: $data['startDate'] ?? null,
            endDate: $data['endDate'] ?? null,
            status: WaveStatus::from($data['status']),
            categoryId: (int) $data['category_id'],
            userId: $userId,
        );
    }

    public function toArray(): array
    {
        return [
            'title' => $this->title,
            'description' => $this->description,
            'startDate' => $this->startDate,
            'endDate' => $this->endDate,
            'status' => $this->status->value,
            'category_id' => $this->categoryId,
            'user_id' => $this->userId,
        ];
    }
}