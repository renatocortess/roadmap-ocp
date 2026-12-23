---
titulo: "Módulos: import e export"
resumo: "Dividir o código em arquivos com responsabilidades claras e reconhecer os dois formatos de módulo do Node.js."
nivel: basico
tipo: aula
duracaoMin: 70
objetivos:
  - "Separar um programa em módulos com import e export"
  - "Escolher entre exportação nomeada e exportação padrão"
  - "Distinguir um arquivo ESM de um CommonJS e dizer qual formato o projeto usa"
  - "Corrigir os erros mais comuns de importação lendo a mensagem"
videos:
  - youtubeId: "6Avdyl8YgWg"
    titulo: "#27 Módulos (Import-Export) - Curso Vanilão JavaScript"
    canal: "High Tech Cursos"
    idioma: pt
    duracaoSeg: 617
    descricao: "Mostra a exportação nomeada e a padrão passo a passo. O exemplo roda no navegador, em 2020, mas a sintaxe é a mesma que você usa no Node.js."
referencias:
  - titulo: "Módulos JavaScript"
    url: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Modules
    descricao: "Guia da linguagem: exportar, importar, renomear e agrupar módulos."
    tipo: documentacao
  - titulo: "ECMAScript modules no Node.js"
    url: https://nodejs.org/docs/latest-v26.x/api/esm.html
    descricao: "Regras próprias do Node: extensão obrigatória, módulos internos e import.meta. Em inglês."
    tipo: documentacao
  - titulo: "Como o Node.js decide o formato do arquivo"
    url: https://nodejs.org/docs/latest-v26.x/api/packages.html
    descricao: "O papel do campo type do package.json e das extensões .mjs e .cjs. Em inglês."
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O arquivo `datas.js` contém `export function formatar(data) { … }`. Qual importação funciona?"
    opcoes:
      - texto: "`import formatar from './datas.js';`"
        explicacao: "Sem chaves, você pede a exportação padrão (`export default`), que esse arquivo não tem."
      - texto: "`import { formatar } from './datas.js';`"
        correta: true
        explicacao: "A função foi exportada pelo nome, então entra entre chaves, com o mesmo nome."
      - texto: "`import { formatar } from 'datas.js';`"
        explicacao: "Sem `./` no começo, o Node entende que `datas.js` é um pacote e o procura na `node_modules`."
      - texto: "`import { formatar } from './datas';`"
        explicacao: "No Node, o caminho de um arquivo seu precisa da extensão. Ferramentas de front-end costumam completar o nome, o que confunde quem vem do React."
  - tipo: quiz
    enunciado: "Você copiou da internet a linha `const express = require('express');` para um projeto com `\"type\": \"module\"`. O que acontece?"
    opcoes:
      - texto: "O código funciona, porque o Node converte `require` em `import`."
        explicacao: "O Node não reescreve o seu código. Em um arquivo ESM, a função `require` simplesmente não existe."
      - texto: "Dá erro, porque o pacote Express só funciona em projetos CommonJS."
        explicacao: "O Express pode ser importado dos dois formatos. O problema está na forma de pedir o pacote, e não no pacote."
      - texto: "Dá erro, porque `require` não existe em módulos ESM."
        correta: true
        explicacao: "A mensagem é `require is not defined in ES module scope`. Troque a linha por `import express from 'express';`."
  - tipo: pratico
    enunciado: |
      Crie o módulo `src/formatacao.js` com a função `resumir(solicitacao)`, que devolve um texto como `#1 Acesso ao painel de vendas (Ana, Aberta)`. Depois use a função em `src/index.js` para imprimir uma linha por solicitação.

      Está pronto quando `node src/index.js` listar todas as solicitações nesse formato e `index.js` não montar nenhum texto por conta própria.
    solucao: |
      ```js
      // src/formatacao.js
      export function resumir({ id, titulo, solicitante, status }) {
        return `#${id} ${titulo} (${solicitante}, ${status})`;
      }
      ```

      ```js
      // src/index.js
      import { resumir } from './formatacao.js';
      import * as repositorio from './repositorio-memoria.js';

      for (const solicitacao of repositorio.listar()) {
        console.log(resumir(solicitacao));
      }
      ```

      A função recebe um objeto e separa os campos já nos parênteses. Ela só devolve o texto, sem imprimir. Assim, serve também para um e-mail ou para uma página.
---

Um script de 40 linhas cabe em um arquivo. Um de 600 linhas, com validação, consulta ao banco e montagem de e-mail misturadas, vira um lugar em que ninguém quer mexer: para mudar uma regra, é preciso ler tudo. Módulos resolvem isso dividindo o programa em arquivos, cada um com um assunto.

## Um arquivo, um assunto

Em JavaScript, cada arquivo é um **módulo**. O que está dentro dele é privado até você dizer o contrário. A palavra `export` libera uma função ou um valor para fora, e `import` traz algo de outro módulo.

Continue no projeto `api-solicitacoes` da aula anterior. A primeira peça confere os dados de uma nova solicitação:

```js
// src/validacao.js
export const STATUS = ['Aberta', 'Em análise', 'Aprovada', 'Recusada'];

// Os mesmos tamanhos das colunas da tabela dbo.Solicitacoes.
const LIMITES = { titulo: 120, solicitante: 120, area: 60 };

// Devolve a lista de problemas. Lista vazia quer dizer que os dados servem.
export function validarNova(dados) {
  const problemas = [];
  for (const [campo, limite] of Object.entries(LIMITES)) {
    const valor = dados?.[campo];
    if (typeof valor !== 'string' || valor.trim() === '') {
      problemas.push(`${campo} é obrigatório`);
    } else if (valor.trim().length > limite) {
      problemas.push(`${campo} pode ter no máximo ${limite} caracteres`);
    }
  }
  return problemas;
}
```

`LIMITES` não tem `export`: é detalhe interno. Se amanhã os limites vierem de outro lugar, ninguém de fora percebe.

A segunda peça guarda as solicitações. Por enquanto, na memória:

```js
// src/repositorio-memoria.js
const solicitacoes = [
  { id: 1, titulo: 'Acesso ao painel de vendas', solicitante: 'Ana', area: 'Financeiro', status: 'Aberta', criadaEm: '2026-12-01T12:00:00.000Z' },
  { id: 2, titulo: 'Troca de notebook', solicitante: 'Bruno', area: 'TI', status: 'Aprovada', criadaEm: '2026-12-02T13:30:00.000Z' },
  { id: 3, titulo: 'Compra de monitores', solicitante: 'Carla', area: 'Operações', status: 'Aberta', criadaEm: '2026-12-03T17:45:00.000Z' },
];

export function listar({ status } = {}) {
  if (!status) return solicitacoes;
  return solicitacoes.filter((item) => item.status === status);
}

export function criar({ titulo, solicitante, area }) {
  const nova = {
    id: solicitacoes.length + 1,
    titulo,
    solicitante,
    area,
    status: 'Aberta',
    criadaEm: new Date().toISOString(),
  };
  solicitacoes.push(nova);
  return nova;
}
```

**Repositório** é o nome comum para o módulo que sabe buscar e gravar dados. Na quinta aula você troca este por outro que fala com o SQL Server, e quem o usa quase não muda. Esse é o maior benefício da divisão.

O terceiro arquivo junta as peças:

```js
// src/index.js
import * as repositorio from './repositorio-memoria.js';
import { validarNova } from './validacao.js';

const pedido = { titulo: 'Licença do Power BI', solicitante: 'Ana', area: 'Financeiro' };

const problemas = validarNova(pedido);
if (problemas.length > 0) {
  console.error(problemas.join('\n'));
} else {
  repositorio.criar(pedido);
}

console.table(repositorio.listar({ status: 'Aberta' }));
```

Execute com `node src/index.js`. A tabela traz três linhas, com a nova no fim. Apague o `titulo` do pedido e rode de novo: aparece `titulo é obrigatório` e nada é criado.

## Quatro formas de importar

```js
import { validarNova } from './validacao.js';          // pelo nome, entre chaves
import * as repositorio from './repositorio-memoria.js'; // tudo, dentro de um objeto
import express from 'express';                         // a exportação padrão
import { readFile } from 'node:fs/promises';           // um módulo que já vem no Node
```

A **exportação nomeada** obriga quem importa a usar o mesmo nome. Isso facilita a busca no projeto, e o editor avisa quando o nome não existe. A **exportação padrão** (`export default`) é única por arquivo, e quem importa escolhe o nome. Pacotes como o Express a usam. No seu código, prefira a nomeada.

O começo do caminho também tem significado:

- `./` ou `../`: arquivo seu, a partir do arquivo atual.
- `node:`: módulo que vem com o Node.
- Nenhum dos dois: pacote instalado na `node_modules`.

## ESM e CommonJS

O formato que você usou chama-se **ESM** (ECMAScript Modules) e é o padrão da linguagem. Antes dele, o Node tinha um formato próprio, o **CommonJS**, que ainda aparece em muitos tutoriais e projetos:

```js
// CommonJS: reconheça, mas não use em projeto novo
const express = require('express');
module.exports = { validarNova };
```

Quem decide o formato de um arquivo `.js` é o campo `type` do `package.json` mais próximo. Com `"module"`, é ESM. Com `"commonjs"`, que é o que o `npm init -y` grava, é CommonJS. Por isso rodamos `npm pkg set type=module`. As extensões `.mjs` e `.cjs` fixam o formato de um arquivo só, qualquer que seja o `type`.

Um projeto ESM importa pacotes CommonJS sem esforço. Em um projeto antigo, siga o formato que já existe, porque converter tudo é uma tarefa separada.

## Erros comuns

**`ERR_MODULE_NOT_FOUND` em um arquivo que existe.** Quase sempre falta o `.js` no fim do caminho. Confira também maiúsculas: `Validacao.js` e `validacao.js` são o mesmo arquivo no Windows, mas não em um servidor Linux.

**`does not provide an export named 'x'`.** O nome está errado, falta o `export` na origem, ou a exportação é padrão e você usou chaves.

**`Cannot use import statement outside a module`.** O projeto está como CommonJS. Rode `npm pkg set type=module`.

**`__dirname is not defined in ES module scope`.** Essa variável só existe no CommonJS. No ESM, use `import.meta.dirname`.

**Dois módulos que se importam um ao outro.** O programa pode ler um valor antes de ele existir. Leve o que é comum para um terceiro arquivo.

## O que levar daqui

- Cada arquivo é um módulo, e só sai dele o que tem `export`.
- Prefira exportações nomeadas e caminhos com `./` e `.js`.
- `"type": "module"` liga o formato atual; `require` indica CommonJS.
- Separar a regra, os dados e a execução permite trocar uma parte sem reescrever as outras.
