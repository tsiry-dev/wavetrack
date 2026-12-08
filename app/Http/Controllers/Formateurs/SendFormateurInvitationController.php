<?php

namespace App\Http\Controllers\Formateurs;

use App\Http\Controllers\Controller;
use App\DTOs\Formateurs\SendFormateurInvitationDto;
use App\Http\Requests\Formateurs\SendFormateurInvitationRequest;
use App\Services\FormateurService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

class SendFormateurInvitationController extends Controller
{
    public function __invoke(
        SendFormateurInvitationRequest $request,
        FormateurService $service
    ): RedirectResponse {

        $data = SendFormateurInvitationDto::fromArray(
            $request->validated()
        );

        $service->sendInvitation($data);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Invitaion envoyée!!',
        ]);

        return back();
    }
}