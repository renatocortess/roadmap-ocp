---
titulo: Transferência para uma pessoa
resumo: Reconhecer quando o bot deve passar a conversa adiante e que contexto levar para a pessoa não repetir tudo.
nivel: intermediario
tipo: aula
duracaoMin: 55
objetivos:
  - Reconhecer os gatilhos de transferência em uma conversa
  - Escolher o contexto que ajuda quem vai atender
  - Escolher a fala de transferência certa dentro e fora do horário
  - Reconhecer a causa de uma transferência mal feita
videos:
  - youtubeId: "90p9mvJaPHM"
    titulo: "Como Fazer Seu ChatBot Transferir Chamados No Momento Certo"
    canal: "Felipe Fontoura [BR]"
    idioma: pt
    duracaoSeg: 1553
    descricao: "Mostra, com n8n e IA, um bot identificando o momento de transferir e escolhendo o setor. Observe os critérios, que servem para qualquer ferramenta; não é preciso acompanhar montando."
  - youtubeId: "X4pzIrAxUV8"
    titulo: "Chatbots - 3 Dicas de Como Desativar o Bot para Atendimento Humano"
    canal: "Canal eConhecimento"
    idioma: pt
    duracaoSeg: 613
    descricao: "Mostra três formas de passar a conversa do bot para um atendente e de religar o bot depois. É de 2021 e usa WhatsApp."
referencias:
  - titulo: Transferir para um agente ao vivo
    url: https://learn.microsoft.com/pt-br/microsoft-copilot-studio/advanced-hand-off
    descricao: Gatilhos de transferência e as variáveis de contexto que acompanham a conversa.
    tipo: documentacao
  - titulo: Tópicos do sistema
    url: https://learn.microsoft.com/pt-br/microsoft-copilot-studio/authoring-system-topics
    descricao: Os tópicos prontos para escalonar, tratar mensagem não reconhecida e reagir a erros.
    tipo: documentacao
  - titulo: Tópico de fallback
    url: https://learn.microsoft.com/pt-br/microsoft-copilot-studio/authoring-system-fallback-topic
    descricao: O que acontece quando o bot não entende e como isso leva ao escalonamento.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "A pessoa escreveu \"quero falar com um atendente\" na primeira mensagem. Há atendimento disponível. O que o bot deve fazer?"
    opcoes:
      - texto: "Listar tudo o que ele sabe fazer e pedir que ela tente antes."
        explicacao: "A pessoa já disse o que quer. Insistir aumenta a irritação e o abandono."
      - texto: "Responder que não entendeu, para incentivar o autoatendimento."
        explicacao: "É enganar a pessoa. O número de autoatendimento melhora, e o serviço piora."
      - texto: "Transferir, perguntando no máximo qual é o setor."
        correta: true
        explicacao: "O pedido foi explícito. Uma pergunta que evita a transferência errada ajuda. Mais do que isso vira barreira."
      - texto: "Esperar o segundo pedido, para ter certeza."
        explicacao: "A regra de contar tentativas serve para mensagens não entendidas. Este pedido foi claro."
  - tipo: quiz
    enunciado: |
      Leia esta conversa inventada:

      ```text
      Carla: a solicitação 8 saiu?
      Bot:   A solicitação 8 está em análise há 12 dias.
      Carla: e quando sai?
      Bot:   A solicitação 8 está em análise há 12 dias.
      Carla: isso eu já sei, preciso que alguém resolva
      ```

      Quais sinais de transferência aparecem aqui?
    opcoes:
      - texto: "Pedido de ajuda humana e a mesma resposta repetida sem resolver."
        correta: true
        explicacao: "Carla pede que alguém resolva, e o bot já deu duas vezes a única informação que tem. Continuar só repetiria."
      - texto: "Erro do sistema, porque a consulta falhou duas vezes."
        explicacao: "A consulta funcionou nas duas vezes. O bot informou o status corretamente."
      - texto: "Nenhum, porque ela não escreveu a palavra \"atendente\"."
        explicacao: "O pedido explícito aparece com muitas palavras. Releia a última mensagem."
      - texto: "Só o tempo de 12 dias, que obriga a transferência."
        explicacao: "O prazo explica a insatisfação, mas não é um gatilho por si só. Veja o que Carla pede."
  - tipo: quiz
    enunciado: "Qual destas informações mais ajuda quem recebe a conversa do bot?"
    opcoes:
      - texto: "A lista de todas as intenções que o bot conhece."
        explicacao: "Isso descreve o bot, e não o problema da pessoa."
      - texto: "O modelo de IA usado e o tempo de cada resposta."
        explicacao: "É útil para quem mantém o bot. Quem atende precisa do problema."
      - texto: "O nome da pessoa e o horário em que a conversa começou."
        explicacao: "Ajuda a cumprimentar, mas quem atende ainda teria que perguntar tudo."
      - texto: "O que a pessoa quer, os dados informados e o que já foi tentado."
        correta: true
        explicacao: "Com isso, quem atende começa do ponto em que o bot parou."
  - tipo: quiz
    enunciado: "São 22h, e o time atende das 9h às 18h. A pessoa pede um atendente. Qual fala é a melhor, supondo que os pedidos registrados sejam lidos toda manhã?"
    opcoes:
      - texto: "\"Transferindo. Aguarde na linha.\""
        explicacao: "Ela ficaria em uma fila sem ninguém até o dia seguinte."
      - texto: "\"O time atende das 9h às 18h. Quer que eu registre seu pedido para amanhã cedo?\""
        correta: true
        explicacao: "Diz o horário e oferece uma alternativa que alguém acompanha de verdade."
      - texto: "\"Não há atendentes no momento. Tente novamente mais tarde.\""
        explicacao: "\"Mais tarde\" não diz quando, e a pessoa sai sem nenhum caminho."
      - texto: "\"Alguém já vai responder. Fique por aqui.\""
        explicacao: "É uma promessa que o bot sabe que não será cumprida às 22h."
  - tipo: quiz
    enunciado: "Durante o atendimento por uma pessoa, o cliente continua recebendo mensagens automáticas do bot no meio da conversa. O que faltou no desenho?"
    opcoes:
      - texto: "Um resumo mais detalhado para quem atende."
        explicacao: "O resumo ajuda no começo do atendimento. Ele não controla quem está falando."
      - texto: "Mais frases de exemplo na intenção de falar com atendente."
        explicacao: "A intenção foi reconhecida, tanto que a transferência aconteceu."
      - texto: "Definir quando o bot se cala e quando volta a responder."
        correta: true
        explicacao: "Transferir inclui sair de cena. Alguém também precisa decidir o momento da volta, como o encerramento do atendimento."
      - texto: "Uma mensagem de boas-vindas da pessoa que atende."
        explicacao: "É gentil, mas o bot continuaria respondendo junto."
  - tipo: quiz
    enunciado: "Depois de uma mudança, as transferências caíram pela metade. Antes de comemorar, o que mais precisa ser olhado?"
    opcoes:
      - texto: "Quantas conversas passaram a ser abandonadas."
        correta: true
        explicacao: "Dificultar a saída também reduz as transferências. Se o abandono subiu, as pessoas desistiram em vez de resolver."
      - texto: "Quantas mensagens o bot enviou por minuto."
        explicacao: "Isso mede velocidade. Não diz o que houve com quem deixou de ser transferido."
      - texto: "Quantos atendentes trabalharam no período."
        explicacao: "Pode mudar o tempo de fila, mas não mostra se o problema das pessoas foi resolvido."
      - texto: "Quantas intenções o bot reconhece agora."
        explicacao: "É um dado sobre o bot. Falta saber como terminaram as conversas."
---

"Oi, aqui é a Ana, como posso ajudar?" Se a pessoa acabou de explicar o problema para o bot, essa frase simpática é a pior possível: vai ter que contar tudo de novo. A transferência faz parte da conversa e precisa ser desenhada como qualquer outra etapa.

As conversas desta aula são inventadas, com um bot imaginário.

## Quando transferir

Os gatilhos se dividem em dois grupos. No **pedido explícito**, a pessoa diz que quer falar com alguém. Nos demais, o bot percebe que não deve continuar.

| Gatilho | Exemplo |
|---|---|
| Pedido explícito | "atendente", "quero falar com alguém", "preciso que uma pessoa veja isso" |
| Falha repetida | Duas mensagens seguidas não entendidas, ou a mesma resposta dada de novo |
| Erro do sistema | A consulta falhou, e não há outro caminho |
| Assunto fora do alcance | Contestar uma recusa |
| Risco ou sensibilidade | Reclamação grave, saúde, segurança |
| Limite de permissão | A ação exige aprovação de uma pessoa |

O pedido explícito se atende na hora. No máximo, cabe uma pergunta para saber o setor. Já a falha repetida precisa de uma contagem. O número dois é um ponto de partida. No Copilot Studio, o assunto que trata mensagens não reconhecidas também pede para reformular algumas vezes antes de passar adiante.

Em assuntos sensíveis, transferir cedo é melhor. Uma resposta automática correta ainda pode ser a resposta errada para quem está em uma situação difícil.

## Levar o contexto

Transferir sem contexto é recomeçar. Um bom resumo responde a quatro perguntas:

1. O que a pessoa quer?
2. Que dados ela já informou?
3. O que o bot já tentou ou respondeu?
4. Por que está sendo transferida?

Acompanhe esta conversa:

```text
Pessoa: quero trocar a área da minha solicitação 2, coloquei errado
Bot:    Consigo consultar e abrir solicitações, mas não alterar.
        Vou passar para o time de solicitações, que faz essa troca. Tudo bem?
Pessoa: sim, era pra ser TI
Bot:    Anotado: solicitação 2, trocar a área para TI.
        Transferindo agora. Você não precisa repetir nada.
```

Dois resumos possíveis para quem vai atender:

| Resumo fraco | Resumo útil |
|---|---|
| Cliente transferido pelo bot às 14h32. Assunto: solicitações. | Trocar a área da solicitação 2, de Operações para TI. O bot não faz alterações. A pessoa já confirmou a área. |

O da esquerda está correto e não serve para nada. Com o da direita, a primeira ação está clara antes do "oi".

Em um sistema, esse resumo costuma viajar como dados separados:

```json
{
  "motivo": "Alteração fora do alcance do bot",
  "pedido": "Trocar a área da solicitação 2 para TI",
  "dados": { "solicitacaoId": 2, "areaAtual": "Operações", "areaDesejada": "TI" },
  "jaTentado": ["Consulta da solicitação"],
  "conversaId": "c-1024"
}
```

O `conversaId` permite abrir a conversa inteira se houver dúvida. Só vai o necessário: se a pessoa contou algo pessoal que não importa para o caso, isso fica de fora.

As plataformas costumam oferecer esse envio. No Copilot Studio, a transferência leva variáveis com o último assunto, as frases da pessoa e o identificador da conversa. Se o Ligo bot faz algo parecido, é uma pergunta para o mentor.

Quando o resumo é escrito por IA, a conversa original precisa continuar acessível. O modelo pode omitir ou inventar um detalhe.

## O que dizer na passagem

A fala de transferência informa três coisas: **para quem** a conversa vai, **o que** acontece agora e **se** a pessoa precisa fazer algo.

| Situação | Fala | O que ela resolve |
|---|---|---|
| No horário | "Vou passar para o time de solicitações, com o que já conversamos." | Diz o destino e evita a repetição |
| Fora do horário | "O time atende das 9h às 18h. Quer que eu registre seu pedido para amanhã?" | Dá o horário e uma alternativa |
| Fora do horário, sem ninguém para ler registros | "O time atende das 9h às 18h, a partir de amanhã." | Não promete o que não existe |

A terceira linha é menos simpática e mais honesta. Oferecer um registro que ninguém acompanha é pior do que não oferecer nada. O pior caminho de todos é colocar a pessoa em uma fila vazia.

## Sair de cena e voltar

Enquanto uma pessoa atende, o bot não responde. Parece óbvio, mas é um defeito comum: ninguém desligou o bot, e o cliente recebe duas vozes ao mesmo tempo, às vezes se contradizendo.

O desenho precisa dizer também quando ele **volta**: ao encerrar o atendimento, ou depois de um tempo sem mensagens. Sem essa regra, a próxima mensagem do cliente pode cair no vazio.

## Ler os sinais de uma transferência ruim

| Sintoma | Causa provável |
|---|---|
| A pessoa digita "atendente" várias vezes | A saída está escondida |
| Quem atende pergunta tudo de novo | O contexto não chegou, ou não é visível |
| A conversa passa por três setores | Faltou uma pergunta de direcionamento |
| Bot e pessoa respondem juntos | Ninguém desligou o bot |
| Poucas transferências e muito abandono | A transferência foi dificultada |

A última linha engana relatórios. Reduzir atendimentos é uma meta comum, e a forma mais fácil de atingi-la é esconder a saída. O número melhora, e o serviço piora. Por isso a taxa de transferência se lê junto com a de abandono.

## Confusões comuns

**"Transferir é falhar."** Em muitos casos é o resultado certo. Contestar uma recusa, por exemplo, nunca deveria terminar no bot.

**"Quanto mais contexto, melhor."** Vinte linhas ninguém lê. O pedido em uma frase vem primeiro.

**"A pessoa vai ler a conversa inteira."** Com outra na fila, provavelmente não. O resumo existe por isso.

## O que levar daqui

- Pedido explícito se atende na hora.
- Transfira também por falha repetida, risco ou limite do bot.
- Leve o pedido, os dados, o que foi tentado e o motivo.
- Diga para quem vai e o que acontece agora, com horário real.
- Defina quando o bot se cala e quando volta.
