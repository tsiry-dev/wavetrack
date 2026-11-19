<?php

namespace App\Services;

use App\DTOs\Waves\ListWaveData;
use App\Repositories\Contracts\WaveRepositoryInterface;
use Illuminate\Pagination\LengthAwarePaginator;

final class WaveService
{
    public function __construct(
        private readonly WaveRepositoryInterface $waves,
    ) {}

    public function paginate(ListWaveData $filters): LengthAwarePaginator
    {
        return $this->waves->paginate($filters);
    }

    public function getYears(): array
    {
        return $this->waves->getYears();
    }
}