---
titulo: "Estudo de caso: o plano de estudos da Carla"
resumo: Analisar um plano de estudos já montado, as decisões de ordem que ele tomou e o que deu errado no caminho.
nivel: basico
tipo: projeto
duracaoMin: 40
objetivos:
  - Justificar a ordem dos módulos pelas dependências entre eles
  - Prever o que falta quando um módulo é estudado antes da sua base
  - Escolher um ajuste de plano diante de uma tarefa urgente
videos: []
referencias:
  - titulo: "Introdução ao Microsoft Power Platform"
    url: https://learn.microsoft.com/pt-br/training/paths/describe-business-value-microsoft-power-platform/
    descricao: "Para rever como Power Apps, Power Automate e Power BI se dividem o trabalho, que é a base de várias decisões do caso."
    tipo: documentacao
  - titulo: "Pro Git - Sobre controle de versão"
    url: https://git-scm.com/book/pt-br/v2/Primeiros-Passos-Sobre-Controle-de-Vers%C3%A3o
    descricao: "Explica o problema que o versionamento resolve. Ajuda a entender por que o Git abre a jornada mesmo sem guardar dados de negócio."
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "No plano final da Carla, por que o Git ficou na primeira semana, mesmo ela só ir ler código na semana 10?"
    opcoes:
      - texto: "Porque a semana 10 já exige ler histórico e pull request."
        correta: true
        explicacao: "Certo. Node.js, React e dashboards são código versionado. Ter o Git antes deixa a semana 10 para o código em si."
      - texto: "Porque o Git é a ferramenta mais fácil e serve para ganhar confiança."
        correta: false
        explicacao: "A facilidade não foi o argumento do mentor. Releia o que ele disse sobre o que acontece na semana 10."
      - texto: "Porque o Git guarda as listas do SharePoint usadas nas semanas seguintes."
        correta: false
        explicacao: "O Git versiona código, não listas. Pense em qual módulo depende dele."
      - texto: "Porque a plataforma só libera os outros módulos depois do Git."
        correta: false
        explicacao: "A plataforma não trava módulos. O motivo é de conteúdo."
  - tipo: quiz
    enunciado: "No primeiro rascunho, a Carla pôs Power BI na semana 2, antes de SQL Server. O que ela percebeu na aula de modelagem?"
    opcoes:
      - texto: "Que o Power BI não lê dados do SQL Server."
        correta: false
        explicacao: "O Power BI lê o SQL Server. O problema foi outro: algo que ela ainda não sabia ler."
      - texto: "Que precisava instalar o Databricks antes."
        correta: false
        explicacao: "Nenhuma aula pede instalação, e o Databricks não é pré-requisito do Power BI no caso."
      - texto: "Que o relatório não abria no celular."
        correta: false
        explicacao: "O caso não fala de celular. O tropeço foi na leitura do modelo."
      - texto: "Que não sabia o que era uma chave entre tabelas."
        correta: true
        explicacao: "Certo. Relacionamento entre tabelas e chave são assuntos do SQL Server. Sem eles, o modelo do Power BI vira um desenho sem sentido."
  - tipo: quiz
    enunciado: "Na semana 3, chegou uma tarefa urgente: entender um fluxo de aprovação que grava na lista \"Solicitações\". Qual ajuste o mentor aceitou?"
    opcoes:
      - texto: "Pular SQL Server e ir direto ao Power Automate, sem voltar."
        correta: false
        explicacao: "O mentor não aceitou largar a base. Releia o ajuste que foi feito."
      - texto: "Adiantar duas aulas de Power Automate e voltar depois."
        correta: true
        explicacao: "Certo. Ela adiantou só o necessário para a tarefa, já tinha SharePoint como base, e voltou ao plano."
      - texto: "Começar React, porque o fluxo tem uma tela."
        correta: false
        explicacao: "O fluxo da tarefa não tinha tela em React. Pense em qual ferramenta faz aprovações."
      - texto: "Fazer a Revisão integrada inteira de uma vez."
        correta: false
        explicacao: "A revisão pressupõe os outros módulos. Adiantar ela inteira não resolveria a tarefa com segurança."
  - tipo: quiz
    enunciado: "Por que adiantar Power Automate funcionou, mas adiantar Power BI não?"
    opcoes:
      - texto: "Porque o Power Automate é mais curto."
        correta: false
        explicacao: "O tamanho não foi o motivo. Compare o que cada um precisava saber antes."
      - texto: "Porque o Power BI exige certificação antes."
        correta: false
        explicacao: "Nenhum módulo exige certificação. O que faltava era conteúdo."
      - texto: "Porque a base do fluxo, o SharePoint, ela já tinha visto."
        correta: true
        explicacao: "Certo. A base do fluxo era o SharePoint, visto na semana 1. A base do Power BI, as tabelas do SQL Server, ainda faltava."
      - texto: "Porque o Power Automate não usa dados."
        correta: false
        explicacao: "O fluxo usa os dados da lista. A diferença está em qual base cada um usa."
  - tipo: quiz
    enunciado: "No caso, por que Node.js, React e Dashboards HTML ficaram na mesma semana, e não em semanas separadas?"
    opcoes:
      - texto: "Porque são as três tecnologias mais fáceis da jornada."
        correta: false
        explicacao: "O caso não fala em facilidade. Pense na conversa entre tela e servidor."
      - texto: "Porque nenhuma das três depende de banco de dados."
        correta: false
        explicacao: "A API do caso lê o SQL Server. O motivo do agrupamento é outro."
      - texto: "Porque elas substituem o Power BI."
        correta: false
        explicacao: "O dashboard HTML é uma opção para casos específicos, não um substituto. Releia por que as três ficaram juntas."
      - texto: "Porque são as pontas da mesma conversa: pedido e resposta."
        correta: true
        explicacao: "Certo. Ver o pedido e a resposta lado a lado deixa claro o papel de cada uma."
  - tipo: quiz
    enunciado: "A Carla pensou em pular Databricks, porque a área dela não usa. O que o mentor respondeu?"
    opcoes:
      - texto: "Que fizesse ao menos as aulas de consumo para o Power BI."
        correta: true
        explicacao: "Certo. O foco do módulo é consumir: saber de onde vem o dado que chega ao relatório."
      - texto: "Que ela podia pular, porque nenhum outro módulo cita o Databricks."
        correta: false
        explicacao: "O Power BI cita o Databricks como fonte. Releia a resposta do mentor."
      - texto: "Que ela devia construir pipelines no Databricks para compensar."
        correta: false
        explicacao: "Construir pipelines fica fora da jornada. O mentor pediu algo mais leve."
      - texto: "Que o Databricks substitui o SQL Server, então ela devia trocar um pelo outro."
        correta: false
        explicacao: "Os dois convivem como fontes diferentes. Não houve troca no caso."
  - tipo: quiz
    enunciado: "Qual destas mudanças no plano final quebraria uma dependência explicada no caso?"
    opcoes:
      - texto: "Estudar Oceania e Twilio na mesma semana."
        correta: false
        explicacao: "Os dois já ficam juntos na semana 11, e um não é base do outro no caso."
      - texto: "Ler o roadmap de novo na semana 6."
        correta: false
        explicacao: "Rever o mapa não muda a ordem de nenhum módulo."
      - texto: "Mover Power Apps para antes do SharePoint."
        correta: true
        explicacao: "Certo. As listas do SharePoint são a fonte mais comum dos apps. Sem elas, o app não tem de onde ler."
      - texto: "Fazer as perguntas de uma aula duas vezes."
        correta: false
        explicacao: "Repetir as perguntas é permitido e não mexe na ordem."
  - tipo: quiz
    enunciado: "O que a Carla aprendeu sobre a regra de 70% para concluir uma aula?"
    opcoes:
      - texto: "Que errar uma vez bloqueia a aula até o mentor liberar."
        correta: false
        explicacao: "A plataforma não bloqueia. Releia o que aconteceu na aula de chaves."
      - texto: "Que errar e tentar de novo, lendo a explicação, era parte do estudo."
        correta: true
        explicacao: "Certo. Ela releu a seção, entendeu a confusão e acertou na nova tentativa."
      - texto: "Que as explicações das opções erradas mostram a resposta certa."
        correta: false
        explicacao: "As explicações dizem qual foi a confusão, sem entregar a certa. Pense no que ela fez depois de errar."
      - texto: "Que só valem as perguntas sobre os vídeos."
        correta: false
        explicacao: "As perguntas cobrem o texto da aula. Os vídeos são apoio."
---

## O cenário e o pedido

A Carla chegou ao time como estagiária de dados. No primeiro dia, ela recebeu a lista de tecnologias da stack e um pedido do mentor: montar um plano de estudos de 12 semanas e explicar, para cada módulo, por que ele está naquela posição.

Ela já sabia usar planilha e navegador, mas partia do zero em todas as ferramentas. A área dela trabalha com o processo de Solicitações: pedidos registrados em uma lista do SharePoint, aprovados por um fluxo e acompanhados em um relatório do Power BI.

## O primeiro rascunho

A Carla começou pelo que via todo dia: o relatório. O rascunho ficou assim:

```text
Semana 1    Power BI
Semana 2    Power BI
Semana 3    SharePoint
Semanas 4-5 SQL Server
Semana 6    Power Apps
...
Semana 12   Git
```

O raciocínio parecia bom: estudar primeiro o que ela mais usaria. Na segunda semana, porém, ela travou na aula de modelagem do Power BI. A aula mostrava duas tabelas ligadas por uma **chave** e explicava que o total dobrava quando a ligação estava errada. Ela não sabia o que era uma chave nem por que uma tabela tinha várias linhas para cada linha da outra. Esses assuntos estão no módulo de SQL Server.

Ela errou três perguntas seguidas. Em vez de seguir em frente, releu a explicação de cada opção errada. As explicações não entregavam a resposta, mas diziam qual tinha sido a confusão. Foi assim que ela percebeu que o problema não era o Power BI: faltava a base.

## O plano final e as decisões

Com o mentor, a Carla refez o plano a partir das dependências. O resultado é o mapa da aula anterior:

| Semana | Módulos | Decisão |
|---|---|---|
| 1 | Git, SharePoint | Bases que outros módulos usam |
| 2 e 3 | SQL Server | Antes de tudo que lê tabelas |
| 4 a 6 | Power Apps, Power Automate | Depois das fontes que eles usam |
| 7 e 8 | Power BI | Com SQL Server e SharePoint já vistos |
| 9 | Databricks | Outra fonte do Power BI |
| 10 | Node.js, React, Dashboards HTML | As duas pontas da mesma conversa |
| 11 | Oceania, Ligo bot, Twilio | IA e mensagens, que usam o resto |
| 12 | Revisão integrada | Tudo junto |

Cada decisão teve uma alternativa descartada:

- **Git na semana 1, e não na 10.** A Carla queria deixar o Git para quando fosse ler código. O mentor lembrou que Node.js, React e dashboards são código versionado. Se o Git ficasse para a semana 10, ela gastaria a semana aprendendo histórico, branch e pull request, e não o código em si.
- **SharePoint antes de Power Apps.** A alternativa era estudar o app primeiro, porque é o que o usuário vê. Mas as listas do SharePoint são a fonte mais comum dos apps e dos fluxos. Sem saber o que é uma coluna de escolha ou de pesquisa, a fórmula do app não faz sentido.
- **Node.js, React e Dashboards HTML juntos.** A alternativa era uma semana para cada. Juntos, ela vê a tela pedir os dados, a API responder e o painel mostrar, que são as pontas da mesma conversa.
- **Databricks mantido.** A Carla pensou em pular, porque a área dela não usa. O mentor pediu pelo menos as aulas sobre achar a tabela certa e levar o dado ao Power BI. O foco do módulo é consumir, e o Power BI pode ler dados que vêm de lá.

## O que deu errado no caminho

Na semana 3, chegou uma tarefa urgente: entender por que um fluxo de aprovação deixava solicitações paradas em `Em análise`. O fluxo gravava na lista "Solicitações".

A primeira ideia da Carla foi largar o SQL Server e mergulhar no Power Automate. O mentor propôs outra coisa: ler só as duas primeiras aulas de Power Automate, a de gatilhos e a de ações e conectores, e voltar ao SQL Server depois.

Funcionou porque a base do fluxo era a lista do SharePoint, que ela já tinha estudado na semana 1. Com Power BI tinha sido diferente: a base dele, as tabelas e chaves do SQL Server, ainda faltava. Adiantar um módulo dá certo quando a base dele já foi vista.

## Os conceitos que o caso usou

- **Dependência entre módulos**: um módulo usa o que outro ensina. A tela de cada módulo mostra com quais ele se conecta.
- **Grupos de ferramentas**: fontes guardam, integração move, aplicações registram, visualização mostra, IA conversa.
- **Fio condutor**: o processo de Solicitações aparece em vários módulos.
- **Regra de 70%**: a aula conclui com 70% de acertos, e tentar de novo, lendo as explicações, faz parte do estudo.
- **A plataforma não trava módulos**: a ordem é uma recomendação, e adiantar um assunto é possível quando a base já existe.
