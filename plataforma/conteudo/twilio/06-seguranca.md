---
titulo: "Segurança: chaves e assinatura de webhooks"
resumo: "Entender o alcance de cada credencial e como a assinatura prova que um webhook veio mesmo da Twilio."
nivel: avancado
tipo: aula
duracaoMin: 60
objetivos:
  - "Escolher entre Auth Token, chave padrão e chave restrita"
  - "Explicar o que a assinatura de um webhook prova e o que ela não prova"
  - "Prever se uma assinatura será aceita quando algo muda na requisição"
  - "Diagnosticar uma assinatura recusada por diferença de endereço"
  - "Escolher a primeira ação quando uma credencial vaza"
videos:
  - youtubeId: "I2ZYUulreI4"
    titulo: "Implementing Signature Verification for Webhooks (GitHub HMAC verification)"
    canal: "Hookdeck"
    idioma: en
    duracaoSeg: 687
    descricao: "Em inglês. Demonstra o ataque a um webhook sem proteção e a correção com assinatura HMAC, o mesmo princípio que a Twilio usa. O exemplo é com o GitHub; o caso da Twilio está no texto da aula."
referencias:
  - titulo: "Segurança de webhooks"
    url: https://www.twilio.com/docs/usage/api-security-reference-guide/webhook
    descricao: "Recomendações oficiais: HTTPS, assinatura, repetição e resposta rápida. Em inglês."
    tipo: documentacao
  - titulo: "Chaves de API"
    url: https://www.twilio.com/docs/iam/api-keys
    descricao: "Tipos de chave e o que cada uma acessa. Em inglês."
    tipo: documentacao
  - titulo: "Promover o Auth Token secundário"
    url: https://www.twilio.com/docs/iam/api/authtoken
    descricao: "Como a troca do Auth Token funciona e o que isso afeta. Em inglês."
    tipo: documentacao
  - titulo: "CyberChef: calcular um HMAC"
    url: "https://gchq.github.io/CyberChef/#recipe=HMAC(%7B'option':'UTF8','string':'segredo'%7D,'SHA1')&input=bWVuc2FnZW0"
    descricao: "Opcional, em inglês e sem cadastro. O link já abre com um HMAC pronto. Troque uma letra do texto ou do segredo e veja o resultado mudar por inteiro. Use só valores inventados."
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Um programa só envia avisos por WhatsApp. Qual credencial limita mais o estrago se vazar?"
    opcoes:
      - texto: "O Auth Token da conta"
        explicacao: "Ele abre tudo na conta, e trocá-lo afeta todos os sistemas que dependem dele."
      - texto: "Uma chave padrão, criada só para esse programa"
        explicacao: "Ser exclusiva ajuda na hora de revogar. Mas ela ainda acessa quase tudo na conta."
      - texto: "Uma chave restrita ao envio de mensagens"
        correta: true
        explicacao: "Quem a obtiver só consegue enviar. Não lê registros, não mexe em números nem cria chaves."
      - texto: "Uma chave principal, guardada fora do código"
        explicacao: "Guardar bem reduz a chance de vazar. O alcance dela, se vazar, é total."
  - tipo: quiz
    enunciado: "A API mudou de `https://api.exemplo.com` para `https://avisos.exemplo.com`. O endereço foi atualizado no cadastro da Twilio, mas não na configuração da API. O que acontece com os webhooks?"
    opcoes:
      - texto: "São recusados com 403, porque a assinatura não confere."
        correta: true
        explicacao: "A Twilio assina com o endereço novo, e a API refaz a conta com o antigo. O endereço faz parte do cálculo."
      - texto: "São aceitos, porque o corpo e o segredo não mudaram."
        explicacao: "Faltou um ingrediente do cálculo. Reveja o que a Twilio junta antes de assinar."
      - texto: "Nem chegam, porque a Twilio usa o endereço antigo."
        explicacao: "O cadastro na Twilio foi atualizado, então a chamada chega. O problema aparece depois."
      - texto: "São aceitos, mas a resposta volta para o endereço errado."
        explicacao: "A resposta volta pela mesma conexão da chamada. Ela não usa o endereço da configuração."
  - tipo: quiz
    enunciado: "Alguém copia uma requisição verdadeira da Twilio, com a assinatura, troca `Body=Sim` por `Body=Cancelar tudo` e a envia ao webhook. O que a validação responde?"
    opcoes:
      - texto: "Aceita, porque a assinatura é verdadeira."
        explicacao: "Ela é verdadeira para outro conteúdo. Pense no que a API calcula ao receber esta requisição."
      - texto: "Aceita, porque só o endereço entra no cálculo."
        explicacao: "O endereço entra, e não está sozinho. Veja os três ingredientes."
      - texto: "Recusa, porque a assinatura vale só por alguns segundos."
        explicacao: "O cálculo não leva em conta a hora. O motivo da recusa é outro."
      - texto: "Recusa, porque o cálculo com o novo texto dá outro resultado."
        correta: true
        explicacao: "Os campos do formulário fazem parte da conta. Sem o segredo, não há como refazer a assinatura para o texto novo."
  - tipo: quiz
    enunciado: "Um colega propõe aceitar o webhook se o `AccountSid` do corpo for o da empresa, sem validar a assinatura. Por que isso não basta?"
    opcoes:
      - texto: "Porque o `AccountSid` muda a cada requisição."
        explicacao: "Ele é fixo, e é justamente por isso que parece uma boa conferência."
      - texto: "Porque o `AccountSid` não é secreto, e quem forja a requisição o escreve."
        correta: true
        explicacao: "Ele identifica a conta e circula em logs e chamados. Serve como conferência extra, depois da assinatura."
      - texto: "Porque a Twilio não envia esse campo em mensagens de WhatsApp."
        explicacao: "O campo vem no corpo. A questão é se dá para confiar nele."
      - texto: "Porque comparar textos é mais lento que calcular um HMAC."
        explicacao: "A comparação é até mais rápida. O problema é o que ela prova."
  - tipo: quiz
    enunciado: "A assinatura foi validada, e o `Body` contém `'); DROP TABLE Mensagens; --`. O que a API deve fazer?"
    opcoes:
      - texto: "Confiar no texto, porque a Twilio o assinou."
        explicacao: "A assinatura prova por onde a mensagem passou. Quem escreveu o texto foi uma pessoa qualquer."
      - texto: "Responder 403, porque a assinatura não protege textos com SQL."
        explicacao: "A requisição é autêntica, e o 403 diria o contrário. O texto pode até ser guardado, se for do jeito certo."
      - texto: "Gravar o texto como dado, com consulta parametrizada."
        correta: true
        explicacao: "Assinatura e parâmetro cuidam de problemas diferentes. Com o parâmetro, esse texto é só um texto estranho no banco."
      - texto: "Remover apóstrofos e gravar o que sobrar."
        explicacao: "Isso estraga nomes e frases legítimas e depende de lembrar de todos os casos."
  - tipo: quiz
    enunciado: "Uma chave de API apareceu em um repositório público, e já há envios que ninguém reconhece. O que fazer primeiro, depois de avisar o mentor?"
    opcoes:
      - texto: "Analisar os logs para saber quem usou a chave."
        explicacao: "Essa análise vem depois. Enquanto ela acontece, os envios continuam."
      - texto: "Apagar o arquivo do repositório em um novo commit."
        explicacao: "A chave continua no histórico e na mão de quem já a copiou."
      - texto: "Reduzir o limite de mensagens por minuto do programa."
        explicacao: "O limite está no código da empresa. Quem usa a chave por fora não passa por ele."
      - texto: "Apagar a chave na Twilio, mesmo que o envio de avisos pare."
        correta: true
        explicacao: "A partir daí, a chave exposta não abre mais nada. Uma chave nova devolve o serviço, e a investigação segue com calma."
---

O webhook da empresa está na internet e grava no banco o que recebe. Quem descobrir o endereço pode enviar um POST dizendo que a Carla respondeu "pode cancelar tudo". Do outro lado, quem conseguir a credencial da Twilio envia milhares de mensagens com o nome e a conta da empresa. São dois problemas, com duas soluções.

## Credenciais: cada uma com o seu alcance

| Credencial | O que acessa | Onde faz sentido |
|---|---|---|
| Auth Token | tudo na conta | validar webhooks, e nada mais |
| Chave principal (*main*) | tudo, como o Auth Token | evitar |
| Chave padrão (*standard*) | tudo, menos contas e outras chaves | programas em geral |
| Chave restrita (*restricted*) | só o que for marcado | programas com uma tarefa definida |

Um programa que só envia avisos deve ter uma chave restrita ao envio de mensagens. Se ela vazar, o estrago tem limite. É o mesmo privilégio mínimo do usuário do banco, no módulo de Node.js.

As chaves ainda têm outra vantagem sobre o Auth Token: cada uma pode ser apagada sozinha. O costume é ter uma chave **por sistema e por ambiente**, com um nome que diga de quem é, como `api-solicitacoes-dev`. Compare o que acontece em um vazamento:

| | Todos os sistemas usam o Auth Token | Cada sistema tem a sua chave |
|---|---|---|
| O que trocar | o token da conta | uma chave |
| O que para | tudo, até cada sistema ser atualizado | só o sistema daquela chave |
| Dá para saber por onde vazou? | não | sim, pelo nome da chave |

Nenhuma credencial da Twilio vai para o código do navegador. A página chama a API da empresa, e a API chama a Twilio.

## Como a assinatura funciona

A Twilio assina cada webhook. Ela junta três ingredientes e calcula um **HMAC**, um resumo do conteúdo que só pode ser produzido por quem tem o segredo:

1. o **endereço** completo que ela chamou;
2. os **campos** do formulário;
3. o **segredo**, que por padrão é o Auth Token.

O resultado vai no cabeçalho `X-Twilio-Signature`. A API refaz a conta com os mesmos ingredientes e compara. Se bater, a requisição veio da Twilio e ninguém a alterou no caminho.

O que dá força ao método é que qualquer mudança altera o resultado por inteiro. Estes valores foram calculados com um segredo inventado:

| Endereço | Campo `Body` | Segredo | Assinatura |
|---|---|---|---|
| `https://api.exemplo.com/webhooks/mensagens` | `Sim` | o certo | `A8NRuErN…` |
| o mesmo | `sim` | o certo | `vpg3y3G9…` |
| o mesmo, com `/` no fim | `Sim` | o certo | `F/F3S9aj…` |
| o mesmo | `Sim` | outro | `ft6dEXRc…` |

Uma letra minúscula ou uma barra a mais bastam. Por isso, quem copia uma requisição verdadeira não consegue aproveitar a assinatura com outro conteúdo.

O segredo nunca viaja. Só o resultado do cálculo passa pela rede, e dele não se volta ao segredo.

## A conferência na API

O SDK da Twilio tem a função pronta. Este middleware a aplica:

```js
// Só deixa passar requisições assinadas com o Auth Token da nossa conta.
function exigirAssinatura({ authToken, urlPublica }) {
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

app.use(express.urlencoded({ extended: false }));                // 1. lê o formulário
app.use('/webhooks', exigirAssinatura({ authToken, urlPublica })); // 2. confere
app.post('/webhooks/mensagens', /* … */);                        // 3. só então a rota
```

A ordem importa: a conferência precisa dos campos já lidos em `req.body`. E a rota só executa se a assinatura bater:

| Requisição | Status |
|---|---|
| assinatura certa | 200, com a resposta da rota |
| assinatura errada | 403 |
| sem o cabeçalho | 403 |
| assinatura certa, corpo alterado depois | 403 |

## Por que o endereço vem da configuração

O endereço faz parte do cálculo, e os dois lados podem enxergá-lo de formas diferentes. A Twilio chamou `https://api.exemplo.com/webhooks/mensagens`. Entre ela e a API há um servidor de borda, que recebe a chamada e a repassa para dentro. O que a API vê é `http://localhost:3000/webhooks/mensagens`:

```text
Twilio calcula com   https://api.exemplo.com/webhooks/mensagens
API calcularia com   http://localhost:3000/webhooks/mensagens      → não confere
```

O resultado é um 403 em requisições verdadeiras. A solução é informar à API o endereço público, em uma variável como `URL_PUBLICA`. Ela precisa ser idêntica à que está cadastrada na Twilio: mesmo protocolo, mesmo domínio, sem barra no fim. Quando o endereço muda, muda nos dois lugares.

## O que a assinatura não prova

Uma requisição autêntica ainda pode trazer problema:

- **Repetição.** O mesmo webhook pode chegar mais de uma vez. O `MessageSid` resolve, como na terceira aula.
- **Conteúdo.** A assinatura prova que veio da Twilio, e não que o texto é inofensivo. Quem escreveu o `Body` foi um desconhecido. Ele entra no banco por parâmetro e nunca é tratado como comando.
- **Campos novos.** A Twilio acrescenta campos sem aviso. Um campo a mais não é motivo para recusar.

Para sistemas novos em produção, a documentação recomenda assinar com uma **chave compartilhada**, separada do Auth Token e com um cálculo mais forte (HMAC-SHA256). O princípio é o mesmo. Assim, trocar o segredo dos webhooks não mexe no resto da conta.

## Se uma credencial vazar

1. **Avisar o mentor** na hora.
2. **Invalidar a credencial.** Uma chave de API é apagada, e outra a substitui. O efeito é imediato.
3. **Conferir o consumo e os logs** do período, procurando envios que ninguém fez.

Com o Auth Token, o passo 2 tem um cuidado a mais. A Twilio permite criar um token **secundário**, atualizar os sistemas e só então promovê-lo a principal. O antigo deixa de valer na promoção. Se já há uso indevido, a ordem se inverte: promove-se primeiro, e os sistemas são corrigidos depois. Ficar algum tempo sem avisos custa menos que pagar pelos envios de outra pessoa.

## Confusões comuns

**Conferir só o `AccountSid`.** Ele não é secreto e vem no corpo. Quem forja a requisição escreve o valor certo.

**Desligar a validação "só para testar".** Ela costuma ficar desligada. O SDK também calcula assinaturas, e um teste automático pode assinar a própria requisição.

**Confiar no segredo do endereço.** Um caminho difícil de adivinhar ajuda, mas aparece em logs. Não substitui a assinatura.

**Registrar o corpo inteiro das requisições recusadas.** O corpo pode ter telefone e texto de pessoas. O horário e a rota bastam.

## O que levar daqui

- Chave restrita para enviar, Auth Token só para validar.
- A assinatura combina endereço, campos e segredo. Mudou um, mudou tudo.
- O endereço do cálculo é o público, idêntico ao cadastrado na Twilio.
- Assinatura válida não torna o conteúdo confiável.
- Vazou: primeiro a credencial deixa de valer, depois se investiga.
