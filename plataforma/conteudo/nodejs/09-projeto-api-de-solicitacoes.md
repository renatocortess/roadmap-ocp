---
titulo: "Projeto: API de solicitações"
resumo: "Entregar a API que lê e grava solicitações no SQL Server, com validação, credenciais protegidas e testes."
nivel: avancado
tipo: projeto
duracaoMin: 300
objetivos:
  - "Entregar uma API REST que lê e grava no SQL Server"
  - "Proteger credenciais e responder a falhas sem expor detalhes internos"
  - "Testar as rotas sem depender do banco"
  - "Documentar o projeto para que outra pessoa o execute"
referencias:
  - titulo: "Usar o test runner do Node.js"
    url: https://nodejs.org/learn/test-runner/using-test-runner
    descricao: "Guia oficial, em inglês, da ferramenta de testes que já vem no Node."
    tipo: documentacao
  - titulo: "Pacote mssql (node-mssql)"
    url: https://github.com/tediousjs/node-mssql
    descricao: "Para consultar configuração, tipos e códigos de erro durante o projeto. Em inglês."
    tipo: documentacao
  - titulo: "Códigos de status HTTP"
    url: https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status
    descricao: "Para conferir se cada resposta usa o código certo."
    tipo: documentacao
---

As solicitações estão na tabela `dbo.Solicitacoes`, e três consumidores esperam por elas: a página em React, o painel em HTML e a integração com o WhatsApp do módulo Twilio. Todos vão chamar a mesma API, no mesmo formato. Se ela mudar um nome de campo, os três quebram. Por isso, o contrato abaixo faz parte da entrega.

Você já escreveu quase todas as peças ao longo das aulas. O trabalho agora é juntá-las, conferir os casos em que algo dá errado e deixar o projeto em condições de outra pessoa usar.

## O contrato

`GET /solicitacoes` devolve 200 com uma lista, da mais nova para a mais antiga. Aceita o filtro opcional `status`, com `Aberta`, `Em análise`, `Aprovada` ou `Recusada`:

```json
[
  {
    "id": 1,
    "titulo": "Acesso ao painel de vendas",
    "solicitante": "Ana",
    "area": "Financeiro",
    "status": "Aberta",
    "criadaEm": "2026-12-01T12:00:00.000Z"
  }
]
```

`POST /solicitacoes` recebe `titulo`, `solicitante` e `area`. Devolve 201 com o registro criado, no mesmo formato, ou 400 com `erro` e a lista `problemas`.

## O que entregar

- A API em `http://localhost:3000`, com as duas rotas, lendo e gravando na tabela `dbo.Solicitacoes`.
- As credenciais no `.env`, ignorado pelo Git, e um `.env.example` sem valores secretos.
- Testes automáticos da validação e das rotas, executados com `npm test`.
- O arquivo `requisicoes.http`, com um exemplo de cada resposta possível.
- Um `README.md` que permita a outra pessoa instalar e executar.

## Etapas sugeridas

**1. Reunir o código.** Confira se a estrutura chegou a esta forma e se `repositorio-memoria.js` e os arquivos de treino das primeiras aulas saíram do projeto:

```text
api-solicitacoes/
  src/
    servidor.js      abre o pool e inicia a API
    app.js           rotas e middlewares
    config.js        lê e confere as variáveis de ambiente
    banco.js         pool de conexões
    repositorio.js   consultas SQL
    validacao.js     regras dos dados de entrada
    erros.js         tratador central
    registro.js      log em JSON
  testes/
  .env.example
  .gitignore
  package.json
  package-lock.json
  requisicoes.http
  README.md
```

**2. Testar o contrato à mão.** Percorra o `requisicoes.http`: lista completa, filtro válido, filtro inválido, criação, criação sem campos, JSON quebrado e rota inexistente. Compare cada status com o contrato.

**3. Escrever os testes.** O Node já traz uma ferramenta de testes. Como `criarApp` recebe o repositório, o teste passa um falso e não precisa de banco. Comece por este arquivo e amplie:

```js
// testes/app.test.js
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { criarApp } from '../src/app.js';

// Repositório falso: responde na hora e guarda o que recebeu.
const recebidos = [];
const repositorio = {
  listar: async (filtro) => {
    recebidos.push(filtro);
    return [{ id: 1, titulo: 'Troca de notebook', status: 'Aberta' }];
  },
  criar: async (dados) => ({ id: 2, status: 'Aberta', ...dados }),
};

let servidor;
let base;
before(async () => {
  servidor = criarApp(repositorio).listen(0); // porta 0: o sistema escolhe uma livre
  await new Promise((resolve) => servidor.once('listening', resolve));
  base = `http://localhost:${servidor.address().port}`;
});
after(() => servidor.close());

test('GET /solicitacoes repassa o filtro de status', async () => {
  const resposta = await fetch(`${base}/solicitacoes?status=Aberta`);
  assert.equal(resposta.status, 200);
  assert.equal((await resposta.json()).length, 1);
  assert.deepEqual(recebidos.at(-1), { status: 'Aberta' });
});

test('GET /solicitacoes recusa status desconhecido', async () => {
  const resposta = await fetch(`${base}/solicitacoes?status=Fechada`);
  assert.equal(resposta.status, 400);
});
```

```bash
npm pkg set scripts.test="node --test"
npm test
```

Faltam os testes de criação, com dados válidos e inválidos, os da função `validarNova` e um em que o repositório falso lança um erro. Nesse último, confira que a resposta é 500 e não contém a mensagem original.

**4. Provocar falhas reais.** Pare o SQL Server com a API no ar e chame o GET. Inicie a API sem `DB_SENHA`. Envie `TI' OR 1=1 --` como título: o texto deve ser gravado exatamente assim, sem efeito algum.

**5. Escrever o README.** Inclua o que a API faz, os requisitos, como criar o `.env`, os comandos e a lista de rotas. Peça a alguém que clone e siga só o texto. O que a pessoa perguntar é o que falta.

## Critérios de avaliação

| Critério | Como o mentor confere |
|---|---|
| Contrato | Os nomes dos campos e os status são os descritos acima |
| Segurança do SQL | Nenhuma consulta concatena valores; o usuário do banco só tem `SELECT` e `INSERT` |
| Segredos | `.env` não aparece em nenhum commit, e o `.env.example` não tem senha |
| Entrada | O POST inválido devolve 400 com todos os problemas, e nada é gravado |
| Falhas | Com o banco parado, a resposta é 5xx, sem detalhe interno, e o log tem o código |
| Testes | `npm ci` e `npm test` passam em um clone novo, sem `.env` |
| Organização | Só `config.js` lê `process.env`, e só `repositorio.js` tem SQL |
| README | Outra pessoa executa o projeto sem ajuda |

## Como entregar

1. Trabalhe em uma branch, por exemplo `projeto-api`.
2. Faça commits pequenos, com mensagens que digam o que mudou.
3. Antes de enviar, rode `git status` e confirme que o `.env` não está na lista.
4. Abra um pull request para o mentor. Na descrição, explique como testar e cite uma decisão sobre a qual você teve dúvida.
5. Responda aos comentários com novos commits na mesma branch.

## Se sobrar tempo

- `PATCH /solicitacoes/:id/status`, com 404 para um registro inexistente. O usuário do banco vai precisar de mais uma permissão, só na coluna `Status`.
- Paginação no GET, sem mudar o formato da lista.
- A autenticação da aula anterior, em uma branch separada, para não quebrar os módulos que chamam a API sem token.
