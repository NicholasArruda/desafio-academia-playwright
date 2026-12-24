export class BancoPage {
  constructor(page) {
    this.page = page;
    this.botaoAcessarBanco = page
      .getByRole('heading', { name: 'Banco QA' })
      .locator('..')
      .getByRole('button', { name: 'Acessar' });
    this.campoValor = page.getByLabel('Valor do depósito');
    this.botaoAdicionarSaldo = page.getByRole('button', { name: 'Adicionar saldo' });
    this.mensagemSucesso = page.getByText('Saldo adicionado com sucesso');
  }

  async abrir() {
    await this.botaoAcessarBanco.click();
  }

  async preencherValor(valor) {
    await this.campoValor.fill(String(valor));
  }

  async adicionarSaldo() {
    await this.botaoAdicionarSaldo.click();
  }
}