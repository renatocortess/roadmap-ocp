---
titulo: Canvas ou model-driven
resumo: Escolher entre aplicativo de tela e aplicativo baseado em modelo, e descobrir se o app vai exigir licença premium.
nivel: basico
tipo: aula
duracaoMin: 75
objetivos:
  - Explicar a diferença entre um aplicativo de tela e um baseado em modelo
  - Escolher o tipo de app a partir do processo e de onde estão os dados
  - Identificar o que torna um app premium e onde conferir isso no portal
videos:
  - youtubeId: "T64BxpI14kw"
    titulo: "Treinamento PowerApps Módulo Básico - Aula I - Introdução e conceitos importantes"
    canal: "Romão's"
    idioma: pt
    duracaoSeg: 669
    descricao: "Apresenta canvas, model-driven, dados, fluxos e soluções em uma visão geral. É de 2019: os conceitos valem, mas as telas do portal mudaram."
  - youtubeId: "cR40278SxOM"
    titulo: "Guia de Licenciamento do Power Apps - Tudo Sobre licenças - Quanto custa - COMPLETO"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 1414
    descricao: "Explica a lógica das licenças e dos conectores premium. É de 2022, então ignore preços e nomes de planos e confirme as regras nas referências desta aula."
referencias:
  - titulo: Visão geral da criação de aplicativos no Power Apps
    url: https://learn.microsoft.com/pt-br/power-apps/maker/
    descricao: Os tipos de aplicativo e como começar cada um.
    tipo: documentacao
  - titulo: Designação de licença do aplicativo
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/license-designation
    descricao: O que faz um app ser padrão ou premium e onde ver essa informação.
    tipo: documentacao
  - titulo: Perguntas frequentes sobre licenciamento do Power Apps
    url: https://learn.microsoft.com/pt-br/power-platform/admin/powerapps-licensing-faq
    descricao: Regras de licença para criar e para usar apps, inclusive com Dataverse e SQL Server.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O time registra solicitações em uma lista do SharePoint e quer uma tela simples no celular, com botões grandes. Todos têm Microsoft 365, e não há verba para novas licenças. Qual é o melhor ponto de partida?"
    opcoes:
      - texto: "Um aplicativo de tela conectado à lista do SharePoint."
        correta: true
        explicacao: "O dado já está no SharePoint, que é um conector padrão, e o layout precisa ser controlado. Falta só confirmar se a licença do Microsoft 365 da empresa cobre o uso."
      - texto: "Um aplicativo baseado em modelo sobre a mesma lista."
        explicacao: "Apps baseados em modelo trabalham sobre tabelas do Dataverse e são premium. Seria preciso mover os dados e comprar licenças."
      - texto: "Um aplicativo de tela com os dados copiados para o Dataverse."
        explicacao: "O tipo de app está certo, mas o Dataverse torna o app premium sem trazer ganho para esse caso."
  - tipo: quiz
    enunciado: "Um app de tela usa SharePoint e uma tabela do SQL Server. Como ele é classificado?"
    opcoes:
      - texto: "Padrão, porque a maior parte dos dados está no SharePoint."
        explicacao: "A proporção não conta. Um único conector premium já muda a classificação."
      - texto: "Padrão para quem só lê e premium para quem grava."
        explicacao: "A classificação é do app inteiro, e não da ação de cada pessoa."
      - texto: "Premium, e cada pessoa que abre o app precisa de licença para isso."
        correta: true
        explicacao: "O SQL Server é um conector premium. Basta um para o app ser premium para todos os usuários."
  - tipo: quiz
    enunciado: "Os detalhes do app mostram a designação **Padrão**, mas um botão chama um fluxo que usa o conector HTTP. O que isso significa?"
    opcoes:
      - texto: "O HTTP é um conector padrão quando está dentro de um fluxo."
        explicacao: "O conector HTTP é premium. O lugar onde ele é usado não muda a classe dele."
      - texto: "Os usuários ainda precisam de licença premium, porque o portal não considera os conectores do fluxo."
        correta: true
        explicacao: "É uma limitação conhecida e documentada. Ao avaliar licença, some os conectores do app com os dos fluxos que ele chama."
      - texto: "O fluxo vai falhar, porque um app padrão não pode chamar fluxos."
        explicacao: "Apps padrão podem chamar fluxos. O que muda é a licença exigida quando o fluxo usa algo premium."
  - tipo: pratico
    enunciado: |
      Para cada situação, escreva o tipo de app, a fonte de dados e se ele tende a ser padrão ou premium:

      1. Checklist de vistoria no celular, com foto, gravando em uma lista do SharePoint.
      2. Controle de contratos com clientes, contratos, aditivos e responsáveis, regras por cargo e telas de consulta parecidas entre si. Ainda não existe base de dados.
      3. Consulta de pedidos que já estão em um SQL Server interno da empresa.

      Está pronto quando cada linha tiver uma justificativa de uma frase.
    solucao: |
      | Situação | Tipo | Fonte | Classificação |
      |---|---|---|---|
      | 1. Vistoria | Tela | SharePoint | Padrão |
      | 2. Contratos | Baseado em modelo | Dataverse | Premium |
      | 3. Pedidos | Tela | SQL Server com gateway | Premium |

      1. A experiência no celular manda no desenho, e o SharePoint é padrão.
      2. Há várias tabelas relacionadas, segurança por cargo e telas de formulário e lista. O modelo gera quase tudo isso.
      3. O dado já existe e deve ficar onde está. O conector do SQL Server e o gateway local são premium.

      A resposta 2 também poderia ser um app de tela. Se você escolheu isso, a justificativa precisa explicar por que vale a pena desenhar cada tela à mão.
  - tipo: pratico
    enunciado: |
      Entre em `make.powerapps.com`, confira no canto superior direito em qual **ambiente** você está e anote o nome. Depois abra **Aplicativos**, escolha um app ao qual você tenha acesso, abra **Detalhes** e procure a designação de licença.

      Está pronto quando você souber dizer o nome do ambiente e a designação do app. Se a lista estiver vazia, registre isso e pergunte ao mentor em qual ambiente você deve trabalhar.
    solucao: |
      A designação aparece como **Padrão** ou **Premium**. Se for premium, abra a lista de conexões do app e procure o conector responsável.

      O ambiente importa porque apps, conexões e fluxos ficam presos a ele. Um app criado no ambiente errado precisa ser movido depois. Por isso, confirme com o mentor qual é o de desenvolvimento antes de criar o primeiro.
---

Alguém do time pede: "dá para transformar esta lista do SharePoint em um aplicativo?". Antes de abrir a ferramenta, há duas decisões que são caras de mudar depois: o tipo de app e o que ele vai exigir de licença. As duas dependem de uma pergunta só: onde estão os dados?

## Aplicativo de tela: você desenha a experiência

O **aplicativo de tela** (canvas app) começa em uma tela em branco. Você posiciona cada botão, lista e campo, e escreve fórmulas para dizer o que cada um faz. Os dados vêm de **conectores**, que são as pontes prontas entre o Power Apps e outros serviços: SharePoint, SQL Server, Dataverse, Outlook e muitos outros.

Você ganha controle sobre a aparência e liberdade de fonte. Em troca, tudo é trabalho seu: navegação, adaptação ao celular, mensagens de erro.

## Aplicativo baseado em modelo: os dados desenham as telas

O **aplicativo baseado em modelo** (model-driven app) começa pelas tabelas. Você descreve os dados, os relacionamentos, os formulários e as exibições, e o Power Apps monta a interface, já adaptada a computador e celular.

Ele depende do **Dataverse**, o banco de dados da própria Power Platform, que cuida de tabelas, relacionamentos e segurança por perfil. Você não escolhe a posição de cada botão, mas também não precisa construir listas, buscas e formulários do zero.

| Critério | De tela | Baseado em modelo |
|---|---|---|
| Ponto de partida | A experiência do usuário | O modelo de dados |
| Fonte de dados | Vários conectores | Dataverse |
| Layout | Livre, feito por você | Gerado, com ajustes |
| Adaptação ao celular | Você constrói | Automática |
| Bom para | Tarefa focada, uso em campo | Processo com muitas tabelas e regras |
| Licença | Padrão ou premium | Premium |

## Licença padrão e premium em linhas gerais

Cada conector tem uma classe. O app herda a mais alta:

- **Padrão**: usa apenas conectores padrão, como o SharePoint. Algumas licenças do Microsoft 365 já incluem esse uso.
- **Premium**: usa pelo menos um conector premium (SQL Server, Dataverse), um conector personalizado ou um gateway local. Cada pessoa que abre o app precisa de uma licença do Power Apps.

Três detalhes costumam surpreender:

1. Criar um app de tela não exige licença. A cobrança aparece na hora de usar.
2. Um fluxo com conector premium, chamado pelo app, exige licença mesmo que o app apareça como padrão.
3. Em um **ambiente gerenciado**, uma modalidade com mais controles para o administrador, até o app padrão exige licença premium de quem usa.

As regras e os planos mudam com frequência. Use esta aula para saber o que perguntar e confirme com o mentor quais licenças a empresa tem.

## Decidir na prática: o app de Solicitações

O módulo inteiro usa a lista "Solicitações" do SharePoint, com Título, Solicitante, Status, Data e Área. Veja a decisão passo a passo:

1. **Onde estão os dados?** Em uma lista do SharePoint que já funciona. Mover para o Dataverse custaria tempo e licença.
2. **Quantas tabelas?** Duas: "Solicitações" e "Áreas". Não há uma rede de relacionamentos.
3. **Quem usa e onde?** Qualquer pessoa do time, no celular, para criar e acompanhar pedidos. A tela precisa ser curta.
4. **Há regras complexas de acesso?** Não nesta versão.

Resultado: aplicativo de tela, com conector padrão. Se amanhã o processo ganhar contratos, fornecedores, anexos e permissões por cargo, a resposta pode mudar. O registro da decisão, com o motivo, ajuda quem precisar revê-la.

Para ver o começo sem compromisso, entre em `make.powerapps.com`, escolha **Criar** e observe as opções: a partir de dados, em branco ou de um modelo pronto. Os nomes dos menus podem variar um pouco, porque o portal é atualizado com frequência.

## Erros comuns

**Escolher pelo visual da demonstração.** O app de tela parece mais bonito em um exemplo pronto, mas recriar à mão vinte telas de cadastro consome semanas. Conte tabelas e telas antes de decidir.

**Descobrir a licença no dia da entrega.** O app funciona para quem criou e pede licença para os demais. Verifique a designação assim que conectar a primeira fonte, e de novo a cada conector novo.

**Trabalhar no ambiente errado.** Ambientes são espaços separados dentro da mesma conta. Um app criado em um não aparece no outro. Se o seu app "sumiu", confira o ambiente no topo da página.

**Usar uma base premium para testar e trocar depois.** Remover o conector só muda a designação depois de publicar o app de novo, e as fórmulas podem precisar de ajuste. Comece com a fonte definitiva.

## O que levar daqui

- App de tela parte da experiência. App baseado em modelo parte dos dados, e os dados ficam no Dataverse.
- Um único conector premium torna o app premium para todos os usuários.
- Fluxos chamados pelo app também contam, mesmo que o portal não mostre.
- Para uma lista do SharePoint e uso no celular, o app de tela é o caminho mais curto.
- Licença e ambiente se confirmam com o mentor antes de começar.
