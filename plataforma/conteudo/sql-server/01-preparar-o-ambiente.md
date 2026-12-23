---
titulo: "Preparar o ambiente: SQL Server, SSMS e AdventureWorks"
resumo: Instalar o SQL Server e o SSMS, restaurar o banco de exemplo AdventureWorks e rodar a primeira consulta.
nivel: basico
tipo: aula
duracaoMin: 120
objetivos:
  - Explicar a diferença entre o servidor, a ferramenta de consulta e o banco de dados
  - Instalar uma edição gratuita do SQL Server e o SSMS 22
  - Restaurar o AdventureWorks a partir de um arquivo .bak
  - Conectar ao servidor e rodar uma consulta no banco certo
videos:
  - youtubeId: "7qEXpbl7yhg"
    titulo: "Como INSTALAR e CONFIGURAR o SQL Server - O Guia Completo 2025"
    canal: "Nerd dos Dados"
    idioma: pt
    duracaoSeg: 1458
    descricao: "Instala o SQL Server e o SSMS no Windows, do download ao teste de acesso. É de 2025, então os números de versão podem diferir dos que você vai baixar; a sequência é a mesma."
  - youtubeId: "g1GdIrHX4MI"
    titulo: "Instalar SQL Server 2019 + SSMS + Adventure Works + Bônus"
    canal: "Gerson Viergutz"
    idioma: pt
    duracaoSeg: 886
    descricao: "Instala o SQL Server 2019 e o SSMS e restaura o AdventureWorks. As telas são de 2020: use para ver a restauração do banco e siga as versões indicadas no texto."
referencias:
  - titulo: Bancos de dados de exemplo AdventureWorks
    url: https://learn.microsoft.com/pt-br/sql/samples/adventureworks-install-configure
    descricao: Downloads oficiais de cada versão e o passo a passo da restauração no Windows e no Linux.
    tipo: documentacao
  - titulo: Instalar o SQL Server Management Studio
    url: https://learn.microsoft.com/pt-br/ssms/install/install
    descricao: Instalador da versão atual do SSMS e as etapas da instalação.
    tipo: documentacao
  - titulo: Conectar e consultar o SQL Server usando o SSMS
    url: https://learn.microsoft.com/pt-br/ssms/quickstarts/ssms-connect-query-sql-server
    descricao: Explica cada campo da janela de conexão e como abrir e executar uma consulta.
    tipo: documentacao
  - titulo: Executar contêineres do SQL Server com Docker
    url: https://learn.microsoft.com/pt-br/sql/linux/install-upgrade/quickstart-install-docker
    descricao: Referência para quem usa macOS ou Linux, com os parâmetros do comando e as limitações de processador.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Você instalou a edição Express e, no SSMS, tentou conectar em `localhost`. A mensagem diz que o servidor não foi encontrado. O que tentar primeiro?"
    opcoes:
      - texto: "Reinstalar o SSMS, porque a instalação ficou incompleta."
        explicacao: "O SSMS abriu e tentou conectar, então ele funciona. O problema está no endereço do servidor."
      - texto: "Restaurar o AdventureWorks e tentar de novo."
        explicacao: "A restauração só acontece depois de conectar. Sem conexão não há onde restaurar."
      - texto: "Conectar em `localhost\\SQLEXPRESS`."
        correta: true
        explicacao: "O Express costuma ser instalado como instância nomeada. Nesse caso o endereço é o nome do computador, uma barra invertida e o nome da instância."
  - tipo: quiz
    enunciado: "O AdventureWorks2025 aparece no Pesquisador de Objetos, mas `SELECT Name FROM Production.Product;` devolve \"nome de objeto inválido\". Qual é a causa mais provável?"
    opcoes:
      - texto: "A janela de consulta está em outro banco, como o `master`."
        correta: true
        explicacao: "Cada janela roda no banco escolhido nela. No `master` não existe a tabela `Production.Product`. Troque na lista de bancos da barra de ferramentas ou rode `USE AdventureWorks2025;`."
      - texto: "A restauração falhou e as tabelas não foram criadas."
        explicacao: "Se a restauração tivesse falhado, o banco não apareceria pronto para uso no Pesquisador de Objetos."
      - texto: "Faltou escrever `dbo.` antes do nome da tabela."
        explicacao: "O esquema dessa tabela é `Production`, e ele já está escrito. `dbo` é só o esquema padrão, usado quando ninguém informa outro."
      - texto: "O SQL Server exige `SELECT *` na primeira consulta."
        explicacao: "Não existe essa regra. Listar colunas pelo nome funciona sempre e é a forma recomendada."
  - tipo: quiz
    enunciado: "Uma pessoa desinstalou o SSMS do próprio computador. O que acontece com os bancos de dados que ela consultava?"
    opcoes:
      - texto: "São apagados junto com o programa."
        explicacao: "O SSMS é só a ferramenta de consulta. Ele não guarda os bancos."
      - texto: "Continuam no servidor, e dá para acessar com outra ferramenta."
        correta: true
        explicacao: "Quem guarda os dados é o SQL Server. O SSMS, a extensão do VS Code e o Power BI são clientes diferentes do mesmo servidor."
      - texto: "Ficam bloqueados até o SSMS ser instalado de novo."
        explicacao: "O servidor não depende do SSMS para funcionar. Aplicações e relatórios seguem acessando os bancos normalmente."
  - tipo: pratico
    enunciado: |
      Prove que o ambiente está pronto. Em uma única janela de consulta:

      1. mostre o nome do servidor, a edição e a versão do SQL Server;
      2. mostre quantos pedidos existem em `Sales.SalesOrderHeader`, a data do primeiro e a data do último.

      Está pronto quando as duas consultas rodam sem erro e você sabe dizer de que ano a que ano vão os pedidos. Guarde essa informação: as próximas aulas filtram por data.
    solucao: |
      ```sql
      USE AdventureWorks2025;
      GO

      SELECT
          @@SERVERNAME                      AS Servidor,
          SERVERPROPERTY('Edition')         AS Edicao,
          SERVERPROPERTY('ProductVersion')  AS Versao;

      SELECT
          COUNT(*)       AS Pedidos,
          MIN(OrderDate) AS PrimeiroPedido,
          MAX(OrderDate) AS UltimoPedido
      FROM Sales.SalesOrderHeader;
      ```

      Versão que começa com 17 é SQL Server 2025, e com 16 é SQL Server 2022.

      No AdventureWorks2025 são 31.465 pedidos, de 30/05/2022 a 29/06/2025. Se você restaurou uma versão mais antiga do banco, as datas são outras: ajuste os anos nas consultas das próximas aulas.

      `COUNT`, `MIN` e `MAX` são assunto da aula 4. Por enquanto, basta saber que elas resumem muitas linhas em uma.
---

Você recebe a primeira pergunta de trabalho: "quantos pedidos entraram este mês?". A resposta está em um banco de dados, mas para chegar nela você precisa de três peças instaladas e conversando entre si. Montar isso no seu computador, com um banco de exemplo, dá um lugar seguro para errar à vontade.

## Servidor, ferramenta e banco são coisas diferentes

| Peça | O que faz | Nesta aula |
|---|---|---|
| Servidor | Guarda os dados e responde às consultas | SQL Server 2025 |
| Ferramenta (cliente) | É onde você escreve a consulta e vê o resultado | SSMS 22 |
| Banco de dados | O conjunto de tabelas de um assunto | AdventureWorks |

Um servidor guarda vários bancos, e várias ferramentas podem falar com o mesmo servidor. O Power BI e a API que você vai criar no módulo Node.js também são clientes.

O **AdventureWorks** é o banco de exemplo da Microsoft: uma fábrica de bicicletas com produtos, clientes e pedidos. Use a versão **OLTP**, a que registra pedido por pedido. As versões DW e LT têm outras tabelas, e os exemplos não funcionariam.

## Qual edição instalar

Três edições do SQL Server 2025 são gratuitas:

| Edição | Para que serve | Limite principal |
|---|---|---|
| Express | Aprender e rodar aplicações pequenas, inclusive em produção | 50 GB por banco e pouca memória |
| Standard Developer | Desenvolver e testar com os recursos da Standard | Proibida em produção |
| Enterprise Developer | Desenvolver e testar com todos os recursos | Proibida em produção |

Para estudar, qualquer uma serve. Prefira uma **Developer**: a instalação padrão responde em `localhost`, sem nome extra. Evite a edição Avaliação, que para depois de 180 dias.

## Instalar no Windows, passo a passo

1. **SQL Server.** Abra a [página de downloads](https://www.microsoft.com/pt-br/sql-server/sql-server-downloads), baixe uma edição Developer e escolha a instalação básica. É preciso Windows 10 ou superior, processador x64 e 6 GB livres.
2. **SSMS.** Baixe o instalador na página de instalação do SSMS (está nos materiais desta aula). O arquivo `vs_SSMS.exe` abre o Instalador do Visual Studio; clique em **Instalar** sem marcar nada a mais. O SSMS 22 pede Windows 11 ou Windows Server 2019 em diante.
3. **Conectar.** Abra o SSMS. Em **Conectar ao Servidor**, informe `localhost` como nome do servidor, mantenha a Autenticação do Windows e marque a opção de confiar no certificado do servidor.
4. **Baixar o AdventureWorks.** Pegue o arquivo `AdventureWorks2025.bak`, da coluna OLTP. Um `.bak` é um backup completo: restaurar é criar o banco a partir dele.
5. **Mover o arquivo** para a pasta de backup do servidor, porque quem lê o arquivo é o serviço do SQL Server, e não você:

```text
C:\Program Files\Microsoft SQL Server\MSSQL17.MSSQLSERVER\MSSQL\Backup
```

   O `MSSQL17` é o número interno da versão 2025. No SQL Server 2022, a pasta começa com `MSSQL16`.

6. **Restaurar.** No Pesquisador de Objetos, clique com o botão direito em **Bancos de Dados** e escolha **Restaurar Banco de Dados**. Marque **Dispositivo**, clique nas reticências, depois em **Adicionar**, escolha o arquivo e confirme.

O certificado do passo 3 merece explicação. A conexão é criptografada por padrão, e o seu servidor local usa um certificado que ele mesmo emitiu. Marcar a opção diz "eu sei quem é este servidor". No seu computador, tudo bem. Em um servidor da empresa, pergunte antes ao mentor.

## A primeira consulta

Clique em **Nova Consulta**, cole e execute com **F5**:

```sql
USE AdventureWorks2025;   -- escolhe o banco desta janela
GO

SELECT TOP (10) ProductID, Name, ListPrice
FROM Production.Product
ORDER BY ListPrice DESC;
```

O resultado traz os dez produtos mais caros, começando pelas bicicletas `Road-150 Red`, a 3.578,27.

Repare no nome `Production.Product`. A primeira parte é o **esquema**, uma pasta que organiza tabelas dentro do banco; a segunda é a tabela. O `GO` não é SQL: ele avisa a ferramenta que ali termina um lote de comandos.

## Se você usa macOS

O SSMS só existe para Windows, e o SQL Server não se instala direto no macOS. O caminho é rodar o servidor em um contêiner (um pacote isolado com o programa e tudo de que ele precisa) e consultar pelo VS Code, com a extensão **SQL Server (mssql)**. Com o Docker aberto:

```bash
# cria o servidor, acessível só neste computador; troque a senha antes de rodar
docker run --platform linux/amd64 \
  -e 'ACCEPT_EULA=Y' -e 'MSSQL_SA_PASSWORD=TroqueEsta#Senha1' \
  -p 127.0.0.1:1433:1433 --name sql1 --hostname sql1 \
  -v sql1data:/var/opt/mssql \
  -d mcr.microsoft.com/mssql/server:2025-latest

# leva o backup para dentro do contêiner
docker exec sql1 mkdir -p /var/opt/mssql/backup
docker cp ~/Downloads/AdventureWorks2025.bak sql1:/var/opt/mssql/backup/
```

No VS Code, conecte em `localhost,1433` com o usuário `sa`, a senha que você definiu e a opção de confiar no certificado. Depois restaure:

```sql
-- 1. mostra os nomes internos dos arquivos, na coluna LogicalName
RESTORE FILELISTONLY
FROM DISK = '/var/opt/mssql/backup/AdventureWorks2025.bak';

-- 2. usa esses nomes no MOVE; se os seus forem outros, troque aqui
RESTORE DATABASE AdventureWorks2025
FROM DISK = '/var/opt/mssql/backup/AdventureWorks2025.bak'
WITH
    MOVE 'AdventureWorks2025'     TO '/var/opt/mssql/data/AdventureWorks2025_Data.mdf',
    MOVE 'AdventureWorks2025_log' TO '/var/opt/mssql/data/AdventureWorks2025_log.ldf';
```

Um aviso para quem tem Mac com chip Apple: a imagem do SQL Server é feita para processadores x64. No seu Mac ela roda por emulação, e a Microsoft diz que não testa nem dá suporte a isso. Se o contêiner não subir ou ficar instável, peça ao mentor acesso a um servidor de estudo.

## Na empresa, o servidor já existe

O que você montou aqui é só para treinar. Para trabalhar com dados reais, confirme com o mentor qual é o servidor, qual banco você pode consultar e com que tipo de login. Nunca leve dados reais para o seu ambiente local sem autorização.

## Erros comuns

**"O servidor não foi encontrado ou não estava acessível."** Quase sempre é o nome. A instância padrão responde em `localhost`; uma instância nomeada, em `localhost\NOME`. O Express costuma ser `localhost\SQLEXPRESS`.

**"A cadeia de certificação foi emitida por uma autoridade que não é de confiança."** Faltou marcar a confiança no certificado (passo 3).

**O arquivo .bak não aparece na janela de restauração.** Ele está em uma pasta que o serviço do SQL Server não consegue ler, como Downloads. Mova para a pasta de backup.

**A restauração reclama da versão.** Um backup não pode ser restaurado em um SQL Server mais antigo do que o que o criou. No SQL Server 2022, use `AdventureWorks2022.bak`.

## O que levar daqui

- O SQL Server guarda e responde; o SSMS só pergunta.
- Use o AdventureWorks **OLTP** na mesma versão do seu servidor, ou em uma anterior.
- Quem lê o `.bak` é o servidor, então o arquivo precisa estar onde ele alcança.
- Antes de estranhar um erro, confira em que banco a janela está.
- Ambiente local é para errar sem medo. Dado real só no servidor que o mentor indicar.
