<?php

namespace App\Services;
use Illuminate\Support\Str;


abstract class Service
{
    public function slugger(string $str): string 
    {
        return Str::slug($str) . '-' . mt_rand(1542, 7854213);
    }
}
