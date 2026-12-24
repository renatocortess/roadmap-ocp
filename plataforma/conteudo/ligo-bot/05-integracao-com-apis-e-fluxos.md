---
titulo: Integração com APIs e fluxos
resumo: Entender como o bot busca e grava dados em outros sistemas e o que ele deve dizer quando a consulta falha.
nivel: intermediario
tipo: aula
duracaoMin: 60
objetivos:
  - Explicar o caminho de uma informação entre a mensagem da pessoa e a fala do bot
  - Prever a fala do bot a partir da resposta da API
  - Diferenciar lista vazia, pedido inválido, falta de permissão e falha do sistema
  - Reconhecer o risco de repetir uma gravação
videos:
  - youtubeId: "N-uw673qSlc"
    titulo: "Webhook: o que é, para que serve e a diferença da API"
    canal: "HelenaCRM"
    idioma: pt
    duracaoSeg: 241
    descricao: "Explica em quatro minutos a diferença entre API e webhook, com exemplos de automação no WhatsApp. Bom ponto de partida para a aula."
  - youtubeId: "KmQtzdGz-Po"
    titulo: "Tratamento de erros com Fetch API - Curso PWA #30"
    canal: "Fellyph Cintra"
    idioma: pt
    duracaoSeg: 769
    descricao: "Mostra os erros possíveis em uma chamada com fetch e como tratar cada um. É de 2020, e o comportamento do fetch continua igual. Assista observando o código; não é preciso reproduzir."
referencias:
  - titulo: Fazer solicitações HTTP em um agente
    url: https://learn.microsoft.com/pt-br/microsoft-copilot-studio/authoring-http-node
    descricao: Chamada de API dentro de uma conversa, com tratamento de erro e tempo limite.
    tipo: documentacao
  - titulo: Webhooks (Dialogflow CX)
    url: https://docs.cloud.google.com/dialogflow/cx/docs/concept/webhook?hl=pt-br
    descricao: Tempo limite, novas tentativas e eventos de erro em chamadas feitas pelo bot.
    tipo: documentacao
  - titulo: Visão geral dos fluxos de agente
    url: https://learn.microsoft.com/pt-br/microsoft-copilot-studio/flows-overview
    descricao: Gatilhos e ações que um agente pode acionar sem código.
    tipo: documentacao
  - titulo: httpbin
    url: https://httpbin.org/
    descricao: Site em inglês, sem cadastro, que devolve respostas sob medida. Na barra de endereço do navegador, /delay/5 demora cinco segundos e /status/500 responde com erro. Para cada endereço, pense no que um bot deveria dizer.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: |
      Nesta conversa inventada, a pessoa perguntou `a 2 já saiu?`. O bot respondeu:

      ```json
      { "id": 2, "titulo": "Comprar cadeiras", "status": "Em análise" }
      ```

      Que etapa do caminho ficou faltando?
    opcoes:
      - texto: "Identificar a intenção e o número na mensagem."
        explicacao: "Essa etapa aconteceu. O bot consultou justamente a solicitação 2."
      - texto: "Chamar o sistema que guarda as solicitações."
        explicacao: "Se a chamada não tivesse acontecido, não haveria título nem status para mostrar."
      - texto: "Transformar os dados recebidos em uma fala."
        correta: true
        explicacao: "O dado chegou certo, mas em formato de máquina. A fala seria algo como \"Ainda não. 'Comprar cadeiras' está em análise\"."
      - texto: "Pedir ao sistema que responda em português."
        explicacao: "O status já está em português. O que incomoda a pessoa é outra coisa."
  - tipo: quiz
    enunciado: |
      A função da aula recebeu `Aberta`, e a API respondeu 200 com esta lista:

      ```json
      [
        { "id": 1, "titulo": "Trocar monitor" },
        { "id": 3, "titulo": "Acesso ao relatório" }
      ]
      ```

      O que o bot diz?
    opcoes:
      - texto: "`Encontrei 2 com status \"Aberta\". 1: Trocar monitor; 3: Acesso ao relatório.`"
        correta: true
        explicacao: "`lista.length` é 2, e o `map` monta \"id: título\" para cada item, unidos por ponto e vírgula."
      - texto: "`Encontrei 3 com status \"Aberta\". 1: Trocar monitor; 3: Acesso ao relatório.`"
        explicacao: "O 3 é o `id` da segunda solicitação. Veja de onde sai a contagem no código."
      - texto: "`Encontrei 2 com status \"Aberta\". 1: Trocar monitor; 2: Acesso ao relatório.`"
        explicacao: "O número antes de cada título vem do campo `id`, e não da posição na lista."
      - texto: "`Não consegui consultar agora. Quer tentar de novo ou falar com uma pessoa?`"
        explicacao: "Essa fala sai do `catch`. Uma resposta 200 com uma lista não leva até lá."
  - tipo: quiz
    enunciado: "A API respondeu com sucesso e uma lista vazia. O que o bot deve dizer?"
    opcoes:
      - texto: "\"Ocorreu um erro. Tente novamente mais tarde.\""
        explicacao: "Não houve erro. A pessoa vai tentar de novo e receber o mesmo resultado."
      - texto: "\"Não encontrei solicitações abertas. Quer ver as que estão em análise?\""
        correta: true
        explicacao: "A consulta funcionou e não havia nada. A fala informa isso e sugere um próximo passo."
      - texto: "\"Não entendi. Pode escrever o status de outro jeito?\""
        explicacao: "O bot entendeu o pedido, tanto que fez a consulta. Reformular não muda o resultado."
      - texto: "Nada, porque não há dados para mostrar."
        explicacao: "O silêncio parece travamento. A ausência de resultado também é uma informação."
  - tipo: quiz
    enunciado: "Em uma tarde, várias pessoas receberam \"Não consegui consultar agora\". Como a equipe descobre se a causa foi lentidão ou erro 500, usando a função da aula?"
    opcoes:
      - texto: "Pela fala, que muda conforme a causa da falha."
        explicacao: "Compare as falas dos dois casos na tabela da aula."
      - texto: "Perguntando às pessoas que código apareceu para elas."
        explicacao: "O código não aparece na conversa, e a pessoa não deveria ter esse trabalho."
      - texto: "Contando quantas solicitações existem com aquele status."
        explicacao: "A quantidade não diz por que a consulta falhou. Pense em onde o código anota a falha."
      - texto: "Pelo registro do sistema, que guarda o nome e a mensagem do erro."
        correta: true
        explicacao: "O `console.error` anota `TimeoutError` em um caso e `HTTP 500` no outro. A pessoa recebe o próximo passo, e a equipe recebe a causa."
  - tipo: quiz
    enunciado: "O bot enviou `POST /solicitacoes`, e o tempo limite acabou antes da resposta. O que se sabe?"
    opcoes:
      - texto: "A solicitação não foi gravada, e é seguro enviar de novo."
        explicacao: "A resposta pode ter se perdido depois da gravação. Repetir pode criar uma duplicata."
      - texto: "A solicitação foi gravada, e basta confirmar para a pessoa."
        explicacao: "Também não há como saber. A falha pode ter acontecido antes de gravar."
      - texto: "Nada sobre a gravação. É preciso verificar."
        correta: true
        explicacao: "O tempo limite só diz que o bot parou de esperar. Falta consultar se ela existe, ou usar um identificador que reconheça o pedido repetido."
      - texto: "Os dados enviados eram inválidos e precisam de correção."
        explicacao: "Dado inválido gera uma resposta da API, a 400. Aqui não chegou resposta nenhuma."
  - tipo: quiz
    enunciado: "Um bot só consegue consultar `GET /solicitacoes?status=Aberta`. A pessoa pergunta pela 2, que está em análise e por isso não vem na lista. Qual fala é verdadeira?"
    opcoes:
      - texto: "\"Não encontrei a solicitação 2 entre as abertas.\""
        correta: true
        explicacao: "Diz só o que a consulta mostrou. Ela pode existir com outro status, e o bot não olhou os outros."
      - texto: "\"A solicitação 2 não existe.\""
        explicacao: "A consulta não olhou todas as solicitações. O bot não tem como afirmar isso."
      - texto: "\"A solicitação 2 já foi aprovada.\""
        explicacao: "É um palpite. Fora da lista de abertas, há mais de um status possível."
      - texto: "\"O sistema está fora do ar. Tente mais tarde.\""
        explicacao: "O sistema respondeu normalmente. A fala mandaria a pessoa esperar à toa."
---

"Sua solicitação está em análise." Para dizer isso, o bot precisou perguntar a outro sistema, esperar e traduzir a resposta. Quando tudo funciona, ninguém nota. Quando o sistema demora vinte segundos, a pessoa acha que o bot travou.

As conversas desta aula são inventadas, com um bot imaginário.

## O caminho da informação

| Etapa | Exemplo |
|---|---|
| 1. O bot identifica a intenção e as entidades | "tem alguma aberta?" vira consultar, com status `Aberta` |
| 2. O bot chama outro sistema | `GET /solicitacoes?status=Aberta` |
| 3. O sistema devolve dados, em geral em JSON | `[{ "id": 1, "titulo": "Trocar monitor" }]` |
| 4. O bot transforma os dados em fala | "Encontrei 1 com status "Aberta". 1: Trocar monitor." |

Na etapa 2 há dois caminhos comuns. O bot pode chamar a **API** diretamente ou acionar um **fluxo**, como os do Power Automate, que faz a chamada por ele. O fluxo é rápido de montar e reaproveita conectores prontos. A chamada direta dá mais controle sobre tempo e erros.

Em algumas plataformas, essa chamada se chama **webhook**: o bot avisa um endereço da equipe e espera a resposta. O nome também vale para o sentido contrário, quando um sistema avisa o bot de que algo aconteceu.

Qual desses caminhos o Ligo bot usa, se usar algum, é uma pergunta para o mentor.

## Ler uma consulta com tempo limite

Esta função recebe um status e devolve a fala do bot. Leia procurando duas coisas: o que faz a função desistir e o que ela diz em cada caso.

```js
async function falaSobreSolicitacoes(status) {
  try {
    const resposta = await fetch(
      `${API}/solicitacoes?status=${encodeURIComponent(status)}`,
      { signal: AbortSignal.timeout(3000) } // desiste depois de 3 segundos
    );
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);

    const lista = await resposta.json();
    if (lista.length === 0) {
      return `Não encontrei solicitações com status "${status}".`;
    }
    const itens = lista.map((s) => `${s.id}: ${s.titulo}`).join("; ");
    return `Encontrei ${lista.length} com status "${status}". ${itens}.`;
  } catch (erro) {
    // O detalhe técnico vai para o registro, e não para a conversa
    console.error("Falha ao consultar:", erro.name, erro.message);
    return "Não consegui consultar agora. Quer tentar de novo ou falar com uma pessoa?";
  }
}
```

A mesma função, em quatro situações:

| O que a API fez | O que a pessoa lê | O que fica no registro |
|---|---|---|
| Devolveu uma solicitação aberta | Encontrei 1 com status "Aberta". 1: Trocar monitor. | Nada |
| Devolveu uma lista vazia para `Recusada` | Não encontrei solicitações com status "Recusada". | Nada |
| Demorou mais de 3 segundos | Não consegui consultar agora. Quer tentar de novo ou falar com uma pessoa? | `TimeoutError` |
| Respondeu com erro 500 | Não consegui consultar agora. Quer tentar de novo ou falar com uma pessoa? | `HTTP 500` |

As duas últimas linhas têm a mesma fala e registros diferentes. A pessoa precisa saber o que fazer agora. Quem cuida do bot precisa saber a causa.

Duas partes do código merecem atenção:

- Sem o `AbortSignal.timeout`, a conversa ficaria parada pelo tempo que a API quisesse.
- Sem o teste de `resposta.ok`, o erro 500 passaria adiante como se fosse uma resposta boa. O `fetch` só lança erro quando a conexão falha, e um 500 é uma resposta que chegou.

## Cada falha pede uma reação

| Situação | Vale repetir? | O que o bot diz |
|---|---|---|
| Lista vazia | Não | Que não há resultado, com sugestão de outra busca |
| Pedido inválido (400) | Não | O que corrigir, com exemplo |
| Sem permissão (401, 403) | Não | Que não pode mostrar, e oferece atendente |
| Lentidão ou erro 5xx | Uma vez, só em consultas | Que falhou, e dá uma alternativa |

Repetir só ajuda quando a causa pode passar sozinha. Um número escrito errado continua errado na segunda tentativa.

Alguns erros nem precisam chegar à API. Se a pessoa responde "abc" quando o bot pede o número, ele já pode dizer "O número tem só dígitos, como 12", sem gastar uma chamada.

As plataformas têm seus próprios padrões. No Copilot Studio, uma falha na chamada HTTP interrompe a conversa e leva ao tópico de erro, a menos que a equipe escolha continuar e tratar o código recebido. O tempo limite padrão é de 30 segundos, uma espera longa para quem está em um chat. Se a consulta costuma demorar alguns segundos, um aviso ajuda: "Estou consultando, um instante."

## Dizer só o que a consulta mostrou

A fala não pode ir além dos dados. Imagine que o bot só consiga listar as abertas, e alguém pergunte pela solicitação 2, que está em análise. Ela não vem na lista. "Não encontrei a 2 entre as abertas" é verdade. "A 2 não existe" é falso, e pode levar a pessoa a abrir outra igual.

## Gravar pede mais cuidado que consultar

Repetir uma consulta não muda nada. Repetir uma gravação pode criar duas solicitações. O caso difícil é o tempo limite: o bot parou de esperar, mas o pedido pode ter sido gravado antes de a resposta se perder.

```text
Bot -> API: POST /solicitacoes  { "titulo": "Trocar monitor", ... }
API:        grava a solicitação 3
API -> Bot: 201 Created         (a resposta demora e se perde)
Bot:        tempo esgotado
```

Do lado do bot, essa sequência é igual à de uma API que nem recebeu o pedido. Três proteções ajudam:

- **Confirmar** os dados com a pessoa antes de enviar.
- **Enviar um identificador único** do pedido, se a API aceitar. Com ele, a segunda tentativa é reconhecida como a mesma e não cria outro registro. Essa propriedade se chama **idempotência**.
- **Responder com a prova**: "Sua solicitação é a número 3". Sem o número, o bot não tem como afirmar que deu certo.

O bot também não pode mostrar a qualquer um o que só alguns podem ver. Quem confere a permissão é a API, com base em uma identidade verificada. Escrever "sou a Carla" no chat não prova nada.

## Confusões comuns

**Tratar vazio como erro.** Quem não tem solicitações recebe "tente mais tarde", tenta e lê a mesma coisa.

**Mostrar o erro técnico.** "TypeError: fetch failed" na conversa assusta e pode expor detalhes internos.

**Avaliar o bot só com a API funcionando.** Os casos lento e com erro também acontecem, e são os que mais irritam.

**Escrever a chave de acesso em um passo do bot.** Quem pode ver o fluxo passa a ver a credencial. Ela fica em uma configuração protegida.

## O que levar daqui

- Toda chamada tem um tempo limite e uma fala para quando falhar.
- Vazio, inválido, sem permissão e fora do ar são casos diferentes.
- O detalhe técnico vai para o registro, e o próximo passo vai para a pessoa.
- Tempo esgotado em uma gravação não diz se ela aconteceu.
- A permissão é conferida na API, e não pelo que a pessoa escreve.
