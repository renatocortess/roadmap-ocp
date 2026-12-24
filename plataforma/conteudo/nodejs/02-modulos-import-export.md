---
titulo: "Módulos: import e export"
resumo: "Entender como um programa se divide em arquivos e ler os dois formatos de módulo do Node.js."
nivel: basico
tipo: aula
duracaoMin: 45
objetivos:
  - "Explicar o que um módulo deixa visível e o que ele esconde"
  - "Diferenciar exportação nomeada de exportação padrão"
  - "Reconhecer se um arquivo é ESM ou CommonJS e dizer o que decide isso"
  - "Diagnosticar um erro de importação lendo a mensagem"
videos:
  - youtubeId: "6Avdyl8YgWg"
    titulo: "#27 Módulos (Import-Export) - Curso Vanilão JavaScript"
    canal: "High Tech Cursos"
    idioma: pt
    duracaoSeg: 617
    descricao: "Mostra a exportação nomeada e a padrão passo a passo. O exemplo roda no navegador, em 2020, mas a sintaxe é a mesma do Node.js."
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
    enunciado: "O arquivo `datas.js` contém `export function formatar(data) { … }`. Em um projeto Node.js, qual importação funciona?"
    opcoes:
      - texto: "`import formatar from './datas.js';`"
        explicacao: "Sem chaves, você pede a exportação padrão, que esse arquivo não tem."
      - texto: "`import { formatar } from './datas.js';`"
        correta: true
        explicacao: "A função foi exportada pelo nome, então entra entre chaves, com o mesmo nome."
      - texto: "`import { formatar } from 'datas.js';`"
        explicacao: "Repare no começo do caminho. Assim, o Node entende que `datas.js` é um pacote e o procura na `node_modules`."
      - texto: "`import { formatar } from './datas';`"
        explicacao: "No Node, o caminho de um arquivo seu precisa estar completo. Ferramentas de front-end costumam completar o nome, o que confunde quem vem do React."
  - tipo: quiz
    enunciado: "Um projeto com `\"type\": \"module\"` recebeu a linha `const express = require('express');`, copiada de um tutorial. O que acontece ao executar?"
    opcoes:
      - texto: "Funciona, porque o Node converte `require` em `import`."
        explicacao: "O Node não reescreve o código. Ele segue o formato que o projeto declarou."
      - texto: "Dá erro, porque o Express só funciona em projetos CommonJS."
        explicacao: "O Express pode ser importado dos dois formatos. O problema está na forma de pedir o pacote, e não no pacote."
      - texto: "Dá erro, porque `require` não existe em módulos ESM."
        correta: true
        explicacao: "A mensagem é `require is not defined in ES module scope`. Nesse projeto, a linha certa é `import express from 'express';`."
      - texto: "Funciona, mas o pacote é carregado sem as funções exportadas."
        explicacao: "O programa nem chega a carregar o pacote: ele para nessa linha."
  - tipo: quiz
    enunciado: |
      Usando a função `validarNova` desta aula, o que a linha abaixo imprime?

      ```js
      console.log(validarNova({ titulo: '   ', solicitante: 'Ana' }));
      ```
    opcoes:
      - texto: "`[]`"
        explicacao: "Lista vazia quer dizer que os dados servem. Confira o que a função faz com um texto só de espaços."
      - texto: "`['area é obrigatório']`"
        explicacao: "Falta analisar o título. Veja o que `valor.trim()` devolve para três espaços."
      - texto: "`['titulo é obrigatório']`"
        explicacao: "A função percorre os três campos de `LIMITES`, e não só os que vieram no objeto."
      - texto: "`['titulo é obrigatório', 'area é obrigatório']`"
        correta: true
        explicacao: "O título vira texto vazio depois do `trim`, e a área veio como `undefined`, que não é texto. Os dois problemas entram na lista."
  - tipo: quiz
    enunciado: "Outro arquivo tenta `import { LIMITES } from './validacao.js'`, e o Node responde `does not provide an export named 'LIMITES'`. O que isso indica?"
    opcoes:
      - texto: "O arquivo `validacao.js` não foi encontrado."
        explicacao: "Se ele não existisse, a mensagem seria `ERR_MODULE_NOT_FOUND`. Aqui o arquivo foi achado e lido."
      - texto: "`LIMITES` existe no arquivo, mas é interno a ele."
        correta: true
        explicacao: "Sem `export`, a constante só é visível dentro do módulo. Foi uma escolha: quem usa a validação não precisa saber dos limites."
      - texto: "Uma constante não pode ser exportada, só funções."
        explicacao: "Pode. No mesmo arquivo, `STATUS` é uma constante exportada."
      - texto: "Faltou importar `STATUS` junto, porque ele vem antes no arquivo."
        explicacao: "Cada nome é importado de forma independente. A ordem no arquivo não obriga a nada."
  - tipo: quiz
    enunciado: "A API funciona no computador do Bruno, com Windows. No servidor Linux, para com `ERR_MODULE_NOT_FOUND` em `./Validacao.js`. O arquivo se chama `validacao.js`. Por que só lá?"
    opcoes:
      - texto: "O Linux exige caminhos completos, a partir da raiz do disco."
        explicacao: "Caminhos relativos, com `./`, funcionam nos dois sistemas."
      - texto: "O servidor usa CommonJS, e o Windows usa ESM."
        explicacao: "O formato vem do `package.json`, que é o mesmo nos dois lugares."
      - texto: "O arquivo não foi incluído na `node_modules` do servidor."
        explicacao: "A `node_modules` guarda pacotes de terceiros. O caminho começa com `./`, então é um arquivo do projeto."
      - texto: "O Linux diferencia maiúsculas de minúsculas no nome do arquivo."
        correta: true
        explicacao: "No Windows, `Validacao.js` e `validacao.js` levam ao mesmo arquivo. No Linux são dois nomes diferentes, e um deles não existe."
  - tipo: quiz
    enunciado: "Os dados saíram da memória e foram para o SQL Server. O projeto tem `validacao.js`, `repositorio-memoria.js` e `index.js`, como nesta aula. Que efeito a divisão em módulos tem nessa mudança?"
    opcoes:
      - texto: "Troca-se o repositório, e os outros dois arquivos quase não mudam."
        correta: true
        explicacao: "Quem usa o repositório conhece `listar` e `criar`, e não a forma como os dados são guardados. No `index.js`, mudam o `import` e a espera pela resposta do banco. A validação fica igual."
      - texto: "Os três arquivos precisam ser reescritos, porque todos lidam com solicitações."
        explicacao: "Eles lidam com o mesmo assunto por ângulos diferentes. Veja o que cada um sabe sobre onde os dados estão."
      - texto: "Muda só a validação, que passa a consultar os limites no banco."
        explicacao: "A validação confere os dados recebidos. Ela não guarda nem busca solicitações."
---

Um script de 40 linhas cabe em um arquivo. Um de 600 linhas, com validação, consulta ao banco e montagem de e-mail misturadas, vira um lugar em que ninguém quer mexer: para mudar uma regra, é preciso ler tudo. Módulos resolvem isso dividindo o programa em arquivos, cada um com um assunto.

## Um arquivo, um assunto

Em JavaScript, cada arquivo é um **módulo**. O que está dentro dele é privado até alguém dizer o contrário. A palavra `export` libera uma função ou um valor para fora, e `import` traz algo de outro módulo.

O exemplo desta aula é um programa com três arquivos. O primeiro confere os dados de uma nova solicitação:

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

O laço percorre os três campos de `LIMITES`, tenham eles vindo ou não. O `trim()` tira os espaços das pontas, e por isso um título feito só de espaços conta como vazio. Veja o que a função devolve em três casos:

| Entrada | Resultado |
|---|---|
| título, solicitante e área preenchidos | `[]` |
| falta a área | `['area é obrigatório']` |
| `undefined`, sem nada | os três campos aparecem como obrigatórios |

`LIMITES` não tem `export`: é detalhe interno. Se amanhã os limites vierem de outro lugar, ninguém de fora percebe.

## O repositório esconde onde os dados estão

O segundo arquivo guarda as solicitações, por enquanto na memória:

```js
// src/repositorio-memoria.js
const solicitacoes = [
  { id: 1, titulo: 'Acesso ao painel de vendas', solicitante: 'Ana', area: 'Financeiro', status: 'Aberta' },
  { id: 2, titulo: 'Troca de notebook', solicitante: 'Bruno', area: 'TI', status: 'Aprovada' },
  { id: 3, titulo: 'Compra de monitores', solicitante: 'Carla', area: 'Operações', status: 'Aberta' },
];

export function listar({ status } = {}) {
  if (!status) return solicitacoes;
  return solicitacoes.filter((item) => item.status === status);
}

export function criar({ titulo, solicitante, area }) {
  const nova = { id: solicitacoes.length + 1, titulo, solicitante, area, status: 'Aberta' };
  solicitacoes.push(nova);
  return nova;
}
```

**Repositório** é o nome comum para o módulo que sabe buscar e gravar dados. Quem o usa conhece duas funções, `listar` e `criar`, e não sabe onde os registros ficam. Na quinta aula, outro repositório toma o lugar deste e conversa com o SQL Server. O resto do programa quase não muda: o `index.js` importa o novo arquivo e passa a esperar a resposta do banco com `await`, assunto da próxima aula. Esse é o maior benefício da divisão.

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

console.table(repositorio.listar({ status: 'Aberta' }), ['id', 'titulo', 'solicitante']);
```

O pedido passa na validação, é criado e aparece no fim da lista. A solicitação do Bruno não entra, porque está `Aprovada`:

| id | titulo | solicitante |
|---|---|---|
| 1 | Acesso ao painel de vendas | Ana |
| 3 | Compra de monitores | Carla |
| 4 | Licença do Power BI | Ana |

Sem o `titulo` no pedido, a saída começaria com `titulo é obrigatório`, nada seria criado, e a tabela teria só as linhas 1 e 3.

## Quatro formas de importar

```js
import { validarNova } from './validacao.js';            // pelo nome, entre chaves
import * as repositorio from './repositorio-memoria.js'; // tudo, dentro de um objeto
import express from 'express';                           // a exportação padrão
import { readFile } from 'node:fs/promises';             // um módulo que já vem no Node
```

| | Nomeada | Padrão |
|---|---|---|
| Como se exporta | `export function validarNova` | `export default validarNova` |
| Como se importa | `import { validarNova } from …` | `import qualquerNome from …` |
| Quantas por arquivo | várias | uma |
| Quem escolhe o nome | quem exporta | quem importa |

A nomeada mantém o mesmo nome no projeto inteiro, o que facilita a busca, e o editor avisa quando o nome não existe. Por isso ela é a preferida no código do próprio time. Pacotes como o Express usam a padrão.

O começo do caminho também tem significado:

- `./` ou `../`: arquivo do projeto, a partir do arquivo atual.
- `node:`: módulo que vem com o Node.
- Nenhum dos dois: pacote que está na `node_modules`.

## ESM e CommonJS

O formato com `import` e `export` chama-se **ESM** (ECMAScript Modules) e é o padrão da linguagem. Antes dele, o Node tinha um formato próprio, o **CommonJS**, que ainda aparece em muitos tutoriais e projetos:

```js
// CommonJS: a mesma ideia, com outra sintaxe
const express = require('express');
module.exports = { validarNova };
```

Quem decide o formato de um arquivo `.js` é o campo `type` do `package.json` mais próximo. Com `"module"`, é ESM. Com `"commonjs"`, é CommonJS. As extensões `.mjs` e `.cjs` fixam o formato de um arquivo só, qualquer que seja o `type`.

Um projeto ESM importa pacotes CommonJS sem esforço. Em um projeto antigo, o melhor é seguir o formato que já existe, porque converter tudo é uma tarefa separada.

## Confusões comuns

As mensagens de importação parecem todas iguais, mas cada uma aponta para uma causa:

| Mensagem | O que quer dizer | Causa mais comum |
|---|---|---|
| `ERR_MODULE_NOT_FOUND` | o arquivo ou pacote não foi achado | falta `.js`, falta `./`, ou maiúscula trocada |
| `does not provide an export named 'x'` | o arquivo foi achado, e o nome não | falta `export`, ou o nome está errado |
| `require is not defined in ES module scope` | sintaxe CommonJS em arquivo ESM | código copiado de tutorial antigo |
| `Cannot use import statement outside a module` | sintaxe ESM em arquivo CommonJS | o `type` do projeto é `commonjs` |

A maiúscula trocada engana porque depende do sistema: `Validacao.js` e `validacao.js` são o mesmo arquivo no Windows, mas não em um servidor Linux.

Outro caso difícil de ver são **dois módulos que se importam um ao outro**. O programa pode ler um valor antes de ele existir. A saída é levar o que é comum para um terceiro arquivo.

## O que levar daqui

- Cada arquivo é um módulo, e só sai dele o que tem `export`.
- Chaves pedem uma exportação pelo nome; sem chaves, vem a padrão.
- Caminho de arquivo do projeto começa com `./` e termina com `.js`.
- `"type": "module"` liga o formato atual; `require` indica CommonJS.
- Separar a regra, os dados e a execução permite trocar uma parte sem reescrever as outras.
