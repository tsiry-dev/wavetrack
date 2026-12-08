<?php

namespace App\Http\Controllers\Formateurs;

use App\Events\Formateurs\FormateurCreated;
use App\Http\Controllers\Controller;
use App\Http\Resources\Formateurs\FormateurResource;
use App\Services\FormateurService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ShowFormateurController extends Controller
{

    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request, FormateurService $formateurService)
    {

        return Inertia::render('formateurs/formateur-detail', [
           'formateur' => 'formateur detail'
        ]);
    }
}
