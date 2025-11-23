# Banco API Tests

## Objetivo

Este projeto realiza testes automatizados na API REST do [banco-api](https://github.com/silvanapires/banco-api-tests), validando suas funcionalidades e contribuindo
a qualidade das operações.

## Stack Utilizada

-   **Node.js**
-   **Mocha** -- Framework de testes
-   **Chai** -- Biblioteca de asserções
-   **Supertest** -- Requisições HTTP para testes de API
-   **Mochawesome** -- Gerador de relatórios HTML
-   Outras dependências listadas no `package.json`

## Estrutura de Diretórios

    banco-api-tests/
    ├── test/
    │   ├── contas.test.js
    │   └── login.test.js
    │   └── transferencias.test.js
    ├── mochawesome-report/   # Criado automaticamente após execução dos testes
    ├── .env                  # Arquivo criado manualmente
    ├── .gitignore
    ├── package.json
    └── README.md

## Arquivo `.env`

O arquivo `.env` **não está incluso no repositório** e deve ser criado
pelo usuário. Formato esperado:

    BASE_URL=https://url-da-api.com

Essa variável será utilizada pelo Supertest para realizar as requisições
à API.

## Comandos para Execução

### Instalar dependências

    npm install

### Executar os testes

    npm test

### Gerar relatório HTML (mochawesome)

O relatório será gerado automaticamente no diretório
`mochawesome-report/` após a execução dos testes.

### Abrir relatório manualmente

Basta abrir o arquivo:

    mochawesome-report/mochawesome.html

## Documentações das Dependências

-   Mocha: https://mochajs.org/
-   Chai: https://www.chaijs.com/
-   Supertest: https://github.com/visionmedia/supertest
-   Mochawesome: https://github.com/adamgruber/mochawesome
