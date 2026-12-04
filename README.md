# GoRest API — Automação de Testes

[![GitHub Actions](https://github.com/icaromarinho/api-gorest/actions/workflows/cypress.yml/badge.svg)](https://github.com/icaromarinho/api-gorest/actions/workflows/cypress.yml)

Projeto de automação de testes de API desenvolvido com **Cypress e JavaScript**, utilizando a API pública [GoRest](https://gorest.in/) como base para validar operações de gerenciamento de usuários.

O objetivo é demonstrar conhecimentos em automação de testes de API, validação de respostas HTTP, organização de suítes de testes, reutilização de comandos, gerenciamento de dados dinâmicos e integração contínua com GitHub Actions.

## 🛠️ Tecnologias utilizadas

- **JavaScript:** linguagem utilizada no desenvolvimento dos testes.
- **Cypress 16.3.0:** framework de automação de testes.
- **Faker 10.6.0:** geração de dados dinâmicos para os cenários de teste.
- **cypress-plugin-api 2.12.3:** plugin para execução e visualização de requisições HTTP no Cypress.
- **Node.js 22:** ambiente utilizado na integração contínua.
- **Git e GitHub:** versionamento e hospedagem do projeto.
- **GitHub Actions:** execução automatizada dos testes por meio de integração contínua (CI).

## 📋 Sobre o projeto

A [GoRest](https://gorest.in/) é uma API que disponibiliza endpoints para gerenciamento de usuários, permitindo realizar operações de criação, consulta, atualização e exclusão de registros.

Neste projeto, foram desenvolvidas suítes independentes para os métodos HTTP GET, POST, PUT, PATCH e DELETE, além de cenários específicos para validação da autenticação.

Os testes utilizam dados dinâmicos para evitar conflitos entre execuções. Sempre que necessário, os próprios testes criam os usuários utilizados durante a execução e realizam a limpeza dos registros ao final.

## 🧪 Cenários automatizados

O projeto contempla **36 casos de teste**, distribuídos em sete arquivos de especificação (*specs*).

| Suíte | Principais cenários |
|---|---|
| GET | Listagem, paginação, filtros e validação de parâmetros |
| POST | Cadastro de usuários e validação de campos obrigatórios |
| PUT | Atualização completa, body incompleto e usuário inexistente |
| PATCH | Atualização parcial e validação de dados inválidos |
| DELETE | Exclusão de usuários existentes e inexistentes |
| Autenticação | Requisições sem token de autenticação |
| Autenticação inválida | Requisições com token inválido |

### Detalhamento das validações

**GET**
- Listagem de usuários.
- Paginação de resultados.
- Filtros por status ativo e inativo.
- Filtros por gênero masculino e feminino.
- Combinação de filtros.
- Retorno de lista vazia quando não existem correspondências.
- Validação de parâmetros sem correspondência.
- Validação de parâmetros sem valor informado.

**POST**
- Cadastro de um novo usuário.
- Validação dos campos obrigatórios: `name`, `email`, `gender` e `status`.

**PUT**
- Atualização completa de um usuário.
- Rejeição de requisição com body incompleto.
- Rejeição de atualização de usuário inexistente.

**PATCH**
- Atualização parcial de um usuário.
- Rejeição de atualização com dados inválidos.

**DELETE**
- Exclusão de usuário existente.
- Tentativa de exclusão de usuário inexistente.

**Autenticação**
- Validação das operações POST, PUT, PATCH e DELETE sem token.
- Validação das mesmas operações com token inválido.

## 📁 Estrutura do projeto

```text
api-gorest/
│
├── .github/
│   └── workflows/
│       └── cypress.yml
│
├── cypress/
│   ├── e2e/
│   │   ├── auth.cy.js
│   │   ├── delete.cy.js
│   │   ├── get.cy.js
│   │   ├── invalid-auth.cy.js
│   │   ├── patch.cy.js
│   │   ├── post.cy.js
│   │   └── put.cy.js
│   │
│   └── support/
│       ├── commands.js
│       └── e2e.js
│
├── .gitignore
├── AGENTS.md
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md
```

### Organização

- **cypress/e2e:** contém as suítes e os casos de teste automatizados.
- **cypress/support/commands.js:** centraliza os comandos personalizados utilizados para executar as requisições HTTP.
- **cypress/support/e2e.js:** importa os comandos personalizados e o plugin da API.
- **cypress.config.js:** contém as configurações do Cypress.
- **.github/workflows/cypress.yml:** configura a execução automatizada dos testes no GitHub Actions.
- **.gitignore:** define os arquivos e diretórios que não devem ser versionados.
- **AGENTS.md:** reúne as diretrizes de desenvolvimento e os padrões arquiteturais adotados no projeto.
- **package.json:** contém as dependências e os scripts disponíveis para execução.
- **package-lock.json:** registra as versões das dependências utilizadas pelo projeto.

## 📌 Pré-requisitos

Antes de começar, certifique-se de possuir os seguintes recursos instalados:

- [Node.js](https://nodejs.org/) (versão 22 recomendada).
- npm (instalado junto com o Node.js).
- [Git](https://git-scm.com/).

## 📥 Instalação

### 1. Clonar o repositório

Abra o terminal e execute:

```bash
git clone https://github.com/icaromarinho/api-gorest.git
```

Entre na pasta do projeto:

```bash
cd api-gorest
```

### 2. Instalar as dependências

Execute o comando:

```bash
npm ci
```

Esse comando instala as dependências utilizando as versões registradas no arquivo `package-lock.json`.

## ⚙️ Configuração do token de autenticação

A API GoRest exige autenticação para realizar determinadas operações.

Para executar os testes localmente, é necessário possuir um token de acesso da GoRest.

Na raiz do projeto, crie um arquivo chamado `cypress.env.json` com a seguinte estrutura:

```json
{
  "token": "SEU_TOKEN_AQUI"
}
```

Substitua `SEU_TOKEN_AQUI` pelo seu token de autenticação.

**Importante:** o arquivo `cypress.env.json` está incluído no `.gitignore` e não deve ser enviado ao repositório. Não compartilhe seu token nem o adicione diretamente aos arquivos de teste.

## ▶️ Executando os testes

Para executar toda a suíte de testes em modo headless, utilize:

```bash
npm test
```

Também é possível abrir a interface do Cypress para acompanhar a execução dos testes:

```bash
npx cypress open
```

Na interface, selecione a opção **E2E Testing** para visualizar e executar os arquivos de especificação individualmente.

## 🔄 Integração contínua — GitHub Actions

O projeto utiliza GitHub Actions para executar automaticamente os testes em um ambiente de integração contínua (CI).

O workflow está configurado para executar nas seguintes situações:

- Push na branch `main`.
- Execução manual por meio da opção `workflow_dispatch` no GitHub Actions.

A execução utiliza:

- Ubuntu como ambiente de execução.
- Node.js 22.
- Instalação de dependências com `npm ci`.
- Execução dos testes com `npx cypress run`.

### Configuração do token no GitHub

Para que os testes funcionem na integração contínua, é necessário configurar o token da GoRest como um segredo do repositório.

No GitHub:

1. Acesse o repositório.
2. Entre em **Settings**.
3. Acesse **Secrets and variables → Actions**.
4. Clique em **New repository secret**.
5. Utilize o nome `GOREST_TOKEN`.
6. Informe seu token de autenticação como valor.

O workflow utiliza esse segredo por meio da variável de ambiente `CYPRESS_token`, permitindo que o Cypress disponibilize a credencial aos testes sem expô-la diretamente no código.

## 📄 Licença

Este projeto está licenciado sob a licença MIT.
Consulte o arquivo [LICENSE](LICENSE) para obter mais informações.

---

**Projeto desenvolvido para fins de estudo e portfólio profissional em Quality Assurance (QA).**