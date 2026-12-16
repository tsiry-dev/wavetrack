<?php

namespace App\Services;

use App\DTOs\Attendances\StoreAttendanceDTO;
use App\Repositories\Contracts\AttendanceRepositoryInterface;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Collection;
use Inertia\Inertia;

final class AttendanceService extends Service
{
    public function __construct(
        private AttendanceRepositoryInterface $attendanceRepository
    ){}

    public function findAll(
        string $slug,
        int $user_id,
        ?string $selectedDate = null,
        ?string $selectedMonth = null,
        ?string $selectedYear = null
    ): Collection {

        return $this->attendanceRepository->findAll(
            $slug,
            $user_id,
            $selectedDate,
        );
    }

    public function findAllPerMonth(string $slug, int $user_id, ?string $selectedMonth = null, ?string $selectedYear = null): Collection
    {
        return $this->attendanceRepository->findAllPerMonth(
            $slug,
            $user_id, 
            $selectedMonth,
            $selectedYear
        );
    }


    public function store(StoreAttendanceDTO $dto): bool
    {

        $attendanceDate = Carbon::parse($dto->attendance_date)->toDateString();

        $normalizedDTO = new StoreAttendanceDTO(
            user_id: $dto->user_id,
            wave_id: $dto->wave_id,
            attendance_date: Carbon::parse($dto->attendance_date)->toDateTimeString(),
            status: $dto->status,
            justification: $dto->justification,
        );

        $this->attendanceRepository->store($normalizedDTO);

        return $this->attendanceRepository->isCompleted($dto->wave_id, $attendanceDate);
    }

    public function delete(int $id): void
    {
        $this->attendanceRepository->delete($id);
    }

    public function getDailyStats( int $wave_id, ?string $date = null): array 
    {
        $date ??= now()->toDateString();

        return $this->attendanceRepository->getDailyStats(
            $wave_id,
            $date,
        );
    }
}