<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CargasController extends Controller
{
    public function cargas()
    {
        return inertia('cargas');
    }
}