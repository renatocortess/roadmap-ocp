---
titulo: "Promises e async/await"
resumo: "Prever a ordem em que o código assíncrono executa, comparar espera em sequência com espera conjunta e entender como as falhas se propagam."
nivel: basico
tipo: aula
duracaoMin: 65
objetivos:
  - "Explicar o que é uma Promise e o que o await faz com ela"
  - "Prever a ordem das mensagens de um programa com await"
  - "Escolher entre esperar em sequência e disparar tudo junto, calculando o tempo de cada opção"
  - "Prever o que acontece quando uma chamada assíncrona falha"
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
  - titulo: "JavaScript Visualizer 9000"
    url: https://www.jsv9000.app/
    descricao: "Opcional, em inglês e sem cadastro. Antes de clicar em Run, escreva em um papel a ordem que você espera para A, B, C e D no exemplo que já vem aberto. Depois confira passo a passo."
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: |
      Em que ordem as letras aparecem? A função `esperar(100)` devolve uma Promise que termina em 100 ms.

      ```js
      async function buscar() {
        console.log('B');
        await esperar(100);
        console.log('C');
      }

      console.log('A');
      buscar();
      console.log('D');
      ```
    opcoes:
      - texto: "A, B, C, D"
        explicacao: "Seria essa a ordem se a chamada fosse `await buscar()`. Repare que quem chama não espera."
      - texto: "A, D, B, C"
        explicacao: "Chamar uma função async já começa a executá-la. Ela só cede a vez quando encontra um `await`."
      - texto: "A, B, D, C"
        correta: true
        explicacao: "A função começa na hora e imprime B. No `await`, ela pausa, e o programa segue para D. O C sai quando os 100 ms terminam."
      - texto: "B, A, D, C"
        explicacao: "Declarar a função não a executa. A primeira linha que roda é a que vem depois da declaração."
  - tipo: quiz
    enunciado: "`const lista = listar();` seguido de `console.log(lista.length)` imprime `undefined`, embora `listar` seja uma função async que devolve um array. Por quê?"
    opcoes:
      - texto: "O array ainda estava vazio quando foi lido."
        explicacao: "Um array vazio tem `length` igual a 0. `undefined` mostra que `lista` nem é um array."
      - texto: "Funções async não podem devolver arrays."
        explicacao: "Podem devolver qualquer valor. Pense em como esse valor chega a quem chamou."
      - texto: "O `console.log` executou antes de a função começar."
        explicacao: "A função começou na linha de cima. O problema está no que ela entrega de imediato."
      - texto: "`lista` é uma Promise, porque faltou o `await`."
        correta: true
        explicacao: "Uma função async sempre devolve uma Promise, e Promise não tem `length`. Com `await listar()`, vem o array."
  - tipo: quiz
    enunciado: |
      `buscarCliente` leva 200 ms, `buscarPedidos` leva 300 ms, e `buscarAvisos`, 400 ms. Quanto tempo este trecho leva, aproximadamente?

      ```js
      const cliente = await buscarCliente(7);
      const [pedidos, avisos] = await Promise.all([
        buscarPedidos(cliente.id),
        buscarAvisos(cliente.id),
      ]);
      ```
    opcoes:
      - texto: "600 ms"
        correta: true
        explicacao: "Primeiro os 200 ms do cliente. Depois as outras duas correm juntas, e a espera é a da mais lenta: 400 ms."
      - texto: "900 ms"
        explicacao: "Essa é a soma das três, como se cada uma esperasse a anterior. Veja o que o `Promise.all` faz com as duas últimas."
      - texto: "400 ms"
        explicacao: "Isso valeria se as três começassem ao mesmo tempo. A primeira linha tem o próprio `await`."
      - texto: "500 ms"
        explicacao: "Você somou o cliente com os pedidos. O `Promise.all` só termina quando todas as chamadas dele terminam."
  - tipo: quiz
    enunciado: "Uma API respondeu 404 à chamada com `fetch`, e o `catch` não rodou. O que explica isso?"
    opcoes:
      - texto: "O `fetch` só é rejeitado se não houver resposta, e um 404 é uma resposta."
        correta: true
        explicacao: "O servidor recebeu o pedido e respondeu, então a Promise foi cumprida. É o código que precisa testar `resposta.ok` e lançar o erro."
      - texto: "O `catch` não funciona com `await`, só com `.catch()`."
        explicacao: "Com `await`, uma Promise rejeitada vira uma exceção comum, e o `try/catch` a captura."
      - texto: "O Node.js trata o 404 sozinho e devolve uma lista vazia."
        explicacao: "O Node não interpreta o código de status nem inventa um resultado."
      - texto: "Faltou o bloco `finally`, que encaminha o erro para o `catch`."
        explicacao: "O `finally` é opcional e roda no fim, com ou sem erro. Ele não encaminha nada."
  - tipo: quiz
    enunciado: |
      `listar` é async e leva 10 ms. As duas listas têm 2 e 1 itens. O que o programa imprime?

      ```js
      let total = 0;

      ['Aberta', 'Aprovada'].forEach(async (status) => {
        const itens = await listar({ status });
        total += itens.length;
      });

      console.log(total);
      ```
    opcoes:
      - texto: "`3`"
        explicacao: "Esse é o total depois que as duas consultas terminam. Pergunte-se quem está esperando por elas."
      - texto: "`0`"
        correta: true
        explicacao: "O `forEach` dispara as duas funções e não espera nenhuma. O `console.log` roda antes de qualquer soma."
      - texto: "`2`"
        explicacao: "Para isso, o programa teria de esperar a primeira consulta e ignorar a segunda. O `forEach` trata as duas do mesmo jeito."
      - texto: "`Promise { <pending> }`"
        explicacao: "`total` é um número comum, declarado na primeira linha. Nenhuma Promise foi guardada nele."
  - tipo: quiz
    enunciado: "Um painel mostra quatro totais, cada um vindo de uma consulta. Se uma falhar, os outros três devem aparecer mesmo assim. O que usar?"
    opcoes:
      - texto: "`Promise.all`, dentro de um `try/catch`"
        explicacao: "O `catch` seria acionado na primeira falha, e os resultados das outras não chegariam ao seu código."
      - texto: "Quatro `await` em sequência, dentro de um só `try`"
        explicacao: "A primeira falha pula o resto do bloco. As consultas seguintes nem começam."
      - texto: "`Promise.allSettled`"
        correta: true
        explicacao: "Ela espera todas e devolve, para cada uma, se foi cumprida, com o valor, ou rejeitada, com o motivo."
---

Uma consulta ao banco leva 50 milissegundos. Para o processador, é uma eternidade: daria para fazer milhões de operações nesse tempo. Se o programa parasse a cada consulta, uma API com vinte pessoas usando atenderia uma por vez. O Node.js faz o pedido, continua trabalhando e volta quando a resposta chega. O preço é que o código precisa dizer onde esperar.

## Promise: um valor que ainda vai chegar

Uma **Promise** (promessa) é o objeto que representa esse resultado futuro. Ela está sempre em um de três estados:

- **pendente**: a resposta ainda não chegou;
- **cumprida**: chegou, e há um valor;
- **rejeitada**: falhou, e há um erro.

As funções que falam com banco e rede costumam devolver uma Promise. A palavra `await` pausa a função atual até a Promise terminar e entrega o valor pronto. Enquanto isso, o Node atende outras tarefas.

Só se usa `await` dentro de uma função marcada com `async` ou no nível principal de um módulo ESM. E uma função `async` sempre devolve uma Promise, mesmo que o `return` tenha um número.

## A ordem em que as linhas executam

Leia este programa e tente prever a saída antes de olhar:

```js
import { setTimeout as esperar } from 'node:timers/promises';

async function buscar() {
  console.log('2. pedido enviado');
  await esperar(300); // imita um banco que demora 300 ms
  console.log('4. resposta chegou');
  return 3;
}

console.log('1. começo');
const promessa = buscar();
console.log('3. o programa continua');

console.log('5. total:', await promessa);
```

```text
1. começo
2. pedido enviado
3. o programa continua
4. resposta chegou
5. total: 3
```

São três regras, e elas bastam para quase todo código:

1. **Chamar uma função async a executa na hora**, até o primeiro `await`. Por isso o 2 sai antes do 3.
2. **No `await`, a função pausa e quem a chamou continua.** Por isso o 3 sai antes do 4.
3. **Quem precisa do resultado também usa `await`.** Por isso o 5 é o último.

Se a chamada fosse `const total = await buscar();`, a ordem seria 1, 2, 4, 3, 5: o programa só passaria daquela linha com a resposta na mão.

## Esperar em sequência ou tudo junto

Um painel precisa da quantidade de solicitações em cada um dos quatro status. Cada consulta leva 300 ms:

```js
// A: em sequência
for (const status of STATUS) {
  const itens = await listar({ status });
  console.log(`${status}: ${itens.length}`);
}

// B: tudo junto
const listas = await Promise.all(STATUS.map((status) => listar({ status })));
listas.forEach((itens, i) => console.log(`${STATUS[i]}: ${itens.length}`));
```

Os totais são iguais. Os tempos, não:

| | Quando cada consulta começa | Espera total |
|---|---|---|
| A | depois que a anterior termina | 4 × 300 = 1.200 ms |
| B | todas no início | a da mais lenta: 300 ms |

Em B, o `map` chama `listar` quatro vezes sem `await` e produz quatro Promises já em andamento. O `Promise.all` espera todas e devolve os resultados na ordem original, mesmo que terminem em outra.

A escolha sai de uma pergunta: **a segunda chamada precisa do resultado da primeira?** Buscar o cliente e depois os pedidos dele pede sequência. Consultas independentes vão juntas. Os dois modos se combinam: espera-se o cliente (200 ms) e, com ele, disparam-se pedidos (300 ms) e endereços (100 ms) juntos. O total é 200 + 300 = 500 ms.

O exagero também custa: mil chamadas simultâneas podem derrubar o serviço do outro lado.

## Quando dá errado: try, catch e finally

Um `await` em uma Promise rejeitada lança uma exceção, como qualquer erro. Este exemplo consulta uma API e trata os problemas possíveis:

```js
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
  console.log(`${estados.length} estados`);
} catch (erro) {
  console.error('Não foi possível buscar os estados:', erro.message);
} finally {
  console.log('Consulta encerrada.');
}
```

| Situação | O que aparece |
|---|---|
| resposta 200 com quatro estados | `4 estados` e `Consulta encerrada.` |
| resposta 404 | `… O serviço respondeu 404` e `Consulta encerrada.` |
| sem rede | a mensagem de falha do `fetch` e `Consulta encerrada.` |

O caso do 404 só cai no `catch` por causa do `if`. O `fetch` é rejeitado quando não há resposta, como em uma queda de rede. Um 404 ou um 500 são respostas, e cabe ao código tratá-los como falha testando `resposta.ok`.

Repare que `buscarEstados` não tem `try`. Ela deixa o erro subir para quem chamou, que sabe o que fazer com ele. Captura-se onde existe uma decisão a tomar, e não em toda função.

### Uma falha entre várias

`Promise.all` é rejeitada assim que **uma** das Promises falha, e os outros resultados se perdem para quem chamou. Quando os que deram certo ainda servem, existe `Promise.allSettled`, que espera todas e nunca é rejeitada. Para três consultas em que a segunda falha, ela devolve:

```js
[
  { status: 'fulfilled', value: 12 },
  { status: 'rejected', reason: Error('banco ocupado') },
  { status: 'fulfilled', value: 5 },
]
```

Use `all` quando o conjunto só faz sentido completo, como cliente e pedidos na mesma tela. Use `allSettled` quando cada parte vale sozinha, como os quadros de um painel.

## Confusões comuns

**`await` esquecido.** O sintoma é `Promise { <pending> }` no console, ou `undefined` em um campo que deveria existir. O programa não avisa.

**`forEach` com `async`.** O `forEach` ignora as Promises que recebe, então o código seguinte roda antes do fim:

```js
let total = 0;
// Não espera: a linha seguinte ainda vê total igual a 0
STATUS.forEach(async (status) => { total += (await listar({ status })).length; });

// Espera cada consulta
for (const status of STATUS) total += (await listar({ status })).length;
```

**`catch` vazio.** Engolir o erro faz o programa parecer saudável enquanto perde dados. No mínimo, a mensagem precisa ser registrada.

**Promise sem ninguém esperando.** Se ela for rejeitada e não houver `catch`, o Node encerra o processo inteiro.

**`return` sem `await` dentro de `try`.** Em `try { return listar(); }`, a função sai antes de a Promise terminar, e o `catch` local não vê a falha. Ali, o certo é `return await listar();`.

## O que levar daqui

- Uma função async começa na hora, pausa no `await` e devolve uma Promise.
- Chamadas independentes vão com `Promise.all`, e o tempo é o da mais lenta. Em sequência, os tempos somam.
- `fetch` não falha em 404 ou 500: quem decide isso é o teste de `resposta.ok`.
- `Promise.all` falha inteira; `Promise.allSettled` conta o resultado de cada uma.
- Deixe o erro subir até quem sabe decidir, e nunca o esconda.
