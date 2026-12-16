<?php

namespace App\Models;

use App\Enums\WaveStatus;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable([
    'title', 
    'slug', 
    'status', 
    'description', 
    'startDate', 
    'endDate', 
    'category_id',
    'user_id',
    'start_time',
    'end_time'
])]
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

    // public function students(): HasMany
    // {
    //     return $this->hasMany(StudentWave::class);
    // }

    public function students(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'student_waves')
            ->withPivot(['id', 'status', 'phone', 'image'])
            ->withTimestamps();
    }

    public function attendance(): HasMany
    {
        return $this->hasMany(Attendance::class);
    }
    
}
