<?php

namespace App\Http\Controllers\Waves;

use App\Http\Controllers\Controller;
use App\Models\Wave;
use App\Services\WaveService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

final class ShowWaveController extends Controller
{
    public function __invoke(string $slug, WaveService $waveService): Response|RedirectResponse
    {
        $wave = $waveService->findBySlug($slug);
        if(!$wave) {
            return to_route('waves.index');
        }

       return Inertia::render('waves/wave-detail', [
          "wave" => $wave,
          "students" => [15,16,20]
       ]);
    }
}