# language: pt
@desafio
Funcionalidade: Depósito no Banco QA pela API

  Cenário: Depositar 100 pela API
    Dado que uso o meu usuário do arquivo .env pela API
    Quando faço login pela API
    E deposito 100 pela API
    Então a API responde com o status 201
    E a resposta traz a mensagem "Saldo adicionado com sucesso."