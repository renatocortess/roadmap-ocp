---
titulo: "Webhooks: receber mensagens e status"
resumo: "Receber respostas e avisos de entrega na sua API, inclusive durante o desenvolvimento no próprio computador."
nivel: intermediario
tipo: aula
duracaoMin: 90
objetivos:
  - "Explicar o que é um webhook e por que ele substitui a consulta repetida"
  - "Criar rotas que recebem mensagens e mudanças de status da Twilio"
  - "Expor a API local com um túnel e configurar o endereço no console"
  - "Responder a uma mensagem com TwiML"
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
    descricao: "Dica do canal oficial, em inglês, sobre o túnel que leva o webhook até o seu computador. É de 2019, e o princípio não mudou."
referencias:
  - titulo: "A requisição de mensagem recebida"
    url: https://www.twilio.com/docs/messaging/guides/webhook-request
    descricao: "Todos os campos que a Twilio envia ao seu webhook, inclusive os do WhatsApp. Em inglês."
    tipo: documentacao
  - titulo: "Acompanhar o status das mensagens enviadas"
    url: https://www.twilio.com/docs/messaging/guides/track-outbound-message-status
    descricao: "Como configurar o statusCallback e escrever a rota que o recebe. Em inglês."
    tipo: documentacao
  - titulo: "TwiML para mensagens"
    url: https://www.twilio.com/docs/messaging/twiml
    descricao: "A linguagem de resposta e o que devolver em cada tipo de webhook. Em inglês."
    tipo: documentacao
  - titulo: "ngrok: primeiros passos"
    url: https://ngrok.com/docs/start
    descricao: "Instalação e uso do túnel em Windows, macOS e Linux. Em inglês."
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "O webhook responde 200, mas `req.body` está sempre `undefined`. O que falta?"
    opcoes:
      - texto: "`app.use(express.json())` antes das rotas"
        explicacao: "Esse middleware lê JSON. A Twilio envia os dados como formulário, e ele ignora esse formato."
      - texto: "`app.use(express.urlencoded({ extended: false }))` antes das rotas"
        correta: true
        explicacao: "O corpo chega como `application/x-www-form-urlencoded`. É esse middleware que o transforma em objeto."
      - texto: "Configurar o webhook no console para enviar JSON em vez de formulário"
        explicacao: "O formato do webhook de mensagens é fixo. O que se escolhe no console é o endereço e o método."
  - tipo: quiz
    enunciado: "Os status chegaram ao webhook nesta ordem: `sent`, `read`, `delivered`. Como a sua rota deve lidar com isso?"
    opcoes:
      - texto: "Gravar sempre o último que chegou."
        explicacao: "A mensagem terminaria como `delivered`, embora a pessoa já tenha lido. A ordem de chegada pela rede não é garantida."
      - texto: "Responder 500 para que a Twilio reenvie na ordem certa."
        explicacao: "A Twilio não reordena nada. O erro só geraria avisos no console."
      - texto: "Não voltar para um status anterior ao que já está gravado."
        correta: true
        explicacao: "Dê uma ordem aos status e só atualize se o novo estiver à frente. Assim, a ordem de chegada deixa de importar."
  - tipo: pratico
    enunciado: |
      Faça o webhook de mensagens responder conforme o texto: `status` devolve `Envie o número da solicitação.`, um número inteiro devolve `Vou consultar a solicitação N.`, e qualquer outra coisa devolve `Não entendi. Escreva status.` Maiúsculas e espaços nas pontas não importam.

      Está pronto quando os três casos funcionarem com `curl`, sem depender do celular.
    solucao: |
      Separe a regra em uma função que recebe texto e devolve texto:

      ```js
      function responder(texto) {
        const recebido = texto.trim().toLowerCase();
        if (recebido === 'status') return 'Envie o número da solicitação.';
        if (/^\d+$/.test(recebido)) return `Vou consultar a solicitação ${recebido}.`;
        return 'Não entendi. Escreva status.';
      }
      ```

      Na rota, use `resposta.message(responder(req.body.Body ?? ''))`. O `?? ''` protege contra mensagens sem texto.

      ```bash
      curl -X POST http://localhost:3000/webhooks/mensagens -d "MessageSid=SM1" -d "From=whatsapp:+5500000000000" -d "Body= STATUS "
      ```

      Como `responder` não sabe nada de HTTP, dá para testá-la com `node --test`.
---

A mensagem saiu. A Carla respondeu "Obrigada, mas o monitor veio errado". Onde essa resposta aparece? Seu programa poderia perguntar à Twilio, a cada minuto, se há novidade. Na maior parte das vezes não haveria nada, e nas outras a resposta chegaria atrasada. O caminho melhor é inverter: a Twilio chama você.

## O que é um webhook

Um **webhook** é uma rota da sua API que outro sistema chama quando algo acontece. Você cadastra o endereço uma vez, e a chamada chega na hora do evento. Na Twilio, dois interessam aqui:

- **Mensagem recebida**: alguém escreveu para o seu remetente. A Twilio espera uma resposta, que pode conter uma mensagem de volta.
- **Mudança de status** (*status callback*): uma mensagem que você enviou foi entregue, lida ou falhou. É só um aviso.

Os dois chegam como `POST` em formato de formulário (`application/x-www-form-urlencoded`), e não em JSON.

## As duas rotas

No projeto `estudo-twilio`, instale o Express com `npm install express` e crie o arquivo:

```js
// webhook.js
import express from 'express';
import twilio from 'twilio';

const app = express();
// A Twilio envia formulário, e não JSON.
app.use(express.urlencoded({ extended: false }));

// Alguém escreveu para o nosso número.
app.post('/webhooks/mensagens', (req, res) => {
  const { MessageSid, From, Body = '' } = req.body;
  // Em estudo, com o seu número, tudo bem. Em produção, não registre o telefone.
  console.log('Recebida', MessageSid, 'de', From, 'com', Body.length, 'caracteres');

  const resposta = new twilio.twiml.MessagingResponse();
  resposta.message('Recebemos a sua mensagem.');
  res.type('text/xml').send(resposta.toString());
});

// O status de uma mensagem enviada mudou.
app.post('/webhooks/status', (req, res) => {
  const { MessageSid, MessageStatus, ErrorCode } = req.body;
  console.log('Status', MessageSid, MessageStatus, ErrorCode ?? '');
  res.sendStatus(204);
});

app.listen(3000, (erro) => {
  if (erro) throw erro;
  console.log('Webhooks em http://localhost:3000');
});
```

Os nomes dos campos começam com maiúscula. Os mais úteis são `MessageSid` (identificador), `From` (quem escreveu), `To`, `Body` (texto) e `NumMedia` (quantos arquivos vieram).

Não conte com um telefone em `From`. O WhatsApp está liberando nomes de usuário, e quem usa um pode aparecer com um identificador no lugar do número, como `whatsapp:BR.1A2B3C`. Guarde o valor inteiro, como texto, sem tentar interpretá-lo.

## Testar sem a Twilio

Um webhook é só uma rota. Simule a chamada com `curl` antes de envolver a internet:

```bash
node webhook.js

# em outro terminal
curl -X POST http://localhost:3000/webhooks/mensagens -d "MessageSid=SM1" -d "From=whatsapp:+5500000000000" -d "Body=teste"
```

A resposta é um XML:

```xml
<?xml version="1.0" encoding="UTF-8"?><Response><Message>Recebemos a sua mensagem.</Message></Response>
```

Isso é **TwiML**, a linguagem com que você diz à Twilio o que fazer. `<Message>` manda uma mensagem de volta. Se não quiser responder nada, devolva só `<Response/>`, o resultado de um `MessagingResponse` vazio.

## Expor o computador com um túnel

A Twilio está na internet, e `localhost` só existe na sua máquina. Um **túnel** cria um endereço público temporário que repassa as chamadas para uma porta local. O mais usado na documentação da Twilio é o ngrok:

```bash
ngrok config add-authtoken SEU_TOKEN_DO_NGROK
ngrok http 3000
```

O programa mostra um endereço `https://…`. Antes de instalar, **confirme com o mentor**: um túnel abre uma porta da máquina para o mundo, e muitas empresas proíbem ou têm uma ferramenta própria. Use só com dados de teste e encerre ao terminar.

Agora cadastre o endereço:

- **Console novo**: em **Try out WhatsApp**, aba **Inbound**, escolha **Custom** nas respostas automáticas e informe o webhook.
- **Console antigo**: nas configurações do Sandbox, preencha **When a message comes in** e **Status callback URL**.

Use o endereço do túnel seguido do caminho, como `https://SEU-ENDERECO/webhooks/mensagens`. Mande um WhatsApp para o remetente de testes e veja a linha aparecer no terminal.

A página de teste do console novo tem uma limitação documentada: a resposta em TwiML não é aceita durante a avaliação. A mensagem chega ao seu webhook, mas o texto de volta não sai. Para ver a resposta automática, use o sandbox do console antigo ou uma conta paga.

## Receber os avisos de entrega

O endereço de status também pode ir em cada envio, com o parâmetro `statusCallback`:

```js
await cliente.messages.create({
  from: process.env.WHATSAPP_REMETENTE,
  to: process.env.WHATSAPP_DESTINO_TESTE,
  contentSid: process.env.WHATSAPP_MODELO,
  contentVariables: JSON.stringify({ 1: '15/01', 2: '14h' }),
  statusCallback: 'https://SEU-ENDERECO/webhooks/status',
});
```

A primeira situação, `queued`, vem na resposta do envio e não gera aviso. As seguintes geram um cada. Responda 204, que quer dizer "recebi e não tenho nada a dizer".

## Responder rápido e aceitar repetição

A Twilio espera no máximo 15 segundos. Faça na rota só o necessário, como gravar a mensagem, e deixe o trabalho demorado para depois da resposta.

O mesmo aviso pode chegar duas vezes, quando uma falha de rede provoca nova tentativa. O tratamento precisa ser **idempotente**: repetir não muda o resultado. O `MessageSid` é único. Se ele já está gravado, responda sucesso e não faça mais nada.

## Erros comuns

**11200 no Debugger.** A Twilio não obteve uma resposta boa do seu endereço: a API está parada, o túnel fechou ou a rota devolveu erro.

**12300, tipo de conteúdo inválido.** A resposta saiu sem `text/xml`. Use `res.type('text/xml')`.

**Funcionava ontem.** Túneis gratuitos podem mudar de endereço ao reiniciar. Atualize o cadastro no console.

**Rota criada com `app.get`.** O webhook chega como POST e recebe 404.

## O que levar daqui

- Webhook é a Twilio chamando a sua API quando algo acontece.
- O corpo vem como formulário; a resposta a uma mensagem é TwiML, e a um status, 204.
- Teste primeiro com `curl` e depois com o túnel.
- Responda rápido e trate chamadas repetidas pelo `MessageSid`.
- Este webhook ainda aceita chamadas de qualquer um. A sexta aula fecha essa porta.
