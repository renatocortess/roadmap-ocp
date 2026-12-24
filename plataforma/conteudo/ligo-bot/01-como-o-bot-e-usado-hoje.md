---
titulo: As partes de um bot e como observar o uso
resumo: Reconhecer as peças de um bot de conversa, localizar em qual delas uma conversa falhou e separar fato de suposição ao observar o uso.
nivel: basico
tipo: aula
duracaoMin: 45
objetivos:
  - Reconhecer as partes que quase todo bot de conversa tem
  - Diferenciar um bot de regras de um bot com IA generativa pelo comportamento
  - Separar fato de suposição ao registrar uma conversa
  - Explicar o que as conversas gravadas mostram e o que elas escondem
videos:
  - youtubeId: "398bgbkKHkM"
    titulo: "Chatbot: o que é, tipos e como implementar | #SalesforceExplica"
    canal: "Salesforce Brasil"
    idioma: pt
    duracaoSeg: 230
    descricao: "Explica em quatro minutos o que é um chatbot, onde é usado e que tipos existem. O vídeo é de um fornecedor, então fique com os conceitos."
  - youtubeId: "u1KArnickt4"
    titulo: "Crie seus próprios Agentes de IA no Microsoft Copilot Studio"
    canal: "Karine Lago"
    idioma: pt
    duracaoSeg: 701
    descricao: "Opcional: mostra um agente sendo criado em uma ferramenta pública. Serve para ver as peças de um bot por dentro, e não para supor como o bot da empresa foi feito."
referencias:
  - titulo: Boas práticas para começar um projeto de agente
    url: https://learn.microsoft.com/pt-br/microsoft-copilot-studio/guidance/project-best-practices
    descricao: Perguntas sobre problema, propósito, público, canais e indicadores.
    tipo: documentacao
  - titulo: Recursos de agentes de conversa
    url: https://learn.microsoft.com/pt-br/microsoft-copilot-studio/guidance/conversational-agents-capabilities
    descricao: Os componentes de um agente de conversa e o papel de cada um.
    tipo: documentacao
  - titulo: Reunir requisitos para uma conversa
    url: https://developers.google.com/assistant/conversation-design/gather-requirements?hl=pt-br
    descricao: Como descobrir quem são os usuários, o que querem e que palavras usam.
    tipo: documentacao
  - titulo: Microsoft Learn - Desenvolvimento responsável de IA de conversa
    url: https://learn.microsoft.com/pt-br/training/modules/responsible-conversational-ai/
    descricao: Módulo curto em português, no navegador, só de leitura. Mostra tipos de bot e como torná-los confiáveis, e termina com uma avaliação. Entrar com uma conta gratuita só é preciso para registrar o resultado.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: |
      Em uma conversa inventada, o bot entendeu o pedido, perguntou o número certo e respondeu:

      ```text
      Pessoa: qual o status da 2?
      Bot:    A solicitação 2 está em análise.
      ```

      A solicitação tinha sido aprovada no dia anterior, e o bot consultou uma cópia dos dados atualizada uma vez por semana. Em qual parte está a falha?
    opcoes:
      - texto: "Compreensão, porque o bot não interpretou a pergunta."
        explicacao: "Ele identificou o pedido e a solicitação certa. A interpretação funcionou."
      - texto: "Integração, porque o dado buscado estava desatualizado."
        correta: true
        explicacao: "O bot entendeu e respondeu com clareza, mas a informação veio velha da fonte. Mexer no texto da resposta não resolveria."
      - texto: "Fluxo, porque ele deveria ter transferido para alguém."
        explicacao: "Nada na conversa pedia uma transferência. O caminho seguido era o esperado."
      - texto: "Canal, porque a mensagem chegou atrasada para a pessoa."
        explicacao: "O atraso está no dado, e não na entrega da mensagem."
  - tipo: quiz
    enunciado: |
      Um colega fez três testes com um bot imaginário:

      | Teste | Mensagem | Resultado |
      |---|---|---|
      | 1 | "Qual o status da solicitação 2?" | Respondeu o status |
      | 2 | "a 2 já andou?" | "Não entendi. Escolha uma opção." |
      | 3 | igual ao teste 1 | Texto idêntico ao do teste 1 |

      Qual conclusão o resultado sustenta?
    opcoes:
      - texto: "É certo que o bot não usa IA em nenhuma parte."
        explicacao: "Três testes não provam uma ausência. O comportamento gera uma hipótese."
      - texto: "O bot usa IA generativa e estava indisponível no teste 2."
        explicacao: "Ele respondeu com um menu, o que não parece indisponibilidade. Compare também os textos dos testes 1 e 3."
      - texto: "Há sinais de regras ou palavras-chave, a confirmar com quem mantém."
        correta: true
        explicacao: "Só o formato previsto funcionou, e a mesma pergunta gerou o mesmo texto. É um bom indício, que ainda depende de confirmação."
      - texto: "O bot tem um defeito, porque deveria aceitar qualquer frase."
        explicacao: "Travar fora do roteiro é uma característica de certo tipo de bot, e não necessariamente um defeito."
  - tipo: quiz
    enunciado: "Você leu 20 conversas e viu que muitas pessoas escrevem \"atendente\" logo na primeira mensagem. Qual registro é um fato?"
    opcoes:
      - texto: "\"8 de 20 pediram atendente na primeira mensagem.\""
        correta: true
        explicacao: "É uma contagem que outra pessoa pode conferir. A causa fica em aberto, para investigar."
      - texto: "\"As pessoas não gostam de falar com robôs.\""
        explicacao: "É uma interpretação possível, mas a conversa não mostra o motivo."
      - texto: "\"O bot precisa de uma opção de atendente no primeiro menu.\""
        explicacao: "Isso já é uma solução. O registro deveria dizer o que aconteceu."
      - texto: "\"Quem pede atendente já teve uma experiência ruim com o bot.\""
        explicacao: "Pode ser verdade para alguns, mas nenhuma das conversas mostra o que houve antes."
  - tipo: quiz
    enunciado: "O time lê 200 conversas e conclui: \"quase ninguém tem dificuldade para começar a falar com o bot\". O que enfraquece essa conclusão?"
    opcoes:
      - texto: "200 conversas são poucas para qualquer conclusão."
        explicacao: "O número não é o ponto principal. Mesmo com 2.000, faltaria o mesmo grupo de pessoas."
      - texto: "As conversas deveriam ter sido lidas por alguém de fora do time."
        explicacao: "Ajuda a reduzir a opinião, mas não traz para a amostra quem não está nela."
      - texto: "As conversas gravadas perdem a data, e o problema pode ser antigo."
        explicacao: "A data não é o que falta aqui. Pense em quem aparece nessas 200 conversas."
      - texto: "Quem não conseguiu começar não deixou conversa para ser lida."
        correta: true
        explicacao: "A amostra só tem quem chegou a escrever. Quem desistiu antes, ou mandou e-mail, aparece em uma entrevista, e não no histórico."
  - tipo: quiz
    enunciado: "Para entender como um bot é usado, qual pergunta de entrevista traz a informação mais confiável?"
    opcoes:
      - texto: "\"Você usaria mais o bot se ele fosse melhor e mais rápido?\""
        explicacao: "Quase qualquer pessoa diz que sim. Previsão sobre o próprio comportamento costuma falhar."
      - texto: "\"Como foi a última vez que você usou o bot?\""
        correta: true
        explicacao: "Pede um fato recente e concreto. Os detalhes mostram o que a pessoa fez de verdade."
      - texto: "\"O bot atrapalha o seu trabalho, não é?\""
        explicacao: "A pergunta já traz a resposta e pressiona a pessoa a concordar."
      - texto: "\"O que você acha de bots de atendimento em geral?\""
        explicacao: "Traz uma opinião sobre um assunto amplo, e não o que aconteceu com este bot."
---

Pediram para melhorar um bot. A tentação é mexer logo em um texto. Mas qual conversa dá errado, com quem e com que frequência? Sem isso, melhora-se o que ninguém usa.

**Um aviso sobre este módulo.** O Ligo bot é uma ferramenta interna, sem documentação pública que possamos citar. As aulas ensinam conceitos que valem para qualquer bot, com fontes oficiais de outras plataformas. As conversas dos exemplos são **inventadas**, com um bot imaginário, e não mostram como o Ligo bot funciona. O que é próprio dele depende da empresa e se confirma com o mentor.

## As partes que quase todo bot tem

| Parte | O que faz | Exemplo |
|---|---|---|
| Canal | Onde a conversa acontece | Site, WhatsApp, Teams |
| Compreensão | Interpreta a mensagem | "cadê meu pedido" vira consulta de status |
| Fluxo | Decide o próximo passo | Pedir o número da solicitação |
| Integração | Busca ou grava em outro sistema | Consultar a lista de solicitações |
| Resposta | Monta o que será dito | "A solicitação 2 está em análise." |
| Saída | Encerra ou passa adiante | Transferir para uma pessoa |

Quando algo dá errado, a pergunta útil é "em qual dessas partes?". O mesmo sintoma pode ter origens diferentes:

| O que a pessoa recebeu | O que houve por trás | Parte |
|---|---|---|
| O status errado | O bot leu "2" como "12" | Compreensão |
| O status errado | O sistema consultado estava desatualizado | Integração |
| A mesma pergunta de novo | Não havia outro caminho previsto | Fluxo |
| Um texto que ninguém entende | A informação certa, mal escrita | Resposta |

As duas primeiras linhas parecem iguais para quem usa. Corrigir a compreensão não resolveria a segunda.

## Bot de regras e bot com IA generativa

Um **bot de regras** segue caminhos definidos: menus, palavras-chave, perguntas em ordem. É previsível e trava quando a pessoa sai do roteiro.

Um bot com **IA generativa** usa um modelo de linguagem para interpretar a mensagem ou escrever a resposta. Lida melhor com frases livres, e pode afirmar algo errado com segurança. Muitos bots misturam os dois.

O comportamento dá pistas. Compare a mesma pergunta feita de três formas:

```text
Teste 1: "Qual o status da solicitação 2?"
Teste 2: "a 2 já andou?"
Teste 3: "Qual o status da solicitação 2?"   (igual ao teste 1)
```

- Se só o primeiro formato funciona, há sinal de regras ou palavras-chave.
- Se os testes 1 e 3 recebem textos diferentes, há sinal de geração por IA.

São sinais, e não provas. Quem mantém o bot é que confirma.

## Ler uma conversa como quem investiga

Esta conversa é inventada:

```text
Pessoa: oi preciso ver um negócio que pedi semana passada
Bot:    Não entendi. Escolha: 1 Abrir solicitação  2 Consultar status
Pessoa: 2
Bot:    Informe o número da solicitação.
Pessoa: não sei o número
Bot:    Número inválido. Informe o número da solicitação.
(sem resposta)
```

Quatro perguntas organizam a leitura:

| Pergunta | Nesta conversa |
|---|---|
| O que a pessoa queria? | Consultar o status de um pedido |
| Quantas mensagens ela mandou? | Três |
| Onde travou? | Não sabia o número, e o bot repetiu a pergunta |
| Como terminou? | Abandono |

Repare que a tabela não diz "a pessoa ficou irritada". Isso não está na conversa. Também não diz "o bot precisa de uma busca por data". Isso já é uma solução.

São três coisas que se misturam com facilidade:

- **Fato**: o que outra pessoa conferiria do mesmo jeito. "O bot repetiu a pergunta."
- **Suposição**: uma explicação. "Ela não guardou o número porque o e-mail se perdeu."
- **Solução**: uma proposta. "Mostrar os pedidos recentes."

Suposições e soluções têm lugar, só que depois. Registradas como fato, elas encerram a investigação cedo demais.

## O que as conversas não mostram

O histórico só tem quem conversou. Quem não encontrou o bot, desistiu no primeiro menu ou preferiu mandar um e-mail não aparece ali. Por isso a leitura de conversas se completa com entrevistas.

A qualidade da resposta depende da pergunta. Uma pergunta sobre o **passado concreto** traz fatos: "como foi a última vez que você usou?", "o que fez quando ele não ajudou?". Uma pergunta sobre o **futuro hipotético** traz gentileza: quase todo mundo diz que usaria um bot melhor. E uma pergunta que já contém a resposta, como "ele atrapalha, não é?", só devolve a opinião de quem perguntou.

Quem recebe a conversa **depois** do bot costuma saber mais sobre as falhas dele do que qualquer relatório, porque ouve as perguntas que ficaram sem resposta.

## A ficha de um bot

Uma ficha curta reúne o que se sabe e de onde veio. Este é um trecho preenchido para um bot imaginário:

| Item | O que se sabe | Fonte |
|---|---|---|
| Quem conversa | Funcionários que abrem solicitações | Entrevista |
| Motivo mais comum | Consultar status: 6 de 10 conversas | Observação |
| Como termina | 3 de 10 pararam sem resposta | Observação |
| Dúvida em aberto | O bot consulta o sistema ou uma cópia? | A perguntar |

Três cuidados aparecem aí. Os números trazem a base ("6 de 10"). A fonte diz se foi visto ou contado. E o que não se sabe está escrito como dúvida, em vez de ser preenchido com um palpite. Dez conversas dão pistas, e não proporções confiáveis.

## Confusões comuns

**"Testei e funcionou."** Quem conhece o bot escreve do jeito que ele espera. Um teste honesto tem erros de digitação, frases soltas e gente que não sabe o número.

**"Vi uma conversa terrível, precisamos mudar tudo."** Um caso ruim chama atenção e pode ser raro. Conte antes de generalizar.

**"São só conversas, posso guardar uma cópia."** Conversas têm nomes, telefones e problemas pessoais. O acesso é combinado antes, e os exemplos usados em estudo são inventados ou anônimos.

## O que levar daqui

- Um bot tem canal, compreensão, fluxo, integração, resposta e saída. Localize a falha em uma dessas partes.
- O comportamento dá pistas sobre regras ou IA, e não certeza.
- Fato, suposição e solução são coisas diferentes. Registre primeiro o fato.
- O histórico só mostra quem conversou.
