---
titulo: "Estudo de caso: o bot que repetia a pergunta"
resumo: Analisar um fluxo já mapeado, corrigido e medido, com as decisões, as alternativas descartadas e o que deu errado.
nivel: avancado
tipo: projeto
duracaoMin: 75
objetivos:
  - Reconhecer em um mapa de fluxo os pontos em que a pessoa fica presa
  - Diferenciar um problema sustentado por evidência de uma opinião
  - Explicar cada decisão do caso pela alternativa que foi descartada
  - Prever o caminho de uma conversa no fluxo corrigido
  - Escolher a leitura correta das métricas de antes e depois
referencias:
  - titulo: Erros em conversas
    url: https://developers.google.com/assistant/conversation-design/errors?hl=pt-br
    descricao: Como reagir quando o bot não entende ou o sistema falha, os dois pontos centrais deste caso.
    tipo: documentacao
  - titulo: Estratégia de análise para agentes
    url: https://learn.microsoft.com/pt-br/microsoft-copilot-studio/guidance/analytics
    descricao: Definições das métricas usadas para comparar antes e depois.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Na primeira reunião do caso, surgiram quatro frases sobre o problema. Qual delas está sustentada por evidência?"
    opcoes:
      - texto: "\"O bot é ruim, todo mundo reclama dele.\""
        explicacao: "Quantas pessoas, e reclamam do quê? Não há nada para conferir."
      - texto: "\"As pessoas não gostam de falar com robô.\""
        explicacao: "É uma opinião sobre as pessoas. Nenhuma conversa foi citada."
      - texto: "\"Em 6 de 10 conversas lidas, a pessoa não sabia o número e desistiu.\""
        correta: true
        explicacao: "Diz quantas conversas, de um total de quantas, e o que aconteceu nelas. Outra pessoa pode ler as mesmas dez e conferir."
      - texto: "\"O bot deve estar com um modelo de linguagem antigo.\""
        explicacao: "É uma suposição sobre a causa. O mapa do caso aponta para outro lugar."
  - tipo: quiz
    enunciado: "No fluxo antigo, a pessoa respondia \"não sei\" à pergunta do número. Por que ela ficava presa?"
    opcoes:
      - texto: "Porque a volta ao passo 3 não tinha limite nem outra saída."
        correta: true
        explicacao: "Sem número, a única seta era repetir a pergunta. Quem não tinha o dado só saía desistindo."
      - texto: "Porque a API demorava para responder."
        explicacao: "A API só é chamada no passo 4, e essa conversa não chega lá."
      - texto: "Porque o bot reconhecia a intenção errada."
        explicacao: "A intenção estava certa: a pessoa queria consultar uma solicitação."
      - texto: "Porque a transferência para o atendente falhava."
        explicacao: "Procure o atendente no fluxo antigo antes de concluir isso."
  - tipo: quiz
    enunciado: "No fluxo novo, a pessoa começa com \"a 4 já foi aprovada?\", e a solicitação 4 existe. Qual é o caminho?"
    opcoes:
      - texto: "1, 2, 3, 4, 5"
        explicacao: "Esse caminho pede um dado que a pessoa já deu."
      - texto: "1, 2, 6"
        explicacao: "O atendente aparece depois de falhas. Aqui nenhuma aconteceu."
      - texto: "1, 2, 4, 5"
        explicacao: "O passo 4 avalia a resposta a uma pergunta, e o bot ainda não perguntou nada."
      - texto: "1, 2, 5"
        correta: true
        explicacao: "O número é uma entidade e veio na primeira mensagem. O passo 2 percebe isso e vai direto à consulta."
  - tipo: quiz
    enunciado: "Ainda no fluxo novo, o bot pede o número. A pessoa digita 98 e, depois do aviso, 99. Nenhuma das duas solicitações existe. O que acontece?"
    opcoes:
      - texto: "O bot continua pedindo o número até ela acertar."
        explicacao: "Era o defeito do fluxo antigo. Veja o que o passo 5 faz quando não encontra."
      - texto: "O bot oferece um atendente, porque foram duas falhas."
        correta: true
        explicacao: "No passo 5, \"não encontrou\" conta como falha. A segunda leva ao passo 6."
      - texto: "O bot assume que o sistema está fora do ar."
        explicacao: "O sistema respondeu nas duas vezes. Ele informou que não achou."
      - texto: "O bot mostra as três mais recentes sem ela pedir."
        explicacao: "A lista só aparece quando a pessoa escreve algo como \"recentes\"."
  - tipo: quiz
    enunciado: "Por que o bot usa o login para listar as solicitações, em vez de perguntar o nome da pessoa?"
    opcoes:
      - texto: "Porque nomes com acento atrapalham a busca na API."
        explicacao: "Isso se resolve no código. O motivo do caso é mais sério."
      - texto: "Porque o login é mais curto de digitar."
        explicacao: "A pessoa não digita o login na conversa. Ele já vem do ambiente em que ela entrou."
      - texto: "Porque o bot não consegue reconhecer nomes em uma mensagem."
        explicacao: "Um nome pode ser reconhecido como entidade. A questão é se dá para confiar nele."
      - texto: "Porque qualquer um poderia escrever o nome de outra pessoa e ver os pedidos dela."
        correta: true
        explicacao: "O que se escreve no chat não prova identidade. A API filtra pelo usuário autenticado."
  - tipo: quiz
    enunciado: "Na primeira semana, quem não tinha nenhuma solicitação e escrevia \"recentes\" lia \"Não consegui consultar agora\". O registro não mostrava falha alguma. Qual era o defeito?"
    opcoes:
      - texto: "O tempo limite da chamada estava curto demais."
        explicacao: "Tempo esgotado deixaria um erro no registro, e não havia nenhum."
      - texto: "O bot não reconhecia a palavra \"recentes\"."
        explicacao: "Se não reconhecesse, ele perguntaria de outro jeito. Aqui ele chegou a consultar."
      - texto: "O bot tratava a lista vazia como se fosse uma falha."
        correta: true
        explicacao: "A consulta funcionou e devolveu zero itens. O certo é dizer que não há solicitações e oferecer o próximo passo."
      - texto: "A API negava o acesso por falta de permissão."
        explicacao: "Uma negação viria com código 401 ou 403 e ficaria no registro."
  - tipo: quiz
    enunciado: "\"as últimas\", \"não lembro\" e \"quero ver todas\" apareceram 14 vezes na lista de mensagens não entendidas. Por que a correção foi acrescentar frases, e não criar outro fluxo?"
    opcoes:
      - texto: "Porque são outros jeitos de pedir algo que o bot já fazia."
        correta: true
        explicacao: "A pessoa quer a lista das recentes. O fluxo existe, e só faltava reconhecer o pedido escrito de outro modo."
      - texto: "Porque são assuntos que o bot não cobre."
        explicacao: "Compare o que essas pessoas querem com o que a palavra \"recentes\" já entrega."
      - texto: "Porque são mensagens sem sentido, que só pedem uma resposta educada."
        explicacao: "O sentido é claro para quem lê. Quem não entendeu foi o bot."
      - texto: "Porque um fluxo novo deixaria as respostas mais lentas."
        explicacao: "A velocidade não entrou na decisão. Pense na intenção por trás das mensagens."
  - tipo: quiz
    enunciado: "Nos primeiros dias, quem atendia recebia só \"Transferido pelo bot. Assunto: status\" e perguntava tudo de novo. Qual resumo resolve isso?"
    opcoes:
      - texto: "\"Cliente transferido às 10h14, depois de 3 minutos com o bot.\""
        explicacao: "São dados corretos sobre a conversa, mas nada sobre o que a pessoa precisa."
      - texto: "\"Quer o status de um pedido de monitor. Não sabe o número. Digitou 98 e 99, que não existem.\""
        correta: true
        explicacao: "Traz o pedido, o dado que falta e o que já foi tentado. Quem atende começa pela busca, e não pelas perguntas."
      - texto: "\"O bot não conseguiu ajudar. Favor assumir com prioridade.\""
        explicacao: "Avisa que houve um problema sem dizer qual."
      - texto: "\"Segue a conversa completa, com 11 mensagens, para leitura.\""
        explicacao: "A conversa deve ficar acessível, mas ler tudo antes de responder leva tempo, com a pessoa esperando."
  - tipo: quiz
    enunciado: "As transferências subiram de 12% para 15% depois da mudança. Qual leitura combina com o restante dos números?"
    opcoes:
      - texto: "A mudança falhou, porque o bot depende mais de pessoas."
        explicacao: "Uma métrica sozinha engana. Veja o que aconteceu com as outras duas."
      - texto: "O bot passou a entender menos mensagens."
        explicacao: "Se fosse isso, a resolução teria caído, e ela subiu."
      - texto: "O aumento é erro de conta, porque a resolução também subiu."
        explicacao: "As duas podem subir juntas, desde que a terceira caia. As três somam 100%."
      - texto: "Parte de quem antes desistia agora chega a um atendente."
        correta: true
        explicacao: "O abandono caiu de 40% para 20%. O limite de tentativas criou uma saída que não existia."
  - tipo: quiz
    enunciado: "Qual conclusão os números do caso permitem?"
    opcoes:
      - texto: "O bot resolve 65% de todas as conversas da empresa."
        explicacao: "A conta usa só as sessões engajadas de um assunto. Confira o que entrou no total."
      - texto: "Nesse assunto, o abandono caiu pela metade e a resolução subiu 17 pontos."
        correta: true
        explicacao: "De 40% para 20% e de 48% para 65%, com o assunto e o denominador iguais nos dois períodos."
      - texto: "Está provado que a palavra \"recentes\" foi a única causa da melhora."
        explicacao: "O fluxo ganhou também limite, atendente e aviso de falha. Os números não separam o efeito de cada um."
      - texto: "Qualquer bot que ofereça uma lista terá o mesmo ganho."
        explicacao: "O resultado vale para este fluxo e estas pessoas. Em outro bot, o problema pode ser outro."
---

Uma pessoa pergunta pela própria solicitação. O bot pede o número. Ela não sabe. O bot pede de novo, igual, até ela fechar a janela. Este caso acompanha a equipe que encontrou esse defeito, corrigiu o fluxo e mediu o resultado.

Tudo aqui é **fictício**: a empresa, o bot, as conversas e os números. O caso não descreve o Ligo bot. Ele mostra um jeito de analisar qualquer bot.

## O cenário

O bot atende no chat interno da empresa e responde sobre solicitações. "Consultar status" é o assunto mais usado e também o que mais recebe reclamação. O pedido da gestora veio em uma frase: "descubram por que as pessoas desistem e corrijam, sem refazer o bot".

A equipe percorreu o fluxo, provocou desvios de propósito e desenhou o que viu:

```text
[1] Pessoa pergunta por uma solicitação
[2] Perguntar: "Qual é o número da solicitação?"
[3] A resposta é um número?
      sim           -> [4]
      não           -> repete a pergunta e volta para [3]
[4] Consultar a API
      encontrou     -> diz o status. FIM
      não encontrou -> "Não encontrei." FIM
      falhou        -> ???
```

As interrogações são parte do mapa. Ninguém sabia o que acontecia quando a consulta falhava, e o desenho deixou a dúvida visível em vez de escondê-la. A tabela de passos mostrou a mesma coisa de outro ângulo:

| Passo | O que o bot diz | Dado coletado | Se falhar |
|---|---|---|---|
| 2 e 3 | "Qual é o número da solicitação?" | Número | Repete a mesma pergunta, sem limite |
| 4 | O status, ou "Não encontrei." | Nenhum | Sem resposta definida |

## A evidência

Um mapa mostra onde o problema **pode** estar. Para saber se ele acontece, a equipe leu 10 conversas do assunto, sorteadas e sem dados pessoais. O resultado coube em uma frase:

> Em 6 de 10 conversas lidas, a pessoa não sabia o número da solicitação, e o bot repetiu a pergunta até ela desistir.

Dez conversas são poucas para uma taxa, mas já apontam uma causa provável. Os números do assunto inteiro, em quatro semanas, mostraram o tamanho: de 200 sessões engajadas, 80 foram abandonadas.

## A solução

```text
[1] Pessoa pergunta por uma solicitação
[2] Informou o número?
      sim           -> [5]
      não           -> [3]
[3] "Qual é o número dela? Se não souber, escreva 'recentes'."
[4] Entendeu a resposta?
      número        -> [5]
      "recentes"    -> lista até 3 da própria pessoa e volta para [4]
                       (se não houver nenhuma, avisa e oferece abrir uma. FIM)
      não, 1ª falha -> pergunta de outro jeito, com exemplo, e volta para [4]
      não, 2ª falha -> [6]
[5] Consultar a API
      encontrou     -> diz o status e o próximo passo. FIM
      não encontrou -> conta como falha. Na 1ª, avisa e volta para [4]. Na 2ª, [6]
      falhou        -> assume a falha. Vai para [6]
[6] Oferecer atendente, com o resumo da conversa. FIM
```

A mesma situação, antes e depois:

```text
ANTES
Pessoa: minha solicitação já saiu?
Bot:    Qual é o número da solicitação?
Pessoa: não sei
Bot:    Qual é o número da solicitação?
Pessoa: é um pedido de monitor
Bot:    Qual é o número da solicitação?
        (a pessoa não responde mais)

DEPOIS
Pessoa: minha solicitação já saiu?
Bot:    Qual é o número dela? Se não souber, escreva "recentes".
Pessoa: recentes
Bot:    As suas últimas são 1: Trocar monitor e 4: Acesso ao relatório.
        Qual delas você quer ver?
Pessoa: 1
Bot:    "Trocar monitor" está em análise desde 03/03.
        Você recebe um aviso quando houver resposta. Quer ver outra?
```

O aviso prometido na última fala já existia no processo. Se não existisse, a frase teria de sair.

## As decisões e o que foi descartado

| Decisão | Alternativa descartada | Motivo |
|---|---|---|
| Oferecer as três mais recentes | Explicar como achar o número no e-mail | Mandar a pessoa para outro lugar é quase o mesmo que perdê-la |
| Listar pelo usuário do login | Perguntar o nome da pessoa | Qualquer um poderia escrever o nome de outra e ver os pedidos dela |
| Duas falhas, depois atendente | Insistir até entender | A evidência mostrou que insistir faz desistir |
| Mudar só este assunto | Refazer o bot inteiro | Com tudo mudado, ninguém saberia o que ajudou |
| Acompanhar as três taxas | Acompanhar só as transferências | Transferência baixa pode ser gente desistindo |

A lista pelo login exigiu uma mudança na API, que passou a filtrar pelo usuário autenticado. O bot não decide quem pode ver o quê. Ele pede, e a API confere.

## O que deu errado no caminho

**A lista vazia parecia defeito.** Quem não tinha solicitações escrevia "recentes" e lia "Não consegui consultar agora". A equipe estranhou porque o registro não mostrava nenhuma falha. O bot tratava uma lista com zero itens como erro. A fala virou "Você não tem solicitações registradas. Quer abrir uma?".

**As pessoas não escreviam "recentes".** Na primeira semana, "as últimas", "não lembro" e "quero ver todas" apareceram 14 vezes entre as mensagens não entendidas. Todas pediam a mesma coisa. As frases foram acrescentadas ao que o bot reconhece como pedido da lista.

**Quem atendia perguntava tudo de novo.** A transferência levava só "Transferido pelo bot. Assunto: status". A equipe percebeu lendo as conversas transferidas, e não pelas taxas, que pareciam boas. O resumo passou a levar o pedido, os dados informados, o que foi tentado e o motivo.

## O resultado

A comparação usou quatro semanas antes e quatro depois, sem feriados e sem outra mudança no bot. O total é o de sessões engajadas em "Consultar status".

| Desfecho | Antes | % | Depois | % |
|---|---|---|---|---|
| Resolvidas | 96 | 48% | 143 | 65% |
| Escalonadas | 24 | 12% | 33 | 15% |
| Abandonadas | 80 | 40% | 44 | 20% |
| Total | 200 | 100% | 220 | 100% |

As transferências subiram, e isso era esperado: parte de quem desistia passou a chegar a uma pessoa. O abandono de 20% ainda é alto, e a próxima investigação começa pela leitura dessas 44 conversas.

## Os conceitos do módulo neste caso

| Conceito | Onde aparece |
|---|---|
| Observar antes de opinar | O mapa com interrogações e a contagem de 6 em 10 |
| Intenção e entidade | O número já dito não é pedido de novo, e "as últimas" vale como "recentes" |
| Saída e limite no fluxo | Duas falhas levam ao atendente |
| Transferência com contexto | O resumo com pedido, dados, tentativas e motivo |
| Integração | Vazio, não encontrado e falha têm falas diferentes, e a permissão fica na API |
| Métricas | Três taxas juntas, com o mesmo denominador e períodos comparáveis |

## O que levar daqui

- O mapa mostra o que existe, com as dúvidas marcadas.
- Um problema bem descrito tem contagem, total e origem.
- Uma mudança pequena é mais fácil de medir e de explicar.
- As conversas revelam defeitos que as taxas escondem.
- Um bom resultado ainda aponta a próxima pergunta.
