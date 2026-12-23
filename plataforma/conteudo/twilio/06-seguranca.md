---
titulo: "Segurança: chaves e assinatura de webhooks"
resumo: "Proteger as credenciais da conta e garantir que só a Twilio consiga chamar os seus webhooks."
nivel: avancado
tipo: aula
duracaoMin: 85
objetivos:
  - "Escolher entre Auth Token, chave padrão e chave restrita"
  - "Validar a assinatura de um webhook com o SDK"
  - "Diagnosticar uma assinatura recusada por diferença de endereço"
  - "Agir na ordem certa quando uma credencial vaza"
videos:
  - youtubeId: "I2ZYUulreI4"
    titulo: "Implementing Signature Verification for Webhooks (GitHub HMAC verification)"
    canal: "Hookdeck"
    idioma: en
    duracaoSeg: 687
    descricao: "Em inglês. Demonstra o ataque a um webhook sem proteção e a correção com assinatura HMAC, o mesmo princípio que a Twilio usa. O exemplo é com o GitHub; o código da Twilio está na aula."
referencias:
  - titulo: "Segurança de webhooks"
    url: https://www.twilio.com/docs/usage/api-security-reference-guide/webhook
    descricao: "Recomendações oficiais: HTTPS, assinatura, repetição e resposta rápida. Em inglês."
    tipo: documentacao
  - titulo: "Proteger uma aplicação Express validando requisições"
    url: https://www.twilio.com/docs/usage/tutorials/how-to-secure-your-express-app-by-validating-incoming-twilio-requests
    descricao: "O middleware pronto do SDK e o cuidado com túneis. Em inglês."
    tipo: documentacao
  - titulo: "Chaves de API"
    url: https://www.twilio.com/docs/iam/api-keys
    descricao: "Tipos de chave, o que cada uma acessa e como criar. Em inglês."
    tipo: documentacao
  - titulo: "Promover o Auth Token secundário"
    url: https://www.twilio.com/docs/iam/api/authtoken
    descricao: "Como trocar o Auth Token e o que isso afeta. Em inglês."
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "A validação funciona com o `simular.js` e recusa as chamadas reais da Twilio, que passam por um túnel. Qual é a causa mais provável?"
    opcoes:
      - texto: "A Twilio não assina mensagens do sandbox."
        explicacao: "Ela assina todos os webhooks, inclusive os do sandbox."
      - texto: "O túnel altera o corpo da requisição."
        explicacao: "Um túnel comum repassa o corpo sem mexer. O que costuma mudar é a forma como a sua API enxerga o endereço."
      - texto: "A `URL_PUBLICA` não é igual à cadastrada no console."
        correta: true
        explicacao: "O endereço completo entra no cálculo. Se o túnel reiniciou com outro nome, ou se sobrou uma barra no fim, a assinatura não bate."
  - tipo: quiz
    enunciado: "Por que o seu programa deve usar uma chave de API, e não o Auth Token, para enviar mensagens?"
    opcoes:
      - texto: "Porque a chave pode ser revogada sozinha."
        correta: true
        explicacao: "Se ela vazar, você a apaga e cria outra, e os demais sistemas seguem funcionando. Trocar o Auth Token afeta tudo o que depende dele."
      - texto: "Porque o Auth Token só serve para entrar no console."
        explicacao: "Ele também autentica na API, com acesso total. É justamente esse alcance que torna o vazamento grave."
      - texto: "Porque a chave deixa o envio mais rápido e barato que o Auth Token."
        explicacao: "Preço e velocidade são os mesmos. A diferença está no controle."
  - tipo: quiz
    enunciado: "Qual das medidas **não** substitui a validação de assinatura, embora pareça?"
    opcoes:
      - texto: "Comparar o `AccountSid` recebido com o da sua conta"
        correta: true
        explicacao: "O Account SID não é secreto e aparece no corpo. Quem forja a requisição escreve o valor certo. Vale como conferência extra, depois da assinatura."
      - texto: "Usar o middleware `twilio.webhook()` do SDK"
        explicacao: "Esse middleware **é** a validação de assinatura, já pronta. Ele serve bem quando o Express enxerga o mesmo endereço que a Twilio."
      - texto: "Recalcular o HMAC com o Auth Token e comparar"
        explicacao: "É exatamente o que a validação faz por dentro. Prefira a função do SDK a escrever a sua."
  - tipo: pratico
    enunciado: |
      Proteja as duas rotas do `webhook.js` e comprove com o `simular.js`. Depois, altere uma letra do `Body` **depois** de calcular a assinatura e rode de novo.

      Está pronto quando você tiver os resultados dos quatro casos (certa, errada, ausente e corpo alterado) e souber explicar o último.
    solucao: |
      | Caso | Status |
      |---|---|
      | assinatura certa | 200 |
      | assinatura errada | 403 |
      | assinatura ausente | 403 |
      | corpo alterado | 403 |

      Para o quarto caso, mude os dados depois do cálculo:

      ```js
      const adulterado = await fetch(`http://localhost:3000${caminho}`, {
        method: 'POST',
        headers: { 'X-Twilio-Signature': assinatura },
        body: new URLSearchParams({ ...dados, Body: 'Ola' }),
      });
      console.log('corpo alterado:', adulterado.status);
      ```

      A assinatura cobre o endereço e todos os campos. Mudou um caractere, o resultado do cálculo é outro. Por isso, quem intercepta uma requisição não consegue aproveitar a assinatura dela com outro conteúdo.
---

O seu webhook está na internet e grava no banco o que recebe. Quem descobrir o endereço pode enviar um POST dizendo que a Carla respondeu "pode cancelar tudo". Do outro lado, quem conseguir a sua credencial envia milhares de mensagens com o nome e a conta da empresa. São dois problemas, com duas soluções.

## Credenciais: cada uma com o seu alcance

| Credencial | O que acessa | Onde usar |
|---|---|---|
| Auth Token | tudo na conta | validar webhooks; nada mais |
| Chave principal (*main*) | tudo, como o Auth Token | evitar |
| Chave padrão (*standard*) | tudo, menos contas e outras chaves | programas em geral |
| Chave restrita (*restricted*) | só o que você marcar | programas com uma tarefa definida |

Um programa que só envia avisos deve ter uma chave restrita ao envio de mensagens. Se ela vazar, o estrago tem limite. É o mesmo privilégio mínimo que você aplicou ao usuário do banco.

Crie uma chave **por sistema e por ambiente**, com um nome que diga de quem é, como `api-solicitacoes-dev`. No dia em que for preciso revogar, você sabe o que vai parar.

As regras do módulo de Node.js continuam valendo: valores no `.env`, `.env` no `.gitignore`, nada em log nem em captura de tela. E nenhuma credencial da Twilio vai para o código do navegador. A página chama a sua API, e a API chama a Twilio.

## Como a assinatura funciona

A Twilio assina cada webhook. Ela junta o endereço completo e os campos do formulário e calcula um **HMAC**: um resumo do conteúdo que só pode ser produzido por quem tem o segredo. O resultado vai no cabeçalho `X-Twilio-Signature`.

A sua API refaz a conta com o mesmo segredo e compara. Se bater, a requisição veio da Twilio e ninguém a alterou no caminho. O segredo, por padrão, é o Auth Token, e é por isso que ele ainda aparece no `.env`:

```text
TWILIO_AUTH_TOKEN=o-token-da-conta
URL_PUBLICA=https://SEU-ENDERECO
```

O SDK tem a função pronta. Este middleware a aplica:

```js
// assinatura.js
import twilio from 'twilio';

// Só deixa passar requisições assinadas com o Auth Token da nossa conta.
export function exigirAssinatura({ authToken, urlPublica }) {
  return (req, res, next) => {
    const valida = twilio.validateRequest(
      authToken,
      req.get('X-Twilio-Signature') ?? '',
      urlPublica + req.originalUrl, // o endereço como a Twilio o conhece
      req.body ?? {},
    );
    if (!valida) return res.sendStatus(403);
    next();
  };
}
```

No `webhook.js`, aplique o middleware a todos os webhooks, **depois** do leitor de formulário e **antes** das rotas:

```js
import { exigirAssinatura } from './assinatura.js';

app.use(express.urlencoded({ extended: false }));
app.use('/webhooks', exigirAssinatura({
  authToken: process.env.TWILIO_AUTH_TOKEN,
  urlPublica: process.env.URL_PUBLICA,
}));
```

A ordem importa: a validação precisa dos campos já lidos em `req.body`.

## Por que o endereço vem da configuração

O endereço faz parte da conta. A Twilio usou `https://SEU-ENDERECO/webhooks/mensagens`, mas a sua API, atrás do túnel ou de um servidor de borda, pode enxergar `http://localhost:3000/webhooks/mensagens`. A assinatura não confere, e tudo é recusado.

O SDK traz um middleware pronto, `twilio.webhook()`, que deduz o endereço da requisição e às vezes erra nesse cenário. Informar a parte pública pela configuração elimina a dúvida. Ela precisa ser idêntica à do console, sem barra no fim.

## Testar com assinaturas de verdade

O SDK também calcula a assinatura, o que permite testar sem a Twilio:

```js
// simular.js
// Imita a Twilio: assina os dados e chama o webhook local.
import twilio from 'twilio';

const caminho = '/webhooks/mensagens';
const dados = { MessageSid: 'SM1', From: 'whatsapp:+5500000000000', Body: 'Olá' };

const assinatura = twilio.getExpectedTwilioSignature(
  process.env.TWILIO_AUTH_TOKEN,
  process.env.URL_PUBLICA + caminho,
  dados,
);

for (const [caso, valor] of [['certa', assinatura], ['errada', 'abc'], ['ausente', null]]) {
  const resposta = await fetch(`http://localhost:3000${caminho}`, {
    method: 'POST',
    headers: valor ? { 'X-Twilio-Signature': valor } : {},
    body: new URLSearchParams(dados),
  });
  console.log(`assinatura ${caso}: ${resposta.status}`);
}
```

Com `node --env-file=.env webhook.js` em um terminal e `node --env-file=.env simular.js` em outro:

```text
assinatura certa: 200
assinatura errada: 403
assinatura ausente: 403
```

## Depois da assinatura

Uma requisição autêntica ainda pode trazer problema:

- **Repetição.** O mesmo webhook pode chegar mais de uma vez. Trate pelo `MessageSid`.
- **Conteúdo.** A assinatura prova que veio da Twilio, e não que o texto é inofensivo. Quem escreveu o `Body` foi um desconhecido. Use parâmetros no SQL e nunca trate o texto como comando.
- **Campos novos.** A Twilio acrescenta campos sem aviso. Não recuse uma requisição porque veio algo a mais.

Para sistemas novos em produção, a documentação recomenda assinar com uma **chave compartilhada**, separada do Auth Token e com HMAC-SHA256. O princípio é o mesmo. Assim, trocar o segredo dos webhooks não mexe no resto da conta.

## Se uma credencial vazar

1. Avise o mentor na hora.
2. **Chave de API**: apague-a no console e crie outra. O efeito é imediato.
3. **Auth Token**: crie o secundário, atualize os sistemas e **promova** o secundário a principal. O antigo deixa de valer na promoção. Se já há uso indevido, não espere: promova primeiro e corrija os sistemas depois.
4. Confira os logs e o consumo do período, procurando envios que ninguém fez.

## Erros comuns

**Desligar a validação "só para testar".** Ela costuma ficar desligada. Use o `simular.js`.

**Escrever a própria conferência.** Ordem dos campos, codificação e comparação têm detalhes que a biblioteca já resolve.

**Responder 403 e registrar o corpo inteiro no log.** O corpo tem telefone e texto de pessoas. Registre só o horário e a rota.

**Confiar no segredo do endereço.** Um caminho difícil de adivinhar ajuda, mas não substitui a assinatura.

## O que levar daqui

- Chave restrita para enviar, Auth Token só para validar.
- Toda rota de webhook confere a assinatura antes de fazer qualquer coisa.
- O endereço usado no cálculo é o público, idêntico ao do console.
- Assinatura válida não torna o conteúdo confiável.
- Vazou, troca-se a credencial primeiro e investiga-se depois.
