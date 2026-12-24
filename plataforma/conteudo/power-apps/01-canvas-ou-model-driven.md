---
titulo: Canvas ou model-driven
resumo: Entender os dois tipos de aplicativo do Power Apps, escolher entre eles pelo processo e pelos dados, e reconhecer o que exige licença premium.
nivel: basico
tipo: aula
duracaoMin: 60
objetivos:
  - Explicar a diferença entre um aplicativo de tela e um baseado em modelo
  - Escolher o tipo de app a partir do processo e de onde estão os dados
  - Reconhecer o que torna um app premium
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
    descricao: "Explica a lógica das licenças e dos conectores premium. É de 2022, então ignore preços e nomes de planos e fique com o raciocínio."
referencias:
  - titulo: Visão geral da criação de aplicativos no Power Apps
    url: https://learn.microsoft.com/pt-br/power-apps/maker/
    descricao: Os tipos de aplicativo e o que caracteriza cada um.
    tipo: documentacao
  - titulo: Designação de licença do aplicativo
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/license-designation
    descricao: O que faz um app ser padrão ou premium, com a limitação sobre fluxos.
    tipo: documentacao
  - titulo: Perguntas frequentes sobre licenciamento do Power Apps
    url: https://learn.microsoft.com/pt-br/power-platform/admin/powerapps-licensing-faq
    descricao: Regras de licença para criar e para usar apps, inclusive com Dataverse e SQL Server.
    tipo: documentacao
  - titulo: Microsoft Learn - Introdução aos aplicativos de tela do Power Apps
    url: https://learn.microsoft.com/pt-br/training/modules/get-started-with-powerapps/
    descricao: Módulo em português, no navegador. Leia as unidades de conceito, pule os dois exercícios de criação e responda ao "Teste seus conhecimentos". A leitura é livre; entrar com uma conta gratuita só serve para registrar o resultado.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "O time registra solicitações em uma lista do SharePoint e quer uma tela simples no celular, com botões grandes. Todos têm Microsoft 365, e não há verba para novas licenças. Qual é o melhor ponto de partida?"
    opcoes:
      - texto: "Um aplicativo de tela com os dados copiados para o Dataverse."
        explicacao: "O tipo de app combina com o pedido, mas o Dataverse torna o app premium, e a verba não existe."
      - texto: "Um aplicativo baseado em modelo que lê a lista do SharePoint."
        explicacao: "Esse tipo trabalha sobre tabelas do Dataverse. A lista teria que ser migrada, e o layout não ficaria sob controle do time."
      - texto: "Um aplicativo de tela conectado à lista do SharePoint."
        correta: true
        explicacao: "O dado já está em um conector padrão, e o desenho da tela precisa ser controlado. Falta só confirmar se as licenças da empresa cobrem o uso."
      - texto: "Um aplicativo de tela com a lista copiada para o SQL Server."
        explicacao: "O SQL Server é um conector premium. A cópia traria custo e uma segunda versão dos dados, sem ganho para esse caso."
  - tipo: quiz
    enunciado: "Um processo novo vai controlar clientes, contratos, aditivos e responsáveis, com regras de acesso por cargo. As telas são quase todas de lista e formulário, e a empresa já paga licenças premium. O que pesa a favor do aplicativo baseado em modelo?"
    opcoes:
      - texto: "Ele permite posicionar cada campo e cada botão com liberdade total."
        explicacao: "Essa é a característica do outro tipo de app. Pense em quem desenha a tela em cada um."
      - texto: "Ele gera listas, buscas e formulários a partir das tabelas e das relações."
        correta: true
        explicacao: "Com muitas tabelas relacionadas e telas parecidas, a interface gerada poupa semanas. A segurança por perfil do Dataverse cobre as regras por cargo."
      - texto: "Ele funciona com qualquer conector, inclusive planilhas."
        explicacao: "Quem aceita vários conectores é o outro tipo. O baseado em modelo depende de um banco específico."
      - texto: "Ele dispensa licença quando os dados são da própria empresa."
        explicacao: "A origem dos dados não muda a licença. O que conta é o conector usado."
  - tipo: quiz
    enunciado: |
      Veja os conectores de quatro aplicativos de tela:

      | App | Conectores usados |
      |---|---|
      | Vistoria | SharePoint |
      | Pedidos | SharePoint, SQL Server |
      | Contratos | Dataverse |
      | Estoque | SharePoint, com gateway local |

      Quais deles são premium?
    opcoes:
      - texto: "Só Contratos."
        explicacao: "O Dataverse é premium, mas não é o único item da tabela que muda a classe do app."
      - texto: "Contratos e Pedidos."
        explicacao: "Os dois são premium. Falta avaliar o que o texto diz sobre o caminho até a rede interna."
      - texto: "Todos, porque usam conectores."
        explicacao: "Usar conector não basta. Existe uma classe de conector que mantém o app como padrão."
      - texto: "Pedidos, Contratos e Estoque."
        correta: true
        explicacao: "SQL Server e Dataverse são conectores premium, e o gateway local também torna o app premium. Vistoria usa só um conector padrão."
  - tipo: quiz
    enunciado: "Um app tem 40 usuários. Só 2 deles abrem a tela que consulta o SQL Server. Todo o resto usa SharePoint. Quem precisa de licença premium?"
    opcoes:
      - texto: "Os 40, porque a classificação vale para o app inteiro."
        correta: true
        explicacao: "Um único conector premium muda a classe do app, e cada pessoa que o abre precisa da licença. Separar a consulta em outro app seria uma saída a avaliar."
      - texto: "Só os 2 que abrem a tela do SQL Server."
        explicacao: "A licença não é medida por tela visitada. Veja a que a classificação se aplica."
      - texto: "Só quem criou o app e a conexão com o banco."
        explicacao: "Criar é a parte que costuma não exigir licença. A cobrança aparece em outro momento."
      - texto: "Ninguém, porque a maior parte dos dados está no SharePoint."
        explicacao: "A proporção entre os conectores não entra na conta."
  - tipo: quiz
    enunciado: "Os detalhes do app mostram a designação **Padrão**, mas um botão chama um fluxo que usa o conector HTTP. O que isso significa?"
    opcoes:
      - texto: "O HTTP vira um conector padrão quando está dentro de um fluxo."
        explicacao: "A classe do conector não muda com o lugar em que ele é usado."
      - texto: "Os usuários ainda precisam de licença premium, porque a designação não considera o fluxo."
        correta: true
        explicacao: "É uma limitação conhecida e documentada. Ao avaliar a licença, some os conectores do app com os dos fluxos que ele chama."
      - texto: "O fluxo vai falhar, porque um app padrão não pode chamar fluxos."
        explicacao: "Apps padrão podem chamar fluxos. A questão está na licença de quem usa."
      - texto: "Só o dono do fluxo precisa de licença premium."
        explicacao: "Quem aciona o fluxo pelo app também entra na regra. Releia a parte sobre fluxos."
  - tipo: quiz
    enunciado: "Um colega viu uma demonstração bonita e quer um aplicativo de tela para um sistema com 20 tabelas e umas 40 telas de cadastro parecidas. Qual é o principal risco?"
    opcoes:
      - texto: "O app não abrir no celular, porque esse tipo só funciona no computador."
        explicacao: "Aplicativos de tela funcionam no celular. A adaptação dá trabalho, mas é possível."
      - texto: "O app ser classificado como premium por ter muitas telas."
        explicacao: "A quantidade de telas não interfere na licença. O que importa são os conectores."
      - texto: "Cada lista, busca e formulário ter que ser construído e mantido à mão."
        correta: true
        explicacao: "No aplicativo de tela, tudo o que aparece é trabalho de quem cria. Com dezenas de cadastros parecidos, vale comparar com o tipo que gera essas telas."
      - texto: "Os dados ficarem presos dentro do app, sem um banco por trás."
        explicacao: "Os dados continuam na fonte conectada, nos dois tipos de aplicativo."
---

Alguém do time pede: "dá para transformar esta lista do SharePoint em um aplicativo?". Há duas decisões que são caras de mudar depois: o tipo de app e o que ele vai exigir de licença. As duas começam pela mesma pergunta: onde estão os dados?

## Aplicativo de tela: alguém desenha a experiência

O **aplicativo de tela** (canvas app) nasce vazio. Quem cria posiciona cada botão, lista e campo, e escreve fórmulas para dizer o que cada um faz. Os dados vêm de **conectores**, que são as pontes prontas entre o Power Apps e outros serviços: SharePoint, SQL Server, Dataverse, Outlook e muitos outros.

O ganho é o controle sobre a aparência e a liberdade de fonte. Em troca, tudo é trabalho de quem cria: a navegação, a adaptação ao celular, as mensagens de erro.

## Aplicativo baseado em modelo: os dados desenham as telas

O **aplicativo baseado em modelo** (model-driven app) começa pelas tabelas. Você descreve os dados, as relações, os formulários e as listas, e o Power Apps monta a interface, já adaptada a computador e celular.

Ele depende do **Dataverse**, o banco de dados da própria Power Platform, que cuida de tabelas, relações e segurança por perfil. Ninguém escolhe a posição de cada botão, mas também ninguém precisa construir listas, buscas e formulários do zero.

| Critério | De tela | Baseado em modelo |
|---|---|---|
| Ponto de partida | A experiência de quem usa | O modelo de dados |
| Fonte de dados | Vários conectores | Dataverse |
| Layout | Livre, feito à mão | Gerado, com ajustes |
| Adaptação ao celular | Precisa ser construída | Automática |
| Bom para | Tarefa focada, uso em campo | Processo com muitas tabelas e regras |
| Licença | Padrão ou premium | Premium |

## O que torna um app premium

Cada conector tem uma classe, e o app herda a mais alta:

- **Padrão**: usa apenas conectores padrão, como o SharePoint. Algumas licenças do Microsoft 365 já incluem esse uso.
- **Premium**: usa pelo menos um conector premium (SQL Server, Dataverse), um conector personalizado ou um **gateway local**, o programa que liga a nuvem à rede interna da empresa. Cada pessoa que abre o app precisa de uma licença do Power Apps.

A classificação vale para o app inteiro. Se uma única tela consulta o SQL Server, todos os usuários entram na regra, até os que nunca abrem aquela tela.

Três detalhes costumam surpreender:

1. Criar um app de tela não exige licença. A cobrança aparece na hora de usar. Por isso o problema costuma surgir tarde: funciona para quem criou e pede licença para os outros.
2. Um fluxo do Power Automate com conector premium, chamado pelo app, exige licença de quem usa, mesmo que o app apareça como **Padrão**. A tela de detalhes não olha para dentro dos fluxos.
3. Em um **ambiente gerenciado**, uma modalidade com mais controles para o administrador, até o app padrão exige licença premium de quem usa.

As regras e os planos mudam com frequência. O que a empresa tem contratado é uma informação interna, que se confirma com o mentor.

## Três pedidos, três respostas

Veja como as mesmas perguntas levam a escolhas diferentes:

| Pedido | Tipo | Fonte | Classe |
|---|---|---|---|
| Checklist de vistoria no celular, com foto | Tela | SharePoint | Padrão |
| Controle de contratos, com clientes, aditivos e regras por cargo | Baseado em modelo | Dataverse | Premium |
| Consulta de pedidos que já estão em um SQL Server interno | Tela | SQL Server com gateway | Premium |

No primeiro, a experiência no celular manda no desenho. No segundo, há várias tabelas relacionadas e muitas telas parecidas, e o modelo gera quase tudo. No terceiro, o dado já existe e deve ficar onde está.

O segundo caso também poderia ser um app de tela. Nesse caso, a justificativa teria que explicar por que vale a pena desenhar cada cadastro à mão.

## O raciocínio no app de Solicitações

O módulo inteiro usa como exemplo a lista "Solicitações" do SharePoint, com Título, Solicitante, Status, Data e Área. A decisão foi tomada assim:

1. **Onde estão os dados?** Em uma lista que já funciona. Mover para o Dataverse custaria tempo e licença.
2. **Quantas tabelas?** Duas: "Solicitações" e "Áreas". Não há uma rede de relações.
3. **Quem usa e onde?** Qualquer pessoa do time, no celular, para criar e acompanhar pedidos. A tela precisa ser curta.
4. **Há regras complexas de acesso?** Não nesta versão.

Resultado: aplicativo de tela, com conector padrão. Se amanhã o processo ganhar contratos, fornecedores e permissões por cargo, a resposta pode mudar. Por isso se registra a decisão junto com o motivo.

## Confusões comuns

- **"O app de tela é o moderno, e o outro é o antigo."** São duas formas de trabalhar, para problemas diferentes. Nenhuma substitui a outra.
- **"A demonstração ficou linda, então é o tipo certo."** Uma tela pronta impressiona, mas quarenta cadastros feitos à mão consomem semanas. Conte tabelas e telas antes de decidir.
- **"Só duas pessoas usam a parte premium."** A licença é por app, e não por tela.
- **"Depois trocamos de banco."** As fórmulas mudam conforme a fonte. Trocar no fim significa revisar filtros e gravações.
- **"O app sumiu."** Apps ficam em **ambientes**, espaços separados dentro da mesma organização. O que foi criado em um não aparece no outro.

## O que levar daqui

- App de tela parte da experiência. App baseado em modelo parte dos dados, e os dados ficam no Dataverse.
- Um único conector premium torna o app premium para todos os usuários.
- Fluxos chamados pelo app também contam, mesmo que a designação não mostre.
- Para uma lista do SharePoint e uso no celular, o app de tela é o caminho mais curto.
