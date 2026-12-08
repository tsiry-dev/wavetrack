<?php

namespace App\Http\Controllers\Waves;

use App\DTOs\Waves\StoreWaveDTO;
use App\Http\Controllers\Controller;
use App\Http\Requests\Waves\StoreWaveRequest;
use App\Services\WaveService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

final class StoreWaveController extends Controller
{
    public function __invoke(StoreWaveRequest $request, WaveService $waveService): RedirectResponse
    {

        $dto = StoreWaveDTO::fromArray(
            $request->validated(), 
            $request->user()->id
        );

        $waveService->save($dto);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Vague ajouté avec success!!',
        ]);

        return back();
    
    }
}