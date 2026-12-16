<?php


namespace App\Repositories\Eloquent;

use App\DTOs\Attendances\StoreAttendanceDTO;
use App\Models\Attendance;
use App\Models\User;
use App\Repositories\Contracts\AttendanceRepositoryInterface;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;
use Override;

class AttendanceRepository implements AttendanceRepositoryInterface
{
    #[Override]
    public function findAll(string $slug, int $user_id, ?string $selectedDate = null): Collection
    {

        return User::query()
            ->role('student')
            ->whereHas('waveStudent', function ($query) use ($slug) {
                $query->where('waves.slug', $slug);
            })
            ->with([
                'waveStudent' => function ($query) use ($slug) {
                    $query->where('waves.slug', $slug);
                },
                'attendance' => function ($query) use ($slug, $selectedDate) {
                    $query
                        ->whereHas('wave', function ($wave) use ($slug) {
                            $wave->where('slug', $slug);
                        })
                        ->whereDate('attendance_date', $selectedDate ?? today())
                        ->latest('attendance_date');
                },
            ])
            ->latest()
            ->get();
    }


    #[Override]
    public function findAllPerMonth(string $slug, int $user_id, ?string $selectedMonth = null, ?string $selectedYear = null): Collection
    {
           return User::query()
                    ->role('student')

                    ->whereHas('waveStudent', function ($query) use ($slug) {
                        $query->where('waves.slug', $slug);
                    })

                    ->with([
                        'waveStudent' => function ($query) use ($slug) {
                            $query->where('waves.slug', $slug);
                        },

                        'attendance' => function ($query) use (
                            $slug,
                            $selectedMonth,
                            $selectedYear
                        ) {
                            $query
                                ->whereHas('wave', function ($wave) use ($slug) {
                                    $wave->where('slug', $slug);
                                })

                                ->when(
                                    $selectedMonth && $selectedYear,
                                    function ($query) use ($selectedMonth, $selectedYear) {
                                        $query
                                            ->whereMonth('attendance_date', $selectedMonth)
                                            ->whereYear('attendance_date', $selectedYear);
                                    }
                                )

                                ->latest('attendance_date');
                        },
                    ])

                    ->latest()
                    ->get();
    }

    

    #[Override]
    public function store(StoreAttendanceDTO $dto): void
    {
        $attendanceDate = Carbon::parse($dto->attendance_date)->toDateString();

        $attendance = Attendance::query()
            ->where('user_id', $dto->user_id)
            ->where('wave_id', $dto->wave_id)
            ->whereDate('attendance_date', $attendanceDate)
            ->first();

        if ($attendance) {
            $attendance->update([
                'status' => $dto->status,
                'justification' => $dto->justification,
            ]);

            return;
        }

        Attendance::query()->create([
            'user_id' => $dto->user_id,
            'wave_id' => $dto->wave_id,
            'attendance_date' => $dto->attendance_date,
            'status' => $dto->status,
            'justification' => $dto->justification,
        ]);
    }

    #[Override]
    public function isCompleted(int $wave_id, ?string $date = null): bool
    {
        $date ??= today()->toDateString();

        // Nombre total d'étudiants dans la vague
        $totalStudents = DB::table('student_waves')
            ->where('wave_id', $wave_id)
            ->count();

        // Nombre d'étudiants ayant une présence enregistrée ce jour
        $totalAttendances = Attendance::query()
            ->where('wave_id', $wave_id)
            ->whereDate('attendance_date', $date)
            ->distinct('user_id')
            ->count('user_id');

        return $totalStudents > 0
            && $totalStudents === $totalAttendances;
    }

   #[Override]
   public function delete(int $id): void
   {
       Attendance::query()
               ->findOrFail($id)
               ->delete();
   }


    public function getDailyStats(int $wave_id,?string $date = null): array 
    {


        $date ??= now()->toDateString();

        // Nombre total d'étudiants inscrits dans la vague.
        $total = DB::table('student_waves')
            ->where('wave_id', $wave_id)
            ->count();

        // Présences des étudiants inscrits pour la date sélectionnée.
        $attendances = Attendance::query()
            ->where('attendances.wave_id', $wave_id)
            ->whereDate('attendances.attendance_date', $date)
            ->whereIn('attendances.user_id', function ($query) use ($wave_id) {
                $query->select('user_id')
                    ->from('student_waves')
                    ->where('wave_id', $wave_id);
            });

        $present = (clone $attendances)
            ->where('status', 'present')
            ->distinct()
            ->count('user_id');

        $absent = (clone $attendances)
            ->where('status', 'absent')
            ->distinct()
            ->count('user_id');

        $late = (clone $attendances)
            ->where('status', 'retard')
            ->distinct()
            ->count('user_id');

        $completed = $present + $absent + $late;

        

        return [
            'total' => $total,
            'present' => $present,
            'absent' => $absent,
            'late' => $late,
            'pending' => max(0, $total - $completed),
            'progress' => $total > 0
                ? round(($completed / $total) * 100)
                : 0,
        ];
    }


}




    // #[Override]
    // public function findAll(string $slug, int $user_id, ?string $selectedDate = null): Collection
    // {

    //     return User::query()
    //         ->role('student')
    //         ->whereHas('waveStudent', function ($query) use ($slug) {
    //             $query->where('waves.slug', $slug);
    //         })
    //         ->with([
    //             'waveStudent' => function ($query) use ($slug) {
    //                 $query->where('waves.slug', $slug);
    //             },
    //             'attendance' => function ($query) use ($slug, $selectedDate) {
    //                 $query
    //                     ->whereHas('wave', function ($wave) use ($slug) {
    //                         $wave->where('slug', $slug);
    //                     })
    //                     ->whereDate('attendance_date', $selectedDate ?? today())
    //                     ->latest('attendance_date');
    //             },
    //         ])
    //         ->latest()
    //         ->get();
    // }