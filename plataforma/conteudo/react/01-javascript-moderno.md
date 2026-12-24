---
titulo: O JavaScript que aparece no React
resumo: Ler arrow functions, destructuring, spread, map, filter, find e módulos, e prever o que cada trecho devolve.
nivel: basico
tipo: aula
duracaoMin: 65
objetivos:
  - Prever o que uma arrow function devolve, com e sem chaves
  - Diferenciar a cópia de um objeto de um segundo nome para o mesmo objeto
  - Escolher entre map, filter e find de acordo com a pergunta
  - Reconhecer as duas formas de exportar e importar código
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
    descricao: "Desestruturação de objetos, listas e módulos, com apelidos para os campos. É a sintaxe com que um componente recebe os dados dele."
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
  - titulo: Python Tutor para JavaScript
    url: https://pythontutor.com/javascript.html
    descricao: Mostra o código executando linha por linha, com setas ligando cada variável ao seu objeto. Cole ali o trecho sobre cópias desta aula e veja quando dois nomes apontam para a mesma coisa. Em inglês, sem cadastro.
    tipo: ferramenta
  - titulo: JSchallenger
    url: https://www.jschallenger.com/javascript-practice/
    descricao: Desafios curtos corrigidos no navegador, em inglês. Escolha os grupos "JavaScript arrays" e "JavaScript objects", que são o assunto desta aula. Parte dos exercícios é gratuita; não é preciso assinar.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Qual linha cria uma versão aprovada do pedido **sem alterar** o objeto original?"
    opcoes:
      - texto: "`const nova = pedido; nova.status = 'Aprovada';`"
        explicacao: "A primeira parte não copia nada: `nova` e `pedido` são dois nomes para o mesmo objeto, então a mudança aparece nos dois."
      - texto: "`const nova = { ...pedido, status: 'Aprovada' };`"
        correta: true
        explicacao: "O spread copia os campos para um objeto novo, e o `status` escrito depois substitui o copiado. O original fica como estava."
      - texto: "`const nova = { status: 'Aprovada', ...pedido };`"
        explicacao: "O original fica intacto, mas a versão nova não sai aprovada. Repare em qual dos dois status é escrito por último."
  - tipo: quiz
    enunciado: "O que `lista.map((s) => { s.titulo; })` devolve para uma lista de quatro itens?"
    opcoes:
      - texto: "Uma lista com os quatro títulos."
        explicacao: "Seria assim se a função devolvesse o título. Olhe de novo o que muda quando há chaves depois da seta."
      - texto: "Uma lista vazia."
        explicacao: "O `map` devolve sempre a mesma quantidade de itens que recebeu. O problema está no conteúdo de cada posição."
      - texto: "Uma lista com quatro `undefined`."
        correta: true
        explicacao: "Com chaves e sem `return`, a função não devolve nada, e o `map` guarda `undefined` em cada posição. Em React, o sintoma é uma lista que não aparece na tela."
      - texto: "Um erro, porque falta o `return`."
        explicacao: "O código é válido e não gera mensagem nenhuma. É por isso que esse engano demora a ser percebido."
  - tipo: quiz
    enunciado: |
      O que este código imprime?

      ```js
      const pedido = { id: 1, status: 'Aberta' };
      const copia = { ...pedido };
      const outro = pedido;

      copia.status = 'Aprovada';
      outro.status = 'Recusada';

      console.log(pedido.status);
      ```
    opcoes:
      - texto: "`Recusada`"
        correta: true
        explicacao: "`outro` é só um segundo nome para o objeto de `pedido`, então a alteração aparece nos dois. A mudança em `copia` ficou no objeto novo, criado pelo spread."
      - texto: "`Aprovada`"
        explicacao: "Essa mudança foi feita em `copia`. Veja se `copia` e `pedido` são o mesmo objeto."
      - texto: "`Aberta`"
        explicacao: "Isso valeria se as duas variáveis fossem cópias. Uma delas não é."
      - texto: "Um erro, porque `const` não deixa alterar o objeto."
        explicacao: "`const` impede que o nome receba outro valor. Os campos de dentro do objeto podem mudar."
  - tipo: quiz
    enunciado: "`lista.find((s) => s.id === 99)` não encontrou nenhum item. O que acontece se a linha seguinte ler `.titulo` do resultado?"
    opcoes:
      - texto: "O título vem como texto vazio."
        explicacao: "O JavaScript não inventa um valor do tipo esperado. Veja o que o `find` devolve quando ninguém passa no teste."
      - texto: "O título vem do primeiro item da lista."
        explicacao: "O `find` devolve o primeiro que passa no teste. Aqui nenhum passou."
      - texto: "Vem uma lista vazia, sem título."
        explicacao: "Quem devolve lista é o `filter`. O `find` trabalha com um item só."
      - texto: "O programa para com um erro de leitura."
        correta: true
        explicacao: "O `find` devolve `undefined`, e ler um campo de `undefined` gera `Cannot read properties of undefined`. Por isso se confere o resultado antes de usar."
  - tipo: quiz
    enunciado: "A tela precisa mostrar, só para os pedidos do Financeiro, textos como `#1 Acesso ao relatório`. Qual combinação serve?"
    opcoes:
      - texto: "`find` para achar os do Financeiro e `map` para montar os textos."
        explicacao: "O `find` para no primeiro que encontra e devolve um item, não uma lista. Os outros pedidos ficariam de fora."
      - texto: "Só `map`, com a condição dentro da função."
        explicacao: "O `map` não descarta ninguém: a lista sairia com o mesmo tamanho, com buracos no lugar das outras áreas."
      - texto: "`filter` para separar os do Financeiro e `map` para montar os textos."
        correta: true
        explicacao: "São duas perguntas diferentes. O `filter` responde quais itens ficam, e o `map`, como cada um deve aparecer."
      - texto: "Só `filter`, devolvendo o texto no lugar da condição."
        explicacao: "A função do `filter` responde sim ou não para cada item. O texto valeria como \"sim\", e os objetos voltariam inteiros."
  - tipo: quiz
    enunciado: |
      O arquivo `dados.js` tem esta linha:

      ```js
      export const solicitacoes = [];
      ```

      Outro arquivo escreveu `import solicitacoes from './dados.js';` e recebeu um erro. Por quê?
    opcoes:
      - texto: "A exportação é nomeada, e o nome precisa vir entre chaves."
        correta: true
        explicacao: "Sem chaves, o `import` procura a exportação padrão do arquivo, e `dados.js` não tem uma. O certo é `import { solicitacoes } from './dados.js';`."
      - texto: "Uma lista vazia não pode ser exportada."
        explicacao: "Qualquer valor pode ser exportado, inclusive uma lista sem itens."
      - texto: "O nome no `import` deveria ser diferente do nome no `export`."
        explicacao: "Escolher outro nome é possível em um dos tipos de exportação, mas nunca obrigatório."
      - texto: "Só funções podem ser importadas; dados precisam ser copiados."
        explicacao: "Módulos exportam funções, listas, objetos e textos do mesmo jeito."
---

Quem lê um componente React pela primeira vez costuma tropeçar no JavaScript, e não no React. Parênteses seguidos de uma seta, três pontos no meio de um objeto, `map` dentro da tela: tudo isso é sintaxe da linguagem. São poucas peças, e elas se repetem em todos os arquivos deste módulo.

Os exemplos usam sempre esta lista de solicitações:

```js
export const solicitacoes = [
  { id: 1, titulo: 'Acesso ao relatório de vendas', solicitante: 'Ana', area: 'Financeiro', status: 'Aberta' },
  { id: 2, titulo: 'Troca de notebook', solicitante: 'Bruno', area: 'TI', status: 'Em análise' },
  { id: 3, titulo: 'Cadastro de fornecedor', solicitante: 'Carla', area: 'Operações', status: 'Aprovada' },
  { id: 4, titulo: 'Licença do Power BI', solicitante: 'Bruno', area: 'Financeiro', status: 'Aberta' },
];
```

## const, let e arrow functions

`const` cria um nome que não pode receber outro valor. `let` cria um nome que pode, como um contador. O costume é usar `const` em tudo e deixar `let` para quando o valor muda de verdade. O `var`, comum em código antigo, tem regras confusas sobre onde o nome vale, e quase não aparece em projetos atuais.

Uma **arrow function** é um jeito curto de escrever função:

```js
const somar = (a, b) => a + b;

const saudar = (nome) => {
  const texto = `Olá, ${nome}`;
  return texto;
};

somar(2, 3);    // 5
saudar('Ana');  // 'Olá, Ana'
```

Na primeira, o que vem depois da seta já é a resposta. Na segunda há chaves, então a resposta só sai se houver `return`. Sem ele, a função termina e devolve `undefined`, que significa "nada foi definido aqui".

| Código | O que devolve para `{ titulo: 'Troca' }` |
|---|---|
| `(s) => s.titulo` | `'Troca'` |
| `(s) => { return s.titulo; }` | `'Troca'` |
| `(s) => { s.titulo; }` | `undefined` |

O texto entre crases é um **template literal**. O que está em `${}` é substituído pelo valor.

## Tirar campos de um objeto

**Destructuring**, ou desestruturação, copia campos de um objeto para variáveis com o mesmo nome:

```js
const pedido = { id: 1, titulo: 'Troca de notebook', status: 'Aberta' };

const { titulo, status } = pedido;
// titulo vale 'Troca de notebook' e status vale 'Aberta'
```

A mesma sintaxe funciona no parâmetro de uma função. É assim que um componente React recebe os dados dele: `function Cartao({ titulo, status })`.

Com listas usam-se colchetes, e o que vale é a posição:

```js
const [primeiro, segundo] = ['Ana', 'Bruno']; // primeiro é 'Ana', segundo é 'Bruno'
```

## Copiar é diferente de dar outro nome

Uma variável que guarda um objeto guarda, na verdade, o caminho até ele. Por isso `const outro = pedido` não cria um segundo pedido: cria um segundo nome para o mesmo.

Para copiar, usa-se o **spread**, os três pontos que espalham o conteúdo de um objeto ou lista dentro de outro:

```js
const outro = pedido;                               // mesmo objeto, dois nomes
const aprovado = { ...pedido, status: 'Aprovada' }; // objeto novo, com um campo trocado
const comNovo = [...['Ana', 'Bruno'], 'Carla'];     // ['Ana', 'Bruno', 'Carla']
```

| Expressão | Resultado |
|---|---|
| `outro === pedido` | `true`: é o mesmo objeto |
| `aprovado === pedido` | `false`: é outro objeto |
| `pedido.status` | `'Aberta'`: não foi alterado |
| `aprovado.status` | `'Aprovada'` |

A ordem dentro das chaves importa, porque o campo escrito por último vence. Em `{ status: 'Aprovada', ...pedido }`, o status antigo é escrito depois e cobre o novo.

Por que tanto cuidado em não alterar o original? O React compara o valor antigo com o novo para saber se precisa redesenhar a tela. Se o código altera o mesmo objeto, ele compara uma coisa com ela mesma e conclui que nada mudou. Uma cópia deixa a mudança visível.

## map, filter e find

Três funções das listas resolvem quase tudo, e nenhuma altera a lista original:

| Função | Pergunta que responde | Devolve |
|---|---|---|
| `filter` | Quais itens passam no teste? | Lista com zero ou mais itens |
| `map` | Como fica cada item transformado? | Lista do mesmo tamanho |
| `find` | Qual é o primeiro que passa no teste? | Um item, ou `undefined` |

Veja as três sobre a lista de solicitações, com o resultado ao lado:

```js
const abertas = solicitacoes.filter((s) => s.status === 'Aberta');
// 2 itens: os de id 1 e 4

const linhas = abertas.map(({ id, titulo, solicitante }) => `#${id} ${titulo} (${solicitante})`);
// ['#1 Acesso ao relatório de vendas (Ana)', '#4 Licença do Power BI (Bruno)']

const notebook = solicitacoes.find((s) => s.id === 2);
// { id: 2, titulo: 'Troca de notebook', ... }

const inexistente = solicitacoes.find((s) => s.id === 99);
// undefined

solicitacoes.length;
// 4: a lista original continua inteira
```

Combinadas com o spread, elas trocam um item sem mexer nos outros. Este padrão aparece em toda tela que edita uma lista:

```js
const nova = solicitacoes.map((s) => (s.id === 1 ? { ...s, status: 'Aprovada' } : s));
```

Leia assim: para o item de id 1, devolva uma cópia com o status novo; para os outros, devolva o próprio item. O sinal `?` com `:` é o **operador ternário**, um "se, senão" que cabe em uma linha.

## Dois tipos de exportação

Cada arquivo é um **módulo**: o que está nele só é visto por fora se for exportado. A lista do começo da aula usa a exportação **nomeada**. Quem importa escreve o nome exato, entre chaves:

```js
import { solicitacoes } from './dados.js';
```

A outra forma é a exportação **padrão**, uma por arquivo. Quem importa não usa chaves e pode escolher o nome:

```js
// saudacao.js
export default function saudar(nome) {
  return `Olá, ${nome}`;
}
```

```js
// outro arquivo
import saudar from './saudacao.js';
```

Em projetos React, o comum é um componente por arquivo com exportação padrão, e funções de apoio com exportação nomeada.

## Confusões comuns

**"`const` congela o objeto."** Ela impede só trocar o nome por outro valor. `const pedido = {…}` seguido de `pedido.status = 'Recusada'` funciona, e altera o objeto.

**Devolver um objeto e receber `undefined`.** Em `() => { nome: 'Ana' }`, o JavaScript lê as chaves como início de um bloco de código. O objeto precisa de parênteses em volta: `() => ({ nome: 'Ana' })`.

**`Cannot read properties of undefined (reading 'titulo')`.** O `find` não encontrou nada, e o código tentou ler um campo mesmo assim. O caso em que o item não existe precisa de tratamento.

**"O spread copia tudo."** Ele copia só o primeiro nível. Se um campo é outro objeto, a cópia e o original continuam dividindo esse objeto interno.

## O que levar daqui

- Arrow function com chaves precisa de `return`; sem chaves, a expressão já é a resposta.
- Atribuir um objeto a outra variável não copia. O spread copia, e o campo escrito por último vence.
- `filter` escolhe, `map` transforma, `find` localiza um. Os três deixam a lista original intacta.
- `import { nome }` para exportação nomeada, `import nome` para a padrão.
