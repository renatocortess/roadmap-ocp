---
titulo: "O caminho de uma mensagem: conta, números e remetentes"
resumo: "Entender o papel da Twilio entre o seu programa e o celular da pessoa e reconhecer as peças que aparecem no caminho."
nivel: basico
tipo: aula
duracaoMin: 35
objetivos:
  - "Explicar o papel da Twilio entre um programa e o telefone da pessoa"
  - "Reconhecer pelo começo do SID que tipo de objeto ele identifica"
  - "Diferenciar número, remetente de WhatsApp e sandbox"
  - "Prever o que uma conta de avaliação permite em um teste"
videos:
  - youtubeId: "YRGpenoOmkI"
    titulo: "Treinamento WhatsApp API da Twilio - Primeiro Contato"
    canal: "T2Ti - Você Pode Tanto Quanto Sabe"
    idioma: pt
    duracaoSeg: 384
    descricao: "Opcional: um passeio pela conta e pelo console, em português, para ver as peças desta aula na tela. Não é preciso ter conta para estudar o módulo. É de 2024, e os menus mudaram."
referencias:
  - titulo: "O que é um SID"
    url: https://www.twilio.com/docs/glossary/what-is-a-sid
    descricao: "O identificador da Twilio, com a lista de prefixos e exemplos de uso. Em inglês."
    tipo: documentacao
  - titulo: "Canais de mensagem da Twilio"
    url: https://www.twilio.com/docs/messaging/channels
    descricao: "Quais canais existem, como SMS e WhatsApp, e em que produtos funcionam. Em inglês."
    tipo: documentacao
  - titulo: "Conta de avaliação da Twilio"
    url: https://www.twilio.com/docs/usage/trials
    descricao: "Unidades gratuitas por produto, prazo e todas as restrições. Para consultar se um dia a empresa pedir um teste. Em inglês."
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Carla responde a um WhatsApp enviado pelo sistema. Como a resposta chega à API da empresa?"
    opcoes:
      - texto: "O WhatsApp grava a mensagem direto no banco da empresa."
        explicacao: "O WhatsApp não conhece o banco da empresa. Veja quem está entre os dois no desenho da aula."
      - texto: "O celular da Carla chama a API pelo número do remetente."
        explicacao: "O aparelho só fala com o WhatsApp. O número do remetente não é um endereço da API."
      - texto: "A Twilio faz uma requisição HTTP para a API."
        correta: true
        explicacao: "Na volta, o sentido se inverte: a Twilio recebe do WhatsApp e avisa a API da empresa por HTTP."
      - texto: "A API recebe a resposta junto com o retorno do envio."
        explicacao: "O retorno do envio chega em instantes, antes de a pessoa ler. A resposta dela é outro evento, que pode vir horas depois."
  - tipo: quiz
    enunciado: |
      Um colega vai colar este trecho em um chamado de suporte. O que precisa sair antes?

      ```text
      conta:   ACa1b2c3…
      token:   9f8e7d6c…
      mensagem: SM4d5e6f…
      modelo:  HX7a8b9c…
      ```
    opcoes:
      - texto: "A linha `token`"
        correta: true
        explicacao: "O Auth Token é a senha da conta. Os outros três são identificadores, e o suporte costuma pedir justamente o da mensagem."
      - texto: "A linha `conta`"
        explicacao: "O Account SID identifica a conta, e sozinho não dá acesso a ela."
      - texto: "A linha `mensagem`"
        explicacao: "Esse identificador é o que permite encontrar a mensagem. Sem ele, ninguém consegue investigar."
      - texto: "Nenhuma, porque todos são identificadores"
        explicacao: "Repare que uma das linhas não tem um prefixo de duas letras. Ela é de outra natureza."
  - tipo: quiz
    enunciado: "A empresa quer enviar avisos por WhatsApp a clientes que nunca mandaram um código de entrada. O que ela precisa ter?"
    opcoes:
      - texto: "O sandbox, que dispensa o registro na Meta"
        explicacao: "Ele dispensa o registro, mas só fala com quem entrou de propósito. Serve para teste."
      - texto: "Um remetente de WhatsApp registrado em nome da empresa"
        correta: true
        explicacao: "É um número aprovado pela Meta, próprio da empresa. Com ele, a pessoa não precisa entrar em nada."
      - texto: "Um número de SMS da Twilio, que serve para os dois canais"
        explicacao: "Ter o número não basta. Para o WhatsApp, existe um registro à parte, feito com outra empresa."
      - texto: "O Auth Token da conta de cada cliente"
        explicacao: "Quem recebe uma mensagem não tem conta na Twilio nem token."
  - tipo: quiz
    enunciado: "Com uma conta de avaliação, o envio para o próprio celular funciona, e o envio para o de um colega dá erro. Qual é a causa mais provável?"
    opcoes:
      - texto: "As mensagens gratuitas acabaram."
        explicacao: "Nesse caso, o envio para o próprio celular também falharia. As unidades são da conta, e não de cada destinatário."
      - texto: "O colega precisa criar uma conta na Twilio."
        explicacao: "Quem recebe não precisa de conta. O que falta tem a ver com a conta de quem envia."
      - texto: "O celular do colega está sem o Auth Token configurado."
        explicacao: "O Auth Token é usado por programas que chamam a Twilio. O telefone de quem recebe não participa disso."
      - texto: "O número do colega não foi verificado na conta."
        correta: true
        explicacao: "A avaliação só envia para destinatários verificados. O celular usado no cadastro já entra na lista, e por isso ele funciona."
  - tipo: quiz
    enunciado: "O time planeja um teste com uma conta de avaliação. Qual parte do plano ela permite?"
    opcoes:
      - texto: "Enviar para oito colegas"
        explicacao: "Há um limite de números verificados por conta, e ele é menor que oito."
      - texto: "Usar um texto escrito pelo próprio time"
        explicacao: "Durante a avaliação, o conteúdo vem de modelos prontos da Twilio."
      - texto: "Durar duas semanas, com cerca de cinco mensagens de WhatsApp por dia"
        correta: true
        explicacao: "São cerca de 70 mensagens em 14 dias. Cabe nas 100 unidades e no prazo de 30 dias."
      - texto: "Mandar SMS a um colega que está em outro país"
        explicacao: "Na avaliação, SMS e voz só vão para o país do cadastro."
---

Uma solicitação foi aprovada, e a Carla precisa saber. O e-mail se perde entre outros quarenta, e ela passa o dia longe do computador. Uma mensagem no celular chega em segundos. Só que o programa da empresa não tem chip nem contrato com operadora, e o WhatsApp não aceita que um script digite no aplicativo. A Twilio faz essa ponte.

## O que a Twilio faz

A **Twilio** é uma empresa que transforma comunicação em API. O programa manda uma requisição HTTP, e ela entrega um SMS, uma mensagem de WhatsApp, uma ligação ou um e-mail. Na volta, quando alguém responde, ela faz uma requisição HTTP para o sistema da empresa.

```text
ida:    API da empresa  →  Twilio  →  operadora ou WhatsApp  →  celular da pessoa
volta:  API da empresa  ←  Twilio  ←  operadora ou WhatsApp  ←  resposta da pessoa
```

Repare em quem começa cada conversa. Na ida, é a API que chama a Twilio. Na volta, é a Twilio que chama a API. A pessoa que recebe não tem conta na Twilio nem sabe que ela existe.

Cada elo pode falhar por um motivo diferente:

| Trecho | Exemplo de falha |
|---|---|
| API da empresa → Twilio | credencial errada, número mal escrito |
| Twilio → operadora ou WhatsApp | texto não permitido, remetente não registrado |
| operadora ou WhatsApp → celular | aparelho desligado, número que não existe |

Guarde esse desenho. Na aula sobre logs, a primeira pergunta será em qual trecho a mensagem parou.

## Uma mensagem, do pedido ao celular

Acompanhe o aviso da Carla. A API manda à Twilio quatro informações: quem pede, de onde a mensagem sai, para onde vai e o que diz.

```text
conta:  ACa1b2c3…                    quem pede e paga
de:     whatsapp:+551130000000       o remetente da empresa
para:   whatsapp:+5511900000000      o celular da Carla
texto:  Sua solicitação 12 foi aprovada.
```

A Twilio confere a credencial, aceita o pedido e devolve um identificador, `SM4d5e6f…`. Depois disso ela fala com o WhatsApp, que entrega ao aparelho. O identificador é o que permite perguntar, mais tarde, o que aconteceu com aquela mensagem.

## As peças e seus nomes

**Conta.** Tem um identificador, o **Account SID**. SID é como a Twilio chama os identificadores, e o começo de cada um diz do que se trata:

| Começo | O que identifica |
|---|---|
| `AC` | uma conta |
| `SM` ou `MM` | uma mensagem |
| `SK` | uma chave de API |
| `HX` | um modelo de conteúdo |

**Auth Token.** É a senha da conta, e não um identificador. O Account SID pode aparecer em um log ou em um chamado de suporte. O Auth Token, não: quem o tiver envia mensagens em nome da empresa, e ela paga.

**Número.** Um telefone alugado da Twilio, que envia e recebe SMS ou ligações. Cada país tem regras próprias para contratar um, às vezes com documentos da empresa.

**Remetente (sender).** O endereço que aparece como origem da mensagem, o `de` do exemplo. No SMS, costuma ser o número. No WhatsApp, é um número registrado e aprovado pela Meta, dona do WhatsApp, em nome da empresa. Uma conta pode ter vários remetentes.

**Sandbox do WhatsApp.** Um remetente de testes, da própria Twilio, compartilhado entre muitas contas. Dispensa o registro na Meta. Em troca, só recebe mensagens dele quem entrou de propósito, enviando um código. Essa entrada vale por três dias.

Os três últimos se confundem, então compare:

| | Número | Remetente de WhatsApp | Sandbox |
|---|---|---|---|
| Canal | SMS e voz | WhatsApp | WhatsApp |
| De quem é | da empresa, por aluguel | da empresa, com aprovação da Meta | da Twilio |
| Quem pode receber | qualquer pessoa, dentro das regras do país | quem autorizou o contato | só quem enviou o código |
| Para que serve | uso real | uso real | testes |

O site em que tudo isso é administrado se chama **console**. Nele ficam as credenciais, os remetentes, os registros de cada mensagem e a cobrança. Quem tem acesso ao console da empresa, e se existe uma conta de estudos, são perguntas para o mentor.

## Quanto cabe em uma conta de avaliação

A Twilio oferece uma conta gratuita para experimentar. Ela não é necessária para este módulo, mas conhecer os limites ajuda a entender por que um teste "não funciona". As regras abaixo são da documentação de dezembro de 2026:

| Limite | Na avaliação |
|---|---|
| Prazo | 30 dias após o cadastro |
| SMS | 100 mensagens |
| WhatsApp | 100 mensagens |
| Quem pode receber | até 5 números verificados |
| Países | SMS e voz só para o país do cadastro |
| Texto | apenas modelos prontos da Twilio |

**Número verificado** é aquele que recebeu um código e o confirmou. O celular usado no cadastro já entra na lista, e isso engana: o primeiro teste funciona, e o segundo, para o colega, falha.

As restrições têm um motivo. Sem elas, contas gratuitas serviriam a golpes. Tutoriais mais antigos falam em um crédito em dólares, modelo que foi trocado por unidades de cada produto.

## Confusões comuns

**"O Account SID é secreto."** Ele identifica a conta, como o número de uma agência bancária. Quem dá acesso é o Auth Token ou uma chave de API.

**"Funcionou no sandbox, então está pronto para os clientes."** O sandbox só fala com quem enviou o código. Um cliente real não fez isso, e o envio falharia.

**"O remetente é quem clicou em enviar."** Remetente é o endereço de origem. A Twilio não sabe qual pessoa da equipe acionou o programa.

**Testar com o telefone de um cliente.** Telefone é dado pessoal. Um teste usa aparelhos de quem concordou em participar.

## O que levar daqui

- A Twilio recebe HTTP de um lado e fala com operadoras e WhatsApp do outro. Na volta, é ela que chama a API.
- O começo do SID diz o tipo do objeto. O Auth Token é senha e não se compartilha.
- Remetente é o endereço de origem. No WhatsApp, ele precisa ser registrado na Meta.
- O sandbox é um remetente de testes, só para quem entrou nele.
- Uma conta de avaliação tem prazo, destinatários verificados e textos prontos.
