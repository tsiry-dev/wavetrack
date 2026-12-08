<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;


class StudentWave extends Model
{
    /** @use HasFactory<\Database\Factories\StudentWaveFactory> */
    use HasFactory;

    protected $fillable = [
        'user_id',
        'wave_id',
        'phone',
        'image'
    ];
}
