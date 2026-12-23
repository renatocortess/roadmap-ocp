---
titulo: "Enviar uma mensagem pela API"
resumo: "Enviar WhatsApp e SMS com Node.js, escrever números no formato certo e acompanhar o status da entrega."
nivel: basico
tipo: aula
duracaoMin: 80
objetivos:
  - "Enviar uma mensagem de WhatsApp com o SDK da Twilio para Node.js"
  - "Converter um celular brasileiro para o formato E.164"
  - "Interpretar os status de uma mensagem e dizer se ela chegou"
  - "Reconhecer a requisição HTTP que o SDK faz por você"
videos:
  - youtubeId: "b-l9aEu_CWY"
    titulo: "Envio de Mensagem do WhatsApp na Twilio com NodeJS"
    canal: "João Alves"
    idioma: pt
    duracaoSeg: 818
    descricao: "Envia uma mensagem de WhatsApp com Node.js do começo ao fim, em português. É de 2024: as telas do console mudaram, e o código segue a mesma ideia."
  - youtubeId: "kb9aV_tjY-0"
    titulo: "Sending your first message with Twilio"
    canal: "TwilioDevs"
    idioma: en
    duracaoSeg: 842
    descricao: "Do canal oficial para desenvolvedores, em inglês com legendas. Mostra o envio de SMS e como se orientar na documentação."
referencias:
  - titulo: "Início rápido do WhatsApp com a Twilio"
    url: https://www.twilio.com/docs/whatsapp/quickstart
    descricao: "Passo a passo oficial, com código em Node.js e abas para os dois consoles. Em inglês."
    tipo: documentacao
  - titulo: "Recurso Message"
    url: https://www.twilio.com/docs/messaging/api/message-resource
    descricao: "Todos os parâmetros do envio e a lista completa de status. Em inglês."
    tipo: documentacao
  - titulo: "O que é E.164"
    url: https://www.twilio.com/docs/glossary/what-e164
    descricao: "Regras do formato internacional de telefone, com um exemplo brasileiro. Em inglês."
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O `messages.create` devolveu `status: 'queued'`. O que você já pode afirmar?"
    opcoes:
      - texto: "A pessoa recebeu a mensagem."
        explicacao: "A confirmação de entrega é o status `delivered`, que só pode chegar depois."
      - texto: "A Twilio aceitou o pedido e vai tentar enviar."
        correta: true
        explicacao: "`queued` quer dizer na fila. A mensagem ainda pode falhar na operadora, no WhatsApp ou no aparelho."
      - texto: "A mensagem falhou e será reenviada automaticamente mais tarde."
        explicacao: "Falha aparece como `failed` ou `undelivered`. A fila é o começo normal de todo envio."
  - tipo: quiz
    enunciado: "Qual destes valores está certo para enviar um **WhatsApp** a um celular de São Paulo?"
    opcoes:
      - texto: "`whatsapp:(11) 90000-0000`"
        explicacao: "O prefixo está certo, e o número não. O E.164 não aceita parênteses, espaços nem traços, e exige o código do país."
      - texto: "`+5511900000000`"
        explicacao: "O número está em E.164, mas sem o prefixo a Twilio entende que o canal é SMS."
      - texto: "`whatsapp:011900000000`"
        explicacao: "O zero é usado para discar de dentro do Brasil. No formato internacional, entra `+55` no lugar dele."
      - texto: "`whatsapp:+5511900000000`"
        correta: true
        explicacao: "Prefixo do canal, sinal de mais, código do país, DDD e número, sem nenhum separador."
  - tipo: pratico
    enunciado: |
      Faça o `enviar.js` receber o telefone pela linha de comando, como em `node --env-file=.env enviar.js "(11) 90000-0000"`, usando a função `paraE164`. Sem argumento, ele continua usando `WHATSAPP_DESTINO_TESTE`.

      Está pronto quando o envio para o **seu** celular funcionar das duas formas e um número incompleto for recusado **antes** de qualquer chamada à Twilio.
    solucao: |
      No começo do arquivo:

      ```js
      import { paraE164 } from './telefone.js';

      const digitado = process.argv[2];
      let destino = process.env.WHATSAPP_DESTINO_TESTE;
      if (digitado) {
        try {
          destino = `whatsapp:${paraE164(digitado)}`;
        } catch (erro) {
          console.error(erro.message);
          process.exit(1);
        }
      }
      ```

      No envio, troque o valor de `to` por `destino`. O array `process.argv` traz o caminho do Node, o caminho do script e, a partir da posição 2, o que você digitou. Use aspas no terminal, porque os parênteses têm significado para ele.

      Validar antes economiza uma chamada e dá uma mensagem mais clara que o erro 21211.
---

Enviar a primeira mensagem leva poucas linhas. O que toma tempo depois é descobrir por que uma delas não chegou. Quase sempre a causa está em três pontos desta aula: o formato do número, o tipo de mensagem permitido e a diferença entre "enviada" e "entregue".

## Preparar o projeto

Crie um projeto pequeno, separado da API:

```bash
mkdir estudo-twilio
cd estudo-twilio
npm init -y
npm pkg set type=module
npm install twilio
```

O pacote `twilio` é o SDK oficial: um conjunto de funções que monta as requisições HTTP por você.

Agora crie uma chave de API em **API keys & tokens**, no console. A chave tem dois valores, o SID (começa com `SK`) e o segredo, que só aparece uma vez. Ela substitui o Auth Token no seu programa e pode ser apagada sem afetar o resto da conta.

Guarde tudo no `.env`, e escreva `.env` e `node_modules/` no `.gitignore`:

```text
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_API_KEY=SKxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_API_SECRET=o-segredo-da-chave
WHATSAPP_REMETENTE=whatsapp:+14155238886
WHATSAPP_DESTINO_TESTE=whatsapp:+55DDDNUMERO
WHATSAPP_MODELO=HXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

O remetente e o modelo saem da página de teste do WhatsApp (**Try out WhatsApp**, ou a página do Sandbox no console antigo). O número acima é o do sandbox. Se a sua página mostrar outro, use o dela.

Antes de enviar, ligue o seu celular ao remetente de testes: leia o QR code da página ou mande a mensagem `join` com o código indicado. Essa ligação vale por três dias e pode ser refeita.

## Enviar

```js
// cliente.js
import twilio from 'twilio';

const { TWILIO_ACCOUNT_SID, TWILIO_API_KEY, TWILIO_API_SECRET } = process.env;

export const cliente = twilio(TWILIO_API_KEY, TWILIO_API_SECRET, {
  accountSid: TWILIO_ACCOUNT_SID,
});
```

```js
// enviar.js
import { setTimeout as esperar } from 'node:timers/promises';
import { cliente } from './cliente.js';

try {
  const mensagem = await cliente.messages.create({
    from: process.env.WHATSAPP_REMETENTE,
    to: process.env.WHATSAPP_DESTINO_TESTE,
    contentSid: process.env.WHATSAPP_MODELO,
    // Os valores que entram em {{1}} e {{2}} do modelo, como texto JSON.
    contentVariables: JSON.stringify({ 1: '15/01', 2: '14h' }),
  });
  console.log(mensagem.sid, mensagem.status);

  await esperar(5000);
  const depois = await cliente.messages(mensagem.sid).fetch();
  console.log(depois.sid, depois.status, depois.errorCode ?? 'sem erro');
} catch (erro) {
  console.error(`Erro ${erro.code}: ${erro.message}`);
  process.exitCode = 1;
}
```

```bash
node --env-file=.env enviar.js
```

O WhatsApp chega com o texto do modelo, já com a data e a hora. No terminal aparecem duas linhas: o status logo após o pedido e o status cinco segundos depois.

Um **modelo** (template) é um texto aprovado, com lacunas numeradas. O `contentSid` diz qual modelo usar, e `contentVariables` preenche as lacunas. Se o modelo que você escolheu tiver outras lacunas, ajuste os valores. A quarta aula explica quando o modelo é obrigatório.

## SMS: mesma função, outro canal

O que define o canal é o prefixo do endereço. Sem `whatsapp:`, é SMS:

```js
await cliente.messages.create({
  from: '+15550000000', // o número de SMS da sua conta
  to: '+55DDDNUMERO',
  body: 'Sua solicitação 12 foi aprovada.',
});
```

Esse exemplo usa `body`, o texto livre, que a conta de avaliação não aceita. Nela, faça o teste de SMS pela página **Try out SMS Messaging**, que mostra a requisição pronta para copiar.

O tamanho do texto pesa no custo do SMS. Uma mensagem comporta 160 caracteres do alfabeto básico. Um único caractere fora dele, como um emoji ou certas letras acentuadas, reduz o limite para 70. Passou disso, a mensagem é dividida em partes, e cada parte é cobrada.

## O número no formato E.164

O **E.164** é o padrão internacional de telefone: `+`, código do país, código de área e número, sem espaços nem símbolos, com até 15 dígitos. As pessoas digitam de outras formas, então converta na entrada:

```js
// telefone.js
// Converte um celular brasileiro digitado de várias formas para E.164.
export function paraE164(texto) {
  let numeros = texto.replace(/\D/g, ''); // só os algarismos
  if (numeros.length === 11) numeros = `55${numeros}`; // veio sem o código do país
  if (!/^55[1-9]\d9\d{8}$/.test(numeros)) {
    throw new Error(`Celular inválido: ${texto}`);
  }
  return `+${numeros}`;
}
```

A função confere o formato, e não se o número existe.

## Enviada não é entregue

O envio é assíncrono. A API responde logo, e o resto acontece depois:

| Status | O que significa |
|---|---|
| `queued` | a Twilio aceitou e pôs na fila |
| `sent` | a operadora ou o WhatsApp aceitou |
| `delivered` | há confirmação de entrega |
| `read` | a pessoa abriu (WhatsApp, se ela permite a confirmação) |
| `undelivered` | foi enviada e não chegou |
| `failed` | não chegou a ser enviada |

Consultar o status com `fetch`, como no exemplo, serve para estudar. Em um sistema, a Twilio avisa você a cada mudança, e esse é o assunto da próxima aula.

## O que o SDK faz por baixo

É uma requisição HTTP comum, com a chave no cabeçalho e o corpo em formato de formulário:

```http
POST https://api.twilio.com/2010-04-01/Accounts/ACxxxx/Messages.json
Authorization: Basic (SID da chave e segredo, em Base64)
Content-Type: application/x-www-form-urlencoded

From=whatsapp:+14155238886&To=whatsapp:+55DDDNUMERO&ContentSid=HXxxxx
```

Saber disso ajuda no Power Automate ou em qualquer ferramenta sem SDK: basta que ela faça HTTP.

## Erros comuns

**21211, número de destino inválido.** Falta o `+`, falta o país ou sobrou um traço.

**63007, remetente não encontrado.** O `from` está sem `whatsapp:`, ou o teste de WhatsApp não foi ativado nesta conta.

**63015, destinatário fora do sandbox.** O celular não mandou o `join`, ou os três dias passaram.

**20003, permissão negada.** Chave errada, apagada ou de outra conta. Confira também espaços copiados junto.

**Enviar em um laço sem limite.** O sandbox aceita uma mensagem a cada três segundos, e um laço com defeito gasta as suas unidades em instantes.

## O que levar daqui

- `from`, `to` e o conteúdo bastam para enviar; o prefixo `whatsapp:` escolhe o canal.
- Telefone sempre em E.164, convertido na entrada.
- `queued` quer dizer aceita; só `delivered` confirma a entrega.
- O SID da mensagem é o que você guarda para acompanhar depois.
- Use uma chave de API, e não o Auth Token, no programa.
