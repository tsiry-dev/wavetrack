<?php

namespace App\Http\Controllers\Waves;

use App\Http\Controllers\Controller;
use App\Http\Resources\Students\StudentResource;
use App\Models\Wave;
use App\Services\StudentService;
use App\Services\WaveService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

final class ShowWaveController extends Controller
{
    public function __invoke(string $slug, WaveService $waveService, StudentService $studentService): Response|RedirectResponse
    {
        $wave = $waveService->findBySlug($slug);
        if(!$wave) {
            return to_route('waves.index');
        }

        $students = $studentService->findAll($slug, Auth::user()->id);

       return Inertia::render('waves/wave-detail', [
          "wave" => $wave,
          "students" => StudentResource::collection($students)->resolve()
       ]);
    }
}