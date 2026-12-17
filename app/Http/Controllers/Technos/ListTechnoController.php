<?php

namespace App\Http\Controllers\Technos;

use App\Http\Controllers\Controller;
use App\Models\Techno;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ListTechnoController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request)
    {

        return Inertia::render('technos/techno-page', [
            'technos' => Techno::all()
        ]);
    }
}
