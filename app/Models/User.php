<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Carbon;

/** o @property ajuda no auto compliet do editor de texto, não alteram na execução
 * @property int $id  
 * @property string $name
 * @property string $email
 * @property Carbon|null $email_verified_at
 * @property string $password
 * @property string|null $remember_token
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */

#[Fillable(['name', 'cpf', 'email', 'password'])] //o fillable é uma forma de proteger contra ataques de mass assignment, ou seja, quando o usuário envia dados que não deveriam ser alterados. Com o fillable, você define quais campos podem ser preenchidos pelo usuário.
#[Hidden(['password', 'remember_token'])] //campos que não vao ser vazados quando o laravel transformar o objeto em array ou json, como por exemplo quando você retorna um objeto para a api.


class User extends Authenticatable //geralmente um model normal vai herdar de Model, mas como o User é um model especial que representa um usuário do sistema, ele herda de Authenticatable, que é uma classe que já vem com algumas funcionalidades prontas para autenticação.
{
    use Notifiable; //notifiable serve pra enviar notificações pro usuário, como por exemplo quando ele esquece a senha.

    protected function casts(): array //a função de casts converte os tipos automaticamente entre banco e PHP
    {
        return [
            'email_verified_at' => 'datetime', //transforma o campo email_verified_at em um objeto Carbon, que é uma biblioteca de datas do Laravel.
            'password' => 'hashed',  //transforma a senha pra hash do bycript
        ];
    }
}
