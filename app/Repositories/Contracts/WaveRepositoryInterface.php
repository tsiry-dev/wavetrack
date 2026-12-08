<?php

namespace App\Repositories\Contracts;

use App\DTOs\Waves\ListWaveData;
use App\DTOs\Waves\StoreWaveDTO;
use App\Models\Wave;
use Illuminate\Pagination\LengthAwarePaginator;

interface WaveRepositoryInterface
{
    public function paginate(ListWaveData $filters): LengthAwarePaginator;
    public function getYears(): array;
    public function save(StoreWaveDTO $dto, string $slug): Wave;
    public function findBySlug(string $slug): ?Wave;
}