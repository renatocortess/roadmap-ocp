---
titulo: "Fontes de dados: SharePoint, SQL Server e Dataverse"
resumo: Comparar SharePoint, SQL Server e Dataverse por limites, segurança e licença, e conectar um app a cada um deles.
nivel: intermediario
tipo: aula
duracaoMin: 100
objetivos:
  - Comparar as três fontes por tipo de dado, segurança e licenciamento
  - Conectar um app a uma lista do SharePoint e a uma tabela do SQL Server
  - Explicar com a identidade de quem o app acessa o banco
  - Justificar a escolha de uma fonte para um processo
videos:
  - youtubeId: "ZabHN8VBk-M"
    titulo: "[Aula 11] Power Apps - Conectar o Sharepoint como fonte de dados do App"
    canal: "Alessandro Trovato"
    idioma: pt
    duracaoSeg: 615
    descricao: "Conecta uma lista do SharePoint, gera o app e testa o primeiro cadastro. Mostra na prática a fonte usada neste módulo."
  - youtubeId: "KoslJBVDqiU"
    titulo: "Where You Should Store Your Data in Power Platform"
    canal: "Pragmatic Works"
    idioma: en
    duracaoSeg: 783
    descricao: "Em inglês. Compara SharePoint, SQL Server e Dataverse e mostra vantagens e limitações de cada um. É de 2023; confira limites e licenças na documentação."
referencias:
  - titulo: Conectar-se ao SharePoint em um aplicativo de tela
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/connections/connection-sharepoint-online
    descricao: Como conectar, tipos de coluna e operações delegáveis.
    tipo: documentacao
  - titulo: Visão geral da conexão com o SQL Server
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/connections/sql-connection-overview
    descricao: Passos de conexão, mapeamento de tipos e operações delegáveis.
    tipo: documentacao
  - titulo: Usar o SQL Server com segurança no Power Apps
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/connections/sql-server-security
    descricao: Diferença entre conexões explícitas, implícitas e implícitas seguras.
    tipo: documentacao
  - titulo: Conectar-se ao Microsoft Dataverse
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/connections/connection-common-data-service
    descricao: Ambientes, tipos de dados e operações delegáveis no Dataverse.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O app usa SharePoint e esconde o botão Excluir de quem não é gestor. Um usuário comum tem permissão de edição na lista. O que ele consegue fazer?"
    opcoes:
      - texto: "Nada além do que o app permite, porque o app controla o acesso à lista."
        explicacao: "O app é só uma das portas de entrada. A permissão real está na lista."
      - texto: "Excluir itens abrindo a lista direto no SharePoint."
        correta: true
        explicacao: "No SharePoint, cada pessoa acessa os dados com a própria conta. Esconder o botão melhora a tela, mas não protege o dado."
      - texto: "Excluir itens só se também for coproprietário do app."
        explicacao: "Ser coproprietário permite editar o app. A exclusão de itens depende da permissão na lista."
  - tipo: quiz
    enunciado: "A tabela `dbo.Solicitacoes` está em um SQL Server na rede interna da empresa. O que o app precisa para chegar até ela?"
    opcoes:
      - texto: "Um gateway de dados local e licença premium para quem usa o app."
        correta: true
        explicacao: "O gateway faz a ponte entre a nuvem e a rede interna. Tanto ele quanto o conector do SQL Server são premium."
      - texto: "Copiar a tabela para o SharePoint todas as noites."
        explicacao: "Funciona como integração, mas cria duas versões do dado. Não é necessário para o app acessar o banco."
      - texto: "Só o nome do servidor, porque o Power Apps roda no computador do usuário."
        explicacao: "O app abre no navegador, mas o conector funciona na nuvem, que não enxerga a rede interna sem um gateway."
  - tipo: quiz
    enunciado: "Um processo novo terá clientes, contratos e parcelas, com regras diferentes por área, e a empresa já paga licenças premium. Qual fonte é a candidata natural?"
    opcoes:
      - texto: "Uma pasta de trabalho do Excel no OneDrive."
        explicacao: "O Excel não oferece relacionamentos nem controle por linha, e sofre com várias pessoas gravando ao mesmo tempo."
      - texto: "Três listas do SharePoint ligadas por colunas de pesquisa."
        explicacao: "É possível, mas relacionamentos e regras por área ficam difíceis de manter. O custo de licença, que justificaria a escolha, já foi superado."
      - texto: "Dataverse."
        correta: true
        explicacao: "Ele foi feito para tabelas relacionadas com segurança por perfil e linha, e viaja bem entre ambientes. A licença, que seria o obstáculo, já existe."
  - tipo: pratico
    enunciado: |
      Escreva um registro de decisão de até uma página para o app de Solicitações. Ele deve comparar SharePoint, SQL Server e Dataverse em cinco critérios: licença, segurança, volume, relacionamentos e manutenção. Termine com a escolha, o motivo e uma situação que faria você mudar de ideia.

      Está pronto quando outra pessoa conseguir discordar de um critério específico sem precisar perguntar o que você quis dizer.
    solucao: |
      Um exemplo de conteúdo:

      | Critério | SharePoint | SQL Server | Dataverse |
      |---|---|---|---|
      | Licença | Padrão | Premium | Premium |
      | Segurança | Permissão da lista e do item | Conta da conexão ou de cada pessoa | Por perfil, com regras por linha |
      | Volume | Bom com filtros delegáveis | Alto, com índices | Alto |
      | Relacionamentos | Pesquisa simples | Chaves estrangeiras | Nativos |
      | Manutenção | O próprio time | Precisa de quem cuide do banco | Administrador da plataforma |

      **Escolha:** SharePoint. A lista já existe, há só duas tabelas e o uso cabe no conector padrão.

      **O que mudaria a escolha:** exigência de auditoria por perfil, ou o surgimento de várias tabelas relacionadas.

      O último item é o mais útil do documento. Ele avisa quando a decisão venceu.
  - tipo: pratico
    enunciado: |
      Em um app de teste, conecte a lista "Solicitações" e insira uma galeria com `Items` igual a `Solicitações`. Depois remova a galeria e, em **Dados**, confira o que continua conectado.

      Se o mentor confirmar que você tem acesso a um SQL Server de teste e licença, repita com `dbo.Solicitacoes`. Está pronto quando você souber dizer quais conexões o app tem e qual é a designação de licença dele.
    solucao: |
      Apagar o controle não remove a fonte: ela continua em **Dados** até você abrir os três pontos e escolher **Remover**. Uma conexão premium esquecida ali mantém o app como premium.

      Só com o SharePoint, a designação é **Padrão**. Com o SQL Server, passa a **Premium**. Se remover o SQL Server, salve e publique para a designação ser atualizada.
---

O mesmo app pode ler de uma lista do SharePoint, de uma tabela do SQL Server ou do Dataverse, e a galeria fica idêntica. A diferença aparece depois: na licença, em quem consegue ver o quê e no que acontece quando a base cresce.

## Conector, conexão e fonte de dados

Três palavras parecidas, com significados diferentes:

- **Conector**: o tipo de ponte, como "SharePoint" ou "SQL Server".
- **Conexão**: a ponte aberta com uma conta específica.
- **Fonte de dados**: a lista ou tabela que você escolheu e que aparece nas fórmulas.

A distinção ajuda a entender mensagens de erro. "Conexão inválida" é problema de conta ou senha. "Fonte não encontrada" é problema de lista renomeada ou excluída.

## O que muda entre as três

| | SharePoint | SQL Server | Dataverse |
|---|---|---|---|
| Classe do conector | Padrão | Premium | Premium |
| Relacionamentos | Colunas de pesquisa | Chaves estrangeiras | Nativos |
| Escolhas, pessoas | Colunas próprias, que chegam como registro | Texto e números simples | Escolhas e tabelas relacionadas |
| Segurança | Permissões do site, da lista ou do item | Permissões do banco | Funções e regras por linha |
| Consultas no servidor | Mais limitadas | Amplas | Amplas |
| Quando brilha | Processo simples de um time | Dado que já está no banco | App central para o negócio |

A linha "consultas no servidor" se refere à **delegação**, assunto da próxima aula. Por enquanto, guarde que o SharePoint aceita menos tipos de filtro que os outros dois.

## Com qual identidade o app acessa o dado

Essa pergunta define a segurança, e a resposta varia.

**No SharePoint**, cada usuário usa a própria conta. Compartilhar o app não dá acesso à lista: é preciso conceder permissão nela também. E quem tem permissão na lista pode abri-la sem passar pelo app.

**No Dataverse**, também vale a conta de cada pessoa, com as funções de segurança atribuídas a ela.

**No SQL Server**, depende de como a conexão foi criada:

- **Explícita**, com Microsoft Entra: cada usuário se autentica com a própria conta, e o banco sabe quem é.
- **Implícita segura**, com usuário e senha do SQL: todos usam a credencial de quem criou o app, mas por meio de um intermediário que só aceita as ações e tabelas daquele app. É o padrão dos apps novos.

Na forma implícita, o banco enxerga sempre a mesma conta. Se você precisa registrar quem fez a mudança, o app tem que enviar essa informação. Se o app é antigo, verifique com o mentor se ele ainda usa a versão implícita sem proteção, que a Microsoft recomenda converter.

## Exemplo: conectar a tabela do SQL Server

Este roteiro exige um banco acessível e licença premium. Confirme os dois com o mentor. Sem eles, acompanhe pela leitura e siga o módulo com o SharePoint.

1. No estúdio, abra **Dados > Adicionar dados** e procure **SQL Server**.
2. Escolha a autenticação. Prefira o Microsoft Entra, quando o banco aceitar, porque mantém a identidade de cada pessoa.
3. Informe servidor e banco. Se o servidor está na rede interna, escolha também o **gateway de dados local**, um programa instalado dentro da rede que repassa os pedidos vindos da nuvem.
4. Marque a tabela `dbo.Solicitacoes` e conecte.

Compare as fórmulas de uma mesma galeria. No SharePoint, Status é uma coluna de escolha:

```powerfx
Filter(Solicitações; Status.Value = "Aberta")
```

No SQL Server, é um texto comum, e o nome da tabela vem sem acento, como foi criada:

```powerfx
Filter(Solicitacoes; Status = "Aberta")
```

O nome da fonte pode aparecer como `'[dbo].[Solicitacoes]'`. Use o que o painel **Dados** mostrar. Repare que a tela é a mesma, mas as fórmulas não são portáveis. Trocar de fonte no fim do projeto significa revisar cada filtro e cada gravação.

Para gravar, a tabela precisa de **chave primária**, que diz ao app qual linha alterar. `dbo.Solicitacoes` já tem `Id`.

## Erros comuns

**Confundir compartilhar o app com dar acesso ao dado.** O app abre e a galeria fica vazia para os colegas. Dê permissão na lista, na tabela ou na função de segurança.

**Tratar botão escondido como segurança.** `Visible` organiza a tela. Quem protege é a fonte.

**Filtrar por data em um SQL Server atrás de gateway.** A documentação avisa que o filtro direto por data não funciona nesse caso. A saída sugerida é criar no banco uma coluna calculada numérica com a data.

**Colunas com tipos sem suporte no SQL Server.** `varbinary`, `xml` e tipos espaciais não chegam ao app. Crie uma exibição só com as colunas necessárias.

**Usar o Excel porque é o que existe.** Serve para um protótipo de uma pessoa. Para várias pessoas gravando, comece com uma lista.

## O que levar daqui

- SharePoint é padrão. SQL Server e Dataverse são premium.
- Pergunte sempre com qual conta o app acessa o dado.
- A segurança mora na fonte, e não na tela.
- SQL Server em rede interna exige gateway.
- Escolha a fonte antes de escrever fórmulas, porque elas mudam de uma para outra.
