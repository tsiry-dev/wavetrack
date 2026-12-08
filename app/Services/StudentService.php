<?php

namespace App\Services;

use App\DTOs\Students\CreateStudentDTO;
use App\DTOs\Waves\ListWaveData;
use App\DTOs\Waves\StoreWaveDTO;
use App\Models\Wave;
use App\Repositories\Contracts\StudentRepositoryInterface;
use App\Repositories\Contracts\WaveRepositoryInterface;
use Illuminate\Pagination\LengthAwarePaginator;

final class StudentService extends Service
{
    public function __construct(
        private readonly StudentRepositoryInterface $studentRepository,
    ) {}



    public function save(CreateStudentDTO $dto)
    {
        $this->studentRepository->save($dto);
    }

} 