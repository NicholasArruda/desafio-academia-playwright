import { expect } from '@playwright/test';
import { Given, When, Then } from '../support/bdd.js';
import { BancoPage } from '../pages/BancoPage.js';
import { ContaApi } from '../api/ContaApi.js';

When('deposito {int} no Banco QA', async ({ page }, valor) => {
  const bancoPage = new BancoPage(page);
  await bancoPage.abrir();
  await bancoPage.preencherValor(valor);
  await bancoPage.adicionarSaldo();
});

Then('vejo a mensagem de depósito {string}', async ({ page }, mensagem) => {
  const bancoPage = new BancoPage(page);
  await expect(bancoPage.mensagemSucesso).toContainText(mensagem);
});

Given('que uso o meu usuário do arquivo .env pela API', async ({ ctx }) => {
  ctx.usuario = {
    email: process.env.USUARIO_EMAIL,
    senha: process.env.USUARIO_SENHA,
  };
});

When('deposito {int} pela API', async ({ request, ctx }, valor) => {
  const contaApi = new ContaApi(request);
  ctx.resposta = await contaApi.depositar(ctx.token, valor, 'Depósito do desafio');
  ctx.corpo = await ctx.resposta.json();
});