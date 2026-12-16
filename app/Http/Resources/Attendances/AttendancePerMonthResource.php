<?php

namespace App\Http\Resources\Attendances;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AttendancePerMonthResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $attendances = $this->attendance;

        return [
            'id'         => $this->id,
            'firstname'  => $this->firstname,
            'lastname'   => $this->lastname,
            'email'      => $this->email,
            'phone'      => $this->phone,
            'image'      => $this->image,
            // 'wave_student' => $this->waveStudent,      

            // Présences du mois
            // 'attendance' => $attendances,

            // Statistiques mensuelles de cet étudiant
            'total_present' => $attendances
                ->where('status', 'present')
                ->count(),  

            'total_absent' => $attendances
                ->where('status', 'absent')
                ->count(),

            'total_retard' => $attendances
                ->where('status', 'retard')
                ->count(),

            'total_attendance' => $attendances->count(),
        ];
    }
}