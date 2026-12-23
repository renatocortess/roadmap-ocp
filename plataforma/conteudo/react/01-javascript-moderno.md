---
titulo: O JavaScript que você vai usar no React
resumo: Arrow functions, destructuring, spread, map, filter, find e módulos, só com o que aparece em qualquer componente React.
nivel: basico
tipo: aula
duracaoMin: 85
objetivos:
  - Escolher entre const e let e escrever arrow functions curtas
  - Extrair campos de objetos e copiar objetos e listas sem alterar o original
  - Transformar, filtrar e localizar itens de uma lista com map, filter e find
  - Separar código em módulos com export e import
videos:
  - youtubeId: "mgnSSwgTiFU"
    titulo: "Curso de JavaScript #04 - Map, Filter & Reduce"
    canal: "Felipe Rocha • Full Stack Club"
    idioma: pt
    duracaoSeg: 688
    descricao: "Mostra map, filter e reduce em exemplos curtos. Comece por ele: os dois primeiros aparecem em quase toda tela React. O reduce pode ficar para depois."
  - youtubeId: "diU9FI6jVdw"
    titulo: "Destructuring (JS): Tudo que você precisa saber!"
    canal: "LuizTools"
    idioma: pt
    duracaoSeg: 658
    descricao: "Desestruturação de objetos, listas e módulos, com apelidos para os campos. É a sintaxe que você vai usar para receber os dados de um componente."
  - youtubeId: "8xgqEBE1SKI"
    titulo: "04/10 Rest e Spread - JavaScript Antes do Framework (React ou Vue.js)"
    canal: "Origamid"
    idioma: pt
    duracaoSeg: 628
    descricao: "Explica os três pontos nos dois papéis, juntar e espalhar. Faz parte de uma série de 2019 sobre o JavaScript que vem antes de um framework; a sintaxe continua igual."
referencias:
  - titulo: Arrow functions
    url: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Functions/Arrow_functions
    descricao: Todas as formas de escrever uma arrow function e o que muda em relação à função comum.
    tipo: documentacao
  - titulo: Sintaxe de espalhamento (spread)
    url: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators/Spread_syntax
    descricao: Uso dos três pontos em listas, objetos e chamadas de função.
    tipo: documentacao
  - titulo: Array.prototype.map()
    url: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/map
    descricao: Referência do map, com links para filter e find no menu lateral.
    tipo: documentacao
  - titulo: Módulos JavaScript
    url: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Modules
    descricao: Guia de export e import, incluindo a exportação padrão.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Você quer trocar o status de um objeto sem alterar o original. Qual linha faz isso?"
    opcoes:
      - texto: "`const nova = { ...pedido, status: 'Aprovada' };`"
        correta: true
        explicacao: "O spread copia os campos para um objeto novo, e o `status` escrito depois substitui o copiado. O original fica como estava."
      - texto: "`const nova = pedido; nova.status = 'Aprovada';`"
        explicacao: "A primeira parte não copia nada: `nova` e `pedido` apontam para o mesmo objeto, então os dois mudam."
      - texto: "`const nova = { status: 'Aprovada', ...pedido };`"
        explicacao: "A ordem está invertida. O status antigo, que vem de `pedido`, é escrito por último e vence."
  - tipo: quiz
    enunciado: "O que `lista.map((s) => { s.titulo; })` devolve para uma lista de quatro itens?"
    opcoes:
      - texto: "Os quatro títulos."
        explicacao: "Seria assim sem as chaves: `(s) => s.titulo`. Com chaves, a função precisa de `return`."
      - texto: "Uma lista vazia."
        explicacao: "O `map` sempre devolve a mesma quantidade de itens que recebeu. O que se perde é o conteúdo."
      - texto: "Quatro vezes `undefined`."
        correta: true
        explicacao: "Com chaves e sem `return`, a função não devolve nada, e o `map` guarda `undefined` em cada posição. Em React, o sintoma é uma lista que não aparece na tela."
  - tipo: quiz
    enunciado: "`lista.find((s) => s.id === 99)` não encontrou nenhum item. O que ele devolve?"
    opcoes:
      - texto: "Uma lista vazia, `[]`."
        explicacao: "Quem devolve lista é o `filter`. O `find` devolve um único item."
      - texto: "`undefined`."
        correta: true
        explicacao: "Por isso, ler `.titulo` direto do resultado quebra quando o item não existe. Confira antes de usar."
      - texto: "Um erro, que interrompe o programa."
        explicacao: "O `find` em si não falha. O erro aparece na linha seguinte, se você tentar ler um campo de `undefined`."
      - texto: "`-1`."
        explicacao: "Esse é o retorno do `findIndex`, que procura a posição do item."
  - tipo: pratico
    enunciado: |
      Crie o arquivo `consultas.js` com três funções exportadas:

      1. `filtrarPorStatus(lista, status)`: devolve só os itens daquele status.
      2. `buscarPorId(lista, id)`: devolve um item.
      3. `mudarStatus(lista, id, novoStatus)`: devolve uma **nova lista**, com o status trocado só no item indicado.

      Está pronto quando este teste imprimir `true` cinco vezes:

      ```js
      import { solicitacoes } from './dados.js';
      import { filtrarPorStatus, buscarPorId, mudarStatus } from './consultas.js';

      console.log(filtrarPorStatus(solicitacoes, 'Aberta').length === 2);
      console.log(buscarPorId(solicitacoes, 3).titulo === 'Cadastro de fornecedor');

      const nova = mudarStatus(solicitacoes, 1, 'Aprovada');
      console.log(nova[0].status === 'Aprovada');
      console.log(solicitacoes[0].status === 'Aberta'); // a lista original não mudou
      console.log(nova[1] === solicitacoes[1]);         // quem não mudou é o mesmo objeto
      ```
    solucao: |
      ```js
      export const filtrarPorStatus = (lista, status) => lista.filter((s) => s.status === status);

      export const buscarPorId = (lista, id) => lista.find((s) => s.id === id);

      export const mudarStatus = (lista, id, novoStatus) =>
        lista.map((s) => (s.id === id ? { ...s, status: novoStatus } : s));
      ```

      A terceira é a que mais importa. O `map` percorre todos: para o item procurado, devolve uma cópia com o status novo; para os outros, devolve o próprio item.

      Se o quarto teste deu `false`, sua função alterou o objeto original. Procure uma atribuição como `s.status = novoStatus` e troque pela cópia com spread.
---

Quem abre um componente React pela primeira vez costuma tropeçar no JavaScript, e não no React. Chaves no lugar dos parâmetros, três pontos no meio de um objeto, `map` dentro da tela: é tudo sintaxe da linguagem. São poucas peças, e você vai usar todas elas em cada arquivo daqui em diante.

## Preparar uma pasta de testes

Tudo aqui roda no terminal, com o Node.js instalado:

```bash
mkdir js-para-react
cd js-para-react
npm init -y
npm pkg set type=module
```

A última linha liga os **módulos**, o formato em que um arquivo importa código de outro. Sem ela, o Node reclama do `import`.

Crie o arquivo `dados.js`:

```js
export const solicitacoes = [
  { id: 1, titulo: 'Acesso ao relatório de vendas', solicitante: 'Ana', area: 'Financeiro', status: 'Aberta' },
  { id: 2, titulo: 'Troca de notebook', solicitante: 'Bruno', area: 'TI', status: 'Em análise' },
  { id: 3, titulo: 'Cadastro de fornecedor', solicitante: 'Carla', area: 'Operações', status: 'Aprovada' },
  { id: 4, titulo: 'Licença do Power BI', solicitante: 'Bruno', area: 'Financeiro', status: 'Aberta' },
];
```

O `export` deixa a lista disponível para outros arquivos.

## const, let e arrow functions

Use `const` por padrão. Ela impede que o nome receba outro valor. Quando o valor precisar mudar, como em um contador, use `let`. O `var` antigo tem regras de escopo confusas, e você não precisa dele.

Uma **arrow function** é um jeito curto de escrever função:

```js
const somar = (a, b) => a + b;

const saudar = (nome) => {
  const texto = `Olá, ${nome}`;
  return texto;
};
```

Na primeira, o que vem depois da seta já é a resposta. Na segunda há chaves, então o `return` é obrigatório. Guarde essa diferença: ela causa boa parte dos erros de quem está começando.

O texto entre crases é um **template literal**. O que está em `${}` é substituído pelo valor.

## Tirar campos de um objeto

**Destructuring**, ou desestruturação, copia campos de um objeto para variáveis com o mesmo nome:

```js
const pedido = { id: 1, titulo: 'Troca de notebook', status: 'Aberta' };

const { titulo, status } = pedido;
console.log(titulo, status); // Troca de notebook Aberta
```

Funciona também no parâmetro da função, e é assim que um componente React recebe os dados dele. Com listas, usam-se colchetes, e o que vale é a posição:

```js
const [primeiro, segundo] = ['Ana', 'Bruno'];
```

## Copiar em vez de alterar

Os três pontos são o **spread**: espalham o conteúdo de um objeto ou lista dentro de outro.

```js
const aprovado = { ...pedido, status: 'Aprovada' }; // cópia com um campo trocado
const comNovo = [...['Ana', 'Bruno'], 'Carla'];     // cópia com um item a mais
```

Por que não mudar o original? O React compara o valor antigo com o novo para saber se precisa redesenhar a tela. Se você altera o mesmo objeto, ele compara uma coisa com ela mesma e conclui que nada mudou. Copiar é o que faz a tela atualizar.

## Trabalhar com listas

Três funções das listas resolvem quase tudo, e nenhuma delas altera a lista original:

| Função | Pergunta que responde | Devolve |
|---|---|---|
| `filter` | Quais itens passam no teste? | Lista com zero ou mais itens |
| `map` | Como fica cada item transformado? | Lista do mesmo tamanho |
| `find` | Qual é o primeiro que passa no teste? | Um item, ou `undefined` |

Crie o `principal.js`, que usa todas as peças juntas:

```js
import { solicitacoes } from './dados.js';

// 1. filter: fica só com quem passa no teste
const abertas = solicitacoes.filter((s) => s.status === 'Aberta');

// 2. map: transforma cada item em outra coisa, na mesma quantidade
const linhas = abertas.map(({ id, titulo, solicitante }) => `#${id} ${titulo} (${solicitante})`);

// 3. find: devolve o primeiro que passa no teste, ou undefined
const notebook = solicitacoes.find((s) => s.id === 2);

// 4. spread: copia o objeto e troca um campo, sem mexer no original
const aprovada = { ...notebook, status: 'Aprovada' };

console.log(linhas);
console.log(notebook.status, '->', aprovada.status);
console.log(solicitacoes.length, 'itens na lista original');
```

Execute com `node principal.js`:

```text
[
  '#1 Acesso ao relatório de vendas (Ana)',
  '#4 Licença do Power BI (Bruno)'
]
Em análise -> Aprovada
4 itens na lista original
```

Troque `solicitacoes.filter` por outra condição, como a área, e rode de novo antes de seguir.

## Dois tipos de exportação

O `dados.js` usa a exportação **nomeada**: quem importa escreve o nome exato, entre chaves. A outra forma é a exportação **padrão**, uma por arquivo:

```js
// saudacao.js
export default function saudar(nome) {
  return `Olá, ${nome}`;
}
```

```js
// outro arquivo: sem chaves, e o nome é você quem escolhe
import saudar from './saudacao.js';
```

Em projetos React, o comum é um componente por arquivo com exportação padrão, e funções de apoio com exportação nomeada.

## Erros comuns

**`Cannot use import statement outside a module`.** Faltou o `"type": "module"` no `package.json`. Rode `npm pkg set type=module`.

**`ERR_MODULE_NOT_FOUND` com o caminho do seu arquivo.** No Node, o `import` de um arquivo seu precisa da extensão: `./dados.js`, e não `./dados`.

**`Cannot read properties of undefined (reading 'titulo')`.** O `find` não encontrou nada, e o código tentou ler um campo mesmo assim. Trate o caso em que o item não existe.

**Devolver um objeto e receber `undefined`.** Em `() => { nome: 'Ana' }`, o JavaScript lê as chaves como bloco de código. Envolva o objeto em parênteses: `() => ({ nome: 'Ana' })`.

**Achar que o spread copia tudo.** Ele copia só o primeiro nível. Se um campo é outro objeto, a cópia e o original continuam dividindo esse objeto interno.

## O que levar daqui

- `const` por padrão, `let` quando o valor muda.
- Arrow function com chaves precisa de `return`; sem chaves, a expressão já é a resposta.
- Spread cria cópias, e o campo escrito por último vence.
- `filter` escolhe, `map` transforma, `find` localiza. Os três deixam a lista original intacta.
- `import { nome }` para exportação nomeada, `import nome` para a padrão.
