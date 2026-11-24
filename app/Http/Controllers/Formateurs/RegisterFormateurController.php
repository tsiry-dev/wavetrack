<?php

namespace App\Http\Controllers\Formateurs;

use App\DTOs\Formateurs\CreateFormateurDto;
use App\Http\Controllers\Controller;
use App\Http\Requests\Formateurs\CreateFormateurRequest;
use App\Services\FormateurService;
use Illuminate\Http\RedirectResponse;

class RegisterFormateurController extends Controller
{
    public function __construct(
        private readonly FormateurService $formateurService
    ) {}

    public function __invoke(
        CreateFormateurRequest $request
    ): RedirectResponse {

        // Données validées uniquement
        $validated = $request->validated();

        $dto = CreateFormateurDto::fromArray($validated);

        $this->formateurService->create($dto, $request['token']);

        return redirect()->route('login')
            ->with('success', 'Votre compte formateur a été créé avec succès.');
    }
}
