<?php

namespace App\Http\Controllers\Waves;

use App\Http\Controllers\Controller;
use Inertia\Response;

final class StoreWaveController extends Controller
{
    public function __invoke(): Response
    {
    
        dd("STORE WAVE DATA");
    }
}