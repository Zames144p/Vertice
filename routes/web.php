<?php

// Aqui fica as rotas da aplicação, tem session state, coockies e proteção CSRF, então é necessário para rotas que precisam de autenticação e autorização.

use App\Http\Controllers\LoginController;
use App\Http\Controllers\RegistrarController;
use App\Http\Controllers\UsuarioController;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware('guest')->group(function(){
    Route::get('/', [LoginController::class, 'showLogin'])->name('login');
    Route::post('/login', [LoginController::class, 'store'])->name('login.store');
    Route::post('/registro', [RegistrarController::class, 'store'])->name('register.store');
}); //pra usuario sem cadastro

Route::middleware('auth')->group(function(){
    Route::get('/', [UsuarioController::class, 'index'])->name('dashboard');
    Route::post('/logout', [LoginController::class, 'destroy'])->name('logout');
}); //se tiver logado