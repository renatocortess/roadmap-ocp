---
titulo: "Planejar a solução: problema, escopo e critérios de pronto"
resumo: Definir o que a solução resolve, desenhar as peças e escolher entre lista do SharePoint e tabela SQL com uma justificativa.
nivel: intermediario
tipo: aula
duracaoMin: 120
objetivos:
  - Escrever o problema, os usuários e o que fica fora do escopo em uma página
  - Transformar requisitos em critérios de pronto que outra pessoa consiga conferir
  - Desenhar a arquitetura da solução em um diagrama simples
  - Escolher onde guardar os dados e registrar o motivo
videos:
  - youtubeId: "9RaDO0fwerw"
    titulo: "Levantamento de Requisitos e Regras de Negócio | Software Além do Código - Aula 2"
    canal: "Hello Codes"
    idioma: pt
    duracaoSeg: 1138
    descricao: "Diferencia requisito funcional, não funcional e regra de negócio com exemplos. Assista antes de escrever o seu plano."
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
  - titulo: Visão geral da conexão com o SQL Server no Power Apps
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/connections/sql-connection-overview
    descricao: O que é preciso para um app usar tabelas do SQL Server.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Qual destes é um critério de pronto que outra pessoa consegue conferir sem falar com você?"
    opcoes:
      - texto: "O app é rápido e fácil de usar, e as pessoas do time gostam da experiência."
        explicacao: "Rápido e fácil para quem? Duas pessoas podem discordar, e as duas estarão certas."
      - texto: "Uma solicitação criada no app aparece na lista com Status `Aberta`."
        correta: true
        explicacao: "Tem uma ação e um resultado que se vê. Qualquer pessoa repete e responde sim ou não."
      - texto: "O fluxo de aprovação está bem feito."
        explicacao: "\"Bem feito\" é uma opinião. Diga o que acontece quando o gestor aprova, recusa ou não responde."
  - tipo: quiz
    enunciado: "Na segunda semana, um colega pede que o app também controle férias. O que fazer?"
    opcoes:
      - texto: "Incluir, porque a lista e o fluxo já existem e o trabalho extra parece pequeno."
        explicacao: "Férias têm outros campos, regras e aprovadores. É assim que um projeto pequeno deixa de terminar."
      - texto: "Ignorar o pedido, já que o plano está fechado."
        explicacao: "A ideia pode ser boa e se perderia. E quem pediu ficaria sem resposta."
      - texto: "Anotar como próximo passo e conferir com o mentor se muda a prioridade."
        correta: true
        explicacao: "O pedido fica registrado, e o escopo só muda por decisão consciente."
  - tipo: quiz
    enunciado: "A lista \"Solicitações\" recebe uns 40 itens por mês, e o time só tem licenças padrão. Alguém sugere usar SQL Server \"porque é mais profissional\". Qual argumento pesa mais na decisão?"
    opcoes:
      - texto: "O volume cabe no SharePoint, e o conector do SQL Server exigiria licença premium."
        correta: true
        explicacao: "A escolha responde ao problema: volume, licença, relações e quem mantém. Aqui o SQL Server traria custo sem resolver nada que esteja faltando."
      - texto: "O SQL Server não funciona com o Power Apps."
        explicacao: "Funciona, por um conector próprio, e com gateway quando o banco está na rede interna."
      - texto: "Listas do SharePoint são sempre melhores que bancos de dados para qualquer aplicativo interno."
        explicacao: "Não são. Com muitas tabelas relacionadas ou regras de integridade fortes, o banco ganha."
  - tipo: pratico
    enunciado: |
      Escreva o `plano.md` do seu projeto, com no máximo duas páginas: problema, usuários, escopo, fora do escopo, diagrama, decisão de dados e critérios de pronto.

      Está pronto quando houver pelo menos seis critérios de pronto, todos com resposta sim ou não, e o mentor tiver aprovado o plano em um pull request.
    solucao: |
      Um exemplo resumido, para comparar com o seu:

      ```text
      # Plano: Solicitações internas

      ## Problema
      Pedidos chegam por mensagem, e ninguém sabe a situação de cada um.

      ## Usuários
      - Solicitante: cria e acompanha pelo celular.
      - Gestor: aprova ou recusa.
      - Coordenação: vê volume e pendências por área.

      ## No escopo
      Criar, aprovar, avisar o resultado e acompanhar em um relatório.

      ## Fora do escopo
      Anexos, férias, segunda alçada de aprovação.

      ## Decisão de dados
      Lista do SharePoint. Motivo: volume baixo e conector padrão.
      Revisar se: surgirem mais de duas tabelas relacionadas.

      ## Critérios de pronto
      1. Solicitação criada no app aparece na lista com Status Aberta.
      2. O gestor recebe um pedido de aprovação, e só um.
      3. Aprovar muda o Status para Aprovada e avisa o solicitante.
      4. Recusar muda o Status para Recusada e envia o comentário.
      5. Sem resposta no prazo, o responsável pelo fluxo é avisado.
      6. O total por status no relatório é igual ao da lista.
      ```

      Revise procurando palavras como "rápido", "fácil" e "adequado". Cada uma esconde uma pergunta que alguém fará no dia da apresentação.
---

Você já tem uma lista, um app, um fluxo e sabe montar um relatório. A tentação é sair ligando tudo. O risco é passar a semana integrando e descobrir, na apresentação, que a pergunta do gestor não tem resposta. Uma tarde de planejamento custa menos que isso.

## Comece pelo problema, em uma frase

Um bom enunciado diz quem sofre, com o quê e qual é a consequência:

> A equipe de Operações pede compras e acessos por mensagem. Os pedidos se perdem, e a coordenação não sabe quantos estão parados.

Repare no que não aparece: SharePoint, app, fluxo. Isso é solução. Se a ferramenta está na frase do problema, você já decidiu antes de entender.

Depois, liste quem usa e o que cada pessoa precisa fazer:

| Quem | Precisa |
|---|---|
| Ana, solicitante | Registrar um pedido em menos de um minuto e saber em que pé está |
| Bruno, gestor | Decidir com a informação na tela e sem abrir a lista |
| Carla, coordenação | Ver volume por área e o que está parado |

## O que fica de fora é parte do plano

**Escopo** é o que você vai entregar. Escreva também o que **não** vai: anexos, segunda alçada, histórico de alterações. Uma lista curta de exclusões evita a frase "mas eu achei que tinha".

Para decidir, pergunte: sem isso, a solução ainda resolve o problema da primeira frase? Se resolve, fica para depois.

## Critérios de pronto: sim ou não

**Critério de pronto** é uma afirmação que outra pessoa confere sem a sua ajuda. O formato "quando… então…" ajuda:

- Quando Ana salva uma solicitação, então ela aparece na lista com Status `Aberta`.
- Quando Bruno recusa, então o Status vira `Recusada`, e Ana recebe o comentário.
- Quando Carla abre o relatório, então o total por status é igual ao da lista.

Inclua pelo menos um caso que dá errado. "Quando ninguém responde no prazo" costuma ser esquecido, e é o que mais acontece.

Esses critérios viram o roteiro de testes da terceira aula. Se um deles não dá para testar, reescreva agora.

## Desenhe as peças e as setas

O diagrama não precisa de ferramenta especial. Precisa mostrar o que existe, quem fala com quem e em que direção:

```text
  Ana (celular)                                   Bruno (Teams)
      |                                               ^   |
      | cria                              pede decisão|   |responde
      v                                               |   v
 +-----------+   grava   +----------------+  dispara  +----------------+
 | App       | --------> | Lista          | --------> | Fluxo          |
 | Power Apps| <-------- | "Solicitações" | <-------- | Power Automate |
 +-----------+    lê     +----------------+  atualiza +----------------+
                                |                          |
                                | lê, em horário marcado   | avisa Ana
                                v
                         +----------------+
                         | Relatório      | <---- Carla (navegador)
                         | Power BI       |
                         +----------------+
```

Em cada seta, pergunte: com a conta de quem isso acontece? Com que atraso? O que ocorre se falhar? As três respostas revelam quase todos os problemas da próxima aula.

Repare que a lista está no centro. App, fluxo e relatório não conversam entre si. Eles leem e gravam no mesmo lugar, e por isso dá para trocar uma peça sem refazer as outras.

## Lista do SharePoint ou tabela no SQL Server?

A mesma informação cabe nos dois. O que muda é o que vem junto:

| Critério | Lista do SharePoint | Tabela no SQL Server |
|---|---|---|
| Licença no Power Apps e no Power Automate | Conector padrão | Conector premium |
| Banco na rede interna | Não se aplica | Precisa de gateway |
| Volume | Milhares de itens, com atenção aos limites de consulta | Milhões de linhas |
| Relações entre tabelas | Colunas de pesquisa, para casos simples | Chaves estrangeiras e JOIN |
| Regras de integridade | Validação básica | `CHECK`, `NOT NULL`, transações |
| Ver e corrigir um dado | Pela tela da lista | Exige uma ferramenta e conhecimento |
| Acesso | Por conta, no site e na lista | Depende de como a conexão é feita |

Para o cenário deste módulo, a **lista** é a escolha natural: volume baixo, duas tabelas e conectores padrão. A **tabela** `dbo.Solicitacoes` faz sentido se outro sistema já grava nela, se a API do módulo Node.js for a porta de entrada ou se o volume for crescer muito.

Não escolha pelo que parece mais avançado. Escolha e escreva quando a escolha deixaria de valer: "revisar se passarmos de duas tabelas relacionadas". Uma decisão com data de validade é mais honesta que uma certeza.

Registre em poucas linhas o contexto, as opções, a decisão e o que você aceita perder. A documentação da Microsoft chama isso de **registro de decisão de arquitetura**.

## O relatório também entra no plano

Só dá para medir o que foi gravado. Se Carla quer o tempo médio até a decisão, alguém precisa gravar quando ela aconteceu, e a lista padrão só tem a data da solicitação. Descobrir isso agora custa uma coluna. Descobrir na véspera custa o indicador.

Para cada pergunta do relatório, aponte a coluna que responde. Se não houver, mude os dados ou tire a pergunta do escopo.

## Erros comuns

**Plano que descreve telas, e não resultados.** "Tela com três botões" não diz se o problema foi resolvido. Volte aos critérios.

**Escopo que cresce em silêncio.** Cada acréscimo parece pequeno. Anote cada um, com o custo, e decida com o mentor.

**Supor licença e permissão.** Conector premium, gateway e ambiente com soluções dependem da empresa. Confirme antes de desenhar em volta deles.

**Planejar sozinho.** Mostre a página a alguém que faria o papel de Ana ou de Bruno. Dez minutos de conversa mudam o plano.

## O que levar daqui

- O problema cabe em uma frase e não cita ferramenta.
- O que fica de fora se escreve junto com o que entra.
- Critério de pronto tem resposta sim ou não, inclusive para o caminho que falha.
- Em cada seta do diagrama: conta, atraso e falha.
- Escolha a fonte de dados pelo problema e registre quando a escolha deixaria de valer.
