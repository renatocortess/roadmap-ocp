---
titulo: "Window functions: ranking, acumulado e mês anterior"
resumo: Entender como calcular posição, total acumulado e variação entre linhas sem perder o detalhe de cada linha.
nivel: intermediario
tipo: aula
duracaoMin: 65
objetivos:
  - Diferenciar o resultado de um GROUP BY do resultado de um cálculo com OVER
  - Escolher entre ROW_NUMBER, RANK e DENSE_RANK de acordo com o tratamento de empates
  - Reconhecer a consulta que devolve um registro por grupo
  - Prever o resultado de um acumulado e de um LAG
  - Explicar por que uma comparação com o mês anterior pode enganar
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
    descricao: "Reúne total acumulado, média móvel, LEAD e LAG em exemplos seguidos. Em inglês e opcional, para quem quiser ver o acumulado sendo montado."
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
  - titulo: Window Functions - perguntas interativas
    url: https://www.windowfunctions.com/
    descricao: Perguntas em inglês sobre uma tabela de gatos, respondidas com consultas no navegador. Comece pelos grupos "over" e "ranking". Usa PostgreSQL, e essas funções têm a mesma sintaxe no SQL Server.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Em uma competição, três vendedores empatam em primeiro lugar. Que posição o próximo recebe com `RANK` e com `DENSE_RANK`, nesta ordem?"
    opcoes:
      - texto: "2 e 4"
        explicacao: "Os números certos estão aí, mas trocados. Veja na tabela da aula qual função deixa buracos na numeração."
      - texto: "4 e 2"
        correta: true
        explicacao: "O `RANK` considera as três linhas que vieram antes e pula para 4. O `DENSE_RANK` segue para a próxima posição sem deixar buraco."
      - texto: "4 e 4"
        explicacao: "Se fosse assim, as duas funções seriam iguais. Uma delas trata o empate como uma posição só."
      - texto: "2 e 2"
        explicacao: "Se fosse assim, as duas funções seriam iguais. Uma delas leva em conta quantas linhas já passaram."
  - tipo: quiz
    enunciado: "`WHERE ROW_NUMBER() OVER (ORDER BY Total DESC) <= 3` dá erro. Como obter as três primeiras linhas do ranking?"
    opcoes:
      - texto: "Trocar `WHERE` por `HAVING`."
        explicacao: "O `HAVING` também roda antes do `SELECT`, e a função de janela ainda não existe nesse momento."
      - texto: "Trocar `ROW_NUMBER` por `RANK`."
        explicacao: "Todas as funções de janela têm a mesma restrição. Trocar uma pela outra não muda o momento do cálculo."
      - texto: "Dar um apelido à função no `SELECT` e usar o apelido no `WHERE`."
        explicacao: "O apelido nasce no `SELECT`, que vem depois do `WHERE`. O erro só mudaria de texto."
      - texto: "Calcular o número em uma CTE e filtrar na consulta de fora."
        correta: true
        explicacao: "Na consulta de fora, o número já é uma coluna comum, calculada no passo anterior, e pode ser filtrado."
  - tipo: quiz
    enunciado: |
      A tabela de vendas não tem linha para março:

      | Mes | Total |
      |---|---|
      | Janeiro | 100 |
      | Fevereiro | 150 |
      | Abril | 180 |

      Que valor `LAG(Total) OVER (ORDER BY Mes)` traz na linha de abril? Considere que `Mes` é uma data e ordena corretamente.
    opcoes:
      - texto: "150, o total de fevereiro."
        correta: true
        explicacao: "`LAG` volta uma linha, e não um mês. A comparação de abril passa a ser com fevereiro, sem nenhum aviso."
      - texto: "Nulo, porque março não existe."
        explicacao: "O resultado seria nulo se não houvesse nenhuma linha antes. Olhe o que vem logo acima de abril."
      - texto: "0, porque não houve venda em março."
        explicacao: "A função não sabe que falta um mês. Ela só trabalha com as linhas que existem."
      - texto: "180, o próprio total de abril."
        explicacao: "A função nunca repete a linha atual por conta própria. Ela olha para trás."
  - tipo: quiz
    enunciado: "Uma tabela tem 5 vendedores, divididos em 2 regiões. Quantas linhas devolve `SELECT Vendedor, SUM(Total) OVER (PARTITION BY Regiao) FROM Vendas`?"
    opcoes:
      - texto: "2, uma por região."
        explicacao: "Esse seria o resultado de um `GROUP BY Regiao`. Veja o que muda quando a soma vem com `OVER`."
      - texto: "1, com a soma geral."
        explicacao: "Isso aconteceria com um `SUM` sozinho, sem agrupamento e sem janela."
      - texto: "5, uma por vendedor."
        correta: true
        explicacao: "A janela não junta linhas. Cada vendedor continua no resultado e ganha ao lado a soma da região dele."
      - texto: "7, os vendedores mais uma linha de total por região."
        explicacao: "O total não vira uma linha nova. Ele aparece em uma coluna, ao lado de cada linha."
  - tipo: quiz
    enunciado: |
      Veja a consulta e os dados:

      ```sql
      SUM(Total) OVER (
          PARTITION BY Ano
          ORDER BY Mes
          ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
      ) AS Acumulado
      ```

      | Ano | Mes | Total |
      |---|---|---|
      | 2024 | 11 | 50 |
      | 2024 | 12 | 30 |
      | 2025 | 1 | 20 |
      | 2025 | 2 | 40 |

      Qual é o acumulado na linha de fevereiro de 2025?
    opcoes:
      - texto: "140"
        explicacao: "Você somou as quatro linhas. Veja o que o `PARTITION BY` faz quando o ano muda."
      - texto: "60"
        correta: true
        explicacao: "A partição recomeça a conta em cada ano. Em 2025, janeiro acumula 20 e fevereiro chega a 60."
      - texto: "40"
        explicacao: "Esse é só o valor do mês. A janela vai da primeira linha da partição até a atual."
      - texto: "80"
        explicacao: "Essa é a soma de 2024. A linha pedida está em outra partição."
  - tipo: quiz
    enunciado: "O time quer **uma linha por cliente**, com o número e o valor do pedido mais recente. Clientes podem ter dois pedidos na mesma data. Qual cálculo, filtrado depois por 1, garante isso?"
    opcoes:
      - texto: "`ROW_NUMBER() OVER (ORDER BY Data DESC, PedidoID DESC)`"
        explicacao: "Sem dividir por cliente, só uma linha da tabela inteira recebe o número 1."
      - texto: "`RANK() OVER (PARTITION BY ClienteID ORDER BY Data DESC)`"
        explicacao: "A divisão por cliente está certa. Pense no que esta função faz com os dois pedidos de mesma data."
      - texto: "`ROW_NUMBER() OVER (PARTITION BY ClienteID ORDER BY Data DESC, PedidoID DESC)`"
        correta: true
        explicacao: "A numeração recomeça em cada cliente, nunca repete e usa o número do pedido como desempate. O 1 é sempre uma linha só."
      - texto: "`ROW_NUMBER() OVER (PARTITION BY ClienteID, Data ORDER BY PedidoID DESC)`"
        explicacao: "Aqui a contagem recomeça a cada data do cliente. Quem comprou em três datas teria três linhas com o número 1."
---

"Quanto vendemos este mês, e quanto isso mudou em relação ao anterior?" Com `GROUP BY` você tem o total de cada mês, mas uma linha não enxerga a outra. As **window functions** (funções de janela) resolvem isso: cada linha continua no resultado e ganha um cálculo feito sobre um conjunto de linhas ao redor dela.

Os primeiros exemplos usam esta tabela inventada, `Vendas`:

| Vendedor | Regiao | Total |
|---|---|---|
| Ana | Sul | 900 |
| Bruno | Sul | 700 |
| Carla | Norte | 900 |
| Davi | Norte | 500 |
| Elisa | Sul | 700 |

## OVER define a janela

```sql
SELECT
    Vendedor,
    Regiao,
    Total,
    AVG(Total) OVER ()                    AS MediaGeral,
    SUM(Total) OVER (PARTITION BY Regiao) AS TotalDaRegiao
FROM Vendas;
```

| Vendedor | Regiao | Total | MediaGeral | TotalDaRegiao |
|---|---|---|---|---|
| Ana | Sul | 900 | 740 | 2300 |
| Bruno | Sul | 700 | 740 | 2300 |
| Elisa | Sul | 700 | 740 | 2300 |
| Carla | Norte | 900 | 740 | 1400 |
| Davi | Norte | 500 | 740 | 1400 |

Um `GROUP BY Regiao` devolveria duas linhas e perderia os vendedores. Com `OVER`, as cinco linhas continuam, e o resumo aparece ao lado. Isso permite, por exemplo, dividir o total de cada um pelo da região e obter a participação.

A janela se define com duas partes opcionais:

- `PARTITION BY` divide as linhas em grupos, e o cálculo recomeça em cada um;
- `ORDER BY` diz a ordem dentro do grupo. É necessário para ranking, acumulado e comparação com a linha anterior.

Com os parênteses vazios, a janela é o resultado inteiro.

## Ranking: ROW_NUMBER, RANK e DENSE_RANK

```sql
SELECT
    Vendedor,
    Total,
    ROW_NUMBER() OVER (ORDER BY Total DESC, Vendedor) AS Numero,
    RANK()       OVER (ORDER BY Total DESC)           AS Posicao,
    DENSE_RANK() OVER (ORDER BY Total DESC)           AS PosicaoSemPular
FROM Vendas
ORDER BY Numero;
```

| Vendedor | Total | ROW_NUMBER | RANK | DENSE_RANK |
|---|---|---|---|---|
| Ana | 900 | 1 | 1 | 1 |
| Carla | 900 | 2 | 1 | 1 |
| Bruno | 700 | 3 | 3 | 2 |
| Elisa | 700 | 4 | 3 | 2 |
| Davi | 500 | 5 | 5 | 3 |

- `ROW_NUMBER` nunca repete. No empate, alguém fica na frente, e o critério de desempate decide quem.
- `RANK` repete no empate e depois pula. Bruno é o terceiro porque há duas pessoas acima dele.
- `DENSE_RANK` repete e não pula. Bruno está no segundo **valor** mais alto.

Para "um registro por grupo", use `ROW_NUMBER`. Para uma classificação justa com empates, `RANK`. Para "as três maiores faixas de valor", `DENSE_RANK`.

## O primeiro de cada grupo

"Qual foi o pedido mais recente de cada cliente?" é uma das perguntas mais comuns do dia a dia. A receita tem dois passos: numerar dentro de cada cliente e ficar com o número 1.

```sql
WITH Numerados AS (
    SELECT
        ClienteID, PedidoID, Data, Valor,
        ROW_NUMBER() OVER (
            PARTITION BY ClienteID
            ORDER BY Data DESC, PedidoID DESC
        ) AS Ordem
    FROM Pedidos
)
SELECT ClienteID, PedidoID, Data, Valor
FROM Numerados
WHERE Ordem = 1;
```

O que a CTE produz, e o que sobra:

| ClienteID | PedidoID | Data | Ordem | Fica? |
|---|---|---|---|---|
| 1 | 15 | 2025-03-02 | 1 | Sim |
| 1 | 11 | 2025-01-20 | 2 | Não |
| 2 | 14 | 2025-02-10 | 1 | Sim |
| 2 | 13 | 2025-02-10 | 2 | Não |

O cliente 2 tem dois pedidos na mesma data. O `PedidoID` no `ORDER BY` decide, e o resultado é o mesmo em toda execução. Com `RANK` só pela data, os dois teriam posição 1, e o cliente apareceria duas vezes.

O filtro fica na consulta de fora porque a janela é calculada no `SELECT`, e o `WHERE` roda antes dele. Escrever a função direto no `WHERE` dá erro.

## Acumulado e mês anterior

Agora uma tabela já resumida, `VendasPorMes`, com uma linha por mês:

```sql
WITH ComJanela AS (
    SELECT
        Mes,
        Total,
        SUM(Total) OVER (
            ORDER BY Mes
            ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
        ) AS Acumulado,
        LAG(Total) OVER (ORDER BY Mes) AS MesAnterior
    FROM VendasPorMes
)
SELECT
    Mes, Total, Acumulado, MesAnterior,
    100.0 * (Total - MesAnterior) / NULLIF(MesAnterior, 0) AS VariacaoPct
FROM ComJanela
ORDER BY Mes;
```

| Mes | Total | Acumulado | MesAnterior | VariacaoPct |
|---|---|---|---|---|
| 2025-01-01 | 100 | 100 | NULL | NULL |
| 2025-02-01 | 150 | 250 | 100 | 50 |
| 2025-03-01 | 120 | 370 | 150 | -20 |
| 2025-04-01 | 180 | 550 | 120 | 50 |

Lendo por partes:

- A linha do `ROWS` diz "da primeira linha até a atual". Sem ela, o padrão é `RANGE`, que soma de uma vez todas as linhas empatadas na ordenação. Com um mês por linha dá no mesmo, mas escrever `ROWS` evita surpresa.
- O último acumulado, 550, é a soma dos quatro meses. Essa é a conferência natural.
- `LAG` busca o valor da linha anterior, e `LEAD`, o da seguinte. Janeiro não tem anterior, então fica nulo. Isso é bom: um zero ali faria parecer que as vendas nasceram do nada.
- `NULLIF(MesAnterior, 0)` transforma zero em nulo e evita o erro de divisão por zero.

## Confusões comuns

**"LAG é o mês passado."** `LAG` volta uma linha, e não um mês. Se março não teve vendas, ele não existe no resumo, e abril é comparado com fevereiro. Em relatórios, a saída é juntar com uma tabela de calendário que tenha todos os meses.

**Anunciar uma queda que não houve.** No AdventureWorks, junho de 2025 vende 47.491,55, menos de 3% de maio. Desconfie: pode ser um mês com dados parciais. Confirme com quem conhece o dado antes de falar em tendência.

**ROW_NUMBER sem desempate.** Se a ordenação tem empates, a numeração pode mudar entre execuções, e o relatório mostra um pedido hoje e outro amanhã. Uma coluna única no fim do `ORDER BY` resolve.

**Filtrar antes de calcular.** Um `WHERE Mes = '20250201'` na mesma consulta do `LAG` remove janeiro, e o valor anterior de fevereiro vira nulo. O filtro vai depois, na consulta de fora.

## O que levar daqui

- `GROUP BY` junta linhas. `OVER` mantém todas e acrescenta o cálculo.
- `PARTITION BY` recomeça a conta, e `ORDER BY` define a sequência.
- "Um por grupo" é `ROW_NUMBER` em uma CTE, com desempate, e filtro igual a 1 fora dela.
- Acumulado é `SUM` com `ORDER BY` e `ROWS`. Valor da linha anterior é `LAG`.
- Antes de comparar meses, verifique se falta algum ou se o último está incompleto.
