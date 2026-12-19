<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class LoginController extends Controller
{

    public function create()
    {
        return inertia('login');
    }
    
    public function index()
    {
        return inertia('dashboard');
    }
}

