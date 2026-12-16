<?php

namespace App\Http\Controllers\Waves;

use App\Http\Controllers\Controller;
use App\Http\Resources\Attendances\AttendancePerMonthResource;
use App\Http\Resources\Attendances\AttendanceResource;
use App\Http\Resources\Students\StudentResource;
use App\Services\AttendanceService;
use App\Services\StudentService;
use App\Services\WaveService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

final class ShowWaveController extends Controller
{
    public function __invoke(
        string $slug,
        WaveService $waveService,
        StudentService $studentService,
        AttendanceService $attendanceService,
        Request $request
    ): Response|RedirectResponse {

        $filters = $request->validate([
            'selectedDate' => ['nullable', 'date_format:Y-m-d'],
            'selectedMonth' => ['nullable', 'integer', 'between:1,12'],
            'selectedYear' => ['nullable', 'integer'],
        ]);

        // Date du jour par défaut au premier chargement.
        $selectedDate = $filters['selectedDate']
            ?? now()->toDateString();

        $selectedMonth = $filters['selectedMonth'] ?? now()->month;
        $selectedYear = $filters['selectedYear'] ?? now()->year;

        $wave = $waveService->findBySlug($slug);

        if (!$wave) {
            return to_route('waves.index');
        }

        $students = $studentService->findAll(
            $slug,
            Auth::id()
        );

        // Présences du jour sélectionné.
        $attendance = AttendanceResource::collection(
            $attendanceService->findAll(
                $slug,
                Auth::id(),
                $selectedDate
            )
        );

        // Présences du mois sélectionné.
        $attendancePerMonth = AttendancePerMonthResource::collection(
            $attendanceService->findAllPerMonth(
                $slug,
                Auth::id(),
                $selectedMonth,
                $selectedYear
            )
        );

        // Statistiques calculées exclusivement par Laravel.
        $attendanceStats = $attendanceService->getDailyStats(
            $wave->id,
            $selectedDate,
        );

        return Inertia::render('waves/wave-detail', [
            'wave' => $wave,
            'students' => StudentResource::collection($students)->resolve(),
            'attendances' => $attendance,
            'attendancePerMonth' => $attendancePerMonth,
            'attendanceStats' => $attendanceStats,
            'selectedDate' => $selectedDate,
            'selectedMonth' => $selectedMonth,
            'selectedYear' => $selectedYear,
        ]);
    }
}
