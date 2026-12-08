<?php

namespace App\Http\Controllers\Formateurs;

use App\DTOs\Formateurs\DeleteFormateurDTO;
use App\Http\Controllers\Controller;
use App\Http\Requests\Formateurs\DeleteFormateurRequest;
use App\Services\FormateurService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

class DeleteFormateurController extends Controller
{
    public function __invoke(
        DeleteFormateurRequest $request,
        FormateurService $formateurService
    ): RedirectResponse {
        
        $dto = DeleteFormateurDTO::fromArray(
            $request->validated()
        );

        $formateurService->delete($dto);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Suppression avec succès.',
        ]);

        return back();

    }
}
