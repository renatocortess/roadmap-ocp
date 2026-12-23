---
titulo: Transferência para uma pessoa
resumo: Decidir quando o bot deve passar a conversa adiante e que contexto levar para a pessoa não repetir tudo.
nivel: intermediario
tipo: aula
duracaoMin: 80
objetivos:
  - Definir gatilhos de transferência para um fluxo
  - Montar um resumo de contexto útil para quem vai atender
  - Escrever as falas de transferência dentro e fora do horário
  - Identificar os sinais de uma transferência mal feita
videos:
  - youtubeId: "90p9mvJaPHM"
    titulo: "Como Fazer Seu ChatBot Transferir Chamados No Momento Certo"
    canal: "Felipe Fontoura [BR]"
    idioma: pt
    duracaoSeg: 1553
    descricao: "Implementa com n8n e IA a identificação do momento de transferir e a escolha do setor. Observe os critérios, que servem para qualquer ferramenta."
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
      - texto: "Transferir, perguntando no máximo qual é o setor."
        correta: true
        explicacao: "O pedido foi explícito. Uma pergunta que evita transferência errada ajuda. Mais do que isso vira barreira."
      - texto: "Listar tudo o que ele sabe fazer e pedir que a pessoa tente primeiro."
        explicacao: "A pessoa já disse o que quer. Insistir aumenta a irritação e o abandono."
      - texto: "Responder que não entendeu, para incentivar o autoatendimento."
        explicacao: "É enganar a pessoa. Os números de autoatendimento ficam melhores, e o serviço, pior."
  - tipo: quiz
    enunciado: "Qual destas informações mais ajuda quem recebe a conversa?"
    opcoes:
      - texto: "A lista de todas as intenções que o bot conhece."
        explicacao: "Isso descreve o bot, e não o problema da pessoa."
      - texto: "O texto das mensagens de boas-vindas e de despedida."
        explicacao: "São iguais em todas as conversas. Não dizem nada sobre o caso."
      - texto: "O modelo de IA usado e o tempo de cada resposta."
        explicacao: "É útil para quem mantém o bot. Quem atende precisa do problema."
      - texto: "O que a pessoa quer, os dados já informados e o que falhou."
        correta: true
        explicacao: "Com isso, quem atende começa do ponto em que o bot parou."
  - tipo: pratico
    enunciado: |
      Escreva a transferência para este caso inventado:

      > Carla consultou a solicitação 8, que está "Em análise" há 12 dias. O bot informou o status duas vezes. Ela escreveu "isso eu já sei, preciso que alguém resolva".

      Entregue: o gatilho usado, a fala do bot dentro do horário, a fala fora do horário e o resumo para quem atende.

      Está pronto quando um colega, lendo só o resumo, souber dizer qual é a primeira coisa a fazer.
    solucao: |
      **Gatilho:** a pessoa pediu ajuda humana e a mesma resposta já foi dada duas vezes.

      **No horário:** "Entendi, você precisa que alguém destrave a solicitação 8. Vou passar para o time de solicitações com o que já conversamos."

      **Fora do horário:** "O time atende de segunda a sexta, das 9h às 18h. Posso deixar seu pedido registrado para eles responderem por aqui?" (o horário é inventado; use o real).

      **Resumo:**

      ```json
      {
        "motivo": "Solicitação parada; pede ação de uma pessoa",
        "solicitacaoId": 8,
        "statusAtual": "Em análise",
        "diasNoStatus": 12,
        "jaInformado": ["status, duas vezes"],
        "proximoPassoSugerido": "Verificar com a área quem analisa e dar um prazo"
      }
      ```

      O resumo começa pelo motivo. Quem atende sabe que não adianta repetir o status, que era a reação mais provável sem o contexto.
---

"Oi, aqui é a Ana, como posso ajudar?" Se a pessoa acabou de explicar o problema para o bot, essa frase simpática é a pior possível: vai ter que contar tudo de novo. A transferência faz parte da conversa e precisa ser desenhada como qualquer outra etapa.

## Quando transferir

Separe os gatilhos em dois grupos. No **pedido explícito**, a pessoa diz que quer falar com alguém. Nos demais, o bot percebe que não deve continuar.

| Gatilho | Exemplo |
|---|---|
| Pedido explícito | "atendente", "quero falar com alguém" |
| Falha repetida | Duas mensagens seguidas não entendidas |
| Erro do sistema | A consulta falhou e não há outro caminho |
| Assunto fora do alcance | Contestar uma recusa |
| Risco ou sensibilidade | Reclamação grave, saúde, segurança |
| Limite de permissão | A ação exige aprovação de uma pessoa |

O valor "duas" é um ponto de partida. No Copilot Studio, o tópico que trata mensagens não reconhecidas também pede para reformular algumas vezes antes de escalonar.

Em assuntos sensíveis, transfira cedo. Uma resposta automática correta ainda pode ser a resposta errada para quem está em uma situação difícil.

## Levar o contexto

Transferir sem contexto é recomeçar. As plataformas permitem enviar dados com a conversa. No Copilot Studio, por exemplo, a transferência leva variáveis com o último tópico, as frases da pessoa e o identificador da conversa. Se o Ligo bot faz algo parecido, é uma pergunta para o mentor.

Independentemente da ferramenta, um bom resumo responde a quatro perguntas:

1. O que a pessoa quer?
2. Que dados ela já informou?
3. O que o bot já tentou ou respondeu?
4. Por que está sendo transferida?

Um exemplo completo, com dados inventados. A conversa:

```text
Pessoa: quero trocar a área da minha solicitação 2, coloquei errado
Bot:    Consigo consultar e abrir solicitações, mas não alterar.
        Vou passar para o time de solicitações, que faz essa troca. Tudo bem?
Pessoa: sim, era pra ser TI
Bot:    Anotado: solicitação 2, trocar a área para TI.
        Transferindo agora. Você não precisa repetir nada.
```

O que chega para quem atende:

```json
{
  "motivo": "Alteração fora do alcance do bot",
  "pedido": "Trocar a área da solicitação 2 para TI",
  "dados": { "solicitacaoId": 2, "areaAtual": "Operações", "areaDesejada": "TI" },
  "jaTentado": ["Consulta da solicitação"],
  "conversaId": "c-1024"
}
```

O pedido aparece em uma frase, os dados estão separados e o identificador permite abrir a conversa inteira. Envie só o necessário: se a pessoa informou algo pessoal que não importa para o caso, deixe de fora.

Se o resumo for escrito por IA, mantenha a conversa original acessível. O modelo pode omitir ou inventar um detalhe.

## O que dizer na passagem

A fala de transferência informa três coisas: **para quem** vai, **o que** acontece agora e **se** ela precisa fazer algo.

Fora do horário, o pior caminho é colocar a pessoa em uma fila vazia. Diga o horário real e ofereça uma alternativa, como registrar o pedido. Se a alternativa não for acompanhada por ninguém, não ofereça.

O bot também precisa **sair de cena**. Enquanto a pessoa atende, ele não responde. E alguém tem que definir quando ele volta: ao encerrar o atendimento ou depois de um tempo.

## O que descobrir no bot da empresa

| Pergunta | Resposta | Fonte |
|---|---|---|
| O bot transfere para alguém? Para qual time? | | |
| O que faz a transferência acontecer? | | |
| Quem recebe vê a conversa anterior? | | |
| O que acontece fora do horário? | | |
| Quando o bot volta a responder? | | |

Peça para ver a tela de quem recebe. É nela que as lacunas aparecem.

## Erros comuns

**Esconder a saída.** O sintoma é a pessoa digitar "atendente" várias vezes. Reconheça o pedido na primeira.

**Transferir para o setor errado.** A conversa passa por duas ou três pessoas. Faça uma pergunta de direcionamento antes, quando a dúvida for real.

**Medir só a redução de atendimentos.** Dificultar a transferência melhora esse número e piora o serviço. Olhe junto a quantidade de abandonos.

**Bot e pessoa respondendo juntos.** Acontece quando ninguém desligou o bot. Teste a passagem e a volta.

## O que levar daqui

- Pedido explícito se atende na hora.
- Transfira também por falha repetida, risco ou limite do bot.
- Leve o pedido, os dados, o que foi tentado e o motivo.
- Diga para quem vai e o que acontece agora, com horário real.
- Defina quando o bot se cala e quando volta.
