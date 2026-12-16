<?php

namespace App\Http\Resources\Attendances;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AttendanceResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $wave = $this->waveStudent->first();
        $pivot = $wave?->pivot;

        $attendances = $this->attendance;
        $attendance = $attendances->first();

        return [
            'id'         => $this->id,
            'firstname'  => $this->firstname,
            'lastname'   => $this->lastname,
            'email'      => $this->email,

            'phone'          => $pivot?->phone ?? $this->phone,
            'image'          => $pivot?->image,
            'student_status' => $pivot?->status,
            'wave_id'        => $pivot?->wave_id,

            'attendance_id'     => $attendance?->id,
            'attendance_status' => $attendance?->status,
            'justification'     => $attendance?->justification,
            'attendance_date'   => $attendance?->attendance_date,
        ];
    }
}
