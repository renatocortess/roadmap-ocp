---
titulo: "Planejamento e escopo: do problema aos critérios de pronto"
resumo: Analisar o plano do caso Solicitações e entender como o problema, o escopo e os critérios levaram à escolha de cada peça.
nivel: intermediario
tipo: aula
duracaoMin: 70
objetivos:
  - Diferenciar um problema de uma solução disfarçada de problema
  - Reconhecer um critério de pronto que outra pessoa consegue conferir
  - Explicar o papel de cada peça no desenho da solução
  - Justificar onde guardar os dados e quando rever a escolha
videos:
  - youtubeId: "9RaDO0fwerw"
    titulo: "Levantamento de Requisitos e Regras de Negócio | Software Além do Código - Aula 2"
    canal: "Hello Codes"
    idioma: pt
    duracaoSeg: 1138
    descricao: "Diferencia requisito funcional, não funcional e regra de negócio com exemplos. Assista antes do texto e tente reconhecer os três no caso Solicitações."
  - youtubeId: "5r4xDXNna_E"
    titulo: "Requisitos, Regra de negócio, User Stories, Critério de aceitação, Cenário e Caso de teste: Entenda"
    canal: "pessonizando"
    idioma: pt
    duracaoSeg: 1097
    descricao: "Mostra como um requisito vira critério de aceitação e depois caso de teste. Prepara também a terceira aula deste módulo."
referencias:
  - titulo: Manter um registro de decisão de arquitetura
    url: https://learn.microsoft.com/pt-br/azure/well-architected/architect-role/architecture-decision-record
    descricao: O que registrar em cada decisão, inclusive as alternativas descartadas.
    tipo: documentacao
  - titulo: Noções básicas sobre delegação
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/delegation-overview
    descricao: Por que o volume de dados pesa na escolha da fonte de um app.
    tipo: documentacao
  - titulo: Definir os requisitos de design de relatório (Microsoft Learn)
    url: https://learn.microsoft.com/pt-br/training/modules/power-bi-effective-requirements/
    descricao: Leitura em português, no navegador, sobre público e perguntas de um relatório, com "Teste seus conhecimentos" no fim. O login gratuito só registra o resultado.
    tipo: ferramenta
  - titulo: Excalidraw
    url: https://excalidraw.com/
    descricao: Quadro para desenhar no navegador, sem cadastro. Para fixar, feche a aula e tente redesenhar as seis peças e as setas de memória. Depois compare.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Qual destas frases descreve um **problema**, sem escolher a solução?"
    opcoes:
      - texto: "Precisamos de um aplicativo para registrar os pedidos da área."
        explicacao: "O aplicativo é uma resposta possível. A frase não diz o que acontece de ruim sem ele."
      - texto: "Os pedidos ainda não estão integrados ao Power BI."
        explicacao: "A falta de uma ferramenta não é o problema. Pergunte quem sofre com isso e qual é a consequência."
      - texto: "Os pedidos se perdem nas mensagens, e ninguém sabe quantos estão parados."
        correta: true
        explicacao: "Diz o que acontece e qual é a consequência, e várias soluções ainda são possíveis."
      - texto: "O fluxo de aprovação atual não tem tratamento de erros."
        explicacao: "Isso é um defeito de uma solução que já existe. O efeito para as pessoas não aparece."
  - tipo: quiz
    enunciado: "Qual destes é um critério de pronto que outra pessoa consegue conferir sozinha?"
    opcoes:
      - texto: "O app é rápido e fácil de usar no celular."
        explicacao: "Rápido e fácil para quem? Duas pessoas podem discordar, e as duas estarão certas."
      - texto: "Quando Bruno recusa, o Status vira `Recusada` e Ana recebe o comentário."
        correta: true
        explicacao: "Tem uma ação e um resultado que se vê. Qualquer pessoa repete e responde sim ou não."
      - texto: "O fluxo de aprovação trata corretamente todas as situações previstas pelo time."
        explicacao: "Quais situações, e o que é tratar corretamente? Quem confere precisaria perguntar."
      - texto: "O código está organizado e segue as boas práticas."
        explicacao: "Pode ser verdade, mas depende da opinião de quem olha."
  - tipo: quiz
    enunciado: "No caso, 60 pessoas usam o app, com licenças padrão. Alguém propõe que ele grave direto no SQL Server, sem a lista. Qual é o principal argumento contra?"
    opcoes:
      - texto: "O Power Apps não consegue gravar em um banco relacional."
        explicacao: "Consegue, por um conector próprio. O obstáculo é de outro tipo."
      - texto: "O banco não aguentaria 40 solicitações por mês."
        explicacao: "Esse volume é muito pequeno para um banco. O argumento de volume favorece os dois lados."
      - texto: "Uma tabela não consegue limitar os valores de Status."
        explicacao: "Ela faz isso com uma restrição `CHECK`, e com mais rigor que a lista."
      - texto: "O conector é premium, e a licença seria exigida de quem usa o app."
        correta: true
        explicacao: "No desenho escolhido, só o fluxo fala com o banco, e as 60 pessoas continuam com o conector padrão."
  - tipo: quiz
    enunciado: "Durante o projeto, um colega pede que o app também controle férias. O que o time do caso fez, e por quê?"
    opcoes:
      - texto: "Registrou o pedido e só mudaria o escopo por decisão conjunta."
        correta: true
        explicacao: "A ideia não se perde, quem pediu tem resposta, e o prazo não muda sem que ninguém perceba."
      - texto: "Incluiu, porque a lista e o fluxo já existiam."
        explicacao: "Férias têm outros campos, regras e aprovadores. É assim que um projeto pequeno deixa de terminar."
      - texto: "Recusou sem registrar, porque o plano estava fechado."
        explicacao: "A ideia podia ser boa, e quem pediu ficaria sem saber o que aconteceu com ela."
  - tipo: quiz
    enunciado: "Carla quer o **tempo médio até a decisão**. No plano original, só havia Título, Solicitante, Status, Data e Área. Por que isso exigiu mudar os dados?"
    opcoes:
      - texto: "Porque o Power BI não calcula médias a partir de uma lista."
        explicacao: "Ele calcula médias de qualquer fonte. Pense em quais datas a conta precisa."
      - texto: "Porque nenhuma coluna guardava quando a decisão aconteceu."
        correta: true
        explicacao: "A conta precisa de duas datas, e só existia a da criação. Nenhum relatório mede o que não foi gravado."
      - texto: "Porque a coluna Status aceita só quatro valores."
        explicacao: "O status diz qual foi a decisão. Ele não diz em que dia ela veio."
      - texto: "Porque a Data precisava ser convertida em texto."
        explicacao: "Como texto, a data ficaria mais difícil de usar em uma conta."
  - tipo: quiz
    enunciado: |
      Um registro de decisão do projeto diz:

      ```text
      Decisão: os pedidos entram pela lista do SharePoint.
      Opções:  lista ou tabela no SQL Server.
      Motivo:  volume baixo e conector padrão no app.
      ```

      Que informação falta para o time saber quando essa decisão deixa de valer?
    opcoes:
      - texto: "O nome de quem configurou a lista."
        explicacao: "Ajuda a saber a quem perguntar, mas não diz quando a escolha perde o sentido."
      - texto: "O passo a passo para refazer a lista."
        explicacao: "Isso é instrução de montagem. O registro existe para explicar a escolha."
      - texto: "A condição de revisão e o que se perdeu com a escolha."
        correta: true
        explicacao: "Algo como \"revisar se houver muitas tabelas relacionadas\". Com a perda e o gatilho escritos, ninguém precisa reabrir a discussão do zero."
---

Os pedidos de compra e de acesso da área chegavam por mensagem. Alguns se perdiam, e a coordenação não sabia quantos estavam parados. Este módulo analisa a solução que resolveu isso, do plano à apresentação. Tudo já está pronto na história, com números pequenos, para dar para conferir cada conta. O trabalho aqui é entender **por que** ficou assim.

## O problema cabe em uma frase

O plano começou por esta frase:

> A equipe pede compras e acessos por mensagem. Os pedidos se perdem, e a coordenação não sabe quantos estão parados.

Repare no que não aparece: SharePoint, app, fluxo. Isso é solução. A primeira versão da frase era "precisamos de um aplicativo de pedidos", e ela já decidia antes de entender. Se a resposta fosse um formulário simples, ninguém teria percebido.

Depois veio a lista de quem usa e do que cada pessoa precisa:

| Quem | Precisa |
|---|---|
| Ana, solicitante | Registrar um pedido pelo celular e saber em que pé está |
| Bruno, gestor | Decidir com a informação na tela, sem abrir a lista |
| Carla, coordenação | Ver o volume por área, o que está parado e quanto demora uma decisão |

## O escopo inclui o que ficou de fora

**Escopo** é o que será entregue. O plano escreveu os dois lados:

| Entra | Fica de fora |
|---|---|
| Criar pedido pelo app | Anexos |
| Aprovar ou recusar, com comentário | Segunda alçada de aprovação |
| Avisar quem pediu | Controle de férias |
| Painel de pendências e relatório mensal | Edição de um pedido já enviado |

A coluna da direita evita a frase "mas eu achei que tinha". O teste usado foi: sem isso, a solução ainda resolve o problema da primeira frase? Sem anexos, resolve. Sem avisar quem pediu, não.

O controle de férias apareceu no meio do caminho, como sugestão. O pedido foi anotado, com o custo, e só entraria por decisão conjunta. Dizer "sim" na hora faria o prazo mudar em silêncio. Dizer "não" sem anotar perderia a ideia.

## Critérios de pronto: sim ou não

**Critério de pronto** é uma afirmação que outra pessoa confere sem ajuda. O formato "quando… então…" obriga a dizer a ação e o resultado:

1. Quando Ana salva um pedido, então ele aparece na lista com Status `Aberta`.
2. Quando o fluxo começa, então Bruno recebe **um** pedido de aprovação.
3. Quando Bruno aprova, então o Status vira `Aprovada`, e Ana é avisada.
4. Quando Bruno recusa, então o Status vira `Recusada`, e Ana recebe o comentário.
5. Quando ninguém responde no prazo, então o responsável pelo fluxo é avisado.
6. Quando o relatório é atualizado, então o total por status é igual ao da lista.

O quinto é o caminho que dá errado, e quase ficou de fora. É também um dos que mais acontecem.

Compare com a primeira tentativa: "o app é rápido e fácil". Duas pessoas podem discordar disso, e as duas estarão certas.

## Seis peças e o papel de cada uma

```text
 Ana (celular)                                 Bruno (Teams)
    | cria                                pede ^   | responde
    v                                          |   v
 +-----+   grava   +-------+   dispara   +---------+
 | App | --------> | Lista | ----------> |  Fluxo  | --> avisa Ana
 |     | <-------- |       | <---------- |         |
 +-----+    lê     +-------+  atualiza   +---------+
                                              | grava uma cópia
                                              v
                                        +------------+
                                        | SQL Server |
                                        +------------+
                                    lê |              | lê, 1x por dia
                                       v              v
                                    +-----+     +-----------+
                                    | API |     | Relatório | --> Carla
                                    +-----+     +-----------+
                                       |
                                       v
                             Painel web de pendências
```

| Peça | Papel no caso |
|---|---|
| Lista "Solicitações" | Onde o pedido nasce e muda de status |
| App (Power Apps) | A tela da Ana |
| Fluxo (Power Automate) | Pede a decisão, atualiza o status, avisa e grava a cópia |
| Tabela `dbo.Solicitacoes` | Histórico para consulta, com a data da decisão |
| API (Node.js) | Entrega os dados ao painel, só para leitura |
| Relatório (Power BI) | Volume, pendências e tempo de decisão |

App e relatório não conversam entre si, e o painel não conhece a lista. Cada um fala com o lugar onde o dado está. Por isso, dá para trocar o painel sem tocar no app.

Em cada seta, o plano respondeu a três perguntas: com a conta de quem isso acontece, com que atraso e o que ocorre se falhar. A seta do relatório, por exemplo: conta de serviço, até um dia de atraso e, se falhar, números antigos na tela.

## Lista ou tabela: por que as duas

A mesma informação caberia em qualquer uma:

| Critério | Lista do SharePoint | Tabela no SQL Server |
|---|---|---|
| Conector no Power Apps e no Power Automate | Padrão | Premium |
| Banco na rede interna | Não se aplica | Precisa de gateway |
| Relações entre tabelas | Colunas de pesquisa, para casos simples | Chaves estrangeiras e JOIN |
| Regras de integridade | Validação básica | `CHECK`, `NOT NULL`, transações |
| Ver e corrigir um dado | Pela tela da lista | Exige ferramenta e conhecimento |

São uns 40 pedidos por mês e 60 pessoas no app, com licenças padrão. Se o app gravasse direto no banco, a licença premium seria exigida de quem o usa. Com a lista na entrada, só o fluxo fala com o SQL Server, e a licença premium fica restrita a ele.

E por que não ficar só com a lista? Porque o painel web consome a API, e a API lê o banco. Se não houvesse painel, a tabela seria uma peça a mais para manter, e a escolha certa seria não ter.

O time escreveu a decisão assim:

```text
Contexto:  40 pedidos por mês, licenças padrão, painel web já em uso.
Opções:    só lista; só tabela; lista na entrada e tabela para consulta.
Decisão:   lista na entrada e tabela para consulta.
Perda:     o dado existe em dois lugares e pode divergir se o fluxo falhar.
Revisar se: o painel web for desligado, ou surgirem várias tabelas relacionadas.
```

As duas últimas linhas são as que mais ajudam depois. A documentação da Microsoft chama esse texto de **registro de decisão de arquitetura**.

## A pergunta que mudou os dados

Carla pediu o tempo médio até a decisão. A lista tinha a data da solicitação e o status atual, e nenhuma coluna dizia **quando** a decisão aconteceu. Nenhum relatório mede o que não foi gravado.

A tabela ganhou a coluna `DecididaEm`, preenchida pelo fluxo. Descobrir isso no plano custou uma coluna. Na véspera da entrega, teria custado o indicador, porque as decisões passadas não teriam data.

## Confusões comuns

**"O plano descreve as telas."** "Uma tela com três botões" não diz se o problema foi resolvido. O que se confere é o resultado.

**"SQL Server é mais profissional."** A ferramenta certa é a que responde ao problema com o menor número de peças. Cada peça a mais precisa de alguém que cuide dela.

**"A licença a gente vê depois."** Conector premium, gateway e ambientes dependem da empresa. Um desenho feito em volta de algo que o time não tem precisa ser refeito.

## O que levar daqui

- O problema cabe em uma frase e não cita ferramenta.
- O que fica de fora se escreve junto com o que entra.
- Critério de pronto tem resposta sim ou não, inclusive para o caminho que falha.
- Uma decisão registra as opções, a perda e quando deve ser revista.
- Para cada pergunta do relatório, precisa existir a coluna que responde.
