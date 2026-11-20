# AGENTS.md — Instruções para desenvolvimento com IA

## 1. Sobre o projeto

Este projeto tem como objetivo desenvolver uma suíte de testes automatizados para a API GoRest, utilizando Cypress e JavaScript.

O projeto é voltado para automação de testes de API, aplicando boas práticas de desenvolvimento, organização, reutilização de código, independência dos testes e manutenção.

### Tecnologias utilizadas

- JavaScript
- Cypress 16.3.0
- GoRest API
- Faker (`@faker-js/faker`)
- Git e GitHub
- GitHub Actions para execução automatizada dos testes (CI)

### Objetivos principais

- Automatizar os principais métodos HTTP da API.
- Garantir a validação correta das respostas.
- Criar testes independentes e reutilizáveis.
- Utilizar dados dinâmicos para evitar conflitos.
- Manter uma arquitetura simples, organizada e de fácil manutenção.

---

## 2. Diretriz principal: respeitar a arquitetura existente

A suíte GET já foi desenvolvida, refatorada e executada com sucesso.

Ela deve ser considerada a principal referência para o desenvolvimento das demais suítes.

**Antes de implementar qualquer funcionalidade:**

1. Analise a suíte GET existente.
2. Consulte os comandos personalizados já implementados.
3. Verifique como a autenticação está configurada.
4. Observe os padrões de organização, nomenclatura e escrita.
5. Reutilize as soluções existentes sempre que possível.

Não crie uma arquitetura alternativa quando já existir uma solução estabelecida no projeto.

Não altere a suíte GET ou outros códigos existentes sem necessidade diretamente relacionada à tarefa solicitada.

---

## 3. Padrões de desenvolvimento

### 3.1. JavaScript

- Utilize JavaScript, seguindo o padrão já adotado no projeto.
- Mantenha uma escrita simples, clara e objetiva.
- Utilize nomes de variáveis e funções que representem claramente suas responsabilidades.
- Evite códigos duplicados.
- Evite abstrações desnecessárias.
- Não introduza complexidade sem uma justificativa técnica.

### 3.2. Cypress

- Utilize os recursos do Cypress já configurados no projeto.
- Utilize `cy.api()` para realizar as requisições HTTP, seguindo a implementação existente.
- Utilize os comandos personalizados para encapsular as operações da API.
- Mantenha as asserções e validações nos arquivos de teste.
- Não duplique a implementação de requisições que já esteja disponível em comandos personalizados.

### 3.3. Comandos personalizados

O projeto utiliza comandos personalizados para organizar e reutilizar as requisições HTTP.

Exemplos já existentes:

- `cy.postUser()`
- `cy.getUser()`
- `cy.deleteUser()`

Respeite a nomenclatura e o padrão de implementação existentes.

Os comandos devem ser responsáveis pela execução e encapsulamento das requisições.

Quando um comando encapsular uma operação assíncrona do Cypress, retorne a cadeia de execução (`return`) para permitir o encadeamento correto.

Não mova as asserções específicas dos cenários para os comandos personalizados.

Antes de criar um novo comando, verifique se já existe uma implementação equivalente.

---

## 4. Organização e independência dos testes

Cada suíte deve testar seu respectivo método HTTP de maneira independente.

As suítes não devem depender da execução de outras suítes nem da ordem em que os testes são executados.

Sempre que necessário, os próprios testes devem preparar os dados por meio de requisições POST e realizar a limpeza dos dados criados após a execução.

Seguir o padrão de preparação e limpeza já utilizado na suíte GET:

- `before()`: preparar os dados necessários para os testes.
- Testes (`it()`): executar as requisições e validar os resultados.
- `after()`: realizar a limpeza dos dados criados durante a preparação.

Utilize os IDs retornados pela API para identificar os registros que precisam ser excluídos.

Não utilize IDs fixos ou dependa de registros previamente existentes na API quando for possível criar os próprios dados de teste.

---

## 5. Massa de dados e Faker

O projeto utiliza a biblioteca `@faker-js/faker` para gerar dados dinâmicos.

Siga a implementação já existente, especialmente na geração de nomes e e-mails.

Exemplo do padrão utilizado:

`faker.internet.email().toLowerCase()`

Respeite os seguintes critérios:

- Utilize dados dinâmicos para evitar conflitos entre execuções.
- Mantenha os dados de teste organizados.
- Preserve o padrão atual de utilização do Faker.
- Não substitua dados dinâmicos por valores fixos sem justificativa.
- Não crie fixtures ou arquivos externos para armazenar dados quando a arquitetura existente não exigir isso.

**Importante:** a suíte GET mantém seu array de dados de teste diretamente no arquivo de especificação. Preserve essa decisão e não mova esse array para fixtures ou outros arquivos sem solicitação explícita.

---

## 6. API e autenticação

A API utilizada no projeto é a GoRest.

Preserve o domínio e os endpoints já configurados no projeto. A URL utilizada pelo projeto é baseada em:

`https://gorest.in/public/v2/users`

Não substitua o domínio por outro endereço sem autorização.

A autenticação deve seguir o mecanismo já implementado no projeto.

Regras:

- Reutilize a configuração de autenticação existente.
- Não crie mecanismos alternativos de autenticação sem necessidade.
- Não exponha tokens ou credenciais nos arquivos de teste.
- Não coloque credenciais diretamente no código.
- Não altere a configuração de ambiente sem solicitação.

---

## 7. Validações e asserções

As validações devem permanecer nos arquivos de especificação dos testes.

Siga o padrão da suíte GET, utilizando asserções claras e objetivas.

Sempre que aplicável, valide:

- Status code HTTP.
- Estrutura da resposta.
- Propriedades dos objetos retornados.
- Valores esperados.
- Identificadores dos registros.
- Resultado da operação realizada.

Não adicione validações redundantes que não contribuam para a confiabilidade do cenário.

As asserções devem verificar efetivamente o comportamento esperado da API, e não apenas a ausência de erros na requisição.

---

## 8. Boas práticas e restrições

O agente deve respeitar rigorosamente as seguintes regras:

1. Não modificar códigos existentes que já funcionam sem necessidade.
2. Não refatorar arquivos fora do escopo da tarefa.
3. Não alterar a arquitetura estabelecida sem autorização.
4. Não adicionar dependências sem necessidade e sem autorização.
5. Não criar arquivos desnecessários.
6. Não duplicar comandos ou funcionalidades existentes.
7. Não alterar configurações do Cypress sem justificativa.
8. Não modificar workflows do GitHub Actions sem solicitação.
9. Não remover funcionalidades existentes.
10. Não substituir soluções simples por abstrações complexas.
11. Não alterar o domínio da API.
12. Não expor tokens, senhas ou credenciais.
13. Não utilizar dados de usuários que não tenham sido criados pela própria execução do teste para realizar operações destrutivas.

Sempre priorize a menor alteração possível para concluir a tarefa solicitada.

---

## 9. Estratégia de trabalho e economia de contexto

O objetivo é utilizar o contexto e as ferramentas do agente de maneira eficiente, evitando operações desnecessárias.

Siga estas orientações:

### Antes de desenvolver

- Leia somente os arquivos relevantes para a tarefa.
- Utilize a suíte GET como referência quando estiver desenvolvendo novas suítes.
- Consulte `commands.js` quando precisar entender ou modificar comandos personalizados.
- Consulte arquivos de configuração somente quando a tarefa exigir.
- Não faça uma leitura completa do projeto a cada solicitação.

### Durante o desenvolvimento

- Implemente somente o que foi solicitado.
- Reaproveite códigos e soluções existentes.
- Evite refatorações não solicitadas.
- Não gere documentação adicional sem necessidade.
- Não repita análises já realizadas quando os arquivos não tiverem sido alterados.

### Após o desenvolvimento

- Revise as alterações realizadas.
- Execute apenas os testes necessários para validar a implementação.
- Não execute toda a suíte de testes automaticamente quando um teste específico for suficiente.
- Não repita execuções bem-sucedidas sem uma justificativa.
- Informe claramente quais arquivos foram criados ou modificados.
- Apresente um resumo das alterações e o resultado dos testes.

Não declare que um teste foi executado com sucesso se ele não tiver sido realmente executado.

---

## 10. Comunicação com o desenvolvedor

O desenvolvedor está construindo o projeto gradualmente e utiliza o Codex como apoio para implementação, análise e revisão de código.

Portanto:

- Explique de maneira simples e objetiva as soluções adotadas.
- Antes de realizar alterações estruturais ou que fujam do padrão existente, solicite autorização.
- Se identificar uma possível melhoria, apresente a sugestão antes de implementá-la quando ela alterar a arquitetura ou o comportamento existente.
- Não tome decisões importantes que contrariem as definições deste documento.
- Priorize soluções didáticas, profissionais e compatíveis com o nível de complexidade do projeto.

**Regra final:** o objetivo não é desenvolver a maior quantidade possível de código, mas construir uma suíte de testes de API confiável, organizada, reutilizável e de fácil manutenção, preservando a arquitetura já estabelecida.