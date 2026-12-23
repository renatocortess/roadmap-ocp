---
titulo: Integração com APIs e fluxos
resumo: Buscar e gravar dados em outros sistemas durante a conversa e manter o bot útil quando a integração falha.
nivel: intermediario
tipo: aula
duracaoMin: 110
objetivos:
  - Explicar o caminho de uma informação entre a mensagem, a API e a resposta
  - Consultar uma API com tempo limite e transformar o resultado em fala
  - Tratar lista vazia, lentidão e erro com respostas diferentes
  - Evitar gravação duplicada quando uma chamada é repetida
videos:
  - youtubeId: "N-uw673qSlc"
    titulo: "Webhook: o que é, para que serve e a diferença da API"
    canal: "HelenaCRM"
    idioma: pt
    duracaoSeg: 241
    descricao: "Explica em quatro minutos a diferença entre API e webhook, com exemplos de automação no WhatsApp. Comece por ele."
  - youtubeId: "KmQtzdGz-Po"
    titulo: "Tratamento de erros com Fetch API - Curso PWA #30"
    canal: "Fellyph Cintra"
    idioma: pt
    duracaoSeg: 769
    descricao: "Mostra os erros possíveis em uma chamada com fetch e como tratar cada um. É de 2020, e o comportamento do fetch continua igual."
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
exercicios:
  - tipo: quiz
    enunciado: "A API respondeu com sucesso e uma lista vazia. O que o bot deve dizer?"
    opcoes:
      - texto: "\"Ocorreu um erro. Tente novamente mais tarde.\""
        explicacao: "Não houve erro. A pessoa vai tentar de novo e receber o mesmo resultado."
      - texto: "\"Não encontrei solicitações abertas. Quer ver as que estão em análise?\""
        correta: true
        explicacao: "A consulta funcionou e não havia nada. A fala informa isso e sugere um próximo passo."
      - texto: "Nada, porque não há dados para mostrar."
        explicacao: "O silêncio parece travamento. A ausência de resultado também é uma informação."
  - tipo: quiz
    enunciado: "O bot enviou `POST /solicitacoes`, e o tempo limite estourou antes da resposta. O que se sabe?"
    opcoes:
      - texto: "A solicitação não foi gravada, e é seguro enviar de novo."
        explicacao: "A resposta pode ter se perdido depois da gravação. Repetir pode criar uma duplicata."
      - texto: "A solicitação foi gravada, e basta confirmar para a pessoa."
        explicacao: "Também não há como saber. A falha pode ter acontecido antes de gravar."
      - texto: "Nada sobre a gravação. É preciso verificar."
        correta: true
        explicacao: "O tempo limite só diz que você parou de esperar. Consulte se ela existe, ou use uma chave que identifique o pedido."
  - tipo: quiz
    enunciado: "A consulta falhou com HTTP 500. Onde deve aparecer esse código?"
    opcoes:
      - texto: "No registro do sistema, com data e identificador da conversa."
        correta: true
        explicacao: "Quem mantém o bot precisa do detalhe. A pessoa precisa saber o que fazer agora."
      - texto: "Na conversa, para a pessoa informar ao suporte."
        explicacao: "O código não ajuda a pessoa, e transfere para ela um trabalho que o sistema pode fazer."
      - texto: "Em nenhum lugar, porque o erro é temporário."
        explicacao: "Sem registro, você não sabe se aconteceu uma vez ou mil."
  - tipo: pratico
    enunciado: |
      Rode o exemplo da aula nos três modos (`normal`, `lento` e `erro`) e anote a fala em cada um.

      Depois, crie a função `falaSobreUma(id)`, que consulta `GET /solicitacoes?status=Aberta`, procura a solicitação pelo número e responde a quatro situações: encontrou, não encontrou, número inválido e falha.

      Está pronto quando `falaSobreUma("abc")` responder sem chamar a API.
    solucao: |
      Acrescente ao final de `consultar.mjs`:

      ```js
      export async function falaSobreUma(texto) {
        const id = Number(texto);
        if (!Number.isInteger(id) || id <= 0) {
          return 'O número tem só dígitos, como 12. Se não souber, escreva "recentes".';
        }
        try {
          const resposta = await fetch(`${API}/solicitacoes?status=Aberta`, {
            signal: AbortSignal.timeout(3000),
          });
          if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);

          const achada = (await resposta.json()).find((s) => s.id === id);
          return achada
            ? `A solicitação ${id}, "${achada.titulo}", está aberta.`
            : `Não encontrei a solicitação ${id} entre as abertas.`;
        } catch (erro) {
          console.error("Falha ao consultar solicitação:", erro.name, erro.message);
          return "Não consegui consultar agora. Quer tentar de novo ou falar com uma pessoa?";
        }
      }

      console.log(await falaSobreUma("1"));
      console.log(await falaSobreUma("2"));
      console.log(await falaSobreUma("abc"));
      ```

      No modo normal, as falas são: a 1 está aberta, a 2 não está entre as abertas, e "abc" recebe a orientação sobre o formato.

      A fala da 2 diz "entre as abertas" de propósito. A solicitação existe, só que em análise. Dizer "não existe" seria falso. Uma API com busca por número resolveria melhor, e perceber isso já é uma boa sugestão de melhoria.
---

"Sua solicitação está em análise." Para dizer isso, o bot precisou perguntar a outro sistema, esperar e traduzir a resposta. Quando tudo funciona, ninguém nota. Quando a API demora vinte segundos, a pessoa acha que o bot travou.

## O caminho da informação

1. A pessoa escreve, e o bot identifica a intenção e as entidades.
2. O bot chama um sistema, direto por **API** ou por um **fluxo**, como os do Power Automate.
3. O sistema devolve dados, em geral em JSON.
4. O bot transforma os dados em uma fala.

Em algumas plataformas, essa chamada se chama **webhook**: o bot avisa um endereço seu e espera a resposta. O nome também é usado para o sentido contrário, quando um sistema avisa o bot de que algo aconteceu.

A escolha entre API e fluxo depende da equipe. Um fluxo é rápido de montar e reaproveita conectores. Uma chamada direta dá mais controle sobre tempo e erros. Descubra com o mentor qual dos dois o Ligo bot usa, se usar algum.

## Consultar com tempo limite

Para testar falhas sem depender de ninguém, crie uma API falsa. Salve como `api-falsa.mjs`:

```js
import http from "node:http";

const solicitacoes = [
  { id: 1, titulo: "Trocar monitor", solicitante: "Ana", area: "TI", status: "Aberta", criadaEm: "2026-03-02" },
  { id: 2, titulo: "Comprar cadeiras", solicitante: "Bruno", area: "Operações", status: "Em análise", criadaEm: "2026-03-03" },
];

// MODO=normal responde, MODO=lento demora 10 s, MODO=erro devolve 500
const modo = process.env.MODO ?? "normal";

http
  .createServer((req, res) => {
    const status = new URL(req.url, "http://localhost").searchParams.get("status");
    const responder = () => {
      res.writeHead(modo === "erro" ? 500 : 200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(modo === "erro" ? { erro: "falha" } : solicitacoes.filter((s) => s.status === status)));
    };
    modo === "lento" ? setTimeout(responder, 10_000) : responder();
  })
  .listen(3000, () => console.log(`API falsa na porta 3000, modo ${modo}`));
```

Na mesma pasta, salve a parte do bot como `consultar.mjs`:

```js
const API = process.env.API_URL ?? "http://localhost:3000";

export async function falaSobreSolicitacoes(status) {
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
    // O detalhe técnico vai para o registro, nunca para a conversa
    console.error("Falha ao consultar solicitações:", erro.name, erro.message);
    return "Não consegui consultar agora. Quer tentar de novo ou falar com uma pessoa?";
  }
}

console.log(await falaSobreSolicitacoes(process.argv[2] ?? "Aberta"));
```

Rode a API em um terminal e a consulta em outro. Para trocar de modo, pare a API com `Ctrl+C` e inicie de novo:

```powershell
# Terminal 1
$env:MODO = "lento"
node api-falsa.mjs

# Terminal 2
node consultar.mjs
```

No Git Bash, no macOS ou no Linux, use `MODO=lento node api-falsa.mjs`. Os resultados:

```text
normal:  Encontrei 1 com status "Aberta". 1: Trocar monitor.
lento:   Não consegui consultar agora. Quer tentar de novo ou falar com uma pessoa?
erro:    Não consegui consultar agora. Quer tentar de novo ou falar com uma pessoa?
```

Os modos lento e erro geram a mesma fala, mas registros diferentes: `TimeoutError` em um, `HTTP 500` no outro. A pessoa recebe o próximo passo, e você recebe a causa.

Duas linhas merecem atenção. Sem o `AbortSignal.timeout`, a conversa ficaria parada pelo tempo que a API quisesse. E sem o teste de `resposta.ok`, o erro 500 passaria adiante, porque o `fetch` só lança erro quando a conexão falha.

## Decida antes o que acontece em cada falha

| Situação | Repetir? | Fala |
|---|---|---|
| Lista vazia | Não | Dizer que não há e sugerir outra busca |
| Dado inválido (400) | Não | Pedir a correção, com exemplo |
| Sem permissão (401, 403) | Não | Avisar que não pode mostrar e oferecer atendente |
| Lentidão ou erro 5xx | Uma vez, em consultas | Assumir a falha e dar alternativa |

As plataformas têm seus próprios padrões. No Copilot Studio, uma falha na chamada HTTP leva ao tópico de erro, a menos que você configure para continuar e tratar o código de status. O tempo padrão é de 30 segundos, uma espera longa em uma conversa. No Dialogflow CX, há eventos separados para tempo esgotado e serviço indisponível.

Se a consulta costuma passar de dois ou três segundos, avise: "Estou consultando, um instante."

## Gravar pede mais cuidado que consultar

Repetir uma consulta não muda nada. Repetir uma gravação pode criar duas solicitações. Três proteções:

- **Confirme** os dados com a pessoa antes de enviar.
- **Envie um identificador único** do pedido, se a API aceitar. Com ele, a segunda tentativa é reconhecida como a mesma. Essa propriedade se chama **idempotência**.
- **Responda com a prova**: "Sua solicitação é a número 3". Sem número, não diga que deu certo.

O bot também não pode mostrar a qualquer um o que só alguns podem ver. A API precisa saber quem está perguntando e verificar a permissão. O bot dizer "sou a Carla" não basta.

## Erros comuns

**Tratar vazio como erro.** O sintoma é "tente mais tarde" para quem não tem solicitações. Separe os dois casos, como no código.

**Mostrar o erro técnico.** "TypeError: fetch failed" na conversa assusta e pode expor detalhes internos. Registre e traduza.

**Testar só com a API funcionando.** Force lentidão e erro antes de publicar. Foi para isso que você criou a API falsa.

**Deixar a chave no fluxo do bot.** Credenciais ficam em configuração protegida, e nunca no texto de um passo.

## O que levar daqui

- Toda chamada tem tempo limite e uma fala para quando falhar.
- Vazio, inválido, sem permissão e fora do ar são casos diferentes.
- O detalhe técnico vai para o registro, e o próximo passo vai para a pessoa.
- Antes de repetir uma gravação, verifique se ela já aconteceu.
- A permissão é conferida na API, e não na conversa.
