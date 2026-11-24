<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Inertia\Inertia;

final class PageTestController extends Controller
{
   
   public function pageTest()
   {
     return Inertia::render('page-test');
   }

}