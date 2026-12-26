<?php 

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RastreioController extends Controller
{
    public function rastreios()
    {
        return inertia('rastreios');
    }
}