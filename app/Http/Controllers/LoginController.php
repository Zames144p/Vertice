<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class LoginController extends Controller
{
    public function showLogin()
    {
        return inertia('login');
    }

    public function store(Request $request)
    {
        $credenciais = $request->validate([
            'cpf' => ['required', 'string'],
            'password' => ['required', 'string'], //se tiver mais uma condição de login basta colocar aqui no validate
        ]);

        if (Auth::attempt($credenciais)) { //o attempt faz a validação das credenciais 
            $request->session()->regenerate(); //o regenerate cria uma nova sessão pro usuario
            return redirect()->intended('/dashboard');
        }

        return back()->withErrors([ // "retorna se tiver erro"
            'cpf' => 'As credenciais fornecidas não correspondem aos nossos registros.',
        ]);
    }

    public function destroy(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate(); //basicamente invalida tudo referente a sessão do usuario
        $request->session()->regenerateToken(); //recria o token que é usado pra proteção CSRF, evitando a reutilização

        return redirect()->route('login');
    }

    public function EsqueceuSenha()
    {
        return inertia('esqueceu-senha');
    }
}
