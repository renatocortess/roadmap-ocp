---
titulo: Desenho de fluxos de conversa
resumo: Ler um fluxo de conversa, achar os pontos sem saída e reconhecer falas que ajudam a pessoa a dar o próximo passo.
nivel: intermediario
tipo: aula
duracaoMin: 60
objetivos:
  - Explicar por que o diálogo de exemplo vem antes do fluxo
  - Prever o caminho de uma conversa em um fluxo desenhado
  - Diferenciar a reação a silêncio, a mensagem não entendida e a erro do sistema
  - Reconhecer uma fala curta, clara e com próximo passo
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
    descricao: "Opcional: compara três ferramentas para desenhar fluxogramas de conversa. Bom para ver como um fluxo é representado na prática."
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
  - titulo: Excalidraw
    url: https://excalidraw.com/
    descricao: Quadro de desenho no navegador, sem cadastro. Desenhe o fluxo da aula com caixas e setas e procure pontos sem saída. Use só exemplos inventados, e não dados do trabalho.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Por que escrever o diálogo de exemplo antes de desenhar o fluxo?"
    opcoes:
      - texto: "Porque as ferramentas de bot transformam o diálogo em fluxo sozinhas."
        explicacao: "Não conte com isso. O ganho está no que o diálogo revela para quem desenha."
      - texto: "Porque lido em voz alta ele mostra falas estranhas e perguntas repetidas."
        correta: true
        explicacao: "No diagrama, cada caixa parece boa sozinha. Na conversa encenada, aparece o que não soa natural, quando ainda é barato mudar."
      - texto: "Porque com o diálogo pronto o fluxo deixa de ser necessário."
        explicacao: "Os dois se completam. Um mostra uma conversa, e o outro mostra todas as decisões."
      - texto: "Porque o diálogo prevê tudo o que as pessoas podem escrever."
        explicacao: "Nenhum roteiro prevê tudo. O fluxo existe justamente para tratar o que saiu do previsto."
  - tipo: quiz
    enunciado: |
      Considere este trecho de fluxo:

      ```text
      [1] Perguntar o número da solicitação
      [2] Entendeu a resposta?
            sim             -> vai para [3]
            não, 1ª vez     -> pergunta com exemplo e volta para [2]
            não, 2ª vez     -> vai para [4]
      [3] Consultar e dizer o status. FIM
      [4] Oferecer atendente. FIM
      ```

      A pessoa responde "não sei" e, depois do exemplo, "é o da semana passada". Nenhuma das duas é entendida. O que o bot faz em seguida?
    opcoes:
      - texto: "Repete a primeira pergunta, porque ainda falta o número."
        explicacao: "O fluxo limita as tentativas. Siga as setas contando quantas vezes ele não entendeu."
      - texto: "Pergunta outra vez com exemplo."
        explicacao: "Isso já aconteceu, depois do \"não sei\"."
      - texto: "Consulta o sistema com a última resposta."
        explicacao: "A consulta só acontece quando a resposta foi entendida."
      - texto: "Oferece um atendente."
        correta: true
        explicacao: "\"não sei\" foi a primeira falha, e \"é o da semana passada\" foi a segunda. O caminho da segunda vez leva ao passo 4."
  - tipo: quiz
    enunciado: "A pessoa escreve algo que o bot não entendeu, pela primeira vez. Qual é a melhor fala?"
    opcoes:
      - texto: "\"Não entendi. Você quer abrir uma solicitação ou consultar uma que já existe?\""
        correta: true
        explicacao: "Assume a falha e oferece dois caminhos concretos, fáceis de responder."
      - texto: "\"Entrada inválida. Tente novamente.\""
        explicacao: "Culpa a pessoa e não diz o que se espera dela."
      - texto: "\"Não entendi. Vou transferir você para um atendente.\""
        explicacao: "Desiste cedo demais. Uma pergunta mais clara resolve muitos casos."
      - texto: "\"Desculpe! Ainda estou em treinamento e aprendendo a entender tudo o que as pessoas escrevem. Pode repetir?\""
        explicacao: "Fala muito e ajuda pouco. Repetir a mesma frase tende a dar o mesmo resultado."
  - tipo: quiz
    enunciado: "A pessoa informou o número certo, mas o sistema de consulta não respondeu. Qual reação combina com essa situação?"
    opcoes:
      - texto: "Pedir que ela escreva o número de outro jeito."
        explicacao: "O que ela escreveu estava certo. Reformular não faz o sistema voltar."
      - texto: "Encerrar a conversa em silêncio, para não incomodar."
        explicacao: "Sem resposta, parece que o bot travou, e a pessoa não sabe o que fazer."
      - texto: "Assumir a falha e oferecer outro caminho."
        correta: true
        explicacao: "O problema está do lado do bot. A pessoa precisa saber disso e ter uma alternativa, como tentar mais tarde ou falar com alguém."
      - texto: "Dizer que a solicitação não foi encontrada."
        explicacao: "Isso seria falso. O sistema não disse que ela não existe, ele não disse nada."
  - tipo: quiz
    enunciado: "Qual destas falas pede o número da solicitação da melhor forma?"
    opcoes:
      - texto: "\"Para dar continuidade ao atendimento, solicitamos informar o identificador numérico do registro.\""
        explicacao: "Usa palavras que ninguém fala. A pessoa precisa traduzir a pergunta antes de responder."
      - texto: "\"Número, área e data da solicitação?\""
        explicacao: "São três perguntas em uma. Em geral, a pessoa responde só a primeira ou a última."
      - texto: "\"Digite o número. Sem ele não consigo ajudar.\""
        explicacao: "É curta, mas quem não tem o número fica sem saída."
      - texto: "\"Qual é o número da solicitação? Se não souber, escreva 'recentes'.\""
        correta: true
        explicacao: "Uma pergunta só, com palavras comuns e uma saída para quem não tem o dado."
  - tipo: quiz
    enunciado: "No teste Mágico de Oz, quem fazia o papel do bot precisou inventar uma resposta três vezes. O que isso indica?"
    opcoes:
      - texto: "Que o teste foi mal conduzido e deve ser descartado."
        explicacao: "Descobrir isso é o motivo de fazer o teste. O resultado é útil."
      - texto: "Que há três situações para as quais o fluxo não tem caminho."
        correta: true
        explicacao: "Cada improviso marca um buraco no desenho. É melhor encontrá-los com uma pessoa do que com o bot em uso."
      - texto: "Que o bot deveria improvisar respostas quando estiver pronto."
        explicacao: "O improviso mostrou uma falta no desenho. A correção é prever a situação."
      - texto: "Que a pessoa testada não entendeu as instruções."
        explicacao: "Quem usa o bot não recebe instruções. O fluxo é que precisa lidar com o que ela escreve."
---

O fluxo ficou ótimo no diagrama. Na primeira conversa, a pessoa respondeu "não sei", e o bot repetiu a mesma pergunta quatro vezes. Desenhar conversa é, em boa parte, decidir o que acontece quando a resposta não é a esperada.

Os diálogos desta aula são inventados, com um bot imaginário.

## Primeiro o diálogo, depois o fluxo

Antes de qualquer caixa, a conversa é escrita como um roteiro. Começa-se pelo **caminho feliz**, aquele em que tudo dá certo:

```text
Pessoa: a solicitação 2 já foi aprovada?
Bot:    Ainda não. "Comprar cadeiras" está em análise desde 03/03.
        Quer consultar outra?
Pessoa: não, obrigado
Bot:    Combinado. Até mais.
```

O guia de design de conversa do Google recomenda ler o roteiro em voz alta, com duas pessoas. A encenação revela o que a leitura silenciosa esconde: frase comprida, pergunta repetida, tom que ninguém usaria. Mudar uma linha de texto nessa hora custa segundos.

Depois vêm os desvios: a pessoa não sabe o número, muda de ideia, digita errado. São eles que dão trabalho e que separam um bot útil de um irritante.

## Do diálogo ao fluxo

O fluxo reúne as decisões que apareceram nos diálogos. Este é o de consulta de status:

```text
[1] Pessoa pergunta por uma solicitação
[2] Informou o número?
      sim             -> [5]
      não             -> [3]
[3] Perguntar o número ou oferecer as 3 mais recentes
[4] Entendeu a resposta?
      sim             -> [5]
      não, 1ª vez     -> pergunta de outro jeito, com exemplo, e volta para [4]
      não, 2ª vez     -> [6]
[5] Consultar o sistema
      encontrou       -> diz o status e o próximo passo. FIM
      não encontrou   -> avisa e sugere conferir o número. Volta para [3]
      falhou          -> assume a falha. Vai para [6]
[6] Oferecer atendente. FIM
```

Compare duas conversas que percorrem o mesmo desenho:

| Conversa | Caminho | Fim |
|---|---|---|
| "status da 2" | 1, 2, 5 | Status informado |
| "cadê meu pedido?", "não sei", "o azul" | 1, 2, 3, 4, 4, 6 | Atendente |

Na segunda, "não sei" é a primeira falha e "o azul" é a segunda. O limite tirou a pessoa de um ciclo que não ia terminar.

Duas perguntas revisam qualquer fluxo:

1. **Toda caixa tem saída?** Se a pessoa pode ficar presa em algum ponto, falta um caminho.
2. **Toda repetição tem limite?** Uma seta que volta precisa de uma contagem.

Olhe de novo o caso "não encontrou", no passo 5. Ele volta ao passo 3 sem contar tentativas. Quem digitar três números errados vai girar ali. É um buraco pequeno, e desse tipo há em quase todo desenho.

Quando duas intenções ficam em dúvida, uma pergunta de **esclarecimento** resolve: "Você quer abrir uma solicitação ou consultar uma que já existe?".

## Três falhas, três respostas

| Situação | Exemplo | Como reagir |
|---|---|---|
| Silêncio | A pessoa parou de responder | Lembrar uma vez, de forma curta, e encerrar |
| Não entendeu | "o de semana passada" | Perguntar de outro jeito, com opções |
| Erro do sistema | A consulta não respondeu | Assumir a falha e oferecer outro caminho |

Quando o bot não entende, a pergunta muda a cada tentativa. Na primeira, uma reformulação breve. Na segunda, mais apoio, com exemplo ou opções. Depois disso, uma saída. Repetir a mesma frase traz a mesma resposta.

Na falha do sistema, pedir que a pessoa reformule é um erro de diagnóstico. O problema não foi o que ela escreveu. E dizer "não encontrei" seria mentira, porque a consulta nem chegou a acontecer.

## Falas curtas, com um próximo passo

Compare a mesma mensagem antes e depois da revisão:

```text
ANTES
Olá! Seja muito bem-vindo ao nosso canal de atendimento automatizado de solicitações.
Para que eu possa dar continuidade ao seu atendimento, solicito que, por gentileza,
informe o número de identificação da sua solicitação, composto apenas por dígitos.

DEPOIS
Oi, sou o assistente de solicitações. Qual é o número da sua?
Se não souber, escreva "recentes".
```

A segunda versão diz que é um assistente, faz uma pergunta só e dá uma saída para quem não tem o número. Três critérios servem para qualquer fala:

- **Uma pergunta por mensagem.** Com duas, a pessoa responde uma.
- **O principal primeiro.** "Aprovada. A gestora respondeu em 05/03", e não o contrário.
- **Palavras de quem usa.** "Pedido" pode funcionar melhor que "requisição".

A fala também não promete o que não controla. "O time responde em até um dia útil" só pode ser dito se for verdade.

## Testar com uma pessoa no lugar do bot

No teste **Mágico de Oz**, alguém conversa por chat achando que fala com o bot. Do outro lado, uma pessoa responde seguindo **só** o fluxo desenhado. No final, conta-se que era um teste.

A regra importante é não ajudar. Toda vez que quem responde precisa improvisar, apareceu uma situação sem caminho. O teste não exige nenhum programa e encontra os buracos antes que o bot exista.

## Confusões comuns

**Fluxo em linha reta.** Se o desenho não tem desvios, só o caminho feliz foi pensado. Em cada caixa, cabe a pergunta: e se a resposta for "não sei"?

**Menu com dez opções.** A pessoa lê as primeiras e chuta. As mais usadas primeiro e texto livre para o resto funcionam melhor.

**Fingir ser gente.** Quando a pessoa percebe, perde a confiança em tudo o que foi dito.

**"Ela não respondeu, então não entendeu."** O silêncio tem outros motivos: alguém chamou, o ônibus chegou, a resposta já bastou.

## O que levar daqui

- O diálogo vem antes do fluxo e mostra o que o diagrama esconde.
- Cada caixa tem saída, e cada repetição tem limite.
- Silêncio, incompreensão e falha do sistema pedem respostas diferentes.
- Uma pergunta por mensagem, com o principal primeiro.
- Todo improviso em um teste marca um buraco no desenho.
