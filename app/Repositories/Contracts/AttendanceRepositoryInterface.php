<?php

namespace App\Repositories\Contracts;

use App\DTOs\Attendances\StoreAttendanceDTO;
use Illuminate\Database\Eloquent\Collection;

interface AttendanceRepositoryInterface 
{
    public function findAll(string $slug,int $user_id,?string $selectedDate = null,): Collection;
    public function findAllPerMonth(string $slug, int $user_id, ?string $selectedMonth = null, ?string $selectedyear = null): Collection;
    public function store(StoreAttendanceDTO $dto): void;
    public function delete(int $id): void;
    public function isCompleted(int $wave_id, ?string $date = null): bool;
    public function getDailyStats(int $wave_id, ?string $date = null): array;

}
