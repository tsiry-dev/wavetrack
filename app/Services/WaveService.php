<?php

namespace App\Services;

use App\DTOs\Waves\ListWaveData;
use App\DTOs\Waves\StoreWaveDTO;
use App\Models\Wave;
use App\Repositories\Contracts\WaveRepositoryInterface;
use Illuminate\Pagination\LengthAwarePaginator;

final class WaveService extends Service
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

    public function save(StoreWaveDTO $dto): Wave
    {
       $slug = $this->slugger($dto->title) . '-' . $dto->startDate;
       return $this->waves->save($dto, $slug);
    }

    public function findBySlug(string $slug): ?Wave
    {
        return $this->waves->findBySlug($slug);
    }
}