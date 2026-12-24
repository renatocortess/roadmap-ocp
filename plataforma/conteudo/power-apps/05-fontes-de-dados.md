---
titulo: "Fontes de dados: SharePoint, SQL Server e Dataverse"
resumo: Comparar as três fontes por licença, segurança e recursos, e entender com a conta de quem o app acessa os dados.
nivel: intermediario
tipo: aula
duracaoMin: 60
objetivos:
  - Comparar as três fontes por licença, segurança e relações entre tabelas
  - Explicar com a identidade de quem o app acessa os dados
  - Escolher uma fonte para um processo e justificar
  - Prever o que muda nas fórmulas quando a fonte muda
videos:
  - youtubeId: "ZabHN8VBk-M"
    titulo: "[Aula 11] Power Apps - Conectar o Sharepoint como fonte de dados do App"
    canal: "Alessandro Trovato"
    idioma: pt
    duracaoSeg: 615
    descricao: "Mostra uma lista do SharePoint virando fonte de dados e o primeiro cadastro chegando nela. Assista para ver a ligação entre a lista e o app; não é preciso repetir."
  - youtubeId: "KoslJBVDqiU"
    titulo: "Where You Should Store Your Data in Power Platform"
    canal: "Pragmatic Works"
    idioma: en
    duracaoSeg: 783
    descricao: "Em inglês. Compara SharePoint, SQL Server e Dataverse e mostra vantagens e limitações de cada um. É de 2023; para limites e licenças, vale a documentação."
referencias:
  - titulo: Conectar-se ao SharePoint em um aplicativo de tela
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/connections/connection-sharepoint-online
    descricao: Tipos de coluna e operações que o SharePoint executa sozinho.
    tipo: documentacao
  - titulo: Visão geral da conexão com o SQL Server
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/connections/sql-connection-overview
    descricao: Correspondência entre os tipos do banco e os do app, e operações que o banco executa.
    tipo: documentacao
  - titulo: Usar o SQL Server com segurança no Power Apps
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/connections/sql-server-security
    descricao: Diferença entre conexões explícitas, implícitas e implícitas seguras.
    tipo: documentacao
  - titulo: Conectar-se ao Microsoft Dataverse
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/connections/connection-common-data-service
    descricao: Tipos de dados e operações que o Dataverse executa.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O app usa SharePoint e esconde o botão Excluir de quem não é gestor. Um usuário comum tem permissão de edição na lista. O que ele consegue fazer?"
    opcoes:
      - texto: "Nada além do que o app permite, porque o app controla a lista."
        explicacao: "O app é só uma das portas de entrada. Pense em quem mais abre aquela lista."
      - texto: "Excluir itens só se também puder editar o app."
        explicacao: "Editar o app e mexer nos dados são permissões diferentes, dadas em lugares diferentes."
      - texto: "Ver os itens, mas não excluir, porque o botão bloqueia a ação."
        explicacao: "O botão só existe dentro do app. Ele não muda o que a conta da pessoa pode fazer na lista."
      - texto: "Excluir itens abrindo a lista direto no SharePoint."
        correta: true
        explicacao: "Cada pessoa acessa o SharePoint com a própria conta. Esconder o botão melhora a tela, mas não protege o dado."
  - tipo: quiz
    enunciado: "A tabela `dbo.Solicitacoes` está em um SQL Server na rede interna da empresa. O que o app precisa para chegar até ela?"
    opcoes:
      - texto: "Só o nome do servidor, porque o app roda no computador do usuário."
        explicacao: "O app abre no navegador, mas o conector funciona na nuvem, que não enxerga a rede interna."
      - texto: "Um gateway de dados local e licença premium para quem usa."
        correta: true
        explicacao: "O gateway faz a ponte entre a nuvem e a rede interna. Tanto ele quanto o conector do SQL Server tornam o app premium."
      - texto: "Uma cópia da tabela em uma lista do SharePoint."
        explicacao: "Funcionaria como integração, mas cria duas versões do dado. O app pode acessar o banco diretamente."
      - texto: "Que o banco seja migrado para o Dataverse."
        explicacao: "O SQL Server tem conector próprio. A migração não é condição para usar os dados."
  - tipo: quiz
    enunciado: "Um processo novo terá clientes, contratos e parcelas, com regras de acesso diferentes por área. Não existe base de dados ainda, e a empresa já paga licenças premium. Qual fonte é a candidata natural?"
    opcoes:
      - texto: "Dataverse, por ter relações nativas e segurança por linha."
        correta: true
        explicacao: "Ele foi feito para tabelas relacionadas com regras por perfil e por linha. A licença, que seria o obstáculo, já existe."
      - texto: "Três listas do SharePoint, por ser o conector padrão."
        explicacao: "É possível, mas relações e regras por área ficam difíceis de manter. O argumento da licença não pesa nesse caso."
      - texto: "Uma planilha do Excel, por ser a mais rápida de começar."
        explicacao: "Ela sofre com várias pessoas gravando ao mesmo tempo e não oferece relações nem acesso por linha."
      - texto: "SQL Server interno, por ser o único com chaves e relações."
        explicacao: "Ele não é o único com relações, e aqui não há um banco pronto que justifique mantê-lo."
  - tipo: quiz
    enunciado: "O app sobre uma lista do SharePoint foi compartilhado com o time. Para quem criou, tudo aparece. Para os colegas, o app abre, mas a galeria fica vazia. Qual é a causa mais provável?"
    opcoes:
      - texto: "O app foi compartilhado sem permissão de edição do app."
        explicacao: "Editar o app só interessa a quem o mantém. Os colegas precisam de acesso a outra coisa."
      - texto: "O SharePoint usa a conta de quem criou o app, e ela expirou."
        explicacao: "No SharePoint, a conta usada é outra. Além disso, para quem criou tudo funciona."
      - texto: "Os colegas não têm permissão na lista do SharePoint."
        correta: true
        explicacao: "Compartilhar o app não dá acesso ao dado. Cada pessoa lê a lista com a própria conta e precisa de permissão nela."
      - texto: "A lista passou do limite de itens que uma galeria mostra."
        explicacao: "Se fosse um limite, quem criou veria o mesmo problema."
  - tipo: quiz
    enunciado: "Um app grava no SQL Server com uma conexão de usuário e senha do banco, compartilhada com o app. O registro de alterações mostra sempre a mesma conta, embora dez pessoas usem o app. Por quê?"
    opcoes:
      - texto: "O SQL Server guarda só o último usuário que alterou a linha."
        explicacao: "Se cada pessoa chegasse ao banco com a própria conta, o registro mostraria nomes diferentes."
      - texto: "O gateway troca o nome de todos pelo nome do servidor."
        explicacao: "O gateway só repassa os pedidos. Quem define a conta é a forma de autenticação."
      - texto: "Os dez usuários entraram no Power Apps com a mesma conta."
        explicacao: "Eles podem entrar cada um com a sua. A questão está no trecho entre o app e o banco."
      - texto: "A conexão é implícita, e o banco enxerga a credencial de quem criou."
        correta: true
        explicacao: "Todos passam pela mesma credencial. Para saber quem fez a mudança, o app precisa enviar essa informação, ou a conexão precisa ser explícita."
  - tipo: quiz
    enunciado: |
      Esta fórmula funcionava com a lista do SharePoint:

      ```powerfx
      Filter(Solicitações; Status.Value = "Aberta")
      ```

      O time trocou a fonte pela tabela do SQL Server, onde `Status` é `NVARCHAR(20)`. O que precisa mudar na condição?
    opcoes:
      - texto: "Nada. As fórmulas são iguais em qualquer fonte."
        explicacao: "A tela pode ficar igual. O formato em que cada coluna chega depende da fonte."
      - texto: "Trocar por `Status = \"Aberta\"`, porque a coluna passou a ser texto simples."
        correta: true
        explicacao: "No SharePoint, a coluna de escolha chega como registro e precisa de `.Value`. No SQL Server, é um texto comum."
      - texto: "Trocar por `Status.Value = N'Aberta'`, no formato do SQL."
        explicacao: "A fórmula continua sendo Power Fx, e não SQL. E o `.Value` só existe em certos tipos de coluna."
      - texto: "Trocar por `Status.DisplayName = \"Aberta\"`."
        explicacao: "Esse campo pertence a colunas de pessoa do SharePoint."
---

O mesmo app pode ler de uma lista do SharePoint, de uma tabela do SQL Server ou do Dataverse, e a galeria fica idêntica. A diferença aparece depois: na licença, em quem consegue ver o quê e no que acontece quando a base cresce.

## Conector, conexão e fonte de dados

São três palavras parecidas, com significados diferentes:

- **Conector**: o tipo de ponte, como "SharePoint" ou "SQL Server".
- **Conexão**: a ponte aberta com uma conta específica.
- **Fonte de dados**: a lista ou tabela escolhida, que aparece nas fórmulas.

A distinção ajuda a entender mensagens de erro. "Conexão inválida" aponta para a conta ou a senha. "Fonte não encontrada" aponta para uma lista ou tabela que foi excluída.

## O que muda entre as três

| | SharePoint | SQL Server | Dataverse |
|---|---|---|---|
| Classe do conector | Padrão | Premium | Premium |
| Relações entre tabelas | Colunas de pesquisa | Chaves estrangeiras | Nativas |
| Escolhas e pessoas | Chegam como registro | Texto e números simples | Escolhas e tabelas relacionadas |
| Segurança | Permissão do site, da lista ou do item | Permissão do banco | Por perfil, com regras por linha |
| Consultas no servidor | Mais limitadas | Amplas | Amplas |
| Quando brilha | Processo simples de um time | Dado que já está no banco | App central para o negócio |

A linha "consultas no servidor" se refere à **delegação**, assunto da próxima aula. Por enquanto, guarde que o SharePoint aceita menos tipos de filtro que os outros dois.

O **Dataverse** é o banco da própria Power Platform. O SQL Server costuma aparecer quando o dado já existe lá, alimentado por outros sistemas.

Se o SQL Server está na rede interna da empresa, há mais uma peça: o **gateway de dados local**, um programa instalado dentro da rede que repassa os pedidos vindos da nuvem. O app pode estar aberto em um computador do escritório e ainda assim precisar dele, porque quem conversa com o banco é o conector, e o conector roda na nuvem.

## Com a conta de quem o app acessa o dado

Essa pergunta define a segurança, e a resposta varia.

**No SharePoint**, cada usuário usa a própria conta. Compartilhar o app não dá acesso à lista: é preciso ter permissão nela também. E quem tem permissão na lista pode abri-la sem passar pelo app.

**No Dataverse**, também vale a conta de cada pessoa, com as funções de segurança atribuídas a ela.

**No SQL Server**, depende de como a conexão foi feita:

- **Explícita**, com Microsoft Entra, o sistema de contas da empresa: cada usuário entra com a própria conta, e o banco sabe quem é.
- **Implícita segura**, com usuário e senha do SQL: todos usam a credencial de quem criou o app, por meio de um intermediário que só aceita as ações e tabelas daquele app.

Compare o que o banco enxerga quando Ana e Bruno alteram a mesma tabela:

| Conexão | Alteração de Ana | Alteração de Bruno |
|---|---|---|
| Explícita | ana@exemplo.com | bruno@exemplo.com |
| Implícita segura | app_solicitacoes | app_solicitacoes |

Na segunda, saber quem fez a mudança só é possível se o app enviar essa informação em uma coluna.

## Trocar a fonte muda as fórmulas

Estas duas fórmulas mostram a mesma galeria de solicitações abertas. No SharePoint, Status é uma coluna de escolha, que chega como registro:

```powerfx
Filter(Solicitações; Status.Value = "Aberta")
```

No SQL Server, Status é um texto, e o nome da tabela vem sem acento, como foi criada:

```powerfx
Filter(Solicitacoes; Status = "Aberta")
```

A tela é a mesma, mas as fórmulas não são portáveis. Trocar de fonte no fim do projeto significa revisar cada filtro e cada gravação.

Há outra exigência na gravação: a tabela do SQL Server precisa de uma **chave primária**, a coluna que identifica cada linha. É ela que diz ao banco qual registro alterar.

## Como a decisão foi tomada no app de Solicitações

O time comparou as três fontes nos mesmos critérios:

| Critério | SharePoint | SQL Server | Dataverse |
|---|---|---|---|
| Licença | Já coberta | Novo custo | Novo custo |
| Segurança necessária | Permissão da lista basta | Mais do que o necessário | Mais do que o necessário |
| Tabelas | Duas, com pesquisa simples | Atende | Atende |
| Quem mantém | O próprio time | Alguém que cuide do banco | Administrador da plataforma |

**Escolha:** SharePoint. A lista já existe, há só duas tabelas, e o uso cabe no conector padrão.

**O que mudaria a escolha:** exigência de acesso por perfil, ou o surgimento de várias tabelas relacionadas.

A última linha é a mais útil do registro. Ela avisa quando a decisão venceu, em vez de deixar o time discutir tudo de novo.

## Confusões comuns

**"Compartilhei o app, então eles têm acesso."** O app abre, e a galeria fica vazia. Falta permissão na lista, na tabela ou na função de segurança.

**"Escondi o botão, então está protegido."** `Visible` organiza a tela. Quem protege é a fonte.

**"Apaguei a galeria, então o app não usa mais o SQL Server."** Remover o controle não remove a fonte de dados. Uma conexão premium esquecida mantém o app como premium.

**"O Excel serve, porque já existe."** Serve para um protótipo de uma pessoa. Com várias gravando ao mesmo tempo, uma lista se comporta melhor.

## O que levar daqui

- SharePoint é padrão. SQL Server e Dataverse são premium.
- Pergunte sempre com qual conta o app acessa o dado.
- A segurança mora na fonte, e não na tela.
- SQL Server em rede interna exige gateway.
- A fonte se escolhe antes de escrever fórmulas, porque elas mudam de uma para outra.
