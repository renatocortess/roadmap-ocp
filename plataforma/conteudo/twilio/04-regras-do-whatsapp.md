---
titulo: "As regras do WhatsApp"
resumo: "Decidir quando é permitido escrever livremente, quando usar modelo aprovado e o que a empresa precisa antes de enviar."
nivel: intermediario
tipo: aula
duracaoMin: 75
objetivos:
  - "Aplicar a janela de 24 horas para decidir entre texto livre e modelo"
  - "Classificar um modelo como utilidade, autenticação ou marketing"
  - "Escrever um modelo com boa chance de aprovação"
  - "Listar o que precisa existir antes da primeira mensagem: consentimento, finalidade e saída"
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
    descricao: "Explica a mudança de outubro de 2026, quando as respostas dentro da janela passaram a ter custo. Confira os valores citados na página oficial de preços."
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
    enunciado: "Carla escreveu para a empresa na segunda às 10h e de novo às 16h. Até quando a empresa pode responder com texto livre?"
    opcoes:
      - texto: "Segunda, às 23h59."
        explicacao: "A janela não acompanha o dia do calendário. Ela é contada em horas."
      - texto: "Terça, às 10h."
        explicacao: "Esse seria o fim se ela não tivesse escrito de novo. Cada mensagem recebida reinicia a contagem."
      - texto: "Terça, às 16h."
        correta: true
        explicacao: "São 24 horas a partir da **última** mensagem que a pessoa enviou."
      - texto: "Sem limite, porque ela iniciou a conversa."
        explicacao: "Quem inicia a conversa abre a janela, mas ela fecha. Depois disso, só com modelo aprovado."
  - tipo: quiz
    enunciado: "Como a Meta tende a classificar o modelo \"Sua solicitação {{1}} foi aprovada. Aproveite e conheça os nossos novos serviços.\"?"
    opcoes:
      - texto: "Marketing, porque há conteúdo promocional junto do aviso"
        correta: true
        explicacao: "A mistura leva o modelo inteiro para marketing. Separe: um modelo só com o aviso e, se fizer sentido, outro com a divulgação."
      - texto: "Utilidade, porque começa com um aviso sobre a solicitação"
        explicacao: "A primeira frase, sozinha, seria utilidade. A segunda é divulgação e muda a categoria do conjunto."
      - texto: "Serviço, porque a pessoa já tem relação com a empresa"
        explicacao: "Mensagem de serviço é a resposta em texto livre, dentro da janela. Modelos têm as categorias utilidade, autenticação e marketing."
  - tipo: pratico
    enunciado: |
      Escreva o modelo que avisa que uma solicitação mudou de status. Ele precisa informar o número, o título e o novo status, e dizer como parar de receber avisos.

      Preencha também uma ficha: categoria pretendida, valor de exemplo de cada variável e em que momento a pessoa autorizou o contato. Está pronto quando o texto passar por esta lista: nenhuma variável no começo ou no fim, nenhuma ao lado de outra, numeração em sequência, sem divulgação e sem quebra de linha.
    solucao: |
      Uma versão possível:

      ```text
      Atualização da solicitação {{1}}, "{{2}}": o status agora é {{3}}. Para não receber mais estes avisos, responda PARAR.
      ```

      | Item | Valor |
      |---|---|
      | Categoria | Utilidade |
      | `{{1}}` | 12 |
      | `{{2}}` | Compra de monitores |
      | `{{3}}` | Aprovada |
      | Autorização | caixa marcada no formulário de abertura, com data registrada |

      O texto começa e termina com palavras fixas, e entre as variáveis há sempre alguma palavra ou pontuação. A categoria é um pedido seu: quem decide é a Meta.

      Prometer que `PARAR` funciona obriga a tratar essa resposta no webhook. Se o seu sistema não faz isso, a frase é falsa.
---

No sandbox, o seu programa mandou um aviso e tudo funcionou. Em produção, a mesma chamada devolve o erro 63016, e o texto que você escreveu com tanto cuidado não sai. O WhatsApp não é um canal aberto como o e-mail: a Meta define quando uma empresa pode escrever, com qual texto e a que preço. Conhecer as regras antes evita refazer o sistema depois.

## Antes de tudo: a pessoa autorizou?

O WhatsApp exige que a empresa tenha o **consentimento** de quem vai receber (*opt-in*). Ter o telefone no cadastro não é autorização. No Brasil, a LGPD, lei de proteção de dados, também pede uma finalidade clara para usar um dado pessoal.

Na prática, registre três coisas:

1. **Quando e onde** a pessoa autorizou, por exemplo uma caixa marcada no formulário;
2. **Para quê**: avisos sobre solicitações não autorizam divulgação;
3. **Como sair**, com um caminho que funcione de verdade.

Quem recebe sem ter pedido bloqueia ou denuncia. A Meta acompanha isso, e muitos bloqueios suspendem modelos e reduzem o alcance do número. Qual base legal a empresa usa e onde ela guarda os registros é assunto para confirmar com o mentor.

## A janela de 24 horas

Quando a pessoa escreve para a empresa, abre-se uma **janela de atendimento** (*customer service window*). Ela dura 24 horas e recomeça a cada nova mensagem **da pessoa**. As mensagens da empresa não a renovam.

| Situação | O que pode enviar |
|---|---|
| Dentro da janela | texto livre, imagens, documentos ou modelo |
| Fora da janela | somente modelo aprovado |

A pergunta que decide é sempre a mesma: **quando foi a última mensagem que essa pessoa mandou?** Por isso o sistema precisa guardar a data de cada mensagem recebida:

```js
const VINTE_E_QUATRO_HORAS = 24 * 60 * 60 * 1000;

// ultimaRecebida: Date da última mensagem que a pessoa enviou, ou null
export function janelaAberta(ultimaRecebida, agora = new Date()) {
  if (!ultimaRecebida) return false;
  return agora - ultimaRecebida < VINTE_E_QUATRO_HORAS;
}
```

O aviso "sua solicitação foi aprovada" quase sempre sai fora da janela, porque a pessoa abriu o pedido por um formulário, e não pelo WhatsApp. Planeje o modelo desde o começo.

## Modelos: texto combinado antes

Um **modelo** (*template*) é um texto aprovado pela Meta, com lacunas numeradas:

```text
Atualização da solicitação {{1}}: o status agora é {{2}}. Responda esta mensagem se tiver dúvidas.
```

O caminho é criar o modelo no console da Twilio, enviá-lo para aprovação e receber um identificador que começa com `HX`. A resposta costuma sair em minutos. Se cair em revisão humana, pode levar até 48 horas.

Cada modelo tem uma **categoria**:

- **Utilidade** (*utility*): aviso ligado a algo que a pessoa pediu, como a mudança de status de uma solicitação.
- **Autenticação** (*authentication*): código de acesso de uso único. O texto é definido pela Meta.
- **Marketing**: promoção, novidade, convite e tudo o que não couber nas outras duas.

Você pede uma categoria, e a Meta decide. Misturar um aviso com uma oferta leva tudo para marketing, que costuma custar mais e sofre limites de frequência.

## O que derruba um modelo

- variável no começo ou no fim do texto;
- duas variáveis seguidas, sem palavra entre elas;
- numeração com salto, como `{{1}}` e `{{3}}`;
- texto genérico demais, como "Olá, {{1}}, confira": ninguém sabe para que serve;
- idioma ou categoria que não combina com o conteúdo.

Pense em quem aprova: com as lacunas vazias, o texto ainda precisa deixar claro o motivo do contato. Um modelo aprovado também pode ser pausado depois, se muita gente bloquear.

## Como a cobrança funciona

São duas parcelas por mensagem:

1. a **taxa da Twilio**, sobre mensagens enviadas e recebidas;
2. a **taxa da Meta**, que varia pela categoria e pelo país de quem recebe.

A regra da segunda parcela muda com frequência. Por muito tempo, as respostas dentro da janela não pagavam a taxa da Meta. Desde outubro de 2026, a página de preços da Twilio informa que a Meta também cobra por mensagens de serviço e por modelos de utilidade dentro da janela. Alguns textos da própria documentação ainda descrevem a regra anterior.

Por isso, esta aula não traz valores. Consulte a [página de preços](https://www.twilio.com/en-us/whatsapp/pricing) no dia em que for estimar e anote a data da consulta.

Uma consequência de projeto: três balões curtos são três mensagens. Junte a informação em um só.

## O que a empresa precisa ter

Sair do sandbox não é só trocar um número no `.env`. São necessários uma conta empresarial na Meta, um número registrado como remetente, um nome de exibição e o aceite das políticas comerciais. Esse cadastro é da empresa e leva tempo. Pergunte ao mentor se ele já existe e quem é o responsável.

## Erros comuns

**63016, fora da janela.** O envio usou `body` depois das 24 horas. Troque por `contentSid` com um modelo aprovado. Repetir o texto do modelo em `body` não serve.

**Mandar um modelo só para reabrir a janela.** O modelo não a abre. Quem abre é a resposta da pessoa.

**Testar no sandbox e considerar pronto.** Lá os modelos já vêm aprovados, e o `join` acabou de abrir a janela. O teste esconde justamente estas regras.

**Ignorar o pedido de saída.** Se a pessoa respondeu para parar, marque isso no banco e não envie mais.

## O que levar daqui

- Sem consentimento registrado, não se envia.
- A janela dura 24 horas desde a última mensagem da pessoa.
- Fora dela, só modelo aprovado, com `contentSid`.
- Aviso e divulgação vão em modelos separados.
- Preço muda: consulte a página oficial e anote a data.
