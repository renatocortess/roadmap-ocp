---
titulo: "Promises e async/await"
resumo: "Esperar respostas de bancos e APIs sem travar o programa, fazer consultas ao mesmo tempo e tratar as falhas."
nivel: basico
tipo: aula
duracaoMin: 90
objetivos:
  - "Explicar o que é uma Promise e o que o await faz com ela"
  - "Escolher entre esperar em sequência e disparar tudo junto com Promise.all"
  - "Tratar falhas de rede e respostas de erro com try/catch"
  - "Reconhecer um await esquecido pelo sintoma"
videos:
  - youtubeId: "Zl_jF7umgcs"
    titulo: "Async await: o que é e como funciona - JavaScript"
    canal: "Roger Melo | JavaScript"
    idioma: pt
    duracaoSeg: 327
    descricao: "Resumo de cinco minutos sobre o que as duas palavras fazem. Assista antes de ler os exemplos."
  - youtubeId: "U_eGa7LEsDk"
    titulo: "Explorando async await | JavaScript"
    canal: "Roger Melo | JavaScript"
    idioma: pt
    duracaoSeg: 1730
    descricao: "Aprofunda o assunto com tratamento de erros e requisições em paralelo, os dois pontos em que mais se erra no trabalho."
referencias:
  - titulo: "Usando promises"
    url: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Using_promises
    descricao: "Guia da linguagem sobre encadeamento, erros e composição de promises."
    tipo: documentacao
  - titulo: "async function"
    url: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/async_function
    descricao: "O que uma função async devolve e como ela se comporta quando falha."
    tipo: documentacao
  - titulo: "Promise.all()"
    url: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Promise/all
    descricao: "Regras do método que espera várias promises, inclusive quando uma delas é rejeitada."
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "`const lista = listar();` seguido de `console.log(lista.length)` imprime `undefined`, embora `listar` seja uma função async que devolve um array. Por quê?"
    opcoes:
      - texto: "O array ainda estava vazio quando foi lido."
        explicacao: "Um array vazio tem `length` igual a 0. `undefined` mostra que `lista` nem é um array."
      - texto: "Funções async não podem devolver arrays."
        explicacao: "Podem devolver qualquer valor. Ele chega embrulhado em uma Promise."
      - texto: "Faltou o `await`, e `lista` é uma Promise."
        correta: true
        explicacao: "Uma função async sempre devolve uma Promise, e Promise não tem `length`. Com `await listar()`, você recebe o array."
  - tipo: quiz
    enunciado: "Um painel faz três consultas independentes, de 300 ms cada. Qual código espera menos?"
    opcoes:
      - texto: "`await Promise.all([a(), b(), c()])`"
        correta: true
        explicacao: "As três começam juntas, e a espera total fica perto da mais lenta: cerca de 300 ms."
      - texto: "`await a(); await b(); await c();`"
        explicacao: "Cada consulta só começa depois que a anterior termina. São cerca de 900 ms."
      - texto: "`for (const f of [a, b, c]) { await f(); }`"
        explicacao: "O laço é outra forma de escrever a sequência. O tempo também soma."
  - tipo: quiz
    enunciado: "Uma API respondeu 404 à sua chamada com `fetch`, e o `catch` não rodou. O que explica isso?"
    opcoes:
      - texto: "O `fetch` só falha se não houver resposta; um 404 é uma resposta."
        correta: true
        explicacao: "O servidor recebeu o pedido e respondeu, então a Promise foi cumprida. É você que testa `resposta.ok` e lança o erro."
      - texto: "O `catch` não funciona com `await`, só com `.catch()`."
        explicacao: "Com `await`, uma Promise rejeitada vira uma exceção comum, e o `try/catch` a captura."
      - texto: "O erro 404 é tratado automaticamente pelo Node.js, que devolve uma lista vazia."
        explicacao: "O Node não interpreta o código de status nem inventa um resultado."
  - tipo: pratico
    enunciado: |
      A função `Promise.all` falha inteira se uma das consultas falhar. Mude o `src/painel.js` para usar `Promise.allSettled` e mostrar os totais que deram certo, mesmo que uma consulta falhe.

      Para simular, faça a consulta do status `Recusada` lançar um erro. Está pronto quando o programa imprimir três totais e, na quarta linha, `Recusada: falhou (banco ocupado)`.
    solucao: |
      ```js
      // src/painel.js
      import { setTimeout as esperar } from 'node:timers/promises';
      import * as repositorio from './repositorio-memoria.js';
      import { STATUS } from './validacao.js';

      async function listar(filtro) {
        await esperar(300);
        if (filtro.status === 'Recusada') throw new Error('banco ocupado');
        return repositorio.listar(filtro);
      }

      const resultados = await Promise.allSettled(STATUS.map((status) => listar({ status })));

      resultados.forEach((resultado, i) => {
        const texto = resultado.status === 'fulfilled'
          ? resultado.value.length
          : `falhou (${resultado.reason.message})`;
        console.log(`${STATUS[i]}: ${texto}`);
      });
      ```

      `Promise.allSettled` nunca é rejeitada. Cada resultado traz `status`, que é `fulfilled` (com `value`) ou `rejected` (com `reason`), na mesma ordem da lista original.

      O `forEach` aqui é seguro porque não há `await` dentro dele: as consultas já terminaram.
---

Uma consulta ao banco leva 50 milissegundos. Para o processador, é uma eternidade: daria para fazer milhões de operações nesse tempo. Se o programa parasse a cada consulta, uma API com vinte pessoas usando atenderia uma por vez. O Node.js faz o pedido, continua trabalhando e volta quando a resposta chega. O preço é que você precisa dizer onde esperar.

## Promise: um valor que ainda vai chegar

Uma **Promise** (promessa) é o objeto que representa esse resultado futuro. Ela está sempre em um de três estados:

- **pendente**: a resposta ainda não chegou;
- **cumprida**: chegou, e há um valor;
- **rejeitada**: falhou, e há um erro.

Toda função que fala com banco, arquivo ou rede devolve uma Promise. A palavra `await` pausa a função atual até a Promise terminar e entrega o valor pronto. Enquanto isso, o Node atende outras tarefas.

Só se usa `await` dentro de uma função marcada com `async` ou no nível principal de um módulo ESM. E uma função `async` sempre devolve uma Promise, mesmo que o `return` tenha um número.

## Esperar em sequência ou tudo junto

Crie o arquivo `src/painel.js` no projeto. Ele imita um banco que demora 300 ms e conta as solicitações de cada status:

```js
// src/painel.js
import { setTimeout as esperar } from 'node:timers/promises';
import * as repositorio from './repositorio-memoria.js';
import { STATUS } from './validacao.js';

// Imita uma consulta ao banco, que leva 300 ms.
async function listar(filtro) {
  await esperar(300);
  return repositorio.listar(filtro);
}

console.time('em sequência');
for (const status of STATUS) {
  const itens = await listar({ status });
  console.log(`${status}: ${itens.length}`);
}
console.timeEnd('em sequência');

console.time('tudo junto');
const listas = await Promise.all(STATUS.map((status) => listar({ status })));
listas.forEach((itens, i) => console.log(`${STATUS[i]}: ${itens.length}`));
console.timeEnd('tudo junto');
```

Rode `node src/painel.js`. Os totais são iguais, e os tempos, não: cerca de 1,2 segundo contra 0,3.

No laço, cada consulta espera a anterior. No segundo trecho, o `map` chama `listar` quatro vezes sem `await` e produz quatro Promises já em andamento. O `Promise.all` espera todas e devolve os resultados na ordem original.

A escolha sai de uma pergunta: **a segunda chamada precisa do resultado da primeira?** Se precisa (buscar o cliente e depois os pedidos dele), use a sequência. Se não precisa, dispare junto. O exagero também custa: mil chamadas simultâneas podem derrubar o serviço do outro lado.

## Quando dá errado: try, catch e finally

Um `await` em uma Promise rejeitada lança uma exceção, como qualquer erro. Este exemplo consulta uma API pública do IBGE e trata os problemas possíveis:

```js
// src/estados.js
const URL_ESTADOS = 'https://servicodados.ibge.gov.br/api/v1/localidades/regioes/SE/estados';

async function buscarEstados() {
  // Desiste se a resposta demorar mais de 5 segundos.
  const resposta = await fetch(URL_ESTADOS, { signal: AbortSignal.timeout(5000) });
  if (!resposta.ok) {
    throw new Error(`O serviço respondeu ${resposta.status}`);
  }
  return resposta.json();
}

try {
  const estados = await buscarEstados();
  console.log(estados.map((estado) => estado.sigla).join(', '));
} catch (erro) {
  console.error('Não foi possível buscar os estados:', erro.message);
  process.exitCode = 1;
} finally {
  console.log('Consulta encerrada.');
}
```

Há três cuidados aqui:

1. **Limite de tempo.** Sem ele, uma API lenta segura o seu programa por muito tempo.
2. **Teste de `resposta.ok`.** O `fetch` só rejeita quando não há resposta, como em uma queda de rede. Um 404 ou um 500 são respostas, e cabe a você tratá-los como falha.
3. **`finally`.** Roda com sucesso ou com erro. Serve para fechar o que foi aberto.

Repare que `buscarEstados` não tem `try`. Ela deixa o erro subir para quem chamou, que sabe o que fazer com ele. Capture onde existe uma decisão a tomar, e não em toda função.

## Erros comuns

**`Promise { <pending> }` no console, ou `undefined` em um campo que existe.** Faltou o `await`. É o erro número um, e o programa não avisa.

**`forEach` com `async`.** O `forEach` ignora as Promises que recebe, então o código seguinte roda antes do fim. Use `for...of` com `await`, ou `Promise.all` com `map`:

```js
let total = 0;
// Errado: o forEach não espera, e total ainda é 0 na linha seguinte
STATUS.forEach(async (status) => { total += (await listar({ status })).length; });

// Certo
for (const status of STATUS) total += (await listar({ status })).length;
```

**`catch` vazio.** Engolir o erro faz o programa parecer saudável enquanto perde dados. No mínimo, registre a mensagem.

**Promise sem ninguém esperando.** Se ela for rejeitada e não houver `catch`, o Node encerra o processo inteiro. Toda chamada assíncrona precisa de um `await` ou de um `.catch()`.

**`return` sem `await` dentro de `try`.** Em `try { return listar(); }`, a função sai antes de a Promise terminar, e o `catch` local não vê a falha. Ali, escreva `return await listar();`.

## O que levar daqui

- Uma Promise é um resultado que ainda vai chegar, e `await` entrega o valor pronto.
- Chamadas independentes vão com `Promise.all`; dependentes, em sequência.
- `fetch` não falha em 404 ou 500: teste `resposta.ok`.
- Dê um limite de tempo a toda chamada externa.
- Deixe o erro subir até quem sabe decidir, e nunca o esconda.
