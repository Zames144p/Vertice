<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class UsuarioController extends Controller{
    public function index(){
        return inertia('dashboard');
    }

    public function edit(){
    } //vai retornar uma janela pra editar o proprio usuario
    
    public function destroy(){
        Auth::logout();
        return redirect()->route('login');
    } //vai deletar o proprio usuario

    public function perfil(){
        return inertia('perfil');
    }
}