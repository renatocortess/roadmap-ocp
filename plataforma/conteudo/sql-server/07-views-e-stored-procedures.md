---
titulo: Views e stored procedures
resumo: Guardar consultas e rotinas no banco para que todos usem a mesma regra, e escolher entre view e procedure.
nivel: intermediario
tipo: aula
duracaoMin: 95
objetivos:
  - Criar e alterar uma view que esconde os JOINs de uma consulta
  - Criar uma stored procedure com parâmetros obrigatórios e opcionais
  - Escolher entre view e stored procedure de acordo com o uso
  - Encontrar e ler o código de um objeto que já existe no banco
videos:
  - youtubeId: "eb71ZN5HX5M"
    titulo: "O QUE SÃO VIEWS E COMO CRIAR E UTILIZAR VIEWS NO SQL SERVER PASSO A PASSO CURSO SQL GRATUITO"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 839
    descricao: "Explica para que serve uma view e cria uma no SQL Server, passo a passo."
  - youtubeId: "uj3QHQOsV3M"
    titulo: "Stored Procedures - Criação e Execução no SQL Server - parte 01"
    canal: "Bóson Treinamentos"
    idioma: pt
    duracaoSeg: 743
    descricao: "Cria e executa as primeiras stored procedures. É a parte 1 de uma série de 2013; a tela é antiga, e os comandos são os mesmos."
referencias:
  - titulo: Exibições (views)
    url: https://learn.microsoft.com/pt-br/sql/relational-databases/views/views
    descricao: O que é uma view, os tipos que existem e em que situações ajuda.
    tipo: documentacao
  - titulo: Procedimentos armazenados (Mecanismo de Banco de Dados)
    url: https://learn.microsoft.com/pt-br/sql/relational-databases/stored-procedures/stored-procedures-database-engine
    descricao: Vantagens das procedures, como segurança e reuso, e os tipos disponíveis.
    tipo: documentacao
  - titulo: CREATE PROCEDURE (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/statements/create-procedure-transact-sql
    descricao: Sintaxe completa, parâmetros e uma lista de boas práticas.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O time de BI quer importar no Power BI uma lista de pedidos já com o nome do território, e filtrar lá dentro. O que criar no banco?"
    opcoes:
      - texto: "Uma view."
        correta: true
        explicacao: "A view se comporta como uma tabela: aparece na lista do Power BI, aceita filtros e junções, e guarda a regra em um lugar só."
      - texto: "Uma stored procedure com um parâmetro por filtro."
        explicacao: "Funciona com mais trabalho, e o resultado de uma procedure não pode ser filtrado ou juntado como uma tabela."
      - texto: "Uma cópia da tabela com o nome do território."
        explicacao: "A cópia fica desatualizada no primeiro pedido novo e alguém precisa mantê-la."
  - tipo: quiz
    enunciado: "Uma view comum foi criada ontem. Hoje entraram 50 pedidos novos na tabela. O que a view mostra?"
    opcoes:
      - texto: "Os dados de ontem, até alguém recriar a view."
        explicacao: "Seria assim se ela guardasse uma cópia. Uma view comum guarda só o texto da consulta."
      - texto: "Os dados de ontem, até o banco reiniciar."
        explicacao: "Reiniciar o banco não tem relação com o conteúdo de uma view."
      - texto: "Também os 50 pedidos novos."
        correta: true
        explicacao: "A consulta guardada roda no momento em que você usa a view, sobre os dados atuais."
  - tipo: quiz
    enunciado: "Na procedure `CREATE PROCEDURE dbo.uspX @Ano INT, @Territorio NVARCHAR(50) = NULL`, o que acontece com `EXEC dbo.uspX @Territorio = N'Canada';`?"
    opcoes:
      - texto: "Roda com `@Ano` nulo."
        explicacao: "Só vira nulo o parâmetro que tem `= NULL` na definição. `@Ano` não tem valor padrão."
      - texto: "Dá erro, porque falta um parâmetro obrigatório."
        correta: true
        explicacao: "Parâmetro sem valor padrão é obrigatório. O erro diz que a procedure espera o parâmetro `@Ano`."
      - texto: "Roda e traz todos os anos."
        explicacao: "Isso só aconteceria se a procedure tivesse um valor padrão e tratasse esse caso."
  - tipo: pratico
    enunciado: |
      Crie no AdventureWorks a view `dbo.vProdutosComCategoria`, com `ProductID`, produto, subcategoria, categoria e preço. Inclua os produtos sem classificação.

      Depois use a view para contar os produtos por categoria.

      Está pronto quando `SELECT COUNT(*) FROM dbo.vProdutosComCategoria` devolver 504 e a contagem por categoria mostrar 209 produtos sem categoria.
    solucao: |
      ```sql
      USE AdventureWorks2025;
      GO

      CREATE OR ALTER VIEW dbo.vProdutosComCategoria
      AS
      SELECT
          p.ProductID,
          p.Name      AS Produto,
          s.Name      AS Subcategoria,
          c.Name      AS Categoria,
          p.ListPrice AS Preco
      FROM Production.Product AS p
      LEFT JOIN Production.ProductSubcategory AS s
          ON s.ProductSubcategoryID = p.ProductSubcategoryID
      LEFT JOIN Production.ProductCategory AS c
          ON c.ProductCategoryID = s.ProductCategoryID;
      GO

      SELECT Categoria, COUNT(*) AS Produtos
      FROM dbo.vProdutosComCategoria
      GROUP BY Categoria
      ORDER BY Produtos DESC;
      ```

      Os dois `LEFT JOIN` preservam os 504 produtos. A linha com `Categoria` nula tem 209. Se a sua contagem deu 295, algum JOIN ficou `INNER`.
---

Três pessoas do time escreveram a consulta de "vendas por território". Uma somou `SubTotal`, outra `TotalDue`, e a terceira esqueceu um filtro. Agora existem três números para a mesma pergunta. Guardar a consulta no banco, com um nome, faz todo mundo partir da mesma regra.

## View: uma consulta com nome

Uma **view** é uma consulta guardada que se usa como se fosse uma tabela:

```sql
USE AdventureWorks2025;
GO

CREATE OR ALTER VIEW dbo.vPedidosComTerritorio
AS
SELECT
    h.SalesOrderID,
    h.OrderDate,
    h.CustomerID,
    t.Name   AS Territorio,
    h.SubTotal,
    h.TotalDue
FROM Sales.SalesOrderHeader AS h
INNER JOIN Sales.SalesTerritory AS t
    ON t.TerritoryID = h.TerritoryID;
GO
```

`CREATE OR ALTER` cria a view na primeira vez e a atualiza nas seguintes. Os `GO` isolam o comando, porque `CREATE VIEW` precisa ser o único do lote.

Agora qualquer consulta fica curta:

```sql
SELECT Territorio, SUM(TotalDue) AS Total
FROM dbo.vPedidosComTerritorio
WHERE OrderDate >= '20240101' AND OrderDate < '20250101'
GROUP BY Territorio
ORDER BY Total DESC;
```

A view não guarda dados. Ela guarda o texto da consulta, que roda sobre as tabelas toda vez que você a usa. Por isso está sempre atualizada, e por isso uma view lenta é uma consulta lenta com outro nome.

Ela também serve de proteção. Dá para liberar a leitura da view e não a das tabelas, mostrando só as colunas que podem ser vistas.

## Stored procedure: uma rotina com parâmetros

Uma **stored procedure** (procedimento armazenado) é um bloco de comandos guardado no banco. Ela recebe parâmetros, pode ter vários passos e pode alterar dados:

```sql
CREATE OR ALTER PROCEDURE dbo.uspVendasPorTerritorio
    @Inicio     DATE,
    @Fim        DATE,                     -- primeiro dia que NÃO entra
    @Territorio NVARCHAR(50) = NULL       -- opcional: nulo traz todos
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        Territorio,
        COUNT(*)      AS Pedidos,
        SUM(TotalDue) AS Total
    FROM dbo.vPedidosComTerritorio
    WHERE OrderDate >= @Inicio
      AND OrderDate <  @Fim
      AND (@Territorio IS NULL OR Territorio = @Territorio)
    GROUP BY Territorio
    ORDER BY Total DESC;
END;
GO
```

Lendo por partes:

- Parâmetros começam com `@` e têm tipo. O que tem `=` é opcional; os outros são obrigatórios.
- `SET NOCOUNT ON` desliga as mensagens de "n linhas afetadas", que podem atrapalhar programas que chamam a procedure.
- A condição com `@Territorio IS NULL OR` deixa passar tudo quando ninguém informou o território.

Para executar, cite os parâmetros pelo nome:

```sql
EXEC dbo.uspVendasPorTerritorio
    @Inicio = '20240101', @Fim = '20250101';

EXEC dbo.uspVendasPorTerritorio
    @Inicio = '20240101', @Fim = '20250101', @Territorio = N'Canada';
```

A segunda chamada devolve uma linha: 1.892 pedidos, somando 7.012.319,80.

Os valores dos parâmetros são tratados como dados, e nunca como parte do comando. É por isso que parâmetros protegem contra **injeção de SQL**, o ataque em que alguém escreve um pedaço de SQL em um campo de formulário. O módulo Node.js volta a esse assunto.

## Quando usar cada uma

| Pergunta | View | Stored procedure |
|---|---|---|
| Dá para usar em `FROM` e em `JOIN`? | Sim | Não |
| Recebe parâmetros? | Não | Sim |
| Pode ter vários passos? | Não | Sim |
| Pode alterar dados? | Não é para isso | Sim |
| Uso típico | Fonte para relatórios | Operação chamada por uma aplicação |

Na dúvida, comece pela view. Passe para a procedure quando precisar de parâmetros obrigatórios ou de mais de um comando.

## Ler o que já existe

Em um banco da empresa, você vai encontrar mais objetos prontos do que criar. No Pesquisador de Objetos, abra o banco: as views estão em **Exibições** e as procedures em **Programação**, **Procedimentos Armazenados**. Para ver o código:

```sql
SELECT OBJECT_DEFINITION(OBJECT_ID(N'Sales.vSalesPerson')) AS Codigo;
```

O AdventureWorks traz várias prontas, como `Sales.vSalesPerson` e `HumanResources.vEmployee`. Antes de criar uma view em um banco compartilhado, confirme com o mentor se já não existe uma, e qual é o padrão de nomes do time.

Quando terminar de praticar, limpe:

```sql
DROP PROCEDURE IF EXISTS dbo.uspVendasPorTerritorio;
DROP VIEW IF EXISTS dbo.vPedidosComTerritorio;
```

## Erros comuns

**"CREATE VIEW deve ser a primeira instrução em um lote de consulta."** Faltou um `GO` antes.

**ORDER BY dentro da view.** Não é aceito sem `TOP`, e mesmo com ele a ordem final não é garantida. Ordene em quem consulta a view.

**`SELECT *` em view.** Se a tabela ganhar ou perder colunas, a view pode devolver resultados errados até ser atualizada. Liste as colunas.

**Nome com `sp_`.** Esse prefixo é reservado para as procedures do sistema. O AdventureWorks usa `usp`; o seu time pode ter outra convenção.

**View sobre view sobre view.** Cada camada esconde JOINs que talvez ninguém precise. Se passar de duas, reescreva a partir das tabelas.

## O que levar daqui

- View é consulta com nome: sempre atual, usável como tabela, sem parâmetros.
- Procedure é rotina: recebe parâmetros e pode ter vários passos.
- As duas servem para que uma regra exista em um lugar só.
- Parâmetros são tratados como dados, o que protege contra injeção de SQL.
- Antes de criar, procure o que já existe.
