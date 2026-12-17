<?php

namespace App\Http\Controllers\Technos;

use App\DTOs\Technos\CreateTechnoDTO;
use App\Http\Controllers\Controller;
use App\Http\Requests\Technos\CreateTechnoRequest;
use App\Services\TechnoService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CreateTechnoController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(CreateTechnoRequest $request, TechnoService $technoService)
    {  
   
        $dto = CreateTechnoDTO::fromArray($request->validated());
        $technoService->create($dto);


        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Techno ajouté avec success!!',
        ]);
    }
}
