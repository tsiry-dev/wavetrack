<?php

namespace App\Http\Controllers\Technos;

use App\Http\Controllers\Controller;
use App\Models\Techno;
use App\Services\TechnoService;

class DeleteTechnoController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Techno $techno, TechnoService $technoService)
    {  
        $technoService->delete($techno);

        return back()->with(
            'success',
            'Technologie supprimée avec succès.'
        );

    }
}
