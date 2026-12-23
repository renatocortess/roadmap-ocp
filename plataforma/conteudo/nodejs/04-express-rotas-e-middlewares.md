---
titulo: "API REST com Express: rotas e middlewares"
resumo: "Expor as solicitações em uma API REST, com rotas, códigos de status corretos, middlewares e CORS."
nivel: intermediario
tipo: aula
duracaoMin: 105
objetivos:
  - "Criar rotas GET e POST que recebem e devolvem JSON"
  - "Escolher o código de status que descreve o resultado"
  - "Explicar o que é um middleware e por que a ordem deles importa"
  - "Liberar o acesso de uma página de outra origem com CORS"
videos:
  - youtubeId: "ycIxWTEI908"
    titulo: "Como Criar uma API REST com Node.js e Express em 16 Minutos!"
    canal: "Hashtag Programação"
    idioma: pt
    duracaoSeg: 967
    descricao: "Constrói uma API do zero com as operações básicas. Bom para ver o ciclo completo antes de montar a sua."
  - youtubeId: "m43FLDDQ-TE"
    titulo: "Entendendo de uma vez o que é uma Middleware | Mini Curso Node #05 - Middleware"
    canal: "Tsunode"
    idioma: pt
    duracaoSeg: 834
    descricao: "Dedicado só aos middlewares, a parte do Express que mais confunde. Assista antes da seção sobre a ordem deles."
referencias:
  - titulo: "Roteamento no Express"
    url: https://expressjs.com/pt-br/guide/routing/
    descricao: "Métodos, caminhos com parâmetros e respostas. A versão em português é tradução automática."
    tipo: documentacao
  - titulo: "Usando middlewares no Express"
    url: https://expressjs.com/pt-br/guide/using-middleware/
    descricao: "Tipos de middleware e a ordem em que são executados."
    tipo: documentacao
  - titulo: "Códigos de status HTTP"
    url: https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status
    descricao: "Lista comentada de todos os códigos, para consultar quando surgir dúvida."
    tipo: documentacao
  - titulo: "CORS"
    url: https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Guides/CORS
    descricao: "Por que o navegador bloqueia chamadas entre origens e quais cabeçalhos liberam."
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O `POST /solicitacoes` chegou sem o campo `titulo`. Qual resposta descreve melhor o que houve?"
    opcoes:
      - texto: "200, com `{ \"erro\": \"titulo é obrigatório\" }` no corpo"
        explicacao: "O corpo diz que falhou e o status diz que deu certo. Quem testa `resposta.ok` seguiria em frente."
      - texto: "500, porque a API não conseguiu criar o registro"
        explicacao: "A faixa 5xx diz que a falha foi do servidor. Aqui o servidor funcionou, e o pedido é que veio incompleto."
      - texto: "400, com a lista de problemas no corpo"
        correta: true
        explicacao: "A faixa 4xx indica um erro de quem chamou. A lista ajuda a pessoa a corrigir tudo de uma vez."
      - texto: "404, porque o título não foi encontrado"
        explicacao: "O 404 trata do endereço ou do registro pedido, e não de um campo que falta no corpo."
  - tipo: quiz
    enunciado: "Em um `app.post`, `req.body` chega como `undefined`, embora o cliente envie JSON com o cabeçalho certo. Qual é a causa mais provável?"
    opcoes:
      - texto: "O `app.use(express.json())` está depois da rota, ou não existe."
        correta: true
        explicacao: "É esse middleware que lê o corpo e preenche `req.body`. Como o Express segue a ordem do arquivo, ele precisa vir antes."
      - texto: "O Express só aceita corpo em requisições PUT."
        explicacao: "POST, PUT e PATCH costumam levar corpo, e o Express lê os três da mesma forma."
      - texto: "Faltou o `await` antes de `req.body`."
        explicacao: "`req.body` não é uma Promise. Quando a rota começa, ele já foi lido, ou nunca será."
  - tipo: quiz
    enunciado: "A chamada funciona no VS Code, mas no navegador a página recebe um erro de CORS. O que isso indica?"
    opcoes:
      - texto: "A API está fora do ar para o navegador."
        explicacao: "A API respondeu ao VS Code. E, no erro de CORS, muitas vezes ela responde também ao navegador, que esconde a resposta da página."
      - texto: "A API não autorizou a origem daquela página."
        correta: true
        explicacao: "CORS é uma regra que só o navegador aplica. A API precisa declarar, em um cabeçalho, quais origens podem ler a resposta."
      - texto: "A rota exige login, e a página ainda não enviou a senha da pessoa."
        explicacao: "Falta de login aparece como 401. O CORS trata de qual site está chamando, e não de quem é a pessoa."
  - tipo: pratico
    enunciado: |
      Crie a rota `GET /solicitacoes/:id`, que devolve uma única solicitação.

      Está pronto quando `/solicitacoes/2` devolver o registro do Bruno com status 200, `/solicitacoes/99` devolver 404 e `/solicitacoes/abc` devolver 400, os dois últimos com uma mensagem em `erro`.
    solucao: |
      No repositório:

      ```js
      // src/repositorio-memoria.js (acrescente)
      export function buscar(id) {
        return solicitacoes.find((item) => item.id === id);
      }
      ```

      No `app.js`, junto das outras rotas e antes do middleware de 404:

      ```js
      app.get('/solicitacoes/:id', async (req, res) => {
        const id = Number(req.params.id); // o parâmetro sempre chega como texto
        if (!Number.isInteger(id)) {
          return res.status(400).json({ erro: 'O id precisa ser um número inteiro.' });
        }
        const solicitacao = await repositorio.buscar(id);
        if (!solicitacao) {
          return res.status(404).json({ erro: 'Solicitação não encontrada.' });
        }
        res.json(solicitacao);
      });
      ```

      Sem o `Number`, a comparação `item.id === '2'` seria sempre falsa. Os `return` impedem que a função continue e tente responder duas vezes.
---

O módulo de solicitações já funciona, mas só para quem abre um terminal no seu computador. A página em React, o painel em HTML e um fluxo do Power Automate precisam dos mesmos dados e não podem importar o seu arquivo. Uma API resolve: ela recebe pedidos pela rede e devolve JSON a qualquer programa que saiba falar HTTP.

## Recursos, verbos e códigos de status

**HTTP** é o protocolo da web. Cada requisição tem um verbo, um endereço e, às vezes, um corpo. Cada resposta tem um código de status e, quase sempre, um corpo.

Uma API **REST** organiza isso em torno de recursos. O endereço diz *o quê* (`/solicitacoes`), e o verbo diz *a ação*: `GET` lê, `POST` cria, `PATCH` altera parte, `DELETE` remove. Por isso o caminho não leva verbo: `POST /solicitacoes`, e não `/criarSolicitacao`.

O código de status resume o resultado. A primeira cifra já diz muito:

| Código | Significado | Quando usar aqui |
|---|---|---|
| 200 | deu certo | lista devolvida |
| 201 | criado | solicitação gravada |
| 400 | pedido malfeito | falta um campo |
| 404 | não existe | endereço errado |
| 500 | falha do servidor | defeito no código |

## A API completa

O **Express** cuida da parte repetitiva: ler a requisição, achar a função certa e montar a resposta. Instale também o pacote `cors`:

```bash
npm install express cors
npm pkg set scripts.dev="node --watch src/servidor.js"
```

```js
// src/app.js
import cors from 'cors';
import express from 'express';
import { STATUS, validarNova } from './validacao.js';

export function criarApp(repositorio) {
  const app = express();

  // Registra cada requisição no terminal.
  app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
  });
  app.use(cors({ origin: 'http://localhost:5173' }));
  app.use(express.json());

  app.get('/solicitacoes', async (req, res) => {
    const { status } = req.query;
    if (status !== undefined && !STATUS.includes(status)) {
      return res.status(400).json({ erro: `Status inválido. Use: ${STATUS.join(', ')}.` });
    }
    res.json(await repositorio.listar({ status }));
  });

  app.post('/solicitacoes', async (req, res) => {
    const problemas = validarNova(req.body);
    if (problemas.length > 0) {
      return res.status(400).json({ erro: 'Dados inválidos.', problemas });
    }
    const { titulo, solicitante, area } = req.body;
    res.status(201).json(await repositorio.criar({ titulo, solicitante, area }));
  });

  // Chega aqui quem não casou com nenhuma rota.
  app.use((req, res) => {
    res.status(404).json({ erro: 'Rota não encontrada.' });
  });

  return app;
}
```

```js
// src/servidor.js
import { criarApp } from './app.js';
import * as repositorio from './repositorio-memoria.js';

const porta = 3000;

criarApp(repositorio).listen(porta, (erro) => {
  if (erro) throw erro;
  console.log(`API em http://localhost:${porta}`);
});
```

Dois pontos merecem atenção:

- `criarApp` **recebe** o repositório em vez de importá-lo. Assim, na próxima aula, basta passar outro. Nos testes, passa-se um falso.
- O `POST` escolhe os três campos que aceita. Se gravasse `req.body` inteiro, alguém poderia enviar `"status": "Aprovada"` e aprovar o próprio pedido.

## Testar sem navegador

Rode `npm run dev`. Abra `http://localhost:3000/solicitacoes?status=Aberta` no navegador para ver o GET. Para o POST, instale no VS Code a extensão REST Client, crie este arquivo e clique em **Send Request** acima de cada pedido:

```http
### requisicoes.http
GET http://localhost:3000/solicitacoes?status=Aberta

###
POST http://localhost:3000/solicitacoes
Content-Type: application/json

{ "titulo": "Licença do Power BI", "solicitante": "Ana", "area": "Financeiro" }
```

O segundo pedido volta com `201 Created` e o registro novo, já com `id` e `status`. Tire o `titulo` e envie de novo: volta 400, com o problema descrito.

Como os dados estão na memória, cada reinício apaga o que foi criado. O banco resolve isso na próxima aula.

## Middleware: a fila por onde a requisição passa

Um **middleware** é uma função que recebe a requisição no meio do caminho. Ela pode examinar, alterar, responder ou chamar `next()` para passar adiante. O Express executa todos **na ordem em que aparecem no arquivo**:

1. o registro anota e passa adiante;
2. o `cors` acrescenta cabeçalhos;
3. o `express.json()` lê o corpo e preenche `req.body`;
4. a rota que casar responde, e a fila termina;
5. se nenhuma casou, sobra o middleware de 404.

Mover o 404 para o topo faria toda requisição receber 404. Mover o `express.json()` para o fim deixaria `req.body` indefinido.

## CORS: quem pode ler a resposta no navegador

**Origem** é o conjunto de protocolo, domínio e porta. `http://localhost:5173`, onde roda a página em React durante o desenvolvimento, e `http://localhost:3000` são origens diferentes. Por segurança, o navegador não deixa uma página ler respostas de outra origem, a menos que a API autorize por cabeçalho. É isso que o pacote `cors` envia.

Libere apenas as origens que você conhece. E não confunda CORS com proteção: ele limita páginas no navegador, e não impede ninguém de chamar a API por outro programa. Para isso existe a autenticação, na oitava aula.

## Erros comuns

**A requisição fica carregando para sempre.** Algum middleware não respondeu nem chamou `next()`.

**`Cannot set headers after they are sent to the client`.** A função respondeu duas vezes. Falta um `return` depois da primeira resposta.

**`EADDRINUSE: address already in use`.** Já há um programa na porta 3000, normalmente a sua API em outro terminal. Encerre-a com `Ctrl+C`.

**Seguir um tutorial de Express 4.** Na versão 5, atual, o corpo ausente é `undefined` em vez de `{}`, e o caminho curinga `*` precisa de nome, como em `/*resto`.

## O que levar daqui

- O endereço nomeia o recurso, o verbo diz a ação e o status conta o resultado.
- Erro de quem chama é 4xx; falha sua é 5xx.
- Middlewares rodam na ordem do arquivo, e cada um responde ou chama `next()`.
- Valide a entrada e grave só os campos que você escolheu.
- CORS libera páginas de outra origem, mas não substitui o login.
