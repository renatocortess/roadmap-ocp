---
titulo: "Agregações: GROUP BY e HAVING"
resumo: Entender como o banco resume muitas linhas em totais, contagens e médias por grupo e onde filtrar antes ou depois de agrupar.
nivel: basico
tipo: aula
duracaoMin: 60
objetivos:
  - Prever o resultado de uma consulta com GROUP BY
  - Escolher entre WHERE e HAVING de acordo com o momento do filtro
  - Diferenciar COUNT(*), COUNT(coluna) e COUNT(DISTINCT coluna)
  - Explicar o efeito dos nulos em uma média
  - Reconhecer um total agrupado que não fecha com o total geral
videos:
  - youtubeId: "tBJsOkGe4fE"
    titulo: "SQL SERVER - 15 - Funções de Agregação (SUM, COUNT, AVG, MAX e MIN)"
    canal: "Alessandro Trovato"
    idioma: pt
    duracaoSeg: 1200
    descricao: "Apresenta SUM, COUNT, AVG, MAX e MIN no SQL Server, uma função por vez. Assista antes da parte de agrupamento."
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
  - titulo: SQLBolt - Queries with aggregates
    url: https://sqlbolt.com/lesson/select_queries_with_aggregates
    descricao: Exercícios de agregação em inglês, corrigidos na hora, no navegador e sem cadastro. Esta lição treina o GROUP BY, e a seguinte acrescenta o HAVING. As duas funcionam como no SQL Server.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "`Production.Product` tem 504 linhas, e 248 delas estão com `Color` nulo. As preenchidas usam 9 cores. Quanto devolve `SELECT COUNT(Color) FROM Production.Product`?"
    opcoes:
      - texto: "504"
        explicacao: "Esse é o número de linhas da tabela. Com uma coluna entre parênteses, a função conta outra coisa."
      - texto: "9"
        explicacao: "Para contar cores diferentes, a consulta precisaria pedir que as repetições fossem ignoradas."
      - texto: "248"
        explicacao: "Você contou as linhas sem cor. Reveja o que a função faz com os nulos."
      - texto: "256"
        correta: true
        explicacao: "`COUNT(coluna)` conta só valores não nulos: 504 menos 248."
  - tipo: quiz
    enunciado: "Você quer os territórios que venderam mais de 5 milhões, considerando só os pedidos de 2024. Onde vai cada condição?"
    opcoes:
      - texto: "O ano no `WHERE` e a soma no `HAVING`."
        correta: true
        explicacao: "O ano é uma característica de cada pedido, então filtra antes. A soma só existe depois de agrupar."
      - texto: "O ano no `HAVING` e a soma no `WHERE`."
        explicacao: "Pergunte de cada condição se dá para respondê-la olhando uma única linha da tabela."
      - texto: "As duas no `WHERE`, separadas por `AND`."
        explicacao: "O SQL Server recusa uma das duas ali, porque ela depende de várias linhas ao mesmo tempo."
      - texto: "As duas no `HAVING`, separadas por `AND`."
        explicacao: "A data do pedido não faz parte do grupo nem está em uma agregação. Nesse momento, ela já não está disponível."
  - tipo: quiz
    enunciado: "`SELECT Color, Name, COUNT(*) FROM Production.Product GROUP BY Color` dá erro. Qual é a explicação?"
    opcoes:
      - texto: "`COUNT(*)` não pode aparecer junto com outras colunas."
        explicacao: "Pode. `SELECT Color, COUNT(*)` com o mesmo agrupamento funciona. O problema está em outra coluna."
      - texto: "Cada grupo tem vários nomes, e a consulta não diz qual mostrar."
        correta: true
        explicacao: "A linha do resultado representa uma cor inteira. Ou `Name` entra no `GROUP BY`, ou vai dentro de uma agregação, como `MIN(Name)`."
      - texto: "Faltou um `ORDER BY`, obrigatório com `GROUP BY`."
        explicacao: "O `ORDER BY` é opcional. Sem ele, só não há garantia de ordem."
      - texto: "`Color` tem valores nulos, e não se agrupa por coluna com nulo."
        explicacao: "Dá para agrupar. As linhas sem cor formam um grupo próprio."
  - tipo: quiz
    enunciado: |
      Considere esta tabela:

      | Pedido | Area | Valor |
      |---|---|---|
      | 1 | TI | 100 |
      | 2 | TI | 200 |
      | 3 | Financeiro | 250 |
      | 4 | Operações | 50 |
      | 5 | Operações | 400 |

      O que devolve a consulta abaixo?

      ```sql
      SELECT Area, SUM(Valor) AS Total
      FROM Pedidos
      WHERE Valor >= 100
      GROUP BY Area
      HAVING SUM(Valor) > 250;
      ```
    opcoes:
      - texto: "TI com 300 e Operações com 450"
        explicacao: "O grupo Operações aparece, mas refaça a soma dele depois do primeiro filtro."
      - texto: "Só Operações com 400"
        explicacao: "Um segundo grupo também passa de 250. Some os pedidos dele."
      - texto: "TI com 300 e Operações com 400"
        correta: true
        explicacao: "O `WHERE` descarta o pedido 4, de 50. As somas ficam em 300, 250 e 400, e o `HAVING` guarda só as que passam de 250."
      - texto: "TI com 300, Financeiro com 250 e Operações com 400"
        explicacao: "As somas estão certas. Falta aplicar o último filtro, com atenção ao sinal usado."
  - tipo: quiz
    enunciado: "Uma pesquisa tem 4 respostas de nota: 10, 8, nulo e 6. Quanto dá `AVG(Nota)`, com a coluna do tipo `DECIMAL`?"
    opcoes:
      - texto: "6, porque o nulo entra como zero."
        explicacao: "A soma é 24, e você a dividiu por 4. Nulo não é zero: veja se ele participa da conta."
      - texto: "8, porque a média usa só as três notas preenchidas."
        correta: true
        explicacao: "24 dividido por 3. A função ignora o nulo na soma e também na contagem. Quem lê o número precisa saber que uma pessoa não respondeu."
      - texto: "Nulo, porque um valor desconhecido contamina a média."
        explicacao: "Isso acontece em uma conta direta, como `10 + NULL`. As funções de agregação tratam o nulo de outro jeito."
      - texto: "Erro, porque a coluna tem um valor ausente."
        explicacao: "Agregar uma coluna com nulos é permitido e muito comum. Não há erro."
  - tipo: quiz
    enunciado: "A tabela de itens soma 900 mil de receita. A consulta que junta itens com categorias por `INNER JOIN` e agrupa por categoria soma 870 mil. Qual é a causa mais provável?"
    opcoes:
      - texto: "O `GROUP BY` arredondou o total de cada categoria."
        explicacao: "Agrupar não arredonda valores. A diferença é grande demais para ser de centavos."
      - texto: "As categorias com receita pequena foram descartadas."
        explicacao: "Isso exigiria um filtro sobre o grupo, e a consulta descrita não tem nenhum."
      - texto: "O `JOIN` repetiu alguns itens."
        explicacao: "Itens repetidos deixariam o total maior que o original. Aqui ele ficou menor."
      - texto: "Alguns itens não têm categoria e saíram no `JOIN`."
        correta: true
        explicacao: "O `INNER JOIN` só mantém quem tem par. Comparar a soma dos grupos com o total geral é o que revela a perda."
---

"Quanto vendemos por categoria?" A tabela de itens do AdventureWorks tem 121.317 linhas, e a resposta que a pessoa quer cabe em quatro. Transformar muitas linhas em um resumo é o trabalho das **funções de agregação**, e a maioria dos indicadores de um relatório nasce delas.

Para acompanhar as contas, use estes seis pedidos inventados:

| Pedido | Territorio | Data | Total |
|---|---|---|---|
| 1 | Canada | 2024-03-10 | 400 |
| 2 | Canada | 2024-08-02 | 300 |
| 3 | France | 2024-05-20 | 250 |
| 4 | France | 2025-01-15 | 900 |
| 5 | Germany | 2024-11-30 | 600 |
| 6 | Canada | 2025-02-01 | 100 |

## Resumir a tabela inteira

```sql
SELECT
    COUNT(*)   AS Pedidos,
    SUM(Total) AS Soma,
    AVG(Total) AS Media,
    MIN(Data)  AS Primeiro,
    MAX(Data)  AS Ultimo
FROM Pedidos;
```

| Pedidos | Soma | Media | Primeiro | Ultimo |
|---|---|---|---|---|
| 6 | 2550 | 425 | 2024-03-10 | 2025-02-01 |

Sem agrupamento, a tabela vira uma linha só. `SUM` soma, `AVG` faz a média, `MIN` e `MAX` acham o menor e o maior valor, e `COUNT` conta.

## GROUP BY: um resumo por grupo

```sql
SELECT Territorio, COUNT(*) AS Pedidos, SUM(Total) AS Soma
FROM Pedidos
GROUP BY Territorio
ORDER BY Soma DESC;
```

| Territorio | Pedidos | Soma |
|---|---|---|
| France | 2 | 1150 |
| Canada | 3 | 800 |
| Germany | 1 | 600 |

O banco separa as linhas em montes, um por território, e calcula cada função dentro do monte. Repare que o Canadá tem mais pedidos e não tem a maior soma. Contagem e soma respondem a perguntas diferentes.

O mesmo acontece no banco completo, agrupando os itens vendidos por categoria:

| Categoria | Itens | Unidades | Receita (arredondada) |
|---|---|---|---|
| Bikes | 40.031 | 90.268 | 94.651.172,70 |
| Components | 18.698 | 49.044 | 11.802.593,29 |
| Clothing | 21.394 | 73.670 | 2.120.542,52 |
| Accessories | 41.194 | 61.932 | 1.272.072,88 |

`Accessories` tem mais itens e a menor receita.

A regra do agrupamento: toda coluna do `SELECT` precisa estar no `GROUP BY` ou dentro de uma função de agregação. Faz sentido, porque a linha do resultado representa o grupo inteiro. Se você pedisse o número do pedido na linha do Canadá, qual dos três apareceria?

## COUNT(*) e COUNT(coluna) não são iguais

Volte aos oito produtos da aula anterior, em que três são pretos, dois vermelhos, um prata e dois sem cor:

```sql
SELECT
    COUNT(*)              AS Linhas,
    COUNT(Color)          AS ProdutosComCor,
    COUNT(DISTINCT Color) AS CoresDiferentes
FROM Production.Product;
```

| Consulta feita sobre | Linhas | ProdutosComCor | CoresDiferentes |
|---|---|---|---|
| Os oito produtos | 8 | 6 | 3 |
| O banco completo | 504 | 256 | 9 |

`COUNT(*)` conta linhas, com nulo ou sem. `COUNT(coluna)` conta só os valores preenchidos. `COUNT(DISTINCT coluna)` conta os valores diferentes, também sem os nulos.

Em uma tabela de pedidos, `COUNT(DISTINCT ClienteID)` responde "quantos clientes compraram?". Já `COUNT(ClienteID)` responde "quantos pedidos têm cliente?".

## Nulos mudam a média

As outras funções também ignoram nulos. Três produtos pesam 10, 20 e nulo. `AVG(Peso)` dá 15, porque divide 30 por **dois**. No AdventureWorks, `AVG(Weight)` usa os 205 produtos com peso cadastrado, e não os 504.

Costuma ser o que você quer. Ainda assim, quem lê "peso médio" precisa saber que mais da metade dos produtos não entrou na conta.

## WHERE filtra linhas, HAVING filtra grupos

"Quais territórios venderam mais de 500 em 2024?" tem dois filtros, e cada um acontece em um momento:

```sql
SELECT Territorio, COUNT(*) AS Pedidos, SUM(Total) AS Soma
FROM Pedidos
WHERE Data >= '20240101' AND Data < '20250101'   -- antes de agrupar
GROUP BY Territorio
HAVING SUM(Total) > 500                          -- depois de agrupar
ORDER BY Soma DESC;
```

Passo a passo:

1. O `WHERE` descarta os pedidos 4 e 6, que são de 2025.
2. O `GROUP BY` monta os grupos com o que sobrou: Canada 700, France 250, Germany 600.
3. O `HAVING` descarta France, que não passa de 500.

| Territorio | Pedidos | Soma |
|---|---|---|
| Canada | 2 | 700 |
| Germany | 1 | 600 |

Sem o `WHERE`, a França lideraria com 1150, por causa de um pedido de 2025. O filtro esquecido não dá erro: dá outra resposta.

Para decidir onde vai uma condição, pergunte: "consigo responder olhando uma única linha da tabela?". A data do pedido, sim: `WHERE`. O total do território, não: `HAVING`.

A sequência lógica completa fica assim: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`. Por isso `HAVING Soma > 500` dá erro: o apelido só nasce no `SELECT`, e é preciso repetir a expressão.

## Conferir se o total fecha

Um agrupamento feito depois de um `INNER JOIN` pode perder linhas sem avisar. A conferência é somar os grupos e comparar com o total original.

Nos pedidos do exemplo, 1150 + 800 + 600 dá 2550, igual à soma geral. No AdventureWorks, 40.031 + 18.698 + 21.394 + 41.194 dá 121.317, o número de itens da tabela. Nenhum item vendido ficou sem categoria.

- Se os grupos somam **menos**, linhas se perderam, quase sempre em um `INNER JOIN` com quem não tinha par.
- Se somam **mais**, linhas se repetiram em um `JOIN` de um para muitos, como mostrou a aula anterior.

## Confusões comuns

**Incluir a coluna no GROUP BY só para o erro sumir.** A mensagem diz que a coluna "não está contida em uma função de agregação nem na cláusula GROUP BY". Acrescentá-la funciona, mas cria grupos menores e muda a resposta. Agrupar por território e data, no exemplo, daria seis linhas.

**Média de inteiros sem casas decimais.** `AVG` de uma coluna `INT` devolve `INT`, com a parte decimal cortada. A média de 1, 2 e 2 aparece como 1, e não 1,67. `AVG(1.0 * Quantidade)` evita isso.

**Agrupar por um nome que se repete.** Dois clientes chamados Ana Souza virariam um só. Agrupe pelo identificador e mostre o nome junto.

## O que levar daqui

- O `GROUP BY` define o que cada linha do resultado representa.
- `COUNT(*)` conta linhas, e `COUNT(coluna)` conta valores preenchidos.
- Condição de linha vai no `WHERE`. Condição sobre soma ou contagem vai no `HAVING`.
- Agregações ignoram nulos, e isso afeta as médias.
- Compare a soma dos grupos com o total geral antes de confiar no número.
