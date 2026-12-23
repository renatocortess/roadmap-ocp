---
titulo: "Erros e logs"
resumo: "Tratar todas as falhas em um lugar só, responder sem expor detalhes internos e registrar o suficiente para investigar."
nivel: intermediario
tipo: aula
duracaoMin: 90
objetivos:
  - "Centralizar o tratamento de falhas em um middleware de erro do Express 5"
  - "Separar a mensagem que a pessoa recebe do detalhe que vai para o log"
  - "Registrar eventos em JSON com um código que liga a resposta ao log"
  - "Listar o que nunca deve ser gravado em log"
videos:
  - youtubeId: "qHfZxpRqxYw"
    titulo: "Tratamento de erros no express em rotas com async/await"
    canal: "Otávio Miranda"
    idioma: pt
    duracaoSeg: 1432
    descricao: "Mostra o middleware de erro e como estender a classe Error. É de 2020, com Express 4: na versão 5, erros em rotas async chegam ao tratador sozinhos."
  - youtubeId: "jnriHz6FTEQ"
    titulo: "LOGGING NO NODE JS DO JEITO CERTO (usando o pino) | CodePills #2"
    canal: "Victor Moraes"
    idioma: pt
    duracaoSeg: 695
    descricao: "Explica por que log estruturado vale mais que texto solto e apresenta o pino, a biblioteca que substitui o registrador caseiro desta aula."
referencias:
  - titulo: "Tratamento de erros no Express"
    url: https://expressjs.com/pt-br/guide/error-handling/
    descricao: "Como o Express captura erros síncronos e assíncronos e o que o tratador padrão faz."
    tipo: documentacao
  - titulo: "try...catch"
    url: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/try...catch
    descricao: "Revisão da captura de exceções e do relançamento em JavaScript."
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "A consulta falhou com `Invalid object name 'dbo.Solicitacoes'`. O que a pessoa que usa a página deve receber?"
    opcoes:
      - texto: "O texto original do banco, para que ela possa ajudar a corrigir."
        explicacao: "Ela não tem o que fazer com esse texto, e um atacante tem: ele revela tabelas e tecnologia."
      - texto: "Status 200 com uma lista vazia, para não assustar."
        explicacao: "A página mostraria que não há solicitações, o que é falso. Uma falha escondida é pior que uma falha visível."
      - texto: "Uma mensagem genérica, com um código para informar ao suporte."
        correta: true
        explicacao: "A pessoa sabe que falhou e tem o que informar. Com o código, você acha no log a mensagem original."
  - tipo: quiz
    enunciado: "O seu middleware de erro nunca é chamado, e o Express responde com a página padrão. A assinatura é `(erro, req, res) => { … }`. Qual é o problema?"
    opcoes:
      - texto: "Ele deveria ser o primeiro `app.use` do arquivo."
        explicacao: "É o contrário: ele fica por último, depois das rotas e do 404."
      - texto: "Falta o quarto parâmetro, `next`."
        correta: true
        explicacao: "O Express identifica um tratador de erros por ter exatamente quatro parâmetros. Com três, ele o trata como middleware comum."
      - texto: "Falta `async` antes da função, porque o erro veio de uma rota async."
        explicacao: "O tratador só precisa ser async se usar `await`. Isso não muda a forma como o Express o reconhece."
  - tipo: quiz
    enunciado: "Qual destes registros pode ficar no log de produção?"
    opcoes:
      - texto: "`{\"evento\":\"requisicao\",\"rota\":\"/solicitacoes\",\"status\":201,\"ms\":38}`"
        correta: true
        explicacao: "Diz o que aconteceu, com qual resultado e em quanto tempo, sem nenhum dado pessoal ou secreto."
      - texto: "`{\"evento\":\"login\",\"usuario\":\"ana\",\"senha\":\"…\"}`"
        explicacao: "Senha nunca vai para o log, nem a errada: quem erra costuma digitar a senha de outro sistema."
      - texto: "`{\"evento\":\"requisicao\",\"cabecalhos\":{\"authorization\":\"Bearer eyJ…\"}}`"
        explicacao: "O token dá acesso à API enquanto for válido. Quem ler o log poderá usá-lo."
  - tipo: pratico
    enunciado: |
      Hoje, quem envia um corpo muito grande recebe 500. Descubra qual erro o `express.json()` lança nesse caso e faça a API responder **413** com a mensagem `O corpo da requisição é grande demais.`

      Está pronto quando um POST com mais de 100 KB receber 413 e o log não registrar uma falha de nível `erro`.
    solucao: |
      O erro traz `type` igual a `entity.too.large`. Para descobrir, imprima `erro.type` no tratador ou leia o log. Acrescente um caso em `traduzir`:

      ```js
      if (erro.type === 'entity.too.large') {
        return new ErroDaApi(413, 'O corpo da requisição é grande demais.', { cause: erro });
      }
      ```

      Para testar, gere um corpo de 200 mil letras:

      ```js
      // teste-grande.js (apague depois)
      const resposta = await fetch('http://localhost:3000/solicitacoes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo: 'x'.repeat(200_000) }),
      });
      console.log(resposta.status, await resposta.json());
      ```

      Como 413 é menor que 500, o tratador não registra falha. O limite padrão do `express.json()` é 100 KB e pode ser mudado com `express.json({ limit: '1mb' })`. Só aumente se houver motivo.
---

"Não está funcionando." A mensagem chega às 16h, a falha aconteceu às 14h, e você não estava olhando o terminal. Sem registro, resta tentar repetir o problema. Com um bom log, você procura pelo código que a pessoa informou e lê o que houve. Já se a API mostrar esse detalhe na tela, estará entregando informação interna a qualquer um.

## Uma falha, dois públicos

Quem **usa** a API precisa saber se deve corrigir o pedido, tentar mais tarde ou chamar o suporte. Quem **mantém** precisa da mensagem original e da pilha de chamadas (*stack*), que mostra em que linha tudo aconteceu.

O primeiro passo é separar dois tipos de erro:

- **Previsto**: status inválido, campo faltando, rota inexistente. Você escreveu a mensagem, e ela pode ser mostrada.
- **Inesperado**: o banco caiu, há um defeito no código. A mensagem veio de outro lugar e fica só no log.

## Registrar em JSON

Comece pelo log. Cada evento vira uma linha de JSON:

```js
// src/registro.js
// Escreve uma linha de JSON por evento, fácil de ler e de pesquisar por máquina.
export function registrar(nivel, evento, dados = {}) {
  const linha = JSON.stringify({ hora: new Date().toISOString(), nivel, evento, ...dados });
  if (nivel === 'erro') console.error(linha);
  else console.log(linha);
}
```

Texto solto como "deu erro na consulta" é bom para ler e ruim para pesquisar. Em JSON, uma ferramenta filtra por nível, rota ou tempo de resposta. O programa só escreve no terminal, e quem hospeda a aplicação cuida de recolher e guardar. Quando o volume crescer, bibliotecas como o `pino` fazem o mesmo com mais recursos.

## O tratador central

Sem um lugar único, cada rota teria o seu `try/catch`, e cada um responderia de um jeito. No Express, um middleware com **quatro parâmetros** recebe todos os erros:

```js
// src/erros.js
import { registrar } from './registro.js';

// Erro previsto: a mensagem foi escrita por nós e pode ser mostrada a quem chamou.
export class ErroDaApi extends Error {
  constructor(status, mensagem, { problemas, cause } = {}) {
    super(mensagem, { cause });
    this.name = 'ErroDaApi';
    this.status = status;
    this.problemas = problemas;
  }
}

// Transforma qualquer erro em um ErroDaApi seguro para a resposta.
function traduzir(erro) {
  if (erro instanceof ErroDaApi) return erro;
  if (erro.type === 'entity.parse.failed') {
    return new ErroDaApi(400, 'O corpo da requisição não é um JSON válido.', { cause: erro });
  }
  if (erro.name === 'ConnectionError') {
    return new ErroDaApi(503, 'Serviço indisponível no momento. Tente de novo em instantes.', { cause: erro });
  }
  return new ErroDaApi(500, 'Erro interno. Informe o código ao suporte.', { cause: erro });
}

// Os quatro parâmetros são obrigatórios: é por eles que o Express reconhece o tratador.
export function tratarErros(erro, req, res, next) {
  if (res.headersSent) return next(erro);

  const conhecido = traduzir(erro);
  if (conhecido.status >= 500) {
    registrar('erro', 'falha', { id: req.id, codigo: erro.code, mensagem: erro.message, pilha: erro.stack });
  }
  res.status(conhecido.status).json({
    erro: conhecido.message,
    problemas: conhecido.problemas,
    codigo: req.id,
  });
}
```

A função `traduzir` parte do princípio mais seguro: o que ela não conhece vira uma mensagem genérica. Só as falhas da faixa 5xx vão para o log como erro, porque um pedido malfeito é rotina.

## As rotas só lançam

```js
// src/app.js
import { randomUUID } from 'node:crypto';
import cors from 'cors';
import express from 'express';
import { ErroDaApi, tratarErros } from './erros.js';
import { registrar } from './registro.js';
import { STATUS, validarNova } from './validacao.js';

export function criarApp(repositorio, { origens = [] } = {}) {
  const app = express();
  app.disable('x-powered-by'); // não anuncia a tecnologia usada

  app.use((req, res, next) => {
    req.id = randomUUID();
    const inicio = performance.now();
    res.on('finish', () => {
      registrar('info', 'requisicao', {
        id: req.id,
        metodo: req.method,
        rota: req.path,
        status: res.statusCode,
        ms: Math.round(performance.now() - inicio),
      });
    });
    next();
  });
  app.use(cors({ origin: origens }));
  app.use(express.json());

  app.get('/solicitacoes', async (req, res) => {
    const { status } = req.query;
    if (status !== undefined && !STATUS.includes(status)) {
      throw new ErroDaApi(400, `Status inválido. Use: ${STATUS.join(', ')}.`);
    }
    res.json(await repositorio.listar({ status }));
  });

  app.post('/solicitacoes', async (req, res) => {
    const problemas = validarNova(req.body);
    if (problemas.length > 0) {
      throw new ErroDaApi(400, 'Dados inválidos.', { problemas });
    }
    const { titulo, solicitante, area } = req.body;
    res.status(201).json(await repositorio.criar({ titulo, solicitante, area }));
  });

  app.use((req, res) => {
    throw new ErroDaApi(404, 'Rota não encontrada.');
  });
  app.use(tratarErros); // sempre por último

  return app;
}
```

Não há `try/catch` nas rotas. No Express 5, quando uma função async falha, o erro segue sozinho para o tratador. No Express 4 isso não acontecia, e é por isso que tutoriais antigos envolvem cada rota em um `catch(next)`.

O `req.id` identifica a requisição. Ele vai na resposta de erro e em todas as linhas do log. O registro acontece no evento `finish`, quando a resposta já saiu e o status final é conhecido.

## Ver funcionando

Com a API no ar, pare o serviço ou o contêiner do SQL Server e chame `GET /solicitacoes`. A resposta não revela nada, mas traz o código:

```json
{
  "erro": "Serviço indisponível no momento. Tente de novo em instantes.",
  "codigo": "ae820d90-a8df-413f-893b-8893d3522ddd"
}
```

Procure esse código no terminal: a linha de nível `erro` tem a mensagem original e a pilha. Dependendo do momento da queda, a falha pode aparecer como erro 500 em vez de 503. O caminho da investigação é o mesmo.

## O que nunca vai para o log

- Senhas, tokens, chaves e o cabeçalho `Authorization`.
- O corpo inteiro da requisição, que pode conter qualquer coisa.
- Dados pessoais de que a investigação não precisa, como CPF, telefone e e-mail. A LGPD vale também para logs.

O log costuma ter mais leitores do que o banco e menos controle de acesso. Registre o `id` do registro, e não o conteúdo dele. Confirme com o mentor onde os logs da empresa ficam e por quanto tempo.

## Erros comuns

**Tratador antes das rotas.** O Express só procura o tratador a partir do ponto em que o erro ocorreu. Ele precisa ser o último `app.use`.

**Capturar e continuar.** Um `catch` que registra e segue em frente deixa a requisição sem resposta. Registre e lance de novo, ou nem capture.

**Registrar a mesma falha em três camadas.** Um erro vira três linhas, e a contagem perde o sentido. Registre só no tratador.

## O que levar daqui

- Um tratador central, com quatro parâmetros, no fim do arquivo.
- Mensagem clara para quem usa, detalhe completo no log, e um código ligando os dois.
- Erro desconhecido recebe resposta genérica.
- Segredos e dados pessoais ficam fora do log.
