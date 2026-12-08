<?php

namespace App\Http\Controllers\Waves;

use App\DTOs\Waves\ListWaveData;
use App\Enums\WaveStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Waves\ListWaveRequest;
use App\Http\Resources\Waves\WaveResource;
use App\Models\Wave;
use App\Services\CategoryService;
use App\Services\WaveService;
use Inertia\Inertia;
use Inertia\Response;

final class ListWaveController extends Controller
{


    public function __invoke(ListWaveRequest $request, WaveService $service, CategoryService $categoryService): Response
    {
        $waves = $service->paginate(ListWaveData::fromRequest($request));

        $status = $request->input('status', WaveStatus::En_cours->value);

        $request->merge([
           'status' => $status,
        ]);

        return Inertia::render('waves/wave-page', [
            'waves' =>  WaveResource::collection($waves),
            'waveYears' => $service->getYears(),
            'categories' => $categoryService->findAll(),
            'filters' => [
                'search' => $request->search,
                'status' => $status ?? 'all',
                'month' => $request->input('month', 'all'),
                'year' => $request->input('year', 'all'),
            ],
        ]);
    }
}