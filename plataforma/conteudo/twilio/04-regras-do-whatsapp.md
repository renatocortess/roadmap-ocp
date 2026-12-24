---
titulo: "As regras do WhatsApp"
resumo: "Decidir quando é permitido escrever livremente, quando usar modelo aprovado e o que a empresa precisa antes de enviar."
nivel: intermediario
tipo: aula
duracaoMin: 60
objetivos:
  - "Aplicar a janela de 24 horas para decidir entre texto livre e modelo"
  - "Classificar um modelo como utilidade, autenticação ou marketing"
  - "Reconhecer o que faz um modelo ser recusado"
  - "Explicar o que precisa existir antes da primeira mensagem: consentimento, finalidade e saída"
videos:
  - youtubeId: "gmzCfS1ghPw"
    titulo: "Templates no WhatsApp API: como funcionam e como criar corretamente"
    canal: "Digisac Plataforma Multicanal"
    idioma: pt
    duracaoSeg: 430
    descricao: "Mostra em português, com exemplos, o que faz um modelo ser aprovado ou recusado. É de uma empresa que vende uma plataforma: aproveite as regras e ignore a oferta."
  - youtubeId: "hOJHUnsHfuc"
    titulo: "Nova cobrança do WhatsApp API Oficial: quanto custa e como gastar menos"
    canal: "EvoTalks"
    idioma: pt
    duracaoSeg: 742
    descricao: "Explica a mudança de outubro de 2026, quando as respostas dentro da janela passaram a ter custo. Os valores citados mudam: a página oficial de preços é a que vale."
referencias:
  - titulo: "Conceitos do WhatsApp na Twilio"
    url: https://www.twilio.com/docs/whatsapp/key-concepts
    descricao: "Janela de atendimento, modelos, categorias e contas da Meta. Em inglês."
    tipo: documentacao
  - titulo: "Aprovação e status de modelos"
    url: https://www.twilio.com/docs/whatsapp/tutorial/message-template-approvals-statuses
    descricao: "Critérios de aprovação, prazos e motivos comuns de recusa. Em inglês."
    tipo: documentacao
  - titulo: "Preços do WhatsApp na Twilio"
    url: https://www.twilio.com/en-us/whatsapp/pricing
    descricao: "O que é cobrado pela Twilio e pela Meta em cada tipo de mensagem, com calculadora por país. Em inglês."
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Carla escreveu para a empresa na segunda às 10h e de novo às 16h. A empresa respondeu às 17h. Até quando ela pode enviar texto livre?"
    opcoes:
      - texto: "Segunda, às 23h59"
        explicacao: "A janela não acompanha o dia do calendário. Ela é contada em horas."
      - texto: "Terça, às 10h"
        explicacao: "Esse seria o fim se a Carla não tivesse escrito de novo."
      - texto: "Terça, às 16h"
        correta: true
        explicacao: "São 24 horas a partir da **última** mensagem que a pessoa enviou."
      - texto: "Terça, às 17h"
        explicacao: "Esse horário é o da mensagem da empresa. Veja quem tem o poder de renovar a janela."
  - tipo: quiz
    enunciado: "Como a Meta tende a classificar o modelo \"Sua solicitação {{1}} foi aprovada. Aproveite e conheça os nossos novos serviços.\"?"
    opcoes:
      - texto: "Marketing, porque há conteúdo promocional junto do aviso"
        correta: true
        explicacao: "A mistura leva o modelo inteiro para marketing. O melhor é separar: um modelo só com o aviso e, se fizer sentido, outro com a divulgação."
      - texto: "Utilidade, porque começa com um aviso sobre a solicitação"
        explicacao: "A primeira frase, sozinha, seria utilidade. Falta olhar o efeito da segunda."
      - texto: "Serviço, porque a pessoa já tem relação com a empresa"
        explicacao: "Mensagem de serviço é a resposta em texto livre, dentro da janela. Não é uma categoria de modelo."
      - texto: "Autenticação, porque traz o número da solicitação"
        explicacao: "Autenticação é para códigos de acesso de uso único. O número da solicitação só identifica o pedido."
  - tipo: quiz
    enunciado: "Bruno abriu uma solicitação por um formulário, marcou que aceita avisos por WhatsApp e nunca escreveu para a empresa. O pedido foi aprovado. O que pode ser enviado?"
    opcoes:
      - texto: "Texto livre, porque ele autorizou o contato"
        explicacao: "A autorização permite o contato. O tipo de mensagem depende de outra coisa: a última vez que ele escreveu."
      - texto: "Nada, porque ele precisa escrever primeiro"
        explicacao: "A empresa pode iniciar a conversa, desde que use o formato permitido para isso."
      - texto: "Texto livre, se for enviado até 24 horas depois do formulário"
        explicacao: "Preencher um formulário não abre a janela. Só uma mensagem no WhatsApp abre."
      - texto: "Um modelo aprovado de utilidade"
        correta: true
        explicacao: "Sem mensagem dele, a janela está fechada, e só modelo é aceito. O aviso trata de algo que ele pediu, então a categoria é utilidade."
  - tipo: quiz
    enunciado: "Qual destes textos tem mais chance de ser aprovado como modelo?"
    opcoes:
      - texto: "`{{1}}, sua solicitação mudou de status.`"
        explicacao: "O texto começa com uma variável, e isso é motivo de recusa."
      - texto: "`Atualização da solicitação {{1}}: o status agora é {{2}}. Responda se tiver dúvidas.`"
        correta: true
        explicacao: "Começa e termina com palavras fixas, separa as variáveis, segue a numeração e deixa claro o motivo do contato."
      - texto: "`Olá, {{1}}, confira a novidade que separamos hoje.`"
        explicacao: "Com a lacuna vazia, ninguém sabe do que se trata. Texto genérico costuma ser recusado."
      - texto: "`A solicitação {{1}} {{3}} foi atualizada pelo time.`"
        explicacao: "Há duas variáveis seguidas, e a numeração pula o 2."
  - tipo: quiz
    enunciado: "Os clientes marcaram \"aceito receber avisos sobre as minhas solicitações\". O marketing quer usar a mesma lista para divulgar um serviço. Qual é o problema?"
    opcoes:
      - texto: "A autorização foi dada para outra finalidade."
        correta: true
        explicacao: "O consentimento vale para o que foi informado. Divulgação pede uma autorização própria."
      - texto: "Nenhum, porque os telefones já estão no cadastro."
        explicacao: "Ter o telefone não é autorização. É preciso olhar para que ele foi fornecido."
      - texto: "Só o formato: basta usar um modelo da categoria marketing."
        explicacao: "A categoria certa resolve a regra do modelo. Ela não cria um consentimento que não existe."
      - texto: "A janela de 24 horas, que precisaria estar aberta."
        explicacao: "Modelos podem ser enviados com a janela fechada. O impedimento aqui vem antes disso."
  - tipo: quiz
    enunciado: "Um aviso falhou com o erro 63016. Um colega sugere copiar o texto do modelo aprovado para o campo `body` e reenviar. O que acontece?"
    opcoes:
      - texto: "Funciona, porque o texto é idêntico ao aprovado."
        explicacao: "A igualdade do texto não basta. A forma do envio também é conferida."
      - texto: "Funciona, mas a mensagem é cobrada como marketing."
        explicacao: "A mensagem não chega a sair. O motivo está no campo usado."
      - texto: "Falha de novo, porque fora da janela o modelo vai em `contentSid`."
        correta: true
        explicacao: "`body` é texto livre, qualquer que seja o conteúdo. Fora da janela, o envio precisa citar o identificador do modelo."
      - texto: "Falha de novo, porque um modelo só pode ser usado uma vez."
        explicacao: "Modelos existem para ser reutilizados, com valores diferentes nas lacunas."
---

No ambiente de testes, o programa mandou um aviso e tudo funcionou. Em produção, a mesma chamada devolve o erro 63016, e o texto escrito com tanto cuidado não sai. O WhatsApp não é um canal aberto como o e-mail: a Meta define quando uma empresa pode escrever, com qual texto e a que preço. Conhecer as regras antes evita refazer o sistema depois.

## Antes de tudo: a pessoa autorizou?

O WhatsApp exige que a empresa tenha o **consentimento** de quem vai receber (*opt-in*). Ter o telefone no cadastro não é autorização. No Brasil, a LGPD, lei de proteção de dados, também pede uma finalidade clara para usar um dado pessoal.

Um registro de consentimento responde a três perguntas:

| Pergunta | Exemplo |
|---|---|
| Quando e onde a pessoa autorizou? | caixa marcada no formulário, em 04/12/2026 |
| Para quê? | avisos sobre as solicitações dela |
| Como ela sai? | respondendo PARAR |

A segunda é a mais esquecida. Quem aceitou avisos sobre solicitações não aceitou divulgação. E prometer que PARAR funciona obriga o sistema a tratar essa resposta. Se ele não faz isso, a frase é falsa.

Quem recebe sem ter pedido bloqueia ou denuncia. A Meta acompanha isso, e muitos bloqueios suspendem modelos e reduzem o alcance do número. Qual base legal a empresa usa e onde ela guarda os registros é assunto para confirmar com o mentor.

## A janela de 24 horas

Quando a pessoa escreve para a empresa, abre-se uma **janela de atendimento** (*customer service window*). Ela dura 24 horas e recomeça a cada nova mensagem **da pessoa**. As mensagens da empresa não a renovam.

| Situação | O que pode ser enviado |
|---|---|
| Dentro da janela | texto livre, imagens, documentos ou modelo |
| Fora da janela | somente modelo aprovado |

Acompanhe uma conversa:

| Momento | O que houve | Janela aberta até |
|---|---|---|
| segunda, 9h | a empresa envia um modelo | fechada |
| segunda, 11h | Ana responde | terça, 11h |
| segunda, 15h | a empresa responde com texto livre | terça, 11h |
| segunda, 20h | Ana escreve de novo | terça, 20h |
| quarta, 9h | a empresa quer avisar algo | fechada: só modelo |

O modelo das 9h não abriu nada. Quem abriu foi a resposta da Ana.

A pergunta que decide é sempre a mesma: **quando foi a última mensagem que essa pessoa mandou?** O sistema precisa guardar essa data e consultá-la antes de cada envio:

```js
const VINTE_E_QUATRO_HORAS = 24 * 60 * 60 * 1000; // em milissegundos

// ultimaRecebida: data da última mensagem que a pessoa enviou, ou null
function janelaAberta(ultimaRecebida, agora = new Date()) {
  if (!ultimaRecebida) return false; // ela nunca escreveu
  return agora - ultimaRecebida < VINTE_E_QUATRO_HORAS;
}
```

O aviso "sua solicitação foi aprovada" quase sempre sai fora da janela, porque a pessoa abriu o pedido por um formulário, e não pelo WhatsApp. Um sistema de avisos nasce precisando de um modelo.

## Modelos: texto combinado antes

Um **modelo** (*template*) é um texto aprovado pela Meta, com lacunas numeradas:

```text
Atualização da solicitação {{1}}: o status agora é {{2}}. Responda esta mensagem se tiver dúvidas.
```

A empresa escreve o texto, pede a aprovação pela Twilio e recebe um identificador que começa com `HX`. A resposta costuma sair em minutos. Se cair em revisão humana, pode levar até 48 horas.

Cada modelo tem uma **categoria**:

| Categoria | Para que serve | Exemplo |
|---|---|---|
| Utilidade (*utility*) | aviso ligado a algo que a pessoa pediu | mudança de status de uma solicitação |
| Autenticação (*authentication*) | código de acesso de uso único | "Seu código é…", com texto definido pela Meta |
| Marketing | promoção, novidade, convite e o que não couber nas outras | "Conheça o novo serviço" |

A empresa pede uma categoria, e a Meta decide. Misturar um aviso com uma oferta leva tudo para marketing, que costuma custar mais e sofre limites de frequência.

## O que derruba um modelo

| Motivo | Exemplo recusado | Versão melhor |
|---|---|---|
| variável no começo ou no fim | `{{1}}, seu pedido mudou.` | `Olá, {{1}}. Seu pedido mudou de status.` |
| duas variáveis seguidas | `Solicitação {{1}} {{2}} atualizada.` | `Solicitação {{1}}, "{{2}}", atualizada.` |
| numeração com salto | `{{1}} … {{3}}` | `{{1}} … {{2}}` |
| texto genérico demais | `Olá, {{1}}, confira.` | dizer o que mudou e por que a pessoa recebe |

Também pesa um idioma ou uma categoria que não combina com o conteúdo.

Pense em quem aprova: com as lacunas vazias, o texto ainda precisa deixar claro o motivo do contato. Um modelo aprovado também pode ser pausado depois, se muita gente bloquear.

## Como a cobrança funciona

São duas parcelas por mensagem:

1. a **taxa da Twilio**, sobre mensagens enviadas e recebidas;
2. a **taxa da Meta**, que varia pela categoria e pelo país de quem recebe.

A regra da segunda parcela muda com frequência. Por muito tempo, as respostas dentro da janela não pagavam a taxa da Meta. Desde outubro de 2026, a página de preços da Twilio informa que a Meta também cobra por mensagens de serviço, que são as respostas em texto livre, e por modelos de utilidade dentro da janela. Alguns textos da própria documentação ainda descrevem a regra anterior.

Por isso, esta aula não traz valores. A [página de preços](https://www.twilio.com/en-us/whatsapp/pricing) é a referência, e uma estimativa séria leva a data da consulta ao lado.

Uma consequência de projeto: três balões curtos são três mensagens. Vale juntar a informação em um só.

## Confusões comuns

**63016, fora da janela.** O envio usou `body` depois das 24 horas. A correção é usar `contentSid`, com um modelo aprovado. Repetir o texto do modelo em `body` não serve, porque o WhatsApp confere a forma do envio, e não a semelhança do texto.

**Mandar um modelo só para reabrir a janela.** O modelo não a abre. Quem abre é a resposta da pessoa.

**Testar no sandbox e considerar pronto.** Lá os modelos já vêm aprovados, e a mensagem de entrada acabou de abrir a janela. O teste esconde justamente estas regras.

**Achar que basta trocar o número.** Sair do sandbox exige uma conta empresarial na Meta, um número registrado, um nome de exibição e o aceite das políticas comerciais. Esse cadastro é da empresa e leva tempo.

## O que levar daqui

- Sem consentimento registrado, não se envia. Ele vale só para a finalidade informada.
- A janela dura 24 horas desde a última mensagem da pessoa.
- Fora dela, só modelo aprovado, com `contentSid`.
- Aviso e divulgação vão em modelos separados.
- Preço muda: vale a página oficial, com a data da consulta.
