---
titulo: "Subconsultas, EXISTS e CTEs"
resumo: Usar o resultado de uma consulta dentro de outra e dividir consultas grandes em partes com nome.
nivel: intermediario
tipo: aula
duracaoMin: 100
objetivos:
  - Escrever uma subconsulta que devolve um valor e usá-la em um filtro
  - Testar existência com EXISTS e NOT EXISTS
  - Explicar por que NOT IN falha quando a lista tem um nulo
  - Reescrever uma consulta aninhada como uma sequência de CTEs
videos:
  - youtubeId: "vXq85AhvMDU"
    titulo: "34 - T-SQL - Subconsultas (subqueries) com Tabelas Derivadas - SQL Server"
    canal: "Bóson Treinamentos"
    idioma: pt
    duracaoSeg: 878
    descricao: "Monta subconsultas e tabelas derivadas no SQL Server. É de 2013 e a tela mudou, mas a sintaxe continua igual."
  - youtubeId: "JO7j8NqAKis"
    titulo: "O QUE É SUBSELECT ,  COMO FAZER SUBCONSULTAS E COMO UTILIZAR EXISTS NO SQL - CURSO GRATUITO DE SQL"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 988
    descricao: "Mostra subconsultas e o EXISTS com exemplos práticos, voltado para analistas."
  - youtubeId: "-o0ClA1JJlA"
    titulo: "35 - T-SQL - CTE - Common Table Expression (subconsultas) - SQL Server"
    canal: "Bóson Treinamentos"
    idioma: pt
    duracaoSeg: 502
    descricao: "Apresenta a CTE com WITH em 8 minutos, na sequência do vídeo de subconsultas do mesmo curso."
referencias:
  - titulo: Subconsultas (SQL Server)
    url: https://learn.microsoft.com/pt-br/sql/relational-databases/performance/subqueries
    descricao: Tipos de subconsulta e regras de uso, com exemplos no AdventureWorks.
    tipo: documentacao
  - titulo: WITH common_table_expression (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/queries/with-common-table-expression-transact-sql
    descricao: Sintaxe e limites das CTEs, inclusive o que não é permitido dentro delas.
    tipo: documentacao
  - titulo: EXISTS (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/language-elements/exists-transact-sql
    descricao: Como o teste de existência funciona e a comparação com IN e com JOIN.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Você quer saber quais pessoas não são clientes. A versão com `NOT IN (SELECT PersonID FROM Sales.Customer)` devolve zero linhas, e a versão com `NOT EXISTS` devolve 853. O que explica?"
    opcoes:
      - texto: "Alguns clientes têm `PersonID` nulo, e um nulo na lista anula o `NOT IN`."
        correta: true
        explicacao: "\"Diferente de nulo\" é desconhecido, então a condição nunca fica verdadeira. `NOT EXISTS` procura um par e não sofre com isso."
      - texto: "O `NOT IN` tem um limite de valores na lista."
        explicacao: "A quantidade não é o problema. Com a mesma lista sem os nulos, o `NOT IN` devolve as 853 pessoas."
      - texto: "O `NOT EXISTS` conta pessoas repetidas."
        explicacao: "Ele devolve cada pessoa no máximo uma vez, porque só testa se existe um par."
  - tipo: quiz
    enunciado: "Qual destas situações dá erro na execução?"
    opcoes:
      - texto: "`WHERE ProductID IN (SELECT ProductID FROM …)` com 300 linhas na subconsulta."
        explicacao: "O `IN` espera uma lista e aceita quantas linhas vierem."
      - texto: "`WHERE EXISTS (SELECT 1 FROM …)` sem nenhuma linha na subconsulta."
        explicacao: "Sem linhas, o `EXISTS` é falso. Não há erro."
      - texto: "`WHERE ListPrice > (SELECT ListPrice FROM …)` com 5 linhas na subconsulta."
        correta: true
        explicacao: "Um operador como `>` compara com um único valor. Se a subconsulta devolver mais de um, o SQL Server interrompe com erro."
  - tipo: quiz
    enunciado: "Depois de definir uma CTE, você escreve um `SELECT` que a usa e, em seguida, um segundo `SELECT` que também a usa. O segundo falha. Por quê?"
    opcoes:
      - texto: "Uma CTE só pode ser citada uma vez."
        explicacao: "Ela pode ser citada várias vezes, desde que seja na mesma instrução."
      - texto: "A CTE vale apenas para a instrução logo depois dela."
        correta: true
        explicacao: "Ela é um nome temporário dentro de uma instrução. Para reaproveitar em várias, use uma tabela temporária ou uma view."
      - texto: "Faltou um `GO` entre os dois comandos."
        explicacao: "O `GO` separaria em lotes diferentes, e o segundo `SELECT` continuaria sem conhecer a CTE."
      - texto: "O primeiro `SELECT` apagou os dados da CTE."
        explicacao: "A CTE não guarda dados. Ela é uma consulta com nome, que deixa de existir ao fim da instrução."
  - tipo: pratico
    enunciado: |
      Quantos clientes compraram em 2024 e **não** compraram em 2025? Escreva com duas CTEs, uma para os clientes de cada ano, e termine com `NOT EXISTS`.

      Está pronto quando a consulta devolver um único número e uma segunda versão, escrita com `LEFT JOIN … IS NULL`, devolver o mesmo.
    solucao: |
      ```sql
      WITH Clientes2024 AS (
          SELECT DISTINCT CustomerID
          FROM Sales.SalesOrderHeader
          WHERE OrderDate >= '20240101' AND OrderDate < '20250101'
      ),
      Clientes2025 AS (
          SELECT DISTINCT CustomerID
          FROM Sales.SalesOrderHeader
          WHERE OrderDate >= '20250101' AND OrderDate < '20260101'
      )
      SELECT COUNT(*) AS ClientesQueNaoVoltaram
      FROM Clientes2024 AS a
      WHERE NOT EXISTS (
          SELECT 1 FROM Clientes2025 AS b WHERE b.CustomerID = a.CustomerID
      );
      ```

      O resultado é 8.363. A versão de conferência troca o final:

      ```sql
      WITH Clientes2024 AS (
          SELECT DISTINCT CustomerID
          FROM Sales.SalesOrderHeader
          WHERE OrderDate >= '20240101' AND OrderDate < '20250101'
      ),
      Clientes2025 AS (
          SELECT DISTINCT CustomerID
          FROM Sales.SalesOrderHeader
          WHERE OrderDate >= '20250101' AND OrderDate < '20260101'
      )
      SELECT COUNT(*) AS ClientesQueNaoVoltaram
      FROM Clientes2024 AS a
      LEFT JOIN Clientes2025 AS b
          ON b.CustomerID = a.CustomerID
      WHERE b.CustomerID IS NULL;
      ```

      O `DISTINCT` importa: sem ele, um cliente com três pedidos em 2024 seria contado três vezes.
---

"Quais produtos custam mais que a média?" Para responder, você precisa primeiro da média, e só depois dos produtos. Muitas perguntas são assim, com uma resposta que depende de outra. Dá para rodar duas consultas e copiar o número, mas o número envelhece. É melhor deixar uma consulta alimentar a outra.

## Subconsulta que devolve um valor

```sql
SELECT ProductID, Name, ListPrice
FROM Production.Product
WHERE ListPrice > (SELECT AVG(ListPrice) FROM Production.Product)
ORDER BY ListPrice;
```

A consulta entre parênteses é a **subconsulta**. Ela devolve a média, 438,67, e a consulta de fora usa esse valor no filtro. São 136 produtos.

Com `>`, `<` ou `=`, a subconsulta precisa devolver um valor só. Se vier mais de uma linha, o SQL Server interrompe com erro. Quando a resposta é uma lista, use `IN`:

```sql
SELECT Name
FROM Production.Product
WHERE ProductSubcategoryID IN (
    SELECT s.ProductSubcategoryID
    FROM Production.ProductSubcategory AS s
    INNER JOIN Production.ProductCategory AS c
        ON c.ProductCategoryID = s.ProductCategoryID
    WHERE c.Name = N'Bikes'
);
```

Um bom hábito: selecione só a subconsulta com o mouse e rode com F5. O SSMS executa apenas o trecho marcado, e você confere a parte antes do todo.

## EXISTS: só importa se existe

"Quais clientes já fizeram pelo menos um pedido?" Não interessa quantos, nem quais:

```sql
SELECT c.CustomerID
FROM Sales.Customer AS c
WHERE EXISTS (
    SELECT 1
    FROM Sales.SalesOrderHeader AS h
    WHERE h.CustomerID = c.CustomerID
);
```

Repare que a parte de dentro usa `c.CustomerID`, que vem de fora. Isso é uma **subconsulta correlacionada**: leia como "para cada cliente, existe algum pedido dele?". O `1` é só um marcador, porque o `EXISTS` não olha as colunas, apenas se veio alguma linha.

São 19.119 clientes. Um `INNER JOIN` repetiria cada cliente uma vez por pedido; o `EXISTS` devolve cada um uma vez só. Com `NOT EXISTS`, você obtém os 701 sem nenhum pedido.

## A armadilha do NOT IN com nulo

"Quais pessoas cadastradas não são clientes?" Compare duas formas que parecem iguais:

```sql
-- A: devolve 0
SELECT COUNT(*)
FROM Person.Person AS p
WHERE p.BusinessEntityID NOT IN (SELECT PersonID FROM Sales.Customer);

-- B: devolve 853
SELECT COUNT(*)
FROM Person.Person AS p
WHERE NOT EXISTS (
    SELECT 1 FROM Sales.Customer AS c WHERE c.PersonID = p.BusinessEntityID
);
```

A resposta certa é a B. Alguns clientes são lojas, e neles `PersonID` é nulo. O `NOT IN` pergunta "é diferente de todos os valores da lista?". Diante de um nulo, a resposta é "não sei", e o `WHERE` descarta a linha. Basta um nulo para o resultado inteiro sumir, sem mensagem de erro.

Para perguntas de ausência, prefira `NOT EXISTS`.

## CTE: dar nome a cada parte

Agora uma pergunta de três passos: "quantos clientes gastaram acima da média dos clientes?". Primeiro o total por cliente, depois a média desses totais, por fim a comparação. Aninhar tudo fica difícil de ler. A **CTE** (common table expression, ou expressão de tabela comum) dá nome às partes:

```sql
WITH TotalPorCliente AS (
    SELECT CustomerID, SUM(TotalDue) AS Total
    FROM Sales.SalesOrderHeader
    GROUP BY CustomerID
),
Media AS (
    SELECT AVG(Total) AS MediaGeral
    FROM TotalPorCliente
)
SELECT COUNT(*) AS ClientesAcimaDaMedia
FROM TotalPorCliente AS t
CROSS JOIN Media AS m
WHERE t.Total > m.MediaGeral;
```

A resposta é 1.927, de 19.119 clientes que compraram. Leia de cima para baixo, como uma receita. Cada parte pode usar as anteriores, e `Media` usa `TotalPorCliente`. O `CROSS JOIN` combina cada cliente com a única linha da média.

Para montar uma consulta assim:

1. Escreva a primeira CTE e termine com `SELECT TOP (20) * FROM TotalPorCliente;`.
2. Confira se cada linha é o que você espera (aqui, um cliente).
3. Acrescente a próxima parte e repita.

É um dos poucos lugares em que `SELECT *` é bem-vindo, porque serve para espiar um passo intermediário.

## O que uma CTE não é

Ela não guarda resultado. É um nome para uma consulta, vale só para a instrução seguinte e, se for citada duas vezes, pode ser calculada duas vezes. Quando um passo pesado é reutilizado várias vezes, uma tabela temporária costuma ser melhor:

```sql
SELECT CustomerID, SUM(TotalDue) AS Total
INTO #TotalPorCliente
FROM Sales.SalesOrderHeader
GROUP BY CustomerID;

SELECT COUNT(*) FROM #TotalPorCliente WHERE Total > 10000;

DROP TABLE #TotalPorCliente;
```

O `#` marca a tabela como temporária: ela é visível só na sua conexão.

| Situação | Use |
|---|---|
| Comparar com um único valor | Subconsulta |
| Saber se existe ou falta um par | `EXISTS` ou `NOT EXISTS` |
| Consulta com vários passos | CTE |
| Passo pesado usado várias vezes | Tabela temporária |

## Erros comuns

**"Sintaxe incorreta próxima à palavra-chave 'with'."** A instrução anterior não terminou com ponto e vírgula. Termine todas com `;`.

**ORDER BY dentro da CTE.** Não é permitido sem `TOP`. A ordenação vai no `SELECT` final.

**Coluna com nome errado na subconsulta.** Se a coluna não existe na tabela de dentro, mas existe na de fora, o banco usa a de fora sem reclamar, e o filtro aceita tudo. Use apelidos em todas as colunas, como `h.CustomerID`, e o erro aparece.

**CTE com nome genérico.** `CTE1` e `Dados` não ajudam ninguém. O nome deve dizer o que é cada linha: `TotalPorCliente`.

## O que levar daqui

- Subconsulta comparada com `=` ou `>` precisa devolver um único valor.
- `EXISTS` responde "tem ou não tem", sem repetir linhas.
- Para "não está em", use `NOT EXISTS`, que não é afetado por nulos.
- CTE divide a consulta em passos com nome; confira um passo por vez.
- CTE organiza o texto. Ela não guarda o resultado.
