<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;


#[Fillable(['student_id','logo','title', 'slug', 'description'])]
class Techno extends Model
{
    /** @use HasFactory<\Database\Factories\TechnoFactory> */
    use HasFactory;
}
