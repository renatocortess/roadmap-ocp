---
titulo: "Window functions: ranking, acumulado e mês anterior"
resumo: Calcular posição, total acumulado e variação entre linhas sem perder o detalhe de cada linha.
nivel: intermediario
tipo: aula
duracaoMin: 110
objetivos:
  - Explicar a diferença entre agrupar com GROUP BY e calcular com OVER
  - Escolher entre ROW_NUMBER, RANK e DENSE_RANK de acordo com o tratamento de empates
  - Obter os primeiros N de cada grupo com PARTITION BY
  - Calcular acumulado e variação em relação ao mês anterior
videos:
  - youtubeId: "SrcLATMztlQ"
    titulo: "Curso  de  SQL  Server  aula 38  Rankings com RANK e DENSE RANK"
    canal: "Starts BI"
    idioma: pt
    duracaoSeg: 259
    descricao: "Compara RANK e DENSE_RANK em 4 minutos e mostra o que cada um faz com os empates."
  - youtubeId: "ds851l9r028"
    titulo: "Curso  de  SQL  Server  aula 41     Comparar Valores com LAG e LEAD"
    canal: "Starts BI"
    idioma: pt
    duracaoSeg: 551
    descricao: "Usa LAG e LEAD para comparar uma linha com a anterior e a seguinte, como no crescimento mês a mês. É do mesmo curso."
  - youtubeId: "AEE9pp11hIM"
    titulo: "Running Total, Moving Average, LEAD, LAG and NTILE Window Functions in SQL for Data Analysis"
    canal: "Colorstech Training (By Slidescope)"
    idioma: en
    duracaoSeg: 1723
    descricao: "Reúne total acumulado, média móvel, LEAD e LAG em exemplos seguidos. Em inglês, para quem quiser ver o acumulado sendo montado."
referencias:
  - titulo: Cláusula SELECT - OVER (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/queries/select-over-clause-transact-sql
    descricao: Referência da janela, com PARTITION BY, ORDER BY e os limites ROWS e RANGE.
    tipo: documentacao
  - titulo: LAG (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/functions/lag-transact-sql
    descricao: Parâmetros do LAG, inclusive quantas linhas voltar e o valor padrão.
    tipo: documentacao
  - titulo: RANK (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/functions/rank-transact-sql
    descricao: Como a posição é calculada quando há empate.
    tipo: documentacao
  - titulo: ROW_NUMBER (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/functions/row-number-transact-sql
    descricao: Numeração de linhas e o aviso sobre resultados que podem mudar entre execuções.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Três vendedores empatam em primeiro lugar. Que posição o próximo recebe com `RANK` e com `DENSE_RANK`, nesta ordem?"
    opcoes:
      - texto: "2 e 4"
        explicacao: "Está invertido. Quem pula posições depois do empate é o `RANK`."
      - texto: "4 e 2"
        correta: true
        explicacao: "O `RANK` conta quantas linhas vieram antes, então pula para 4. O `DENSE_RANK` segue para a próxima posição sem deixar buraco."
      - texto: "4 e 4"
        explicacao: "Só o `RANK` pula. O `DENSE_RANK` nunca deixa buraco na numeração."
      - texto: "2 e 2"
        explicacao: "O 2 vale para o `DENSE_RANK`. O `RANK` considera as três linhas que já ocuparam o topo."
  - tipo: quiz
    enunciado: "Você escreveu `WHERE ROW_NUMBER() OVER (ORDER BY Total DESC) <= 3` e recebeu erro. Como corrigir?"
    opcoes:
      - texto: "Trocar `WHERE` por `HAVING`."
        explicacao: "O `HAVING` também roda antes do `SELECT`, e a função de janela ainda não existe nesse momento."
      - texto: "Trocar `ROW_NUMBER` por `RANK`."
        explicacao: "Todas as funções de janela têm a mesma restrição."
      - texto: "Calcular o número em uma CTE e filtrar na consulta de fora."
        correta: true
        explicacao: "A janela é calculada no `SELECT`, depois do `WHERE`. Na consulta de fora, o número já é uma coluna comum e pode ser filtrado."
  - tipo: quiz
    enunciado: "O que `LAG(Total) OVER (ORDER BY Mes)` devolve na primeira linha?"
    opcoes:
      - texto: "Nulo, porque não há linha anterior."
        correta: true
        explicacao: "Sem linha anterior e sem valor padrão, o resultado é nulo. Isso é útil: a variação do primeiro mês também fica nula, em vez de mostrar um número enganoso."
      - texto: "Zero."
        explicacao: "Só se você pedir, com `LAG(Total, 1, 0)`. Cuidado: um zero ali faria o crescimento parecer enorme ou causaria divisão por zero."
      - texto: "O próprio valor da primeira linha."
        explicacao: "A função nunca repete a linha atual por conta própria."
  - tipo: pratico
    enunciado: |
      Liste os **3 produtos com maior receita em cada categoria**, com categoria, posição, produto e receita. Use `SUM(LineTotal)` como receita.

      Está pronto quando houver 12 linhas (4 categorias, 3 de cada) e a primeira de `Bikes` for `Mountain-200 Black, 38`.
    solucao: |
      ```sql
      WITH ReceitaPorProduto AS (
          SELECT
              c.Name           AS Categoria,
              p.Name           AS Produto,
              SUM(d.LineTotal) AS Receita
          FROM Sales.SalesOrderDetail AS d
          INNER JOIN Production.Product AS p
              ON p.ProductID = d.ProductID
          INNER JOIN Production.ProductSubcategory AS s
              ON s.ProductSubcategoryID = p.ProductSubcategoryID
          INNER JOIN Production.ProductCategory AS c
              ON c.ProductCategoryID = s.ProductCategoryID
          GROUP BY c.Name, p.Name
      ),
      Posicoes AS (
          SELECT
              Categoria, Produto, Receita,
              ROW_NUMBER() OVER (
                  PARTITION BY Categoria
                  ORDER BY Receita DESC, Produto
              ) AS Posicao
          FROM ReceitaPorProduto
      )
      SELECT Categoria, Posicao, Produto, Receita
      FROM Posicoes
      WHERE Posicao <= 3
      ORDER BY Categoria, Posicao;
      ```

      São três passos: somar por produto, numerar dentro de cada categoria e filtrar. O `Produto` no `ORDER BY` da janela desempata e garante o mesmo resultado em toda execução.

      Se um empate no terceiro lugar devesse trazer os dois, a escolha seria `RANK`.
---

"Quanto vendemos este mês, e quanto isso mudou em relação ao anterior?" Com `GROUP BY` você tem o total de cada mês, mas uma linha não enxerga a outra. As **window functions** (funções de janela) resolvem isso: cada linha continua no resultado e ganha um cálculo feito sobre um conjunto de linhas ao redor dela.

## OVER define a janela

```sql
SELECT
    ProductID,
    Name,
    ListPrice,
    AVG(ListPrice) OVER () AS MediaGeral
FROM Production.Product
WHERE ListPrice > 0;
```

Sem o `OVER`, `AVG` exigiria um `GROUP BY` e o detalhe se perderia. Com ele, os produtos continuam um por linha, e a média aparece ao lado. A janela se define com duas partes opcionais:

- `PARTITION BY` divide as linhas em grupos, e o cálculo recomeça em cada um;
- `ORDER BY` diz a ordem dentro do grupo, necessária para ranking, acumulado e comparação com a linha anterior.

## Ranking: ROW_NUMBER, RANK e DENSE_RANK

```sql
SELECT
    Name,
    ListPrice,
    ROW_NUMBER() OVER (ORDER BY ListPrice DESC, ProductID) AS Numero,
    RANK()       OVER (ORDER BY ListPrice DESC)            AS Posicao,
    DENSE_RANK() OVER (ORDER BY ListPrice DESC)            AS PosicaoSemPular
FROM Production.Product
WHERE ListPrice > 3300
ORDER BY Numero;
```

As cinco bicicletas mais caras custam o mesmo. Veja o que acontece na passagem para o preço seguinte:

| Produto | Preço | ROW_NUMBER | RANK | DENSE_RANK |
|---|---|---|---|---|
| Road-150 Red, 62 | 3.578,27 | 1 | 1 | 1 |
| Road-150 Red, 56 | 3.578,27 | 5 | 1 | 1 |
| Mountain-100 Silver, 38 | 3.399,99 | 6 | 6 | 2 |

`ROW_NUMBER` nunca repete. `RANK` repete no empate e pula. `DENSE_RANK` repete e não pula. Para "um registro por grupo", use `ROW_NUMBER`; para uma classificação justa com empates, `RANK`.

## O primeiro de cada grupo

"Qual foi o pedido mais recente de cada cliente?" é uma das perguntas mais comuns do dia a dia:

```sql
WITH Numerados AS (
    SELECT
        CustomerID, SalesOrderID, OrderDate, TotalDue,
        ROW_NUMBER() OVER (
            PARTITION BY CustomerID
            ORDER BY OrderDate DESC, SalesOrderID DESC
        ) AS Ordem
    FROM Sales.SalesOrderHeader
)
SELECT CustomerID, SalesOrderID, OrderDate, TotalDue
FROM Numerados
WHERE Ordem = 1;
```

A numeração recomeça em 1 a cada cliente. O filtro fica na consulta de fora, porque o `WHERE` roda antes de a janela ser calculada. São 19.119 linhas, uma por cliente que comprou.

## Acumulado com SUM OVER

Primeiro resuma por mês; depois aplique a janela sobre o resumo:

```sql
WITH VendasPorMes AS (
    SELECT
        DATEFROMPARTS(YEAR(OrderDate), MONTH(OrderDate), 1) AS Mes,
        SUM(SubTotal) AS Total
    FROM Sales.SalesOrderHeader
    WHERE OrderDate >= '20240101' AND OrderDate < '20250101'
    GROUP BY DATEFROMPARTS(YEAR(OrderDate), MONTH(OrderDate), 1)
)
SELECT
    Mes,
    Total,
    SUM(Total) OVER (
        ORDER BY Mes
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS Acumulado
FROM VendasPorMes
ORDER BY Mes;
```

`DATEFROMPARTS` monta uma data com ano, mês e dia; aqui, o primeiro dia de cada mês. A linha do `ROWS` diz "da primeira linha até a atual". Se você a omitir, o padrão é `RANGE`, que soma de uma vez todas as linhas empatadas na ordenação. Com um mês por linha o resultado é igual, mas escrever `ROWS` evita surpresa quando houver repetição.

Em dezembro, o acumulado chega a 43.671.889,50, que é o total de 2024. Essa é a conferência natural de um acumulado.

## Comparar com o mês anterior

`LAG` busca um valor na linha anterior; `LEAD`, na seguinte.

```sql
WITH VendasPorMes AS (
    SELECT
        DATEFROMPARTS(YEAR(OrderDate), MONTH(OrderDate), 1) AS Mes,
        SUM(SubTotal) AS Total
    FROM Sales.SalesOrderHeader
    WHERE OrderDate >= '20240101' AND OrderDate < '20250101'
    GROUP BY DATEFROMPARTS(YEAR(OrderDate), MONTH(OrderDate), 1)
),
ComAnterior AS (
    SELECT
        Mes,
        Total,
        LAG(Total) OVER (ORDER BY Mes) AS MesAnterior
    FROM VendasPorMes
)
SELECT
    Mes,
    Total,
    MesAnterior,
    100.0 * (Total - MesAnterior) / NULLIF(MesAnterior, 0) AS VariacaoPct
FROM ComAnterior
ORDER BY Mes;
```

Em fevereiro, 2.343.260,23 contra 2.087.872,46 dá uma alta de 12,2%. Janeiro mostra nulo, porque a consulta não tem dezembro de 2023. `NULLIF(MesAnterior, 0)` transforma zero em nulo e evita o erro de divisão por zero.

## Erros comuns

**Mês faltando.** `LAG` volta uma linha, e não um mês. Se um mês não teve vendas, ele não existe no resumo, e a comparação pula para o anterior. Em relatórios, junte com uma tabela de calendário que tenha todos os meses.

**Último mês incompleto.** Em junho de 2025 as vendas caem para 47.491,55, menos de 3% de maio. Desconfie: pode ser um mês com dados parciais, e não uma queda. Confirme com quem conhece o dado antes de anunciar uma tendência.

**ROW_NUMBER sem desempate.** Se a ordenação tem empates, a numeração pode mudar entre execuções. Acrescente uma coluna única, como o identificador.

**Filtrar antes de calcular.** Um `WHERE Mes = '20240201'` na mesma consulta do `LAG` remove janeiro, e o valor anterior vira nulo. Calcule primeiro, filtre depois.

## O que levar daqui

- `GROUP BY` junta linhas; `OVER` mantém todas e acrescenta o cálculo.
- `PARTITION BY` recomeça a conta; `ORDER BY` define a sequência.
- "Um por grupo" é `ROW_NUMBER` em uma CTE e filtro igual a 1 fora dela.
- Acumulado é `SUM` com `ORDER BY` e `ROWS`; mês anterior é `LAG`.
- Verifique se há meses faltando ou incompletos antes de tirar conclusões.
