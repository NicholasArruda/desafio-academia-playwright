# language: pt
@desafio
Funcionalidade: Depósito no Banco QA pela tela

  Cenário: Depositar 100 pela tela
    Dado que acesso a plataforma
    E faço login com o meu usuário do arquivo .env
    Quando deposito 100 no Banco QA
    Então vejo a mensagem de depósito "Saldo adicionado com sucesso"