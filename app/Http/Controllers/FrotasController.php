<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class FrotasController extends Controller
{
    public function frotas()
    {
        return inertia('frotas');
    }
}