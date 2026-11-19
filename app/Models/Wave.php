<?php

namespace App\Models;

use App\Enums\WaveStatus;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['title', 'slug', 'status', 'description', 'startDate', 'endDate'])]
class Wave extends Model
{
    /** @use HasFactory<\Database\Factories\WaveFactory> */
    use HasFactory;

    const PLANIFIER = 'planifier';
    const EN_COURS = 'en_cours';
    const TERMINER = 'terminer';

    const STATUS = [
        Wave::PLANIFIER,
        Wave::EN_COURS,
        Wave::TERMINER
    ];

    protected function casts(): array
    {
        return [
            'status' => WaveStatus::class,
            'startDate' => 'date',
            'endDate' => 'date',
        ];
    }
    
}
