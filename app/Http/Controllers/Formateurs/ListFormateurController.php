<?php

namespace App\Http\Controllers\Formateurs;

use App\Events\Formateurs\FormateurCreated;
use App\Http\Controllers\Controller;
use App\Http\Resources\Formateurs\FormateurResource;
use App\Services\FormateurService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ListFormateurController extends Controller
{

    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request, FormateurService $formateurService)
    {

        $formateurs = $formateurService->findAll(
            $request->string('search')->toString()
        );

        $search = $request->string('search')->toString();


        return Inertia::render('formateurs/formateur-page', [
            'formateurs' => Inertia::live(
                fn () => FormateurResource::collection(
                    $formateurService->findAll($search)
                ),
                on: new FormateurCreated()
            ),
            'filters' => [
                'search' => $request->string('search')->toString(),
            ],
        ]);
    }
}
