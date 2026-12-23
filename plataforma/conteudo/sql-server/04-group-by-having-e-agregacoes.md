---
titulo: "Agregações: GROUP BY e HAVING"
resumo: Resumir muitas linhas em totais, contagens e médias por grupo e filtrar antes e depois de agrupar.
nivel: basico
tipo: aula
duracaoMin: 90
objetivos:
  - Calcular somas, contagens e médias por categoria com GROUP BY
  - Escolher entre WHERE e HAVING de acordo com o momento do filtro
  - Prever a diferença entre COUNT(*), COUNT(coluna) e COUNT(DISTINCT coluna)
  - Conferir um total agrupado contra o total geral
videos:
  - youtubeId: "tBJsOkGe4fE"
    titulo: "SQL SERVER - 15 - Funções de Agregação (SUM, COUNT, AVG, MAX e MIN)"
    canal: "Alessandro Trovato"
    idioma: pt
    duracaoSeg: 1200
    descricao: "Apresenta SUM, COUNT, AVG, MAX e MIN no SQL Server, uma função por vez. Assista antes de agrupar."
  - youtubeId: "jiQhZ6v3pMU"
    titulo: "COMO AGRUPAR VALORES E COMO USAR GROUP BY E HAVING NO SQL"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 960
    descricao: "Agrupa valores com GROUP BY e compara HAVING com WHERE, a dúvida mais comum deste assunto."
referencias:
  - titulo: GROUP BY (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/queries/select-group-by-transact-sql
    descricao: Sintaxe do agrupamento e opções para subtotais, com exemplos.
    tipo: documentacao
  - titulo: HAVING (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/queries/select-having-transact-sql
    descricao: Página curta sobre o filtro aplicado aos grupos.
    tipo: documentacao
  - titulo: COUNT (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/functions/count-transact-sql
    descricao: O que cada forma de COUNT conta e como trata nulos e repetições.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "`Production.Product` tem 504 linhas, e 248 delas estão com `Color` nulo. Quanto devolve `SELECT COUNT(Color) FROM Production.Product`?"
    opcoes:
      - texto: "504, porque COUNT sempre conta linhas."
        explicacao: "Quem conta linhas é `COUNT(*)`. Com uma coluna entre parênteses, a função conta valores."
      - texto: "9, o número de cores diferentes."
        explicacao: "Esse é o resultado de `COUNT(DISTINCT Color)`, que ignora as repetições."
      - texto: "248, porque conta os nulos."
        explicacao: "É o contrário: os nulos são justamente os que ficam de fora."
      - texto: "256."
        correta: true
        explicacao: "`COUNT(coluna)` conta só valores não nulos: 504 menos 248."
  - tipo: quiz
    enunciado: "Você quer os territórios que venderam mais de 5 milhões, considerando só os pedidos de 2024. Onde vai cada condição?"
    opcoes:
      - texto: "O ano no `WHERE` e a soma no `HAVING`."
        correta: true
        explicacao: "O ano é uma característica de cada pedido, então filtra antes. A soma só existe depois de agrupar."
      - texto: "O ano no `HAVING` e a soma no `WHERE`."
        explicacao: "Uma soma no `WHERE` dá erro, porque nesse momento os grupos ainda não existem."
      - texto: "As duas condições no `WHERE`, separadas por `AND`."
        explicacao: "O SQL Server não aceita função de agregação no `WHERE`."
  - tipo: quiz
    enunciado: "`SELECT Color, Name, COUNT(*) FROM Production.Product GROUP BY Color` dá erro. Qual é a explicação?"
    opcoes:
      - texto: "`COUNT(*)` não pode aparecer junto com outras colunas."
        explicacao: "Pode, desde que essas colunas definam o grupo. `SELECT Color, COUNT(*)` funciona."
      - texto: "Cada grupo tem vários nomes, e a consulta não diz qual mostrar."
        correta: true
        explicacao: "A linha do resultado representa uma cor inteira. Ou `Name` entra no `GROUP BY`, ou vai dentro de uma agregação, como `MIN(Name)`."
      - texto: "Faltou um `ORDER BY`, obrigatório com `GROUP BY`."
        explicacao: "O `ORDER BY` é opcional. Sem ele, só não há garantia de ordem."
  - tipo: pratico
    enunciado: |
      Liste as subcategorias que têm **10 ou mais produtos pretos**, com o nome da subcategoria, a quantidade e o preço médio de tabela, da maior quantidade para a menor.

      Está pronto quando o resultado tiver 5 linhas e a primeira for `Mountain Bikes`, com 16 produtos.
    solucao: |
      ```sql
      SELECT
          s.Name           AS Subcategoria,
          COUNT(*)         AS Produtos,
          AVG(p.ListPrice) AS PrecoMedio
      FROM Production.Product AS p
      INNER JOIN Production.ProductSubcategory AS s
          ON s.ProductSubcategoryID = p.ProductSubcategoryID
      WHERE p.Color = N'Black'
      GROUP BY s.Name
      HAVING COUNT(*) >= 10
      ORDER BY Produtos DESC, Subcategoria;
      ```

      A cor é de cada produto, então vai no `WHERE`. A quantidade é do grupo, então vai no `HAVING`.

      Se você esquecer o `WHERE`, aparecem 8 linhas, com `Road Bikes` em primeiro: a consulta contou todas as cores.
---

"Quanto vendemos por categoria?" A tabela de itens tem 121.317 linhas, e a resposta que a pessoa quer cabe em quatro. Transformar muitas linhas em um resumo é o trabalho das funções de agregação, e a maioria dos indicadores de um relatório nasce delas.

## Funções de agregação resumem várias linhas em uma

```sql
SELECT
    COUNT(*)       AS Pedidos,
    SUM(TotalDue)  AS Total,
    AVG(TotalDue)  AS Media,
    MIN(OrderDate) AS Primeiro,
    MAX(OrderDate) AS Ultimo
FROM Sales.SalesOrderHeader;
```

Sem agrupamento, a tabela inteira vira uma linha só. `SUM` soma, `AVG` faz a média, `MIN` e `MAX` acham o menor e o maior valor, e `COUNT` conta.

## GROUP BY: um resumo por grupo

```sql
SELECT
    c.Name           AS Categoria,
    COUNT(*)         AS Itens,
    SUM(d.OrderQty)  AS Unidades,
    SUM(d.LineTotal) AS Receita
FROM Sales.SalesOrderDetail AS d
INNER JOIN Production.Product AS p
    ON p.ProductID = d.ProductID
INNER JOIN Production.ProductSubcategory AS s
    ON s.ProductSubcategoryID = p.ProductSubcategoryID
INNER JOIN Production.ProductCategory AS c
    ON c.ProductCategoryID = s.ProductCategoryID
GROUP BY c.Name
ORDER BY Receita DESC;
```

| Categoria | Itens | Unidades | Receita (arredondada) |
|---|---|---|---|
| Bikes | 40.031 | 90.268 | 94.651.172,70 |
| Components | 18.698 | 49.044 | 11.802.593,29 |
| Clothing | 21.394 | 73.670 | 2.120.542,52 |
| Accessories | 41.194 | 61.932 | 1.272.072,88 |

O banco separa as linhas em montes, um por categoria, e calcula cada função dentro do monte. Repare que `Accessories` tem mais itens e a menor receita. Contagem e soma respondem a perguntas diferentes.

A regra: toda coluna do `SELECT` precisa estar no `GROUP BY` ou dentro de uma função de agregação. Faz sentido, porque a linha do resultado representa o grupo inteiro, e uma coluna solta teria vários valores para mostrar.

## COUNT(*) e COUNT(coluna) não são iguais

```sql
SELECT
    COUNT(*)              AS Linhas,             -- 504
    COUNT(Color)          AS ProdutosComCor,     -- 256
    COUNT(DISTINCT Color) AS CoresDiferentes     -- 9
FROM Production.Product;
```

`COUNT(*)` conta linhas, com nulo ou sem. `COUNT(coluna)` conta só os valores preenchidos. `COUNT(DISTINCT coluna)` conta os valores diferentes, também sem os nulos.

A forma com `DISTINCT` responde "quantos clientes compraram?". `COUNT(CustomerID)` em uma tabela de pedidos responde outra coisa: quantos pedidos têm cliente.

As outras funções também ignoram nulos, e isso muda médias. `AVG(Weight)` divide pela quantidade de produtos com peso cadastrado (205), e não por todos os 504. Costuma ser o que você quer, mas diga isso a quem lê o número.

## WHERE filtra linhas, HAVING filtra grupos

"Quais territórios venderam mais de 5 milhões em 2024?" tem dois filtros, e cada um acontece em um momento:

```sql
SELECT
    t.Name          AS Territorio,
    COUNT(*)        AS Pedidos,
    SUM(h.TotalDue) AS Total
FROM Sales.SalesOrderHeader AS h
INNER JOIN Sales.SalesTerritory AS t
    ON t.TerritoryID = h.TerritoryID
WHERE h.OrderDate >= '20240101'      -- antes: descarta pedidos de outros anos
  AND h.OrderDate <  '20250101'
GROUP BY t.Name
HAVING SUM(h.TotalDue) > 5000000     -- depois: descarta territórios pequenos
ORDER BY Total DESC;
```

São três: Southwest, Canada e Northwest. A sequência lógica completa fica assim: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`.

Para decidir, pergunte: "consigo responder olhando uma única linha da tabela?". A data do pedido, sim: `WHERE`. O total do território, não: `HAVING`. Como o `WHERE` descarta antes, ele também deixa menos trabalho para o agrupamento.

## Conferir se o total fecha

Um agrupamento com `INNER JOIN` pode perder linhas sem avisar. Some tudo na tabela original e compare com a soma dos grupos:

```sql
SELECT SUM(LineTotal) AS ReceitaGeral, COUNT(*) AS Itens
FROM Sales.SalesOrderDetail;
```

São 121.317 itens. Na tabela por categoria, 40.031 + 18.698 + 21.394 + 41.194 também dá 121.317. Fechou: nenhum item vendido ficou sem categoria. Faça essa conta sempre que um número for para um relatório.

## Erros comuns

**"A coluna é inválida na lista de seleção porque não está contida em uma função de agregação nem na cláusula GROUP BY."** É a regra do `GROUP BY`. Antes de só incluir a coluna para o erro sumir, pense: cada coluna a mais cria grupos menores e muda a resposta.

**Somar o cabeçalho depois de juntar com os itens.** O pedido se repete uma vez por item, e `TotalDue` é somado várias vezes. A aula de JOINs mostra como reconhecer.

**Média de números inteiros sem casas decimais.** `AVG` de uma coluna `int` devolve `int`, e a parte decimal é cortada. Use `AVG(1.0 * OrderQty)`.

**Usar o apelido no HAVING.** `HAVING Total > 5000000` dá erro, porque o apelido só nasce no `SELECT`. Repita a expressão.

**Agrupar por um nome que se repete.** Dois clientes chamados Ana Souza virariam um só. Agrupe pelo identificador e mostre o nome junto.

## O que levar daqui

- O `GROUP BY` define o que cada linha do resultado representa.
- `COUNT(*)` conta linhas; `COUNT(coluna)` conta valores preenchidos.
- Condição de linha vai no `WHERE`; condição sobre soma ou contagem vai no `HAVING`.
- Agregações ignoram nulos, e isso afeta as médias.
- Compare a soma dos grupos com o total geral antes de entregar.
