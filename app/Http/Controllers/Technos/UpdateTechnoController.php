<?php

namespace App\Http\Controllers\Technos;

use App\DTOs\Technos\UpdateTechnoDTO;
use App\Http\Controllers\Controller;
use App\Http\Requests\Technos\UpdateTechnoRequest;
use App\Models\Techno;
use App\Services\TechnoService;
use Inertia\Inertia;

class UpdateTechnoController extends Controller
{
    public function __invoke(
        Techno $techno,
        UpdateTechnoRequest $request,
        TechnoService $technoService
    ) {

        $technoService->update(
            $techno,
            UpdateTechnoDTO::fromArray($request->validated())
        );

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Technologie modifiée avec succès.',
        ]);

        return back();
    }
}