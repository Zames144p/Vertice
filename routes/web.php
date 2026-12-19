<?php

// Aqui fica as rotas da aplicação, tem session state, coockies e proteção CSRF, então é necessário para rotas que precisam de autenticação e autorização.

use App\Http\Controllers\LoginController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware('guest')->group(function(){
    Route::get('/', [LoginController::class, 'create'])->name('login');
    Route::post('/login/', [LoginController::class, 'store'])->name('login.store');
}); //pra usuario sem cadastro

Route::middleware('auth')->group(function(){
    Route::post('/logout', [LoginController::class, 'destroy'])->name('logout');
    Route::get('/dashboard', [LoginController::class, 'index'])->name('dashboard');
}); //se tiver logado