<?php

namespace App\Http\Resources\Students;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

final class StudentResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $wave = $this->waveStudent->first();
        $pivot = $wave?->pivot;

        return [
            'id'        => $this->id,
            'firstname' => $this->firstname,
            'lastname'  => $this->lastname,
            'email'     => $this->email,
            'phone'     => $pivot?->phone ?? $this->phone,
            'status'    => $pivot?->status,
            'image'     => $pivot?->image,
        ];
    }
}