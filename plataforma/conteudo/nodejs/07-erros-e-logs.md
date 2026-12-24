---
titulo: "Erros e logs"
resumo: "Entender como uma API trata as falhas em um lugar só, responde sem expor detalhes internos e deixa pistas para investigar."
nivel: intermediario
tipo: aula
duracaoMin: 75
objetivos:
  - "Diferenciar um erro previsto de um erro inesperado e dizer quem vê cada mensagem"
  - "Prever a resposta de um tratador central para cada tipo de falha"
  - "Encontrar a causa de uma falha em um log a partir do código da resposta"
  - "Reconhecer o que nunca deve ser gravado em log"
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
    descricao: "Explica por que log estruturado vale mais que texto solto e apresenta o pino, a biblioteca usada quando o registrador simples desta aula deixa de bastar."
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
        explicacao: "A pessoa sabe que falhou e tem o que informar. Com o código, o time acha no log a mensagem original."
      - texto: "Status 400, com o pedido para conferir os campos."
        explicacao: "O 400 diz que o pedido estava errado. A pessoa tentaria corrigir algo que não depende dela."
  - tipo: quiz
    enunciado: "O middleware de erro de uma API nunca é chamado, e o Express responde com a página padrão. A assinatura dele é `(erro, req, res) => { … }`. Qual é o problema?"
    opcoes:
      - texto: "Ele deveria ser o primeiro `app.use` do arquivo."
        explicacao: "O Express procura o tratador a partir do ponto em que o erro ocorreu. No começo do arquivo, ele ficaria para trás."
      - texto: "Falta o quarto parâmetro, `next`."
        correta: true
        explicacao: "O Express identifica um tratador de erros por ter quatro parâmetros. Com três, ele o trata como middleware comum."
      - texto: "Falta `async` antes da função, porque o erro veio de uma rota async."
        explicacao: "O tratador só precisa ser async se usar `await`. Isso não muda a forma como o Express o reconhece."
      - texto: "O primeiro parâmetro precisa se chamar `err`."
        explicacao: "Nomes de parâmetros são livres em JavaScript. O Express não os lê."
  - tipo: quiz
    enunciado: |
      A pessoa informou o código `b7`. O log do horário tem estas linhas, resumidas:

      ```text
      {"nivel":"info","evento":"requisicao","id":"a1","rota":"/solicitacoes","status":200,"ms":41}
      {"nivel":"erro","evento":"falha","id":"b7","mensagem":"Invalid object name 'dbo.Solicitacao'."}
      {"nivel":"info","evento":"requisicao","id":"b7","rota":"/solicitacoes","status":500,"ms":18}
      {"nivel":"erro","evento":"falha","id":"c3","mensagem":"Login failed for user 'api_solicitacoes'."}
      {"nivel":"info","evento":"requisicao","id":"c3","rota":"/solicitacoes","status":500,"ms":9}
      ```

      O que causou a falha dessa pessoa?
    opcoes:
      - texto: "A API não conseguiu entrar no banco."
        explicacao: "Essa mensagem existe no log, mas pertence a outra requisição. Confira o `id` da linha."
      - texto: "A rota `/solicitacoes` não existe."
        explicacao: "Rota inexistente daria 404. E a mesma rota respondeu 200 na primeira linha."
      - texto: "A resposta demorou demais e foi interrompida."
        explicacao: "O campo `ms` mostra 18 milissegundos. Tempo não foi o problema."
      - texto: "A consulta usou um nome de tabela que não existe no banco."
        correta: true
        explicacao: "A linha de nível `erro` com o `id` `b7` traz a mensagem original. O nome consultado foi `dbo.Solicitacao`, no singular."
  - tipo: quiz
    enunciado: "Chega um `POST` com o JSON quebrado. Com o tratador desta aula, qual é o resultado?"
    opcoes:
      - texto: "Status 400, sem linha de nível `erro` no log"
        correta: true
        explicacao: "`traduzir` reconhece esse tipo e devolve um erro previsto. Como 400 é menor que 500, não há registro de falha."
      - texto: "Status 500, com linha de nível `erro` no log"
        explicacao: "Esse é o destino do que `traduzir` não conhece. Procure o `type` que ela testa."
      - texto: "Status 400, com linha de nível `erro` no log"
        explicacao: "O status está certo. Veja a condição que decide se a falha é registrada."
      - texto: "Status 200, com `problemas` preenchido"
        explicacao: "O corpo nem chegou à validação: ele falhou na leitura. E uma falha não sai com 200."
  - tipo: quiz
    enunciado: "Qual destes registros pode ficar no log de produção?"
    opcoes:
      - texto: "`{\"evento\":\"login\",\"usuario\":\"ana\",\"senha\":\"…\"}`"
        explicacao: "Senha não vai para o log, nem a errada: quem erra costuma digitar a senha de outro sistema."
      - texto: "`{\"evento\":\"requisicao\",\"rota\":\"/solicitacoes\",\"status\":201,\"ms\":38}`"
        correta: true
        explicacao: "Diz o que aconteceu, com qual resultado e em quanto tempo, sem nenhum dado pessoal ou secreto."
      - texto: "`{\"evento\":\"requisicao\",\"cabecalhos\":{\"authorization\":\"Bearer eyJ…\"}}`"
        explicacao: "O token dá acesso à API enquanto for válido. Quem ler o log poderá usá-lo."
      - texto: "`{\"evento\":\"criacao\",\"corpo\":{\"solicitante\":\"Ana\",\"telefone\":\"+55…\"}}`"
        explicacao: "O corpo inteiro traz dados pessoais de que a investigação não precisa. O `id` do registro bastaria."
  - tipo: quiz
    enunciado: |
      O banco caiu. O que a página recebe desta rota?

      ```js
      app.get('/solicitacoes', async (req, res) => {
        try {
          res.json(await repositorio.listar());
        } catch (erro) {
          console.log('deu erro na consulta');
          res.json([]);
        }
      });
      ```
    opcoes:
      - texto: "Status 503, porque o tratador central reconhece a falha de conexão"
        explicacao: "O tratador só recebe o erro que sai da rota. Aqui o `catch` ficou com ele."
      - texto: "Status 500, porque houve uma exceção"
        explicacao: "A exceção foi capturada. Quem define a resposta é o código dentro do `catch`."
      - texto: "Status 200 com uma lista vazia, como se não houvesse solicitações"
        correta: true
        explicacao: "Sem `res.status`, a resposta sai com 200. A página não tem como saber que houve falha, e a mensagem original se perdeu."
      - texto: "Nenhuma resposta, e a requisição fica carregando"
        explicacao: "O `catch` chama `res.json`, então há resposta. O problema é o que ela afirma."
---

"Não está funcionando." A mensagem chega às 16h, a falha aconteceu às 14h, e ninguém estava olhando. Sem registro, resta tentar repetir o problema. Com um bom log, procura-se pelo código que a pessoa informou e lê-se o que houve. Já se a API mostrar esse detalhe na tela, estará entregando informação interna a qualquer um.

## Uma falha, dois públicos

Quem **usa** a API precisa saber se deve corrigir o pedido, tentar mais tarde ou chamar o suporte. Quem **mantém** precisa da mensagem original e da pilha de chamadas (*stack*), que mostra em que linha tudo aconteceu.

O primeiro passo é separar dois tipos de erro:

- **Previsto**: status inválido, campo faltando, rota inexistente. O time escreveu a mensagem, e ela pode ser mostrada.
- **Inesperado**: o banco caiu, há um defeito no código. A mensagem veio de outro lugar e fica só no log.

A mesma falha do banco, vista pelos dois lados:

| Quem usa recebe | Quem mantém lê no log |
|---|---|
| `Erro interno. Informe o código ao suporte.` e o código `b7f2` | `Invalid object name 'dbo.Solicitacoes'.`, a pilha e o código `b7f2` |

O código é a ligação entre os dois. Ele não revela nada a quem usa e leva o time direto à linha certa.

## O tratador central

Sem um lugar único, cada rota teria o seu `try/catch`, e cada um responderia de um jeito. No Express, um middleware com **quatro parâmetros** recebe todos os erros. Primeiro, o erro previsto ganha uma classe própria:

```js
// Erro previsto: a mensagem foi escrita por nós e pode ser mostrada.
export class ErroDaApi extends Error {
  constructor(status, mensagem, { problemas } = {}) {
    super(mensagem);
    this.status = status;
    this.problemas = problemas;
  }
}
```

Depois, uma função transforma qualquer erro em um que seja seguro mostrar:

```js
function traduzir(erro) {
  if (erro instanceof ErroDaApi) return erro;
  if (erro.type === 'entity.parse.failed') { // o express.json() não entendeu o corpo
    return new ErroDaApi(400, 'O corpo da requisição não é um JSON válido.');
  }
  if (erro.name === 'ConnectionError') {     // o pacote mssql não alcançou o banco
    return new ErroDaApi(503, 'Serviço indisponível no momento. Tente de novo em instantes.');
  }
  return new ErroDaApi(500, 'Erro interno. Informe o código ao suporte.');
}
```

E o tratador responde e registra:

```js
// Os quatro parâmetros são obrigatórios: é por eles que o Express o reconhece.
export function tratarErros(erro, req, res, next) {
  if (res.headersSent) return next(erro); // já havia resposta a caminho

  const conhecido = traduzir(erro);
  if (conhecido.status >= 500) {
    registrar('erro', 'falha', { id: req.id, mensagem: erro.message, pilha: erro.stack });
  }
  res.status(conhecido.status).json({
    erro: conhecido.message,
    problemas: conhecido.problemas,
    codigo: req.id,
  });
}
```

Acompanhe quatro falhas passando por ele:

| O que houve | Status | Mensagem na resposta | Vai para o log como erro? |
|---|---|---|---|
| filtro `status=Fechada` | 400 | `Status inválido. Use: …` | não |
| JSON quebrado no corpo | 400 | `O corpo da requisição não é um JSON válido.` | não |
| banco fora do ar | 503 | `Serviço indisponível no momento. …` | sim, com a mensagem original |
| defeito no código | 500 | `Erro interno. …` | sim, com a mensagem original |

A última linha de `traduzir` é a mais importante: o que ela não conhece vira uma mensagem genérica. Se amanhã surgir um erro em que ninguém pensou, ele nasce escondido, e não exposto. Só a faixa 5xx vai para o log como erro, porque um pedido malfeito é rotina.

## As rotas só lançam

Com o tratador no fim do arquivo, as rotas ficam curtas:

```js
app.get('/solicitacoes', async (req, res) => {
  const { status } = req.query;
  if (status !== undefined && !STATUS.includes(status)) {
    throw new ErroDaApi(400, `Status inválido. Use: ${STATUS.join(', ')}.`);
  }
  res.json(await repositorio.listar({ status }));
});

// … outras rotas

app.use((req, res) => {
  throw new ErroDaApi(404, 'Rota não encontrada.');
});
app.use(tratarErros); // o último
```

Não há `try/catch`. No Express 5, quando uma função async falha, o erro segue sozinho para o tratador. No Express 4 isso não acontecia, e é por isso que tutoriais antigos envolvem cada rota em um `catch(next)`.

O tratador fica por último porque o Express só o procura a partir do ponto em que o erro ocorreu.

## Registrar em JSON

Cada evento vira uma linha de JSON:

```js
export function registrar(nivel, evento, dados = {}) {
  const linha = JSON.stringify({ hora: new Date().toISOString(), nivel, evento, ...dados });
  if (nivel === 'erro') console.error(linha);
  else console.log(linha);
}
```

Texto solto como "deu erro na consulta" é bom para ler e ruim para pesquisar. Em JSON, uma ferramenta filtra por nível, rota ou tempo de resposta. O programa só escreve na saída, e quem hospeda a aplicação cuida de recolher e guardar.

Um middleware no começo da fila dá a cada requisição um `id` único, e esse `id` entra em todas as linhas dela. Veja uma falha registrada:

```json
{"hora":"2026-12-04T17:02:11.480Z","nivel":"erro","evento":"falha","id":"b7f2","mensagem":"Invalid object name 'dbo.Solicitacoes'."}
{"hora":"2026-12-04T17:02:11.482Z","nivel":"info","evento":"requisicao","id":"b7f2","rota":"/solicitacoes","status":500,"ms":18}
```

A primeira linha diz **por que** falhou. A segunda diz **o que** a pessoa recebeu e em quanto tempo. O `id` mostra que falam da mesma requisição. A hora está em UTC, três horas à frente de Brasília: 17h02 no log são 14h02 no relógio de quem reclamou.

## O que nunca vai para o log

- Senhas, tokens, chaves e o cabeçalho `Authorization`.
- O corpo inteiro da requisição, que pode conter qualquer coisa.
- Dados pessoais de que a investigação não precisa, como CPF, telefone e e-mail. A LGPD vale também para logs.

O log costuma ter mais leitores do que o banco e menos controle de acesso. Registra-se o `id` do registro, e não o conteúdo dele. Onde os logs da empresa ficam, e por quanto tempo, é algo a confirmar com o mentor.

## Confusões comuns

**Capturar e continuar.** Um `catch` que registra e responde com uma lista vazia transforma falha em mentira: a página afirma que não há dados. O melhor é deixar o erro subir, ou registrar e lançar de novo.

**Registrar a mesma falha em três camadas.** Um erro vira três linhas, e a contagem perde o sentido. O registro fica só no tratador.

**Tratar todo erro como 500.** Se o pedido estava errado, a culpa apontada para o servidor faz o time investigar algo que funciona. O status diz de quem é a correção.

## O que levar daqui

- Um tratador central, com quatro parâmetros, no fim do arquivo.
- Mensagem clara para quem usa, detalhe completo no log, e um código ligando os dois.
- Erro desconhecido recebe resposta genérica.
- Uma falha escondida é pior que uma falha visível.
- Segredos e dados pessoais ficam fora do log.
