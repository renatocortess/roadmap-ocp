---
titulo: "Estudo de caso: API de solicitações"
resumo: "Analisar uma API pronta, as decisões que o time tomou e três problemas que apareceram depois da publicação."
nivel: avancado
tipo: projeto
duracaoMin: 80
objetivos:
  - "Explicar o papel de cada módulo de uma API e o que muda quando um deles é trocado"
  - "Prever a resposta da API para pedidos válidos, inválidos e em caso de falha"
  - "Justificar decisões de segurança comparando-as com a alternativa descartada"
  - "Diagnosticar um problema em produção a partir do sintoma e do log"
referencias:
  - titulo: "Usar o test runner do Node.js"
    url: https://nodejs.org/learn/test-runner/using-test-runner
    descricao: "Guia oficial, em inglês, da ferramenta de testes que já vem no Node e aparece neste caso."
    tipo: documentacao
  - titulo: "Pacote mssql (node-mssql)"
    url: https://github.com/tediousjs/node-mssql
    descricao: "Para consultar opções de conexão, tipos e códigos de erro citados no caso. Em inglês."
    tipo: documentacao
  - titulo: "Códigos de status HTTP"
    url: https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status
    descricao: "Para comparar as respostas do caso com a definição de cada código."
    tipo: documentacao
  - titulo: "W3Schools - Node.js Quiz"
    url: https://www.w3schools.com/nodejs/nodejs_quiz.asp
    descricao: "Opcional, em inglês e sem cadastro. Perguntas curtas sobre o básico do Node.js, boas para revisar as primeiras aulas do módulo."
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "O time decide guardar as solicitações em outro banco de dados. Se o contrato da API continuar igual, quais arquivos do caso precisam mudar?"
    opcoes:
      - texto: "`app.js` e `validacao.js`, porque lidam com os campos da solicitação"
        explicacao: "Eles conhecem os campos, mas não sabem onde ficam guardados. Procure quem conversa com o banco."
      - texto: "`banco.js`, `repositorio.js` e a parte de banco do `config.js`"
        correta: true
        explicacao: "São os que conhecem conexão, SQL e credenciais. As rotas continuam chamando `listar` e `criar`."
      - texto: "Todos, porque cada camada depende da anterior"
        explicacao: "A divisão em módulos existe para evitar isso. Veja o que cada arquivo sabe na tabela da solução."
      - texto: "Só `servidor.js`, que é onde o programa começa"
        explicacao: "Ele junta as peças e inicia a API. As consultas não estão ali."
  - tipo: quiz
    enunciado: |
      A API do caso recebe este pedido:

      ```http
      POST /solicitacoes
      Content-Type: application/json

      { "titulo": "   ", "area": "TI", "status": "Aprovada" }
      ```

      Qual é a resposta?
    opcoes:
      - texto: "201, com a solicitação criada como `Aberta`"
        explicacao: "O `status` seria mesmo ignorado, mas o pedido não chega à gravação. Confira os campos obrigatórios."
      - texto: "400, com um problema: o status não pode ser enviado"
        explicacao: "A validação não examina campos extras. Ela percorre título, solicitante e área."
      - texto: "400, com um problema: falta o solicitante"
        explicacao: "Esse é um dos problemas. Veja também o que o `trim()` faz com o título."
      - texto: "400, com dois problemas: título e solicitante"
        correta: true
        explicacao: "O título só de espaços conta como vazio, e o solicitante não veio. Os dois são informados de uma vez, e nada é gravado."
  - tipo: quiz
    enunciado: "Por que `criarApp` recebe o repositório como parâmetro, em vez de importá-lo?"
    opcoes:
      - texto: "Para que o teste possa passar um repositório falso, sem banco."
        correta: true
        explicacao: "Quem chama decide qual repositório entra. Em produção, o do SQL Server; no teste, um objeto com as mesmas funções."
      - texto: "Porque um módulo ESM não pode importar outro que use banco."
        explicacao: "Pode, e o `servidor.js` faz isso. O motivo é a liberdade de escolha, e não um limite da linguagem."
      - texto: "Para abrir uma conexão nova a cada requisição."
        explicacao: "O pool continua sendo um só, aberto no início. Passar o repositório não muda isso."
      - texto: "Para esconder o SQL de quem lê o `app.js`."
        explicacao: "O SQL já está em outro arquivo, e continuaria lá com um `import`. Pense em quem mais chama `criarApp`."
  - tipo: quiz
    enunciado: "No primeiro problema do caso, a data sumiu da página em React, mas a API respondia 200 e o banco estava certo. Qual foi a causa?"
    opcoes:
      - texto: "O fuso horário do servidor de banco."
        explicacao: "O fuso altera o horário, e não faz a data desaparecer. Esse foi outro problema do caso."
      - texto: "A página pediu a data antes de a consulta terminar."
        explicacao: "A resposta chegou inteira. O que mudou foi o conteúdo dela."
      - texto: "O nome do campo no JSON mudou, e a página procurava o antigo."
        correta: true
        explicacao: "Sem o apelido no `SELECT`, o campo passou a se chamar `CriadaEm`. Para a página, `criadaEm` virou `undefined`."
      - texto: "O usuário do banco perdeu a permissão de ler a coluna."
        explicacao: "A consulta falharia, e a resposta não seria 200."
  - tipo: quiz
    enunciado: "Uma solicitação foi aberta às 14h em Brasília, e a página mostrava 11h. Por que isso aconteceu?"
    opcoes:
      - texto: "O banco grava a data com três horas de atraso em relação ao servidor."
        explicacao: "O valor gravado era 14h, a hora local do servidor. O dado estava certo."
      - texto: "A API leu a hora local como se fosse UTC, e a página converteu de novo."
        correta: true
        explicacao: "As 14h viraram 14h UTC, que são 11h em Brasília. A correção foi dizer ao pacote que o banco guarda hora local."
      - texto: "O log registra em UTC, e a página lê a data do log."
        explicacao: "O log está mesmo em UTC, mas a página lê a resposta da API. Siga o caminho do campo `criadaEm`."
      - texto: "O pool devolveu uma conexão antiga, com dados desatualizados."
        explicacao: "O pool guarda conexões, e não resultados. Cada consulta lê o que está no banco."
  - tipo: quiz
    enunciado: "Alguém envia `TI' OR 1=1 --` no campo `titulo` do `POST`, com os outros campos preenchidos. O que acontece nesta API?"
    opcoes:
      - texto: "A validação recusa o pedido com 400, por causa do apóstrofo."
        explicacao: "A validação confere presença e tamanho. Um apóstrofo é um caractere legítimo em um título."
      - texto: "A tabela inteira volta na resposta."
        explicacao: "Isso exigiria que o texto fosse colado no comando. Veja como o repositório passa os valores."
      - texto: "O banco acusa erro de sintaxe, e a API responde 500."
        explicacao: "O erro de sintaxe aparece quando o valor quebra o comando. Aqui o valor viaja separado dele."
      - texto: "O registro é criado com esse texto como título, sem outro efeito."
        correta: true
        explicacao: "O valor entra como parâmetro, e o banco o trata só como dado. A resposta é 201."
  - tipo: quiz
    enunciado: "Na nova máquina de produção, a API nem inicia e mostra `DB_USUARIO não foi definida`. Um colega diz que seria melhor iniciar assim mesmo. Qual é o argumento contra?"
    opcoes:
      - texto: "Ela iniciaria e falharia na conexão, com um erro que não aponta a causa."
        correta: true
        explicacao: "Parar no início troca uma falha confusa por uma mensagem que diz exatamente o que corrigir."
      - texto: "Sem essa variável, o Node.js não consegue executar JavaScript."
        explicacao: "O Node.js executaria normalmente. Quem exige a variável é o código do projeto."
      - texto: "Ela iniciaria com o usuário administrador do banco."
        explicacao: "Nenhum valor é assumido no lugar. Sem usuário, o login simplesmente não aconteceria."
      - texto: "O `.env.example` seria usado no lugar, com valores de estudo."
        explicacao: "O `.env.example` é só documentação. O programa não o lê."
  - tipo: quiz
    enunciado: |
      O teste do caso usa um repositório que falha de propósito. Alguém muda a última linha de `traduzir` para isto:

      ```js
      return new ErroDaApi(500, erro.message);
      ```

      O que acontece com o teste `falha do banco não aparece na resposta`?
    opcoes:
      - texto: "Continua passando, porque o status ainda é 500"
        explicacao: "O teste confere duas coisas. Leia a segunda verificação."
      - texto: "Continua passando, porque não existe banco no teste"
        explicacao: "O repositório falso lança a mesma mensagem que o banco lançaria. É esse o objetivo dele."
      - texto: "Falha, porque a mensagem do banco passa a sair na resposta"
        correta: true
        explicacao: "O corpo passaria a conter `dbo.Solicitacoes`, e a segunda verificação recusa isso. O teste protege a decisão."
      - texto: "Falha, porque `ErroDaApi` exige três argumentos"
        explicacao: "O terceiro argumento é opcional. A classe funciona só com status e mensagem."
  - tipo: quiz
    enunciado: "O time pensou em dar ao usuário do banco permissão total na tabela, \"para não ter de mexer nisso depois\". Por que manteve só `SELECT` e `INSERT`?"
    opcoes:
      - texto: "Porque permissões extras deixam as consultas mais lentas."
        explicacao: "A permissão é conferida, mas não é isso que pesa. O motivo está no que acontece quando algo dá errado."
      - texto: "Porque o pacote `mssql` só trabalha com essas duas operações."
        explicacao: "Ele executa qualquer comando SQL. Quem limita é o banco."
      - texto: "Porque assim a API não precisa validar os dados recebidos."
        explicacao: "A permissão não olha o conteúdo. Dados inválidos seriam gravados do mesmo jeito."
      - texto: "Porque, se a API for explorada, os registros existentes não mudam nem somem."
        correta: true
        explicacao: "Quem explora a API herda as permissões dela. Quando surgir uma rota que altera o status, a permissão é ampliada de propósito, só para aquilo."
  - tipo: quiz
    enunciado: "A API ainda não tem login. Se a autenticação da aula anterior entrar, qual destes consumidores deixa de funcionar até ser adaptado?"
    opcoes:
      - texto: "Só a página em React, porque está em outra origem"
        explicacao: "Estar em outra origem é assunto do CORS. A exigência do token vale para qualquer programa."
      - texto: "Os três, porque nenhum envia um token hoje"
        correta: true
        explicacao: "Toda chamada sem token passaria a receber 401. Por isso a mudança precisa ser combinada com quem consome a API."
      - texto: "Só a integração do WhatsApp, porque não tem uma pessoa na tela"
        explicacao: "Ela tem mesmo um desafio a mais, mas as páginas também chamam a API sem se identificar."
      - texto: "Nenhum, porque o contrato dos campos não muda"
        explicacao: "Os campos seriam os mesmos. O que muda é a condição para receber a resposta."
---

Um time tinha as solicitações na tabela `dbo.Solicitacoes` e três consumidores esperando por elas: uma página em React, um painel em HTML e uma integração com WhatsApp. O pedido foi uma API única para os três. Este caso mostra a solução pronta, por que ela ficou assim e o que deu errado depois de publicada.

## O pedido virou um contrato

A primeira decisão não foi de código. Com três consumidores, mudar o nome de um campo quebra três lugares. O time escreveu o formato antes de programar e o tratou como **contrato**:

| Pedido | Resposta |
|---|---|
| `GET /solicitacoes` | 200 com a lista, da mais nova para a mais antiga |
| `GET /solicitacoes?status=Aberta` | 200 só com as abertas; 400 se o status não existir |
| `POST /solicitacoes` com `titulo`, `solicitante` e `area` | 201 com o registro criado; 400 com `erro` e `problemas` |

Cada item tem sempre os mesmos campos:

```json
{
  "id": 1,
  "titulo": "Acesso ao painel de vendas",
  "solicitante": "Ana",
  "area": "Financeiro",
  "status": "Aberta",
  "criadaEm": "2026-12-01T12:00:00.000Z"
}
```

## A solução, arquivo por arquivo

| Arquivo | O que sabe | O que não sabe |
|---|---|---|
| `servidor.js` | abre o pool e inicia a API | as regras |
| `app.js` | rotas e middlewares | que existe um SQL Server |
| `validacao.js` | o que é uma solicitação válida | HTTP e banco |
| `repositorio.js` | as consultas SQL | HTTP |
| `banco.js` | o pool de conexões | o que é consultado |
| `config.js` | as variáveis de ambiente | quem as usa |
| `erros.js` | o que mostrar em cada falha | qual rota falhou |
| `registro.js` | escrever o log em JSON | o que aconteceu |

Um `POST` atravessa os arquivos nesta ordem:

```text
requisição
  → app.js          dá um id à requisição e lê o JSON
  → validacao.js    confere título, solicitante e área
  → repositorio.js  grava com parâmetros e devolve a linha criada
  → app.js          responde 201
se algo falhar em qualquer ponto
  → erros.js        escolhe o status e a mensagem segura
  → registro.js     guarda a mensagem original, se for falha do servidor
```

A função que monta a API recebe o repositório de fora:

```js
// app.js
export function criarApp(repositorio) { /* rotas e middlewares */ }

// servidor.js
await pool.connect();
criarApp(repositorio).listen(config.porta);
```

Parece um detalhe, e foi ele que permitiu testar tudo sem banco.

## Testes que não precisam do banco

O Node.js já traz uma ferramenta de testes. O teste chama `criarApp` com um **repositório falso**, um objeto com as mesmas funções e um comportamento escolhido. Aqui, ele falha de propósito:

```js
const falso = {
  listar: async () => { throw new Error("Invalid object name 'dbo.Solicitacoes'."); },
};

test('falha do banco não aparece na resposta', async () => {
  const { status, corpo } = await chamar(falso, '/solicitacoes');
  assert.equal(status, 500);
  assert.ok(!JSON.stringify(corpo).includes('dbo.'));
});

test('status desconhecido é recusado antes do banco', async () => {
  const { status } = await chamar(falso, '/solicitacoes?status=Fechada');
  assert.equal(status, 400);
});
```

```text
✔ falha do banco não aparece na resposta
✔ status desconhecido é recusado antes do banco
```

`chamar` é uma função auxiliar do time: ela inicia a API com aquele repositório, faz o pedido e devolve o status e o corpo. O segundo teste diz mais do que parece. Se a rota consultasse o banco antes de validar, o repositório falso lançaria o erro, e o status seria 500. O 400 prova que a validação veio primeiro.

## As decisões e o que foi descartado

| Decisão | Alternativa descartada | Motivo |
|---|---|---|
| Valores por `.input()` | montar o SQL com texto | um apóstrofo no campo viraria comando |
| Usuário do banco só com `SELECT` e `INSERT` | permissão total, "para não mexer depois" | uma falha na API herdaria o poder de apagar |
| Gravar só três campos do corpo | gravar `req.body` inteiro | alguém enviaria `"status": "Aprovada"` |
| Conferir a configuração ao iniciar | deixar falhar na primeira consulta | o erro apareceria longe da causa |
| Um tratador central de erros | `try/catch` em cada rota | cada rota responderia de um jeito, e uma esqueceria |
| Mensagem genérica com código | mostrar o erro do banco | o texto revela tabelas e tecnologia |
| Publicar sem login, só na rede interna | esperar a autenticação ficar pronta | os consumidores precisavam começar; o risco foi registrado |

A última é a mais discutível, e o time sabia disso. Sem login, o campo `solicitante` é só o que alguém digitou. A decisão veio com um limite, o acesso restrito à rede, e com a autenticação como próximo passo. Uma decisão provisória anotada é diferente de um esquecimento.

## O que deu errado

**A data sumiu da página.** Um colega simplificou a consulta e trocou `CriadaEm AS criadaEm` por `CriadaEm`. A API respondia 200, e o banco estava correto. Só que o campo do JSON passou a se chamar `CriadaEm`, e a página, que procurava `criadaEm`, recebeu `undefined`. Quem percebeu foi uma pessoa usando a página. O time restaurou o apelido e passou a testar os nomes dos campos: o contrato agora quebra um teste antes de quebrar um consumidor.

**Três horas a menos.** Uma solicitação aberta às 14h aparecia às 11h. A coluna é preenchida com `SYSDATETIME()`, a hora local do servidor, e o pacote `mssql` entende as datas do banco como UTC. As 14h locais viraram 14h UTC, e a página, ao converter para Brasília, tirou três horas. O dado nunca esteve errado. Com `useUTC: false`, o pacote passou a ler a hora como local.

**"Não está funcionando", às 14h02.** Uma pessoa informou o código `b7f2`. O log tinha a linha:

```json
{"nivel":"erro","evento":"falha","id":"b7f2","mensagem":"Login failed for user 'api_solicitacoes'."}
```

O servidor respondeu e recusou a entrada: não era rede. A senha do banco havia sido trocada de manhã, e a configuração da API ainda tinha a antiga. A correção foi atualizar a variável e reiniciar a API, sem tocar no código. Sem o `id`, o time teria começado pelo lado errado.

## Os conceitos do módulo neste caso

| Aula | Onde aparece |
|---|---|
| Runtime e npm | `package-lock.json` garante as mesmas versões no servidor |
| Módulos | trocar o banco mexe em poucos arquivos |
| Assíncrono | um erro em função `async` segue sozinho até o tratador |
| Express | a ordem dos middlewares e os status do contrato |
| SQL Server | pool único, parâmetros e privilégio mínimo |
| Variáveis de ambiente | trocar a senha não exige mudar o código |
| Erros e logs | a pessoa recebe um código, e o log guarda a causa |
| Autenticação | o que falta para confiar em `solicitante` |

## O que levar daqui

- Um contrato escrito protege quem consome a API, e um teste protege o contrato.
- Cada módulo sabe o mínimo. É isso que torna a troca barata e o teste possível.
- As barreiras se somam: validação, parâmetro e permissão cobrem falhas diferentes.
- Um 200 não prova que está tudo certo. Os dois primeiros problemas passaram por ele.
- O log com código transforma "não está funcionando" em uma causa.
