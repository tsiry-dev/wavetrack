<?php

namespace App\Http\Resources\Waves;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class WaveResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'status' => $this->status->value,
            'startDate' => $this->startDate?->toDateString(),
            'endDate' => $this->endDate?->toDateString(),
            // 'students_count' => $this->students_count ?? 0,
            // 'formateurs' => $this->whenLoaded(
            //     'formateurs',
            //     fn () => $this->formateurs->map(fn ($formateur) => [
            //         'id' => $formateur->id,
            //         'name' => $formateur->name,
            //     ]),
            // ),
        ];
    }
}