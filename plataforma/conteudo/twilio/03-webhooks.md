---
titulo: "Webhooks: receber mensagens e status"
resumo: "Entender como a Twilio avisa a sua API quando algo acontece, o que vem em cada aviso e o que se responde."
nivel: intermediario
tipo: aula
duracaoMin: 50
objetivos:
  - "Explicar o que é um webhook e por que ele substitui a consulta repetida"
  - "Ler a requisição que a Twilio envia e dizer o que ela informa"
  - "Prever o que a pessoa recebe a partir de uma resposta em TwiML"
  - "Decidir o que fazer com avisos repetidos ou fora de ordem"
  - "Diagnosticar por que um webhook não chega"
videos:
  - youtubeId: "wNIr_y45S2U"
    titulo: "Webhook: o que é e como funciona na sua integração | Expresso Consultoria"
    canal: "Efí"
    idioma: pt
    duracaoSeg: 80
    descricao: "Definição de webhook em pouco mais de um minuto, no contexto de pagamentos. A ideia é a mesma na Twilio."
  - youtubeId: "S1uExj7mMgM"
    titulo: "How to test webhooks locally with ngrok - Twilio Tip #6"
    canal: "Twilio"
    idioma: en
    duracaoSeg: 111
    descricao: "Opcional, do canal oficial, em inglês. Mostra a ideia do túnel, que leva um webhook até o computador de quem desenvolve. É de 2019, e o princípio não mudou."
referencias:
  - titulo: "A requisição de mensagem recebida"
    url: https://www.twilio.com/docs/messaging/guides/webhook-request
    descricao: "Todos os campos que a Twilio envia ao webhook, inclusive os do WhatsApp. Em inglês."
    tipo: documentacao
  - titulo: "Acompanhar o status das mensagens enviadas"
    url: https://www.twilio.com/docs/messaging/guides/track-outbound-message-status
    descricao: "Como funciona o aviso de status e por que a ordem de chegada não é garantida. Em inglês."
    tipo: documentacao
  - titulo: "TwiML para mensagens"
    url: https://www.twilio.com/docs/messaging/twiml
    descricao: "A linguagem de resposta e o que devolver em cada tipo de webhook. Em inglês."
    tipo: documentacao
  - titulo: "Webhook.site"
    url: https://webhook.site/
    descricao: "Opcional, em inglês e sem cadastro. O site cria um endereço só seu e mostra cada requisição que chega a ele. Abra esse endereço em outra aba e veja a chamada aparecer. Não envie dados reais."
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Para saber se alguém respondeu, um programa pergunta à Twilio a cada minuto. O que um webhook muda?"
    opcoes:
      - texto: "O programa passa a perguntar a cada segundo, e a resposta chega mais rápido."
        explicacao: "Isso aumenta a consulta repetida. O webhook dispensa a pergunta."
      - texto: "A Twilio guarda as respostas e as entrega todas juntas, uma vez por dia."
        explicacao: "Cada evento gera a própria chamada, na hora em que acontece."
      - texto: "A Twilio chama a API da empresa quando chega uma resposta."
        correta: true
        explicacao: "O sentido se inverte. Sem novidade, não há chamada; com novidade, ela chega na hora."
      - texto: "A pessoa passa a responder direto para o endereço da API."
        explicacao: "Ela continua usando o WhatsApp. Quem chama a API é outro participante."
  - tipo: quiz
    enunciado: "O webhook responde 200, mas `req.body` está sempre `undefined`. A API tem `app.use(express.json())` antes das rotas. O que falta?"
    opcoes:
      - texto: "Um `await` antes de `req.body`"
        explicacao: "`req.body` não é uma Promise. Ele é preenchido, ou não, antes de a rota começar."
      - texto: "Um middleware que leia formulário, como `express.urlencoded()`"
        correta: true
        explicacao: "A Twilio envia `application/x-www-form-urlencoded`. O `express.json()` ignora esse formato."
      - texto: "Trocar a rota de `POST` para `GET`"
        explicacao: "Se o método estivesse errado, a resposta seria 404. A rota foi alcançada."
      - texto: "Pedir à Twilio que envie JSON em vez de formulário"
        explicacao: "O formato desse webhook é fixo. Quem se adapta é a API que recebe."
  - tipo: quiz
    enunciado: "Os status de uma mensagem chegaram nesta ordem: `sent`, `read`, `delivered`. Com a regra desta aula, qual fica gravado no fim?"
    opcoes:
      - texto: "`read`"
        correta: true
        explicacao: "`delivered` vem antes de `read` na escala. Como o novo não está à frente do gravado, ele é ignorado."
      - texto: "`delivered`"
        explicacao: "Isso aconteceria se a rota gravasse o último que chegou. A ordem de chegada pela rede não é garantida."
      - texto: "`sent`"
        explicacao: "Esse foi o primeiro, e o segundo aviso está à frente dele na escala. Ele é substituído."
      - texto: "Nenhum, porque a sequência é inválida"
        explicacao: "Avisos fora de ordem são normais. A regra existe para lidar com eles, e não para descartá-los todos."
  - tipo: quiz
    enunciado: |
      A Twilio avisou que a Carla escreveu, e a API devolveu 200 com este corpo:

      ```xml
      <?xml version="1.0" encoding="UTF-8"?><Response/>
      ```

      O que a Carla recebe?
    opcoes:
      - texto: "Uma mensagem vazia"
        explicacao: "Para haver mensagem, o TwiML precisa de um elemento que mande enviá-la. Procure por ele."
      - texto: "Um aviso de erro da Twilio"
        explicacao: "O XML é válido, e a resposta foi 200. Não há erro a informar."
      - texto: "O próprio texto que ela enviou, repetido"
        explicacao: "A Twilio não repete nada sozinha. Ela só faz o que o TwiML pede."
      - texto: "Nada, e o recebimento fica confirmado para a Twilio"
        correta: true
        explicacao: "`<Response/>` vazio quer dizer \"recebi e não tenho nada a mandar\". Sem `<Message>`, não sai mensagem."
  - tipo: quiz
    enunciado: "Uma falha de rede fez a Twilio repetir o aviso da mensagem `SM8…`. A primeira tentativa já tinha sido gravada. O que a API deve fazer na segunda?"
    opcoes:
      - texto: "Gravar de novo, porque cada chamada é um evento"
        explicacao: "São duas chamadas sobre o mesmo evento. O histórico mostraria a Carla dizendo a mesma coisa duas vezes."
      - texto: "Responder com erro, para a Twilio parar de repetir"
        explicacao: "Um erro diz que o aviso não foi recebido, e pode provocar mais tentativas."
      - texto: "Reconhecer o `MessageSid`, não gravar e responder sucesso"
        correta: true
        explicacao: "O identificador é único. Se já está gravado, o trabalho foi feito, e basta confirmar o recebimento."
      - texto: "Comparar o texto e só gravar se for diferente"
        explicacao: "Duas mensagens distintas podem ter o mesmo texto, como \"ok\". O texto não identifica a mensagem."
  - tipo: quiz
    enunciado: "Um desenvolvedor cadastrou `http://localhost:3000/webhooks/mensagens` como webhook. A rota funciona quando ele a testa, mas a Twilio registra o erro 11200. Por quê?"
    opcoes:
      - texto: "A rota responde rápido demais, antes de a Twilio terminar o envio."
        explicacao: "Rapidez é o que se espera dela. O que preocupa é passar de 15 segundos."
      - texto: "Para a Twilio, `localhost` não é o computador dele."
        correta: true
        explicacao: "Esse nome aponta para a própria máquina de quem chama. A Twilio precisa de um endereço que exista na internet."
      - texto: "A porta 3000 só aceita chamadas em JSON."
        explicacao: "A porta não escolhe o formato. Quem lê o corpo é o programa."
      - texto: "O código 11200 indica que a mensagem não foi entregue ao celular."
        explicacao: "Esse código trata da conversa entre a Twilio e a API. A mensagem da pessoa já chegou à Twilio."
---

A mensagem saiu. A Carla respondeu "Obrigada, mas o monitor veio errado". Onde essa resposta aparece? O programa poderia perguntar à Twilio, a cada minuto, se há novidade. Seriam 1.440 perguntas por dia, quase todas para ouvir "nada". E, nas outras, a resposta chegaria atrasada. O caminho melhor é inverter: a Twilio chama a API da empresa.

## O que é um webhook

Um **webhook** é uma rota da sua API que outro sistema chama quando algo acontece. O endereço é cadastrado uma vez, e a chamada chega na hora do evento. Na Twilio, dois interessam aqui:

| | Mensagem recebida | Mudança de status |
|---|---|---|
| Quando acontece | alguém escreveu para o remetente | uma mensagem enviada foi entregue, lida ou falhou |
| O que traz | quem escreveu e o texto | o identificador da mensagem e o novo status |
| O que se responde | TwiML, que pode mandar uma mensagem de volta | 204, "recebi e não tenho nada a dizer" |

A diferença em relação a uma rota comum está em quem chama. O código é o mesmo que você viu em Express.

## A requisição que chega

A Carla escreveu "Sim, obrigada". A Twilio faz esta chamada:

```http
POST /webhooks/mensagens HTTP/1.1
Content-Type: application/x-www-form-urlencoded
X-Twilio-Signature: A8NRuErN…

MessageSid=SM8…&From=whatsapp%3A%2B5511900000000&Body=Sim%2C+obrigada&NumMedia=0
```

Dois detalhes derrubam muita gente. O método é `POST`, então uma rota criada com `app.get` responde 404. E o corpo vem como **formulário**, e não como JSON. Por isso a API precisa do middleware `express.urlencoded()`, que transforma esse texto em objeto:

```js
{
  MessageSid: 'SM8…',                    // o identificador, único
  From: 'whatsapp:+5511900000000',       // quem escreveu
  Body: 'Sim, obrigada',                 // o texto
  NumMedia: '0',                         // quantos arquivos vieram
}
```

Não conte com um telefone em `From`. O WhatsApp está liberando nomes de usuário, e quem usa um pode aparecer com um identificador no lugar do número, como `whatsapp:BR.1A2B3C`. O valor é guardado inteiro, como texto, sem tentar interpretá-lo.

O cabeçalho `X-Twilio-Signature` prova que a chamada veio da Twilio. Ele é o assunto da sexta aula.

## A resposta em TwiML

Esta rota recebe a mensagem e responde conforme o texto:

```js
function responder(texto) {
  const recebido = texto.trim().toLowerCase();
  if (recebido === 'status') return 'Envie o número da solicitação.';
  if (/^\d+$/.test(recebido)) return `Vou consultar a solicitação ${recebido}.`;
  return 'Não entendi. Escreva status.';
}

app.post('/webhooks/mensagens', (req, res) => {
  const resposta = new twilio.twiml.MessagingResponse();
  resposta.message(responder(req.body.Body ?? ''));
  res.type('text/xml').send(resposta.toString());
});
```

O resultado é um XML em **TwiML**, a linguagem com que se diz à Twilio o que fazer:

```xml
<?xml version="1.0" encoding="UTF-8"?><Response><Message>Envie o número da solicitação.</Message></Response>
```

`<Message>` manda uma mensagem de volta. Sem ele, com `<Response/>` vazio, nada é enviado. Veja quatro entradas passando pela função:

| A pessoa escreve | O que recebe |
|---|---|
| ` STATUS ` | `Envie o número da solicitação.` |
| `12` | `Vou consultar a solicitação 12.` |
| `a 12` | `Não entendi. Escreva status.` |
| uma foto, sem texto | `Não entendi. Escreva status.` |

Na primeira linha, `trim` e `toLowerCase` cuidam dos espaços e das maiúsculas. Na última, `Body` chega vazio, e o `?? ''` ainda protege se ele nem vier.

## Os avisos de status

Cada envio pode informar um endereço em `statusCallback`. A partir daí, a Twilio avisa a cada mudança:

```text
MessageSid=SM4d5e6f…&MessageStatus=delivered
```

O primeiro status, `queued`, vem na resposta do envio e não gera aviso. Os seguintes geram um cada.

Os avisos viajam pela rede em chamadas separadas, e **a ordem de chegada não é garantida**. O `read` pode chegar antes do `delivered`. Se a rota gravar sempre o último que chegou, a mensagem lida volta a aparecer como apenas entregue. A saída é dar uma ordem aos status e só avançar:

```text
queued  →  sent  →  delivered  →  read
```

| Chega | Gravado antes | Decisão | Gravado depois |
|---|---|---|---|
| `sent` | `queued` | está à frente | `sent` |
| `read` | `sent` | está à frente | `read` |
| `delivered` | `read` | está atrás: ignorar | `read` |

## Responder rápido e aceitar repetição

A Twilio espera no máximo 15 segundos. A rota faz só o necessário, como gravar a mensagem, e deixa o trabalho demorado para depois da resposta.

O mesmo aviso também pode chegar duas vezes, quando uma falha de rede provoca nova tentativa. O tratamento precisa ser **idempotente**: repetir não muda o resultado. O `MessageSid` é único, e é ele que resolve. Se já está gravado, a API responde sucesso e não faz mais nada. Comparar o texto não serve, porque duas pessoas podem escrever "ok".

## Por que `localhost` não serve de endereço

A Twilio está na internet. `localhost` quer dizer "esta máquina", e cada computador entende a si mesmo. Um webhook cadastrado com esse nome nunca chega ao computador de quem desenvolve.

Em produção, a API tem um endereço público. Durante o desenvolvimento, usa-se um **túnel**: um programa que cria um endereço público temporário e repassa as chamadas para uma porta local. Ele abre uma porta da máquina para o mundo, e muitas empresas proíbem ou têm uma ferramenta própria. Por isso, só se usa com autorização e com dados de teste.

Boa parte do trabalho nem precisa da internet. Um webhook é uma rota, e um teste automático pode chamá-la com os mesmos campos.

## Confusões comuns

| Sintoma | Causa provável |
|---|---|
| erro 11200 no console da Twilio | a API está parada, o endereço está errado ou a rota devolveu erro |
| erro 12300, tipo de conteúdo inválido | a resposta saiu sem `text/xml` |
| `req.body` indefinido | falta o leitor de formulário |
| 404 em uma rota que existe | ela foi criada com `app.get` |
| a mesma mensagem gravada duas vezes | o `MessageSid` não foi conferido |

**"O 11200 quer dizer que a pessoa não recebeu."** Esse código fala da conversa entre a Twilio e a sua API. O trecho até o celular tem outros códigos.

## O que levar daqui

- Webhook é a Twilio chamando a sua API quando algo acontece.
- O corpo vem como formulário, em um `POST`.
- A resposta a uma mensagem é TwiML; a um status, 204.
- Avisos podem chegar repetidos e fora de ordem. O `MessageSid` e a escala de status resolvem os dois casos.
- Este webhook ainda aceita chamadas de qualquer um. A sexta aula fecha essa porta.
