<?php

// basicamente oq nois faz no navegador via rota so que pelo terminal, e é necessario para comandos que precisam de autenticação e autorização.

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');
