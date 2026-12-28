---
titulo: "O mapa dos módulos, semana a semana"
resumo: Conhecer os módulos da jornada, a semana de cada um e o papel de cada grupo de tecnologias.
nivel: basico
tipo: aula
duracaoMin: 35
objetivos:
  - Localizar em que semana da jornada cada módulo é estudado
  - Diferenciar os grupos de tecnologias e o papel de cada um
  - Reconhecer o processo de Solicitações como exemplo comum aos módulos
  - Escolher o próximo módulo a partir do que já foi estudado
videos:
  - youtubeId: "0e3jS1_lSFg"
    titulo: "Como Criar Apps no Power Apps e Integrar ao Power BI! + Power Automate para atualizar seu dataset"
    canal: "Rudimar | Microsoft MVP"
    idioma: pt
    duracaoSeg: 2848
    descricao: "Mostra três ferramentas da jornada trabalhando juntas: um app que grava dados, um fluxo que reage e um relatório que lê. Não é preciso assistir inteiro agora: os primeiros minutos já dão a ideia de como as peças conversam. A gravação é de 2022."
referencias:
  - titulo: "Introdução ao Microsoft Power Platform"
    url: https://learn.microsoft.com/pt-br/training/paths/describe-business-value-microsoft-power-platform/
    descricao: "Módulo oficial e curto que apresenta Power Apps, Power Automate e Power BI lado a lado. Bom para ver como a Microsoft agrupa as ferramentas que ocupam as semanas 4 a 8."
    tipo: documentacao
  - titulo: "Como a web funciona"
    url: https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works
    descricao: "Explica o caminho entre o navegador e o servidor. Ajuda a entender o papel de Node.js, React e dos dashboards HTML, estudados na semana 10."
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Você acabou de concluir o módulo de SQL Server. Pelo mapa da jornada, qual módulo vem em seguida?"
    opcoes:
      - texto: "Power Apps"
        correta: true
        explicacao: "Certo. Depois do SQL Server, nas semanas 2 e 3, vêm as semanas 4 e 5 com o Power Apps."
      - texto: "Power BI"
        correta: false
        explicacao: "O Power BI usa muito o SQL Server, mas na jornada ele fica nas semanas 7 e 8. Confira o que ocupa as semanas 4 e 5."
      - texto: "Databricks"
        correta: false
        explicacao: "O Databricks também é uma fonte de dados, mas fica na semana 9, depois do Power BI."
      - texto: "Node.js"
        correta: false
        explicacao: "O Node.js lê o banco, mas é estudado só na semana 10, junto com React e dashboards HTML."
  - tipo: quiz
    enunciado: "Um colega pergunta para que servem, em comum, SharePoint, SQL Server e Databricks na jornada. Qual resposta descreve o grupo?"
    opcoes:
      - texto: "São as ferramentas que desenham as telas que o usuário vê."
        correta: false
        explicacao: "Telas são o papel do grupo de aplicações. Pense em onde o dado fica antes de aparecer em qualquer tela."
      - texto: "São as ferramentas que automatizam aprovações e e-mails."
        correta: false
        explicacao: "Automatizar é o papel do grupo de integração. Os três citados não reagem a eventos: eles fazem outra coisa."
      - texto: "São as ferramentas de IA que respondem perguntas."
        correta: false
        explicacao: "O grupo de IA é outro, na semana 11. Os três citados guardam algo que a IA e os relatórios usam."
      - texto: "São as fontes: os lugares onde os dados ficam guardados."
        correta: true
        explicacao: "Certo. Lista, banco relacional e lakehouse são três jeitos de guardar dados que os outros módulos leem."
  - tipo: quiz
    enunciado: "Em uma aula de Power Automate aparece a lista \"Solicitações\", com os status Aberta, Em análise, Aprovada e Recusada. Em outra, de Power BI, aparece uma tabela dbo.Solicitacoes. O que isso indica?"
    opcoes:
      - texto: "São dois processos diferentes que por acaso têm o mesmo nome."
        correta: false
        explicacao: "O nome não é coincidência. Releia o que a aula diz sobre o exemplo que se repete entre os módulos."
      - texto: "É o mesmo processo, usado como fio condutor entre os módulos."
        correta: true
        explicacao: "Certo. O processo de Solicitações aparece em vários módulos para que você reconheça o cenário e veja cada ferramenta cuidando de uma parte dele."
      - texto: "A tabela do banco substitui a lista, e a lista deixa de existir."
        correta: false
        explicacao: "A aula não diz que uma peça substitui a outra. Cada módulo mostra o mesmo processo pelo ângulo da sua ferramenta."
      - texto: "É um sistema real da empresa que você precisa acessar para estudar."
        correta: false
        explicacao: "Os dados de exemplo são inventados, e nenhuma aula pede acesso a sistema. Pense no motivo de usar sempre o mesmo cenário."
  - tipo: quiz
    enunciado: "Na semana 10 aparecem três módulos ao mesmo tempo. Quais são?"
    opcoes:
      - texto: "Oceania, Ligo bot e Twilio"
        correta: false
        explicacao: "Esses três formam o grupo de IA e conversa, que vem uma semana depois."
      - texto: "Power Apps, Power Automate e Power BI"
        correta: false
        explicacao: "Essas três ocupam as semanas 4 a 8, uma depois da outra."
      - texto: "Node.js, React e Dashboards HTML"
        correta: true
        explicacao: "Certo. A semana 10 junta servidor, tela e painel web, que costumam ser lidos juntos."
      - texto: "Git, SharePoint e SQL Server"
        correta: false
        explicacao: "Esses abrem a jornada, nas semanas 1 a 3."
  - tipo: quiz
    enunciado: "Você vai começar o módulo de Power BI e ainda não estudou SQL Server. Pelo que a aula explica, qual é o risco?"
    opcoes:
      - texto: "Nenhum: os módulos são independentes e a ordem é só sugestão de calendário."
        correta: false
        explicacao: "A aula explica por que alguns módulos vêm antes de outros. Pense no que o Power BI lê."
      - texto: "O Power BI não abre sem o módulo de SQL Server concluído na plataforma."
        correta: false
        explicacao: "A plataforma não bloqueia módulos. O risco está no conteúdo, não em uma trava."
      - texto: "O Power BI só funciona com dados do Databricks, que vem depois."
        correta: false
        explicacao: "O Power BI lê várias fontes, inclusive SharePoint e SQL Server. Pense no que a jornada já ensinou antes dele."
      - texto: "As aulas de Power BI usam consultas e tabelas que o módulo de SQL Server explica."
        correta: true
        explicacao: "Certo. O Power BI parte de tabelas, chaves e consultas. Sem essa base, você lê o relatório sem saber de onde vem o número."
  - tipo: quiz
    enunciado: "Qual é o papel da Revisão integrada, na semana 12?"
    opcoes:
      - texto: "Juntar as peças dos outros módulos em um mesmo caso, de ponta a ponta."
        correta: true
        explicacao: "Certo. Ela mostra o processo de Solicitações passando por lista, app, fluxo, banco, API e relatório."
      - texto: "Apresentar uma tecnologia nova que ficou de fora dos outros módulos."
        correta: false
        explicacao: "A semana 12 não traz ferramenta nova. Pense em por que ela fica no fim."
      - texto: "Repetir as perguntas de todos os módulos em uma prova final."
        correta: false
        explicacao: "A revisão tem perguntas próprias, que partem de um caso. Pense no que ela mostra que nenhum módulo sozinho mostra."
---

## O problema: muitas ferramentas e pouco tempo

A stack do time tem mais de uma dúzia de tecnologias: listas, banco de dados, aplicativos low-code, fluxos, relatórios, código em JavaScript e ferramentas de IA. Quem chega costuma olhar a lista inteira e não saber por onde começar, ou começa pelo que parece mais interessante e trava porque falta uma base que vinha antes.

Este módulo é o mapa. Ele mostra o que existe, em que semana estudar cada parte e por que a ordem é essa. Volte a ele sempre que estiver em dúvida sobre o que vem depois.

## As 12 semanas, módulo a módulo

A jornada tem 12 semanas. Cada linha abaixo leva ao módulo.

| Semana | Módulo | Do que trata |
|---|---|---|
| 1 | [Git e versionamento](/modulos/git) | Como o time guarda e revisa código |
| 1 | [SharePoint](/modulos/sharepoint) | Listas e documentos das áreas |
| 2 e 3 | [SQL Server](/modulos/sql-server) | Banco relacional e consultas |
| 4 e 5 | [Power Apps](/modulos/power-apps) | Aplicativos com pouco código |
| 6 | [Power Automate](/modulos/power-automate) | Fluxos, aprovações e integrações |
| 7 e 8 | [Power BI](/modulos/power-bi) | Modelos e relatórios |
| 9 | [Databricks](/modulos/databricks) | Lakehouse e consulta em larga escala |
| 10 | [Node.js](/modulos/nodejs) | APIs e scripts no servidor |
| 10 | [React](/modulos/react) | Telas web que consomem APIs |
| 10 | [Dashboards HTML](/modulos/dashboards-html) | Painéis leves em HTML, CSS e JavaScript |
| 11 | [Oceania](/modulos/oceania) | A IA interna, usada com critério |
| 11 | [Ligo bot](/modulos/ligo-bot) | Bot de conversa e atendimento |
| 11 | [Twilio](/modulos/twilio) | SMS, WhatsApp e voz por API |
| 12 | [Revisão integrada](/modulos/projeto-final) | Um processo visto de ponta a ponta |

Cada módulo termina com um **estudo de caso**: um problema já resolvido para analisar, com perguntas que cobrem o módulo inteiro. Uma aula conta como concluída quando você acerta pelo menos 70% das perguntas, e pode tentar de novo quantas vezes quiser.

## Os grupos e o papel de cada um

Na tela de módulos, cada um tem a cor do seu grupo. Os grupos dizem o papel da ferramenta no trabalho:

- **Base**: Git. Não guarda dados de negócio, mas sustenta tudo o que é código.
- **Fontes**: SharePoint, SQL Server e Databricks. É onde os dados ficam guardados.
- **Integração**: Power Automate e Node.js. Movem dados entre sistemas e reagem a eventos.
- **Aplicações**: Power Apps e React. São as telas onde as pessoas registram e consultam.
- **Visualização**: Power BI e Dashboards HTML. Transformam dados em números para decidir.
- **IA e conversa**: Oceania, Ligo bot e Twilio. Respondem, conversam e entregam mensagens.
- **Projeto**: a Revisão integrada, que junta tudo.

Uma forma de lembrar: o dado **nasce** em uma aplicação, **fica** em uma fonte, **anda** por uma integração e **vira decisão** em uma visualização.

## O exemplo que se repete: Solicitações

Vários módulos usam o mesmo processo como exemplo, para você reconhecer o cenário de uma aula para outra. Uma pessoa abre uma solicitação, alguém analisa e ela termina aprovada ou recusada.

```text
Lista "Solicitações" (SharePoint)
  Status: Aberta -> Em análise -> Aprovada | Recusada
Tabela dbo.Solicitacoes (SQL Server)
  Id, Titulo, Solicitante, Area, Status, CriadaEm
API (Node.js)
  GET /solicitacoes?status=Aberta
```

No SharePoint você vê a lista; no Power Apps, o formulário que grava nela; no Power Automate, o fluxo de aprovação; no SQL Server, a tabela; no Power BI, o relatório de quantas foram aprovadas por área. Os dados são inventados, com nomes como Ana, Bruno e Carla.

## Por que a ordem importa

A ordem segue o que cada ferramenta precisa saber antes. Alguns exemplos:

- **SQL Server antes de Power BI**: o relatório parte de tabelas, chaves e consultas. Sem isso, você lê o gráfico sem saber de onde vem o número.
- **SharePoint antes de Power Apps e Power Automate**: as listas são a fonte mais comum dos apps e dos fluxos.
- **Git na primeira semana**: Node.js, React e os dashboards são código versionado. Quando chegar a semana 10, você já sabe ler um histórico.
- **Node.js, React e Dashboards HTML juntos**: a tela pede dados, a API responde e o painel mostra. Estudar os três lado a lado mostra as duas pontas da mesma conversa.

A plataforma não trava nenhum módulo. Você pode abrir qualquer um. A ordem é uma recomendação para que cada aula encontre a base de que precisa.

## Confusões comuns

- **"Os módulos são independentes."** Muitos se apoiam em outros. A tela de cada módulo mostra com quais ele se conecta.
- **"A Revisão integrada é uma tecnologia nova."** Ela não traz ferramenta nova: junta as peças em um caso só.
- **"Solicitações é um sistema real que preciso acessar."** É um exemplo inventado, contado dentro das aulas.

## O que levar daqui

- Depois deste roteiro, são 14 módulos em 12 semanas, de Git e SharePoint até a Revisão integrada.
- Os grupos dizem o papel de cada ferramenta: fonte, integração, aplicação, visualização ou IA.
- O processo de Solicitações liga os módulos.
- A ordem segue as dependências: estude a base antes de quem a usa.
