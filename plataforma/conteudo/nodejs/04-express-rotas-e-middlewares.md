---
titulo: "API REST com Express: rotas e middlewares"
resumo: "Ler as rotas de uma API, prever o status de cada resposta e entender a fila de middlewares e o CORS."
nivel: intermediario
tipo: aula
duracaoMin: 70
objetivos:
  - "Prever o status e o corpo da resposta de uma rota lendo o código"
  - "Escolher o código de status que descreve o resultado"
  - "Explicar o que é um middleware e por que a ordem deles importa"
  - "Diagnosticar um erro de CORS e diferenciá-lo de falta de login"
videos:
  - youtubeId: "ycIxWTEI908"
    titulo: "Como Criar uma API REST com Node.js e Express em 16 Minutos!"
    canal: "Hashtag Programação"
    idioma: pt
    duracaoSeg: 967
    descricao: "Mostra uma API nascendo do zero com as operações básicas. Assista para ver o ciclo completo de pedido e resposta, sem precisar reproduzir."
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
  - titulo: "Hoppscotch"
    url: https://hoppscotch.io/
    descricao: "Opcional, sem cadastro e com menus em português. Envia requisições pelo navegador. Compare os status de GET em https://jsonplaceholder.typicode.com/todos/1 e /todos/9999, e de um POST em /todos."
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "O `POST /solicitacoes` chegou sem o campo `titulo`. Qual resposta descreve melhor o que houve?"
    opcoes:
      - texto: "200, com `{ \"erro\": \"titulo é obrigatório\" }` no corpo"
        explicacao: "O corpo diz que falhou e o status diz que deu certo. Quem testa `resposta.ok` seguiria em frente."
      - texto: "500, porque a API não conseguiu criar o registro"
        explicacao: "A faixa 5xx diz que a falha foi do servidor. Aqui o servidor funcionou."
      - texto: "400, com a lista de problemas no corpo"
        correta: true
        explicacao: "A faixa 4xx indica um erro de quem chamou. A lista ajuda a pessoa a corrigir tudo de uma vez."
      - texto: "404, porque o título não foi encontrado"
        explicacao: "O 404 trata do endereço ou do registro pedido, e não de um campo que falta no corpo."
  - tipo: quiz
    enunciado: |
      A rota de criação é a desta aula. Chega este pedido:

      ```http
      POST /solicitacoes
      Content-Type: application/json

      { "titulo": "Notebook novo", "solicitante": "Bruno", "area": "TI", "status": "Aprovada" }
      ```

      O que acontece?
    opcoes:
      - texto: "A solicitação é criada com o status `Aberta`."
        correta: true
        explicacao: "A rota separa só `titulo`, `solicitante` e `area` do corpo. O `status` enviado é ignorado, e o repositório usa o valor inicial."
      - texto: "A solicitação é criada com o status `Aprovada`."
        explicacao: "Isso aconteceria se a rota passasse `req.body` inteiro ao repositório. Veja quais campos ela separa."
      - texto: "A API responde 400, porque veio um campo a mais."
        explicacao: "A validação confere três campos e não reclama dos outros. Nada no código recusa um campo extra."
      - texto: "A API responde 403, porque Bruno não pode aprovar."
        explicacao: "A API desta aula não sabe quem é Bruno nem o que ele pode fazer. Não há nada sobre permissão no código."
  - tipo: quiz
    enunciado: "Em um `app.post`, `req.body` chega como `undefined`, embora o cliente envie JSON com o cabeçalho certo. Qual é a causa mais provável?"
    opcoes:
      - texto: "Faltou o `await` antes de `req.body`."
        explicacao: "`req.body` não é uma Promise. Quando a rota começa, ele já foi preenchido, ou não será mais."
      - texto: "O Express só preenche o corpo em requisições PUT."
        explicacao: "POST, PUT e PATCH costumam levar corpo, e o Express lê os três da mesma forma."
      - texto: "A rota deveria ler `req.query`, onde o Express coloca o JSON."
        explicacao: "`req.query` traz o que vem depois do `?` no endereço. O corpo é outra parte da requisição."
      - texto: "O `express.json()` está depois da rota, ou não existe."
        correta: true
        explicacao: "É esse middleware que lê o corpo e preenche `req.body`. Como o Express segue a ordem do arquivo, ele precisa vir antes."
  - tipo: quiz
    enunciado: |
      O que `GET /solicitacoes` devolve nesta API?

      ```js
      app.use(express.json());

      app.use((req, res) => {
        res.status(404).json({ erro: 'Rota não encontrada.' });
      });

      app.get('/solicitacoes', async (req, res) => {
        res.json(await repositorio.listar());
      });
      ```
    opcoes:
      - texto: "200, com a lista, porque a rota combina com o endereço"
        explicacao: "A rota combina, mas a requisição precisa chegar até ela. Siga a fila de cima para baixo."
      - texto: "404, porque a fila termina antes de chegar à rota"
        correta: true
        explicacao: "O segundo `app.use` vale para qualquer endereço, responde e não chama `next()`. A rota nunca é alcançada."
      - texto: "Nada: a requisição fica carregando sem resposta"
        explicacao: "Isso acontece quando um middleware nem responde nem chama `next()`. Aqui um deles responde."
      - texto: "500, porque dois trechos tentam responder"
        explicacao: "Só um trecho chega a executar. Para haver duas respostas, a requisição teria de seguir adiante depois da primeira."
  - tipo: quiz
    enunciado: "Uma chamada funciona em uma ferramenta de testes, mas a página no navegador recebe um erro de CORS. O que isso indica?"
    opcoes:
      - texto: "A API está fora do ar para o navegador."
        explicacao: "A API respondeu à ferramenta. Fora do ar, ela falharia para as duas."
      - texto: "A API não autorizou a origem daquela página."
        correta: true
        explicacao: "CORS é uma regra que o navegador aplica. A API precisa declarar, em um cabeçalho, quais origens podem ler a resposta."
      - texto: "A rota exige login, e a página ainda não o fez."
        explicacao: "Falta de login aparece como 401. O CORS trata de qual site está chamando, e não de quem é a pessoa."
      - texto: "O corpo da requisição não está em JSON."
        explicacao: "Um corpo no formato errado gera um 400 da API, e ele falharia também na ferramenta de testes."
  - tipo: quiz
    enunciado: |
      Compare as chamadas com o código da rota `GET /solicitacoes/:id` desta aula. Não existe solicitação 99. Qual par de respostas está certo?
    opcoes:
      - texto: "`/solicitacoes/99` dá 400, e `/solicitacoes/abc` dá 404"
        explicacao: "Os dois códigos estão trocados. Pense em qual dos pedidos é malfeito e qual só não achou o registro."
      - texto: "As duas dão 404, porque nenhuma encontra um registro"
        explicacao: "O código confere o formato do `id` antes de procurar. Uma das chamadas nem chega à busca."
      - texto: "`/solicitacoes/99` dá 404, e `/solicitacoes/abc` dá 400"
        correta: true
        explicacao: "99 é um número válido que não existe na lista. `abc` vira `NaN`, não passa no teste de número inteiro e é recusado antes da busca."
      - texto: "`/solicitacoes/99` dá 200 com `[]`, e `/solicitacoes/abc` dá 500"
        explicacao: "Lista vazia é resposta de uma rota de listagem. E o código trata o valor inválido em vez de falhar."
---

O módulo de solicitações das aulas anteriores funciona, mas só para quem executa o arquivo. A página em React, o painel em HTML e um fluxo do Power Automate precisam dos mesmos dados e não podem importar esse arquivo. Uma API resolve: ela recebe pedidos pela rede e devolve JSON a qualquer programa que saiba falar HTTP.

## Recursos, verbos e códigos de status

**HTTP** é o protocolo da web. Cada requisição tem um verbo, um endereço e, às vezes, um corpo. Cada resposta tem um código de status e, quase sempre, um corpo.

Uma API **REST** organiza isso em torno de recursos. O endereço diz *o quê* (`/solicitacoes`), e o verbo diz *a ação*: `GET` lê, `POST` cria, `PATCH` altera parte, `DELETE` remove. Por isso o caminho não leva verbo: `POST /solicitacoes`, e não `/criarSolicitacao`.

O código de status resume o resultado. A primeira cifra já diz muito: 2 é sucesso, 4 é erro de quem chamou, 5 é falha de quem respondeu.

| Código | Significado | Exemplo nesta API |
|---|---|---|
| 200 | deu certo | lista devolvida, mesmo vazia |
| 201 | criado | solicitação gravada |
| 400 | pedido malfeito | falta um campo, ou o filtro é inválido |
| 404 | não existe | endereço errado, ou registro inexistente |
| 500 | falha do servidor | defeito no código |

Uma busca que não encontra nada em uma **lista** é 200 com `[]`: a pergunta foi entendida, e a resposta é "nenhum". Pedir **um** registro que não existe é 404.

## Duas rotas, linha por linha

O **Express** cuida da parte repetitiva: ler a requisição, achar a função certa e montar a resposta. Uma **rota** liga um verbo e um caminho a uma função, que recebe `req` (a requisição) e `res` (a resposta):

```js
app.get('/solicitacoes', async (req, res) => {
  const { status } = req.query; // o que vem depois do ? no endereço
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
  const { titulo, solicitante, area } = req.body; // só os campos aceitos
  res.status(201).json(await repositorio.criar({ titulo, solicitante, area }));
});
```

Com as três solicitações da segunda aula no repositório, as respostas são estas:

| Requisição | Status | Corpo |
|---|---|---|
| `GET /solicitacoes` | 200 | as três solicitações |
| `GET /solicitacoes?status=Aprovada` | 200 | só a do Bruno |
| `GET /solicitacoes?status=Recusada` | 200 | `[]` |
| `GET /solicitacoes?status=Fechada` | 400 | `erro`, com os valores aceitos |
| `POST` com os três campos | 201 | o registro criado, com `id` e `status` |
| `POST` só com `titulo` | 400 | `problemas`, com solicitante e área |

O `POST` escolhe os três campos que aceita. Se gravasse `req.body` inteiro, alguém poderia enviar `"status": "Aprovada"` e aprovar o próprio pedido.

### Um registro só

Os dois-pontos no caminho marcam um **parâmetro**, que chega em `req.params`:

```js
app.get('/solicitacoes/:id', async (req, res) => {
  const id = Number(req.params.id); // o parâmetro chega como texto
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

`/solicitacoes/2` devolve 200 com o registro do Bruno. Em `/solicitacoes/abc`, `Number('abc')` resulta em `NaN`, que não é inteiro, e o pedido é recusado antes da busca.

Os `return` importam: sem eles, a função continuaria e tentaria responder duas vezes.

## Middleware: a fila por onde a requisição passa

Um **middleware** é uma função que recebe a requisição no meio do caminho. Ela pode examinar, alterar, responder ou chamar `next()` para passar adiante. O Express executa todos **na ordem em que aparecem no arquivo**:

```js
app.use((req, res, next) => {       // 1. anota e passa adiante
  console.log(req.method, req.url);
  next();
});
app.use(cors({ origin: 'http://localhost:5173' })); // 2. acrescenta cabeçalhos
app.use(express.json());            // 3. lê o corpo e preenche req.body

app.get('/solicitacoes', /* … */);  // 4. a rota que combinar responde
app.post('/solicitacoes', /* … */);

app.use((req, res) => {             // 5. ninguém respondeu até aqui
  res.status(404).json({ erro: 'Rota não encontrada.' });
});
```

Um `POST /solicitacoes` passa por 1, 2 e 3 e termina na rota. Um `DELETE /solicitacoes` passa pelos mesmos três, não combina com nenhuma rota e cai no 5, com 404.

A ordem é parte do programa. Com o passo 5 no topo, toda requisição receberia 404. Com o passo 3 depois das rotas, `req.body` seria `undefined`.

## CORS: quem pode ler a resposta no navegador

**Origem** é o conjunto de protocolo, domínio e porta. `http://localhost:5173`, endereço comum de uma página em React durante o desenvolvimento, e `http://localhost:3000`, o da API, são origens diferentes, porque a porta muda. Por segurança, o navegador não deixa uma página ler respostas de outra origem, a menos que a API autorize por cabeçalho:

```http
HTTP/1.1 200 OK
Access-Control-Allow-Origin: http://localhost:5173
Content-Type: application/json
```

É essa linha que o pacote `cors` acrescenta. O recomendado é liberar apenas as origens conhecidas.

CORS não é proteção da API. Ele limita páginas no navegador e não impede ninguém de chamar a API por outro programa. Por isso a mesma chamada funciona em uma ferramenta de testes e falha na página. Quem protege é a autenticação, na oitava aula.

## Confusões comuns

**A requisição fica carregando para sempre.** Algum middleware não respondeu nem chamou `next()`.

**`Cannot set headers after they are sent to the client`.** A função respondeu duas vezes. Falta um `return` depois da primeira resposta.

**200 com uma mensagem de erro no corpo.** Quem chama decide pelo status. Um erro com 200 passa por sucesso.

**Ler um tutorial de Express 4 como se fosse atual.** Na versão 5, o corpo ausente é `undefined` em vez de `{}`, e o caminho curinga `*` precisa de nome, como em `/*resto`.

## O que levar daqui

- O endereço nomeia o recurso, o verbo diz a ação e o status conta o resultado.
- Erro de quem chama é 4xx; falha do servidor é 5xx.
- Middlewares rodam na ordem do arquivo, e cada um responde ou chama `next()`.
- A rota valida a entrada e grava só os campos que escolheu.
- CORS libera páginas de outra origem, mas não substitui o login.
