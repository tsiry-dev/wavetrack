<?php

namespace App\DTOs\Attendances;

final readonly class StoreAttendanceDTO
{
    public function __construct(
        public int $user_id,
        public int $wave_id,
        public string $attendance_date,
        public string $status,
        public ?string $justification,
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            user_id: $data['user_id'],
            wave_id: $data['wave_id'],
            attendance_date: $data['attendance_date'],
            status: $data['status'],
            justification: $data['justification'] ?? null,
        );
    }

    public function toArray(): array
    {
        return [
            'user_id' => $this->user_id,
            'wave_id' => $this->wave_id,
            'attendance_date' => $this->attendance_date,
            'status' => $this->status,
            'justification' => $this->justification,
        ];
    }
}
