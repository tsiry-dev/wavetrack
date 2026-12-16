<?php

namespace App\Http\Controllers\Attendances;

use App\DTOs\Attendances\StoreAttendanceDTO;
use App\Http\Controllers\Controller;
use App\Http\Requests\Attendances\StoreAttendanceRequest;
use App\Services\AttendanceService;
use Inertia\Inertia;

final class StoreAttendanceController extends Controller
{
     public function __invoke(
        StoreAttendanceRequest $request, 
        AttendanceService $attendanceService
    ){


         $dto = StoreAttendanceDTO::fromArray($request->validated());
         $attendanceService->store($dto);
        //  dd($dto);

        $isCompleted = $attendanceService->store($dto);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => $isCompleted
                ? 'Toutes les présences ont été effectuées !'
                : 'Présence enregistrée avec succès !',
        ]);

        return back();

     }

}