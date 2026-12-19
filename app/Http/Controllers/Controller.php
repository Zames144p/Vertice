<?php

namespace App\Http\Controllers;

abstract class Controller
{
    // Basicamente oq o AppController faz Compartilhar código entre vários controllers: se você tiver algum método auxiliar, lógica comum ou propriedade que queira usar em vários módulos (como no LoginController, VeiculoController, etc.), você coloca ali e todos os controllers que fazem extends Controller já herdam automaticamente. 
    // Incluir traits globais: nas versões mais antigas do Laravel (10 para baixo), esse arquivo já vinha com traits como AuthorizesRequests e ValidatesRequests embutidas. A partir do Laravel 11, o framework limpou esse esqueleto para ficar mais leve — então se você precisar de alguma trait no projeto inteiro, é só adicionar nela em vez de repetir em cada controller.
}
