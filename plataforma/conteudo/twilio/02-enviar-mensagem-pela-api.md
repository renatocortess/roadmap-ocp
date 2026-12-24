---
titulo: "Enviar uma mensagem pela API"
resumo: "Ler um pedido de envio e a resposta da Twilio, reconhecer um número no formato certo e entender o que cada status garante."
nivel: basico
tipo: aula
duracaoMin: 55
objetivos:
  - "Ler um envio em Node.js e reconhecer a requisição HTTP por trás dele"
  - "Reconhecer um celular brasileiro no formato E.164"
  - "Interpretar os status de uma mensagem e dizer se ela chegou"
  - "Prever o texto final de um modelo com variáveis"
  - "Calcular em quantas partes um SMS se divide"
videos:
  - youtubeId: "b-l9aEu_CWY"
    titulo: "Envio de Mensagem do WhatsApp na Twilio com NodeJS"
    canal: "João Alves"
    idioma: pt
    duracaoSeg: 818
    descricao: "Mostra um envio de WhatsApp com Node.js do começo ao fim, em português. Assista para ver o ciclo completo, sem precisar reproduzir. É de 2024: as telas mudaram, e o código segue a mesma ideia."
  - youtubeId: "kb9aV_tjY-0"
    titulo: "Sending your first message with Twilio"
    canal: "TwilioDevs"
    idioma: en
    duracaoSeg: 842
    descricao: "Opcional, do canal oficial para desenvolvedores, em inglês com legendas. Mostra o envio de SMS e como se orientar na documentação."
referencias:
  - titulo: "Recurso Message"
    url: https://www.twilio.com/docs/messaging/api/message-resource
    descricao: "Todos os parâmetros do envio, exemplos de resposta e a lista completa de status. Em inglês."
    tipo: documentacao
  - titulo: "O que é E.164"
    url: https://www.twilio.com/docs/glossary/what-e164
    descricao: "Regras do formato internacional de telefone, com um exemplo brasileiro. Em inglês."
    tipo: documentacao
  - titulo: "Limite de caracteres de uma mensagem"
    url: https://www.twilio.com/docs/glossary/what-sms-character-limit
    descricao: "Como um SMS longo se divide em partes e por que um caractere especial muda a conta. Em inglês."
    tipo: documentacao
  - titulo: "Calculadora de partes de SMS"
    url: https://twiliodeved.github.io/message-segment-calculator/
    descricao: "Opcional, em inglês e sem cadastro. Cole \"Sua solicitação 12 foi aprovada.\", veja quais letras mudam o limite para 70 e compare com o mesmo texto sem acentos."
    tipo: ferramenta
  - titulo: "Demonstração da biblioteca libphonenumber"
    url: https://libphonenumber.appspot.com/
    descricao: "Opcional, em inglês e sem cadastro. Informe um número inventado, como (11) 90000-0000, com o país BR, e veja a versão em E.164."
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: |
      A Twilio devolveu esta resposta a um envio:

      ```json
      { "sid": "SM4d5e6f…", "status": "queued", "error_code": null }
      ```

      O que já se pode afirmar?
    opcoes:
      - texto: "A pessoa recebeu a mensagem."
        explicacao: "`error_code` nulo só diz que não houve erro até aqui. Falta o restante do caminho."
      - texto: "A Twilio aceitou o pedido e vai tentar enviar."
        correta: true
        explicacao: "`queued` quer dizer na fila. A mensagem ainda pode falhar na operadora, no WhatsApp ou no aparelho."
      - texto: "O WhatsApp aceitou a mensagem, e falta o aparelho confirmar."
        explicacao: "Esse seria o significado de `sent`, um passo adiante."
      - texto: "A mensagem falhou e será reenviada mais tarde."
        explicacao: "Falha aparece como `failed` ou `undelivered`, com um código de erro. A fila é o começo normal de todo envio."
  - tipo: quiz
    enunciado: "Qual destes valores está certo para enviar um **WhatsApp** a um celular de São Paulo?"
    opcoes:
      - texto: "`whatsapp:(11) 90000-0000`"
        explicacao: "O prefixo está certo, e o número não. O E.164 não aceita parênteses, espaços nem traços."
      - texto: "`+5511900000000`"
        explicacao: "O número está em E.164. Falta o que diz à Twilio qual é o canal."
      - texto: "`whatsapp:011900000000`"
        explicacao: "O zero é usado para discar de dentro do Brasil. O formato internacional começa de outro jeito."
      - texto: "`whatsapp:+5511900000000`"
        correta: true
        explicacao: "Prefixo do canal, sinal de mais, código do país, DDD e número, sem nenhum separador."
  - tipo: quiz
    enunciado: "Qual destas entradas a função `paraE164` da aula **recusa**?"
    opcoes:
      - texto: "`(11) 3000-0000`"
        correta: true
        explicacao: "Sobram 10 algarismos, porque é um telefone fixo. O código do país só é acrescentado a números de 11, e o teste final exige o 9 do celular."
      - texto: "`+55 11 90000-0000`"
        explicacao: "A função guarda só os algarismos: `5511900000000`. São 13, começam com 55, e o teste passa."
      - texto: "`11900000000`"
        explicacao: "São 11 algarismos, então a função acrescenta o 55 antes de testar."
      - texto: "`(11) 90000-0000`"
        explicacao: "Tirando os símbolos, sobram 11 algarismos. É o caso mais comum, e ele é aceito."
  - tipo: quiz
    enunciado: "Um SMS tem 100 caracteres, e um deles é `ç`. Em quantas partes ele é cobrado?"
    opcoes:
      - texto: "1, porque cabe nos 160 caracteres"
        explicacao: "O limite de 160 vale para textos só com o alfabeto básico. Veja se o `ç` minúsculo faz parte dele."
      - texto: "100, uma por caractere"
        explicacao: "A cobrança é por parte, e cada parte leva muitos caracteres."
      - texto: "2, porque o limite cai, e o texto se divide"
        correta: true
        explicacao: "Com o `ç`, uma mensagem comporta 70 caracteres. Passou disso, cada parte leva até 67, e 100 caracteres pedem duas."
      - texto: "3, porque o caractere especial vai em uma parte separada"
        explicacao: "O caractere não é separado. Ele muda a forma de escrever o texto inteiro."
  - tipo: quiz
    enunciado: |
      O modelo aprovado é `Solicitação {{1}}: o status agora é {{2}}.` O programa envia:

      ```js
      contentVariables: JSON.stringify({ 1: 'Aprovada', 2: '12' })
      ```

      Que texto a pessoa recebe?
    opcoes:
      - texto: "`Solicitação 12: o status agora é Aprovada.`"
        explicacao: "Essa era a intenção. A Twilio não adivinha: ela usa o número de cada lacuna."
      - texto: "`Solicitação Aprovada: o status agora é 12.`"
        correta: true
        explicacao: "Cada valor entra na lacuna de mesmo número. Os dois foram trocados, e nenhum erro avisa."
      - texto: "`Solicitação {{1}}: o status agora é {{2}}.`"
        explicacao: "As lacunas foram preenchidas, porque as chaves 1 e 2 existem. Veja com qual valor."
      - texto: "Nenhum: a Twilio recusa, porque `{{1}}` precisa ser um número"
        explicacao: "Os valores são texto livre. O número é só o nome da lacuna."
  - tipo: quiz
    enunciado: "Um fluxo do Power Automate precisa enviar um SMS, e lá não dá para usar o SDK da Twilio para Node.js. É possível?"
    opcoes:
      - texto: "Não, porque só o SDK sabe autenticar na Twilio."
        explicacao: "A autenticação é um cabeçalho HTTP comum. O SDK o monta, mas outros programas também conseguem."
      - texto: "Não, porque a API da Twilio só responde a programas em JavaScript."
        explicacao: "A API recebe HTTP e não sabe em que linguagem o pedido foi escrito."
      - texto: "Sim, desde que o fluxo execute o arquivo JavaScript em segundo plano."
        explicacao: "Não é preciso executar JavaScript. Pense no que o SDK faz por baixo."
      - texto: "Sim, porque o SDK só monta uma requisição HTTP, que outra ferramenta pode fazer."
        correta: true
        explicacao: "Basta enviar o mesmo POST, com a credencial no cabeçalho e os campos no corpo."
---

Enviar a primeira mensagem leva poucas linhas. O que toma tempo depois é descobrir por que uma delas não chegou. Quase sempre a causa está em três pontos desta aula: o formato do número, o tipo de conteúdo e a diferença entre "enviada" e "entregue".

## O pedido

A Twilio oferece um **SDK**, um conjunto de funções que monta as requisições HTTP. Em Node.js, um envio de WhatsApp é este:

```js
const mensagem = await cliente.messages.create({
  from: 'whatsapp:+551130000000',      // o remetente da empresa
  to: 'whatsapp:+5511900000000',       // o celular de quem recebe
  contentSid: 'HX7a8b9c…',             // qual modelo usar
  contentVariables: JSON.stringify({ 1: '12', 2: 'Aprovada' }),
});

console.log(mensagem.sid, mensagem.status);
```

```text
SM4d5e6f… queued
```

São sempre as mesmas perguntas: de onde sai (`from`), para onde vai (`to`) e o que diz. O conteúdo pode vir de dois jeitos:

- **Modelo** (template): um texto aprovado antes, com lacunas numeradas. O `contentSid` diz qual modelo, e `contentVariables` preenche as lacunas.
- **Texto livre**: vai no campo `body`, sem aprovação.

Para o modelo `Solicitação {{1}}: o status agora é {{2}}.`, o exemplo entrega `Solicitação 12: o status agora é Aprovada.` Cada valor entra na lacuna de mesmo número. Se os dois forem trocados, a mensagem sai trocada, e nenhum erro avisa. Quando o modelo é obrigatório no WhatsApp é assunto da quarta aula.

O canal depende do prefixo do endereço. Com `whatsapp:`, é WhatsApp. Sem ele, é SMS:

```js
await cliente.messages.create({
  from: '+15550000000',
  to: '+5511900000000',
  body: 'Sua solicitação 12 foi aprovada.',
});
```

## O que o SDK faz por baixo

É uma requisição HTTP comum, com a credencial no cabeçalho e o corpo em formato de formulário:

```http
POST https://api.twilio.com/2010-04-01/Accounts/ACa1b2c3…/Messages.json
Authorization: Basic (SID da chave e segredo, em Base64)
Content-Type: application/x-www-form-urlencoded

From=whatsapp:+551130000000&To=whatsapp:+5511900000000&ContentSid=HX7a8b9c…
```

A resposta vem em JSON. Estes são os campos mais úteis dela:

```json
{
  "sid": "SM4d5e6f…",
  "status": "queued",
  "from": "whatsapp:+551130000000",
  "to": "whatsapp:+5511900000000",
  "num_segments": "1",
  "error_code": null
}
```

Saber disso ajuda no Power Automate ou em qualquer ferramenta sem SDK: basta que ela faça HTTP.

A credencial de um programa é uma **chave de API**, com um identificador (`SK…`) e um segredo. Ela substitui o Auth Token e pode ser apagada sem afetar o resto da conta. A aula de segurança explica a escolha.

## O número no formato E.164

O **E.164** é o padrão internacional de telefone: `+`, código do país, código de área e número, sem espaços nem símbolos, com até 15 dígitos.

| Como a pessoa digita | Em E.164 | O que mudou |
|---|---|---|
| `(11) 90000-0000` | `+5511900000000` | saíram os símbolos, entrou o país |
| `55 11 90000 0000` | `+5511900000000` | saíram os espaços, entrou o `+` |
| `011 90000-0000` | `+5511900000000` | o zero de discagem nacional não existe fora do Brasil |

As pessoas digitam de várias formas, então o sistema converte na entrada. Esta função trata os casos mais comuns de celular brasileiro:

```js
function paraE164(texto) {
  let numeros = texto.replace(/\D/g, '');               // só os algarismos
  if (numeros.length === 11) numeros = `55${numeros}`;  // veio sem o código do país
  if (!/^55[1-9]\d9\d{8}$/.test(numeros)) {
    throw new Error(`Celular inválido: ${texto}`);
  }
  return `+${numeros}`;
}
```

A expressão do teste se lê em partes: `55`, um DDD de dois algarismos que não começa com zero, um `9` e mais oito algarismos. Por isso a função aceita `(11) 90000-0000` e recusa `(11) 3000-0000`, que é um telefone fixo, e `90000-0000`, que veio sem DDD. Ela também recusa `011 90000-0000`: melhor pedir de novo do que adivinhar.

A função confere o formato, e não se o número existe.

## Enviada não é entregue

O envio é assíncrono. A API responde logo, e o resto acontece depois:

| Status | O que significa | Já chegou ao aparelho? |
|---|---|---|
| `queued` | a Twilio aceitou e pôs na fila | não se sabe |
| `sent` | a operadora ou o WhatsApp aceitou | não se sabe |
| `delivered` | há confirmação de entrega | sim |
| `read` | a pessoa abriu (WhatsApp, se ela permite a confirmação) | sim |
| `undelivered` | foi enviada e não chegou | não |
| `failed` | não chegou a ser enviada | não |

O primeiro status vem na resposta do envio. Para saber dos outros, há dois caminhos: perguntar à Twilio usando o `sid`, ou deixar que ela avise a cada mudança. O segundo é o assunto da próxima aula.

Por isso o `sid` precisa ser guardado. Sem ele, não há como ligar um status à mensagem que o gerou.

## O tamanho de um SMS

No SMS, o tamanho pesa no custo. Uma mensagem comporta 160 caracteres do **alfabeto básico** (GSM-7), que inclui letras sem acento, algarismos e alguns acentos, como `é` e `à`. Ele **não** inclui `ã`, `õ`, `á`, `ê` nem o `ç` minúsculo.

Um único caractere fora dele muda a forma de escrever o texto inteiro, e o limite cai para 70. Quando o texto passa do limite, ele é dividido em **partes**, e cada parte é cobrada. Dividir também gasta espaço: cada parte leva 153 caracteres, ou 67 no segundo caso.

| Texto | Alfabeto | Conta | Partes |
|---|---|---|---|
| 150 caracteres, sem acento | básico | cabe em 160 | 1 |
| 170 caracteres, sem acento | básico | 170 ÷ 153 | 2 |
| 60 caracteres, com `ã` | estendido | cabe em 70 | 1 |
| 150 caracteres, com `ã` | estendido | 150 ÷ 67 | 3 |

A primeira e a última linha têm o mesmo tamanho e custam uma e três partes. Em português, quase todo texto cai no segundo caso. No WhatsApp essa divisão não existe.

## Confusões comuns

Os códigos de erro apontam direto para o engano:

| Código | O que houve | Causa comum |
|---|---|---|
| 21211 | número de destino inválido | falta o `+` ou o país, ou sobrou um traço |
| 63007 | remetente não encontrado | `from` sem `whatsapp:`, ou número sem registro |
| 63015 | destinatário fora do sandbox | a pessoa não enviou o código, ou os três dias passaram |
| 20003 | permissão negada | chave errada, apagada ou de outra conta |

**Tratar `queued` como sucesso.** É o engano mais comum em relatórios. A Twilio aceitou o pedido, e isso é tudo o que se sabe.

**Enviar em um laço sem limite.** Um defeito no laço manda centenas de mensagens em instantes, e todas são cobradas. O programa precisa de um máximo por execução.

## O que levar daqui

- `from`, `to` e o conteúdo bastam para enviar. O prefixo `whatsapp:` escolhe o canal.
- Telefone vai em E.164, convertido e conferido na entrada.
- `queued` quer dizer aceita. Só `delivered` e `read` confirmam a chegada.
- O SDK monta uma requisição HTTP, que qualquer ferramenta pode fazer.
- Um acento pode dobrar ou triplicar o custo de um SMS.
