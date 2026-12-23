---
titulo: Como o bot é usado hoje
resumo: Descobrir quem conversa com o bot, em qual canal e para quê, observando conversas e entrevistando quem convive com ele.
nivel: basico
tipo: aula
duracaoMin: 90
objetivos:
  - Descrever as partes que quase todo bot de conversa tem
  - Diferenciar um bot de regras de um bot com IA generativa pelo comportamento
  - Observar conversas com um roteiro, separando fato de suposição
  - Entrevistar o mentor e um usuário para descobrir público, canal e finalidade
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
    descricao: "Mostra a criação de um agente em uma ferramenta pública. Serve para ver as peças de um bot por dentro, e não para supor como o bot da empresa foi feito."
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
exercicios:
  - tipo: quiz
    enunciado: "Você leu 20 conversas e viu que muitas pessoas escrevem \"atendente\" logo na primeira mensagem. O que registrar?"
    opcoes:
      - texto: "\"As pessoas não gostam de falar com robôs.\""
        explicacao: "É uma interpretação possível, mas a conversa não mostra o motivo."
      - texto: "\"O bot precisa de uma opção de atendente logo no primeiro menu.\""
        explicacao: "Isso já é uma solução. Antes, descubra por que pedem."
      - texto: "\"8 de 20 pediram atendente na primeira mensagem.\""
        correta: true
        explicacao: "Traz uma contagem que outra pessoa pode conferir. A causa fica em aberto, para investigar."
  - tipo: quiz
    enunciado: "Qual pergunta de entrevista traz a informação mais confiável?"
    opcoes:
      - texto: "\"Como foi a última vez que você usou o bot?\""
        correta: true
        explicacao: "Pede um fato recente e concreto. Os detalhes mostram o que a pessoa fez de verdade."
      - texto: "\"Você usaria o bot se ele fosse melhor e mais rápido?\""
        explicacao: "Quase qualquer pessoa diz sim. Previsão sobre o próprio comportamento costuma falhar."
      - texto: "\"O bot atrapalha o seu trabalho, não é?\""
        explicacao: "A pergunta já traz a resposta e pressiona a pessoa a concordar."
  - tipo: pratico
    enunciado: |
      Aplique o roteiro da aula ao bot da empresa:

      1. Combine com o mentor o que você pode ver e onde.
      2. Observe pelo menos 10 conversas, ou faça 5 conversas de teste no ambiente indicado por ele.
      3. Entreviste o mentor e uma pessoa que usa ou atende depois do bot.
      4. Preencha a ficha da seção "A ficha do bot".

      Está pronto quando cada linha tiver uma fonte e as dúvidas estiverem listadas. Não copie nomes, telefones nem mensagens completas.
    solucao: |
      Não há gabarito, porque depende do bot real. Este trecho inventado mostra o nível de detalhe esperado:

      | Item | O que descobri | Fonte |
      |---|---|---|
      | Quem conversa | Funcionários que abrem solicitações | Entrevista com o mentor |
      | Motivo mais comum | Consultar status: 6 de 10 conversas | Observação |
      | Fim da conversa | 3 de 10 pararam sem resposta | Observação |
      | Dúvida | O bot consulta o sistema ou uma cópia? | Perguntar ao time |

      Uma ficha boa tem números com a base ("6 de 10"), separa o que foi visto do que foi contado e termina com perguntas. Lembre que 10 conversas mostram pistas, e não proporções confiáveis.
---

Pediram para você melhorar o bot. A tentação é abrir a ferramenta e mexer em um texto. Mas qual conversa dá errado, com quem e com que frequência? Sem isso, você melhora o que ninguém usa.

**Um aviso sobre este módulo.** O Ligo bot é uma ferramenta da empresa, sem documentação pública que possamos citar. As aulas ensinam conceitos que valem para qualquer bot, com fontes oficiais de outras plataformas. O que é próprio do Ligo bot, você vai descobrir observando e perguntando ao mentor.

## As partes que quase todo bot tem

| Parte | O que faz | Exemplo |
|---|---|---|
| Canal | Onde a conversa acontece | Site, WhatsApp, Teams |
| Compreensão | Interpreta a mensagem | "cadê meu pedido" vira consulta de status |
| Fluxo | Decide o próximo passo | Pedir o número da solicitação |
| Integração | Busca ou grava em outro sistema | Consultar a API de solicitações |
| Resposta | Monta o que será dito | "A solicitação 2 está em análise." |
| Saída | Encerra ou passa adiante | Transferir para uma pessoa |

Quando algo falha, a pergunta útil é "em qual dessas partes?". Uma resposta errada pode ter nascido na compreensão, no fluxo ou em um dado desatualizado.

## Bot de regras e bot com IA generativa

Um **bot de regras** segue caminhos definidos: menus, palavras-chave, perguntas em ordem. É previsível e trava quando a pessoa sai do roteiro.

Um bot com **IA generativa** usa um modelo de linguagem para interpretar a mensagem ou escrever a resposta. Lida melhor com frases livres, e pode afirmar algo errado com segurança. Muitos bots misturam os dois.

Dá para levantar uma hipótese pelo comportamento. Mande a mesma pergunta com palavras diferentes:

```text
Teste 1: "Qual o status da solicitação 2?"
Teste 2: "a 2 já andou?"
Teste 3: "Qual o status da solicitação 2?"   (igual ao teste 1)
```

Se só o primeiro formato funciona, há sinal de regras ou palavras-chave. Se os testes 1 e 3 recebem textos diferentes, há sinal de geração por IA. É só uma hipótese: confirme com o mentor.

## Observar antes de opinar

Combine o acesso primeiro. Conversas têm dados pessoais, e nem toda pessoa da equipe pode ler. Depois, para cada conversa, anote:

1. **Primeira mensagem**: o que a pessoa pediu, com o tipo de palavra que usou.
2. **Número de trocas** até chegar a algum resultado.
3. **Ponto de atrito**: onde ela repetiu, reclamou ou corrigiu.
4. **Fim**: resolvido, transferido ou abandonado.

Um exemplo de conversa inventada:

```text
Pessoa: oi preciso ver um negócio que pedi semana passada
Bot:    Não entendi. Escolha: 1 Abrir solicitação  2 Consultar status
Pessoa: 2
Bot:    Informe o número da solicitação.
Pessoa: não sei o número
Bot:    Número inválido. Informe o número da solicitação.
(sem resposta)
```

O registro seria: "Quis consultar status. Três mensagens da pessoa. Atrito: não sabia o número e o bot não ofereceu outro caminho. Fim: abandono."

Repare que o registro não diz "a pessoa ficou irritada". Isso não está na conversa. Separar o que aconteceu do que você acha evita que a sua opinião vire dado.

Procure também o que **não** aparece. Quem desistiu do bot e mandou e-mail não está nessas conversas. A entrevista ajuda a encontrar essas pessoas.

## Entrevistar em 15 minutos

Com quem usa o bot:

- Como foi a última vez que você usou?
- O que você queria resolver? Conseguiu?
- O que fez quando ele não ajudou?

Com quem recebe a conversa depois do bot:

- O que você precisa perguntar de novo?
- Que pedidos nunca deveriam ter passado pelo bot?

Com o mentor:

- Que problema o bot veio resolver e como sabemos se resolveu?
- Quem pode alterar o bot e como uma mudança é testada?

Pergunte sobre fatos passados, e deixe o silêncio trabalhar. A segunda parte da resposta costuma ser a mais útil.

## A ficha do bot

| Item | O que descobri | Fonte |
|---|---|---|
| Quem conversa | | |
| Canais em uso | | |
| Três motivos mais comuns | | |
| O que ele consulta ou grava | | |
| Quando passa para uma pessoa | | |
| Horário e idioma | | |
| Quem mantém | | |
| Como o sucesso é medido | | |
| Dúvidas em aberto | | |

Guarde a ficha. Você vai completá-la em cada aula e usá-la no projeto final do módulo.

## Erros comuns

**Testar só como quem conhece.** Você escreve do jeito que o bot espera, e funciona. Teste com erros de digitação, frases soltas e sem saber o número.

**Tirar conclusão de uma conversa marcante.** Um caso ruim chama atenção, mas pode ser raro. Conte antes de generalizar.

**Testar no bot em uso sem avisar.** Seus testes entram nas métricas e podem abrir solicitações reais. Pergunte se existe ambiente de teste.

## O que levar daqui

- Um bot tem canal, compreensão, fluxo, integração, resposta e saída. Localize a falha em uma dessas partes.
- Observe e conte antes de propor mudança.
- Registre fatos com fonte, e trate suposições como perguntas.
- Quem recebe a conversa depois do bot conhece as falhas dele.
- Combine o acesso às conversas e não copie dados pessoais.
