<?php

namespace App\Repositories\Contracts;

use App\DTOs\Waves\ListWaveData;
use Illuminate\Pagination\LengthAwarePaginator;

interface WaveRepositoryInterface
{
    public function paginate(ListWaveData $filters): LengthAwarePaginator;
    public function getYears(): array;
}