<?php

namespace App\DTOs\Waves;

use App\Enums\WaveStatus;
use Illuminate\Http\Request;

final readonly class ListWaveData
{
    public function __construct(
        public ?string $search = null,
        public ?WaveStatus $status = null,
        public ?string $month = null,
        public ?int $year = null,
        public int $perPage = 9,
    ) {}

    public static function fromRequest(Request $request): self
    {
        $status = $request->input('status');

        return new self(
            search: $request->input('search'),
            status: $status && $status !== 'all'
                ? WaveStatus::tryFrom($status)
                : null,
            month: $request->filled('month') && $request->month !== 'all'
                ? $request->month
                : null,
            year: $request->filled('year') && $request->year !== 'all'
                ? (int) $request->year
                : null,
        );
    }
}