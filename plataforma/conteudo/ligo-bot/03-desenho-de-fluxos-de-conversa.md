---
titulo: Desenho de fluxos de conversa
resumo: Desenhar o caminho feliz, as perguntas de esclarecimento e as saídas, com falas curtas que as pessoas entendem.
nivel: intermediario
tipo: aula
duracaoMin: 100
objetivos:
  - Escrever o diálogo de exemplo antes de desenhar o fluxo
  - Desenhar um fluxo com caminho feliz, esclarecimento e saídas
  - Tratar silêncio, mensagem não entendida e erro do sistema de formas diferentes
  - Reescrever falas longas em mensagens curtas com um próximo passo claro
videos:
  - youtubeId: "soArawPzBGE"
    titulo: "Do macro ao micro: fluxos e testes conversacionais"
    canal: "Bots Brasil"
    idioma: pt
    duracaoSeg: 1974
    descricao: "Palestra que vai do fluxograma à estrutura da conversa e apresenta o teste Mágico de Oz, em que uma pessoa faz o papel do bot."
  - youtubeId: "3RQDW2ZgvvA"
    titulo: "Ferramentas de design conversacional: desenho de fluxogramas (chatbots ou voicebots)"
    canal: "Interfaces Conversacionais"
    idioma: pt
    duracaoSeg: 391
    descricao: "Compara três ferramentas para desenhar fluxogramas de conversa. Útil para escolher uma antes do exercício."
referencias:
  - titulo: Erros em conversas
    url: https://developers.google.com/assistant/conversation-design/errors?hl=pt-br
    descricao: Como reagir a silêncio, mensagem não entendida e falha do sistema. O produto original foi descontinuado, mas o guia de design segue publicado.
    tipo: documentacao
  - titulo: Escrever diálogos de exemplo
    url: https://developers.google.com/assistant/conversation-design/write-sample-dialogs?hl=pt-br
    descricao: Por que escrever e ler em voz alta antes de montar o fluxo.
    tipo: documentacao
  - titulo: Boas práticas para criar tópicos
    url: https://learn.microsoft.com/pt-br/microsoft-copilot-studio/guidance/topic-authoring-best-practices
    descricao: Tópicos curtos, desambiguação e uso de entidades para reduzir a quantidade de fluxos.
    tipo: documentacao
  - titulo: Fluxogramas em Mermaid
    url: https://mermaid.js.org/syntax/flowchart.html
    descricao: Sintaxe usada no diagrama da aula. Em inglês.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "A pessoa responde algo que o bot não entendeu, pela primeira vez. Qual é a melhor fala?"
    opcoes:
      - texto: "\"Entrada inválida. Tente novamente.\""
        explicacao: "Culpa a pessoa e não diz o que se espera dela."
      - texto: "\"Não entendi. Vou transferir você para um atendente.\""
        explicacao: "Desiste cedo demais. Uma pergunta mais clara resolve muitos casos."
      - texto: "\"Não entendi. Você quer abrir uma solicitação ou consultar uma que já existe?\""
        correta: true
        explicacao: "Assume a falha e oferece dois caminhos concretos, fáceis de responder."
      - texto: "\"Desculpe! Sou um assistente em treinamento e ainda estou aprendendo a entender tudo o que as pessoas escrevem. Pode repetir?\""
        explicacao: "Fala muito e ajuda pouco. Repetir a mesma frase tende a dar o mesmo resultado."
  - tipo: quiz
    enunciado: "Por que escrever o diálogo de exemplo antes do fluxograma?"
    opcoes:
      - texto: "Porque lendo em voz alta você percebe falas estranhas antes de montar a estrutura."
        correta: true
        explicacao: "No diagrama, cada caixa parece boa sozinha. No diálogo, aparecem as repetições e perguntas fora de hora."
      - texto: "Porque as ferramentas de bot importam o diálogo e geram o fluxo completo."
        explicacao: "Não conte com isso. O valor do diálogo está em testar a conversa cedo."
      - texto: "Porque o fluxograma deixa de ser necessário."
        explicacao: "Os dois se completam. O diálogo mostra uma conversa, e o fluxo mostra todas as decisões."
  - tipo: pratico
    enunciado: |
      Desenhe o fluxo **Abrir solicitação**, que grava `titulo`, `solicitante` e `area`.

      1. Escreva dois diálogos: um em que tudo dá certo e outro em que a pessoa informa uma área que não existe.
      2. Desenhe o fluxo no Mermaid, no draw.io ou no papel.
      3. Leia os diálogos em voz alta com um colega, um de cada lado.

      Está pronto quando o fluxo tiver confirmação antes de gravar, limite de tentativas e nenhuma caixa sem saída.
    solucao: |
      Diálogo com área inexistente:

      ```text
      Pessoa: preciso de duas cadeiras
      Bot:    Certo, "Duas cadeiras". Para qual área: Operações, Financeiro ou TI?
      Pessoa: recepção
      Bot:    Não encontrei a área "recepção". Escolha entre Operações, Financeiro e TI.
      Pessoa: operações
      Bot:    Abrir a solicitação "Duas cadeiras" para Operações?
      Pessoa: sim
      Bot:    Pronto. Sua solicitação é a número 3.
      ```

      ```text
      flowchart TD
          A[Pessoa quer abrir solicitação] --> B{Informou o item?}
          B -- Não --> C[Perguntar o que precisa] --> D
          B -- Sim --> D{Área válida?}
          D -- Não, até 2 vezes --> E[Mostrar as áreas] --> D
          D -- Não, 3ª vez --> H[Oferecer atendente]
          D -- Sim --> F{Confirma?}
          F -- Não --> G[Perguntar o que mudar] --> B
          F -- Sim --> I[Gravar] --> J{Gravou?}
          J -- Sim --> K[Informar o número]
          J -- Não --> H
      ```

      Confira três pontos: a pessoa consegue corrigir antes de gravar, a repetição tem fim e a falha na gravação tem um caminho. O solicitante vem do login, então não aparece como pergunta.
---

O fluxo ficou ótimo no diagrama. Na primeira conversa real, a pessoa respondeu "não sei" e o bot repetiu a mesma pergunta quatro vezes. Desenhar conversa é, em boa parte, decidir o que acontece quando a resposta não é a esperada.

## Comece pelo diálogo

Antes de qualquer caixa, escreva a conversa como um roteiro. Comece pelo **caminho feliz**, aquele em que tudo dá certo:

```text
Pessoa: a solicitação 2 já foi aprovada?
Bot:    Ainda não. "Comprar cadeiras" está em análise desde 03/03.
        Quer consultar outra?
Pessoa: não, obrigado
Bot:    Combinado. Até mais.
```

Leia em voz alta com um colega, um fazendo a pessoa e o outro, o bot. O guia de design de conversa do Google recomenda essa encenação porque ela revela o que a leitura silenciosa esconde: frase comprida, pergunta repetida, tom que ninguém usaria.

Depois escreva mais dois ou três diálogos com desvios: a pessoa não sabe o número, muda de ideia, digita errado.

## Do diálogo ao fluxo

O fluxo reúne as decisões que apareceram nos diálogos. Este usa Mermaid, uma sintaxe de texto que o GitHub transforma em diagrama. Para ver o desenho, cole o conteúdo em um arquivo `.md` dentro de um bloco com a linguagem `mermaid`:

```text
flowchart TD
    A[Pessoa pergunta por uma solicitação] --> B{Informou o número?}
    B -- Sim --> C[Consultar a API]
    B -- Não --> D[Perguntar o número ou oferecer as 3 mais recentes]
    D --> E{Entendeu a resposta?}
    E -- Sim --> C
    E -- Não, 1ª vez --> F[Perguntar de outro jeito, com exemplo]
    F --> E
    E -- Não, 2ª vez --> G[Oferecer atendente]
    C --> H{Resultado}
    H -- Encontrou --> I[Dizer o status e o próximo passo]
    H -- Não encontrou --> J[Avisar e sugerir conferir o número]
    H -- Falhou --> K[Pedir desculpa e oferecer alternativa]
```

Revise com uma regra: **toda caixa precisa de uma saída**. Se a pessoa pode ficar presa em algum ponto, falta um caminho.

Prefira fluxos curtos, um por objetivo. Quando duas intenções ficam em dúvida, uma pergunta de **esclarecimento** resolve: "Você quer abrir uma solicitação ou consultar uma que já existe?".

## Três falhas, três respostas

| Situação | Exemplo | Como reagir |
|---|---|---|
| Silêncio | A pessoa parou de responder | Lembrar uma vez, de forma curta, e encerrar |
| Não entendeu | "o de semana passada" | Perguntar de outro jeito, com opções |
| Erro do sistema | A API não respondeu | Assumir a falha e oferecer outro caminho |

Quando o bot não entende, mude a pergunta a cada tentativa. Na primeira, reformule de forma breve. Na segunda, dê mais apoio, com exemplo ou opções. Depois disso, ofereça uma saída. Repetir a mesma frase traz a mesma resposta.

Na falha do sistema, não peça que a pessoa reformule. O problema não foi o que ela escreveu.

## Falas curtas, com um próximo passo

Antes:

```text
Olá! Seja muito bem-vindo ao nosso canal de atendimento automatizado de solicitações.
Para que eu possa dar continuidade ao seu atendimento, solicito que, por gentileza,
informe o número de identificação da sua solicitação, composto apenas por dígitos.
```

Depois:

```text
Oi, sou o assistente de solicitações. Qual é o número da sua?
Se não souber, escreva "recentes".
```

A segunda versão diz que é um assistente, faz uma pergunta só e dá uma saída para quem não tem o número. Três critérios para revisar qualquer fala:

- **Uma pergunta por mensagem.** Com duas, a pessoa responde uma.
- **O principal primeiro.** "Aprovada. A gestora respondeu em 05/03", e não o contrário.
- **Palavras de quem usa.** "Pedido" pode funcionar melhor que "requisição".

Não prometa o que não controla. "Alguém vai responder logo" gera cobrança. "O time responde em até um dia útil" só pode ser dito se for verdade.

## Teste antes de construir

Faça o **Mágico de Oz**: uma pessoa conversa por chat achando que fala com o bot, e você responde seguindo só o fluxo desenhado. Conte depois que era um teste. Toda vez que você precisar improvisar, encontrou um buraco no desenho.

## Erros comuns

**Desenhar só o caminho feliz.** O sintoma é o fluxo ser uma linha reta. Pergunte em cada caixa: e se a resposta for "não sei"?

**Repetição sem fim.** Aparece como a mesma mensagem três vezes seguidas na conversa. Conte as tentativas e ofereça uma saída.

**Menu com dez opções.** A pessoa lê as primeiras e chuta. Mostre as mais usadas e aceite texto livre.

**Fingir ser gente.** Quando a pessoa percebe, perde a confiança. Diga que é um assistente.

## O que levar daqui

- Escreva e leia o diálogo antes de desenhar o fluxo.
- Cada caixa tem saída, e cada repetição tem limite.
- Silêncio, incompreensão e falha do sistema pedem respostas diferentes.
- Uma pergunta por mensagem, com o principal primeiro.
- Teste com uma pessoa fazendo o papel do bot.
