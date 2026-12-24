# Academia de Automação: Playwright + Cucumber
 
Aluno: Nicholas Arruda Barros de Almeida

Testes automatizados da plataforma [Testa aí QA](https://projeto-front-automacao.vercel.app/).

## Como clonar

Você precisa ter o [Git] instalado.

1. Abra o terminal na pasta onde quer salvar o projeto
2. Clone o repositório: `git clone https://github.com/NicholasArruda/desafio-academia-playwright.git`
3. Entre na pasta: `cd desafio-academia-playwright`

## Como rodar

É preciso ter o Node.js instalado.

1. Instale as dependências: `npm install`
2. Instale o navegador: `npx playwright install chromium`
3. Copie o `.env.example` para `.env` e coloque o seu usuário do site
4. Rode os testes: `npm test`
5. Veja o relatório: `npm run report`
6. Para ver o navegador abrindo: npm run test:headed
7. Para rodar só uma tag: `npm test -- --grep "@desafio"`

## Organização do projeto

- `features/`: cenários em Gherkin
- `steps/`: implementação dos passos
- `pages/`: Page Objects das telas
- `api/`: chamadas da API
- `support/`: contexto dos cenários e geração de dados de teste