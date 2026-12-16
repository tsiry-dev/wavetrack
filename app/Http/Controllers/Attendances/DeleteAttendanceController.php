<?php

namespace App\Http\Controllers\Attendances;

use App\Http\Controllers\Controller;
use App\Services\AttendanceService;

final class DeleteAttendanceController extends Controller
{
     public function __invoke(
        int $id, 
        AttendanceService $attendanceService
    ){

         $attendanceService->delete($id);

     }

}