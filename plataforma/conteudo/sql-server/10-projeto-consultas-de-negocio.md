---
titulo: "Estudo de caso: as cinco perguntas da diretoria"
resumo: Analisar um conjunto de consultas de vendas já resolvido, com as decisões, os erros do caminho e as regras da tabela de Solicitações.
nivel: avancado
tipo: projeto
duracaoMin: 75
objetivos:
  - Justificar escolhas de coluna, filtro, JOIN e tratamento de empates em um caso real
  - Prever o efeito de uma mudança em uma consulta pronta
  - Reconhecer os erros que não geram mensagem e como uma conferência os revela
  - Explicar que dado inválido cada restrição de uma tabela impede
videos: []
referencias:
  - titulo: CREATE TABLE (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/statements/create-table-transact-sql
    descricao: Sintaxe das colunas e das restrições PRIMARY KEY, DEFAULT e CHECK que aparecem na segunda parte do caso.
    tipo: documentacao
  - titulo: COALESCE (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/language-elements/coalesce-transact-sql
    descricao: Como a função escolhe o primeiro valor não nulo de uma lista.
    tipo: documentacao
  - titulo: Cláusula SELECT - OVER (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/queries/select-over-clause-transact-sql
    descricao: Para rever a janela usada nas perguntas 3 e 4.
    tipo: documentacao
  - titulo: SQL Practice
    url: https://www.sql-practice.com/
    descricao: Depois do caso, as perguntas de nível médio e difícil deste site, em inglês, misturam JOIN, agregação e subconsulta. Roda no navegador, sobre um banco de hospital.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Na pergunta 1, alguém quer acrescentar a quantidade de unidades e junta `SalesOrderDetail` (uma linha por item) à consulta pronta, sem mudar mais nada. O que acontece com `SUM(h.TotalDue)`?"
    opcoes:
      - texto: "Continua igual, porque `TotalDue` vem da tabela de pedidos."
        explicacao: "A coluna é a mesma, mas pense em quantas vezes cada pedido aparece depois da junção."
      - texto: "Aumenta, porque cada pedido se repete uma vez por item."
        correta: true
        explicacao: "Um pedido com cinco itens teria o valor somado cinco vezes. A saída é resumir os itens em uma linha por pedido antes de juntar."
      - texto: "Diminui, porque pedidos com muitos itens são agrupados."
        explicacao: "A junção não agrupa nada. Ela produz uma linha para cada par encontrado."
      - texto: "Dá erro, porque as tabelas têm níveis de detalhe diferentes."
        explicacao: "O SQL Server não percebe essa diferença. A consulta roda, e o problema fica por conta de quem lê."
  - tipo: quiz
    enunciado: "Na primeira versão da pergunta 2, o agrupamento era só por `MONTH(OrderDate)`. O que o resultado mostrava?"
    opcoes:
      - texto: "38 linhas fora de ordem."
        explicacao: "Esse é o número de meses do período inteiro. Veja quantos valores diferentes `MONTH` pode devolver."
      - texto: "Só os meses do último ano, porque os anteriores foram descartados."
        explicacao: "Nada no agrupamento descarta anos. Todos os pedidos continuam na conta."
      - texto: "12 linhas, cada uma somando o mesmo mês de vários anos."
        correta: true
        explicacao: "Janeiro de 2023, 2024 e 2025 caíram no mesmo grupo. O total geral fechava, e por isso só a contagem de linhas denunciou o erro."
      - texto: "Um erro, porque faltou a coluna do ano no `SELECT`."
        explicacao: "A consulta é válida para o banco. Ela só responde a uma pergunta diferente da que foi feita."
  - tipo: quiz
    enunciado: "Se a pergunta 3 usasse `ROW_NUMBER` ordenado só pelas unidades, no lugar de `RANK`, o que mudaria em um território com dois produtos empatados no topo?"
    opcoes:
      - texto: "Apareceria um dos dois, sem nada que diga por que aquele."
        correta: true
        explicacao: "`ROW_NUMBER` não repete número, e a ordenação não tem desempate. O outro produto some, e a escolha pode mudar entre execuções."
      - texto: "Apareceriam os dois, como antes."
        explicacao: "Isso é o que a consulta escolhida faz. Reveja como a outra função trata linhas empatadas."
      - texto: "O território sairia do resultado."
        explicacao: "Alguma linha sempre recebe o número 1 em cada partição. O território continua presente."
      - texto: "Apareceria o produto de menor código."
        explicacao: "Isso exigiria o código do produto na ordenação, o que não foi escrito."
  - tipo: quiz
    enunciado: |
      A primeira tentativa da pergunta 5 devolveu zero linhas:

      ```sql
      FROM Sales.Customer AS c
      LEFT JOIN Sales.SalesOrderHeader AS h
          ON h.CustomerID = c.CustomerID
      WHERE h.OrderDate >= '20250101' AND h.OrderDate < '20260101'
        AND h.SalesOrderID IS NULL
      ```

      Por quê?
    opcoes:
      - texto: "Todos os clientes compraram em 2025."
        explicacao: "A versão final encontrou milhares que não compraram. O zero veio da forma do filtro."
      - texto: "O `LEFT JOIN` tirou os clientes sem pedido, e deveria ser um `INNER JOIN`."
        explicacao: "É o contrário: o `LEFT JOIN` preserva esses clientes, e o `INNER JOIN` os tiraria. A perda acontece depois da junção."
      - texto: "O `IS NULL` deveria ser `= NULL`."
        explicacao: "Essa comparação nunca é verdadeira. A forma usada na consulta é a correta."
      - texto: "Uma linha sem pedido tem data nula e não passa no filtro de período."
        correta: true
        explicacao: "As condições se contradizem: pedem um pedido ausente que tenha data em 2025. O período precisa fazer parte da junção ou da subconsulta."
  - tipo: quiz
    enunciado: "A resposta da pergunta 5 é 9.517 clientes. Por que o time informou também que 701 deles nunca compraram?"
    opcoes:
      - texto: "Porque os 701 estão errados e devem ser descontados."
        explicacao: "Eles atendem à pergunta como foi feita: não compraram em 2025. O número está certo."
      - texto: "Porque quem parou de comprar e quem nunca comprou pedem ações diferentes."
        correta: true
        explicacao: "Um grupo de 8.816 pode ser reconquistado, e outro de 701 nunca começou. Um total só esconderia essa diferença de quem vai decidir."
      - texto: "Porque o `NOT EXISTS` não conta clientes sem nenhum pedido."
        explicacao: "Ele conta. Para esses clientes, a subconsulta não encontra nada, e a condição é verdadeira."
      - texto: "Porque a soma dos dois grupos dá o total de clientes do banco."
        explicacao: "Falta um terceiro grupo nessa soma: os que compraram em 2025."
  - tipo: quiz
    enunciado: "A pergunta 4 mostra junho de 2025 com menos de 3% das vendas de maio. O que o time fez, e por quê?"
    opcoes:
      - texto: "Tirou junho da consulta, para o gráfico não assustar."
        explicacao: "Esconder uma linha sem avisar troca um problema por outro. Quem lê precisa saber dela."
      - texto: "Trocou o valor de junho pela média dos meses anteriores, mais realista."
        explicacao: "Isso colocaria no relatório um número que nunca existiu."
      - texto: "Manteve o número e avisou que o mês pode estar incompleto."
        correta: true
        explicacao: "O dado é o que o banco tem. A conclusão \"as vendas despencaram\" é que não se sustenta sem confirmar com quem conhece a carga."
      - texto: "Anunciou a queda, porque o cálculo estava conferido."
        explicacao: "A conta está certa, mas isso não prova que o mês está completo. São duas verificações diferentes."
  - tipo: quiz
    enunciado: |
      O que acontece com este comando na tabela `Solicitacoes` do caso?

      ```sql
      INSERT INTO dbo.Solicitacoes (Titulo, Solicitante, Area, Status)
      VALUES (N'Cabo de rede', N'Ana', N'TI', N'Aprovado');
      ```
    opcoes:
      - texto: "É recusado pela restrição `CHECK`, porque `Aprovado` não está na lista."
        correta: true
        explicacao: "A regra aceita `Aprovada`. Sem ela, os dois textos conviveriam na tabela, e um filtro por `Aprovada` perderia linhas."
      - texto: "É gravado com o status `Aberta`, que é o valor padrão."
        explicacao: "O padrão só entra quando a coluna não é informada. Aqui ela foi."
      - texto: "É gravado, porque `Aprovado` cabe em `NVARCHAR(20)`."
        explicacao: "O tamanho está dentro do limite, mas o tipo não é a única regra da coluna."
      - texto: "É recusado, porque faltou informar o `Id`."
        explicacao: "O `Id` é gerado pelo banco. Deixá-lo de fora é o esperado."
  - tipo: quiz
    enunciado: "Um colega sugere trocar o filtro de período por `YEAR(OrderDate) = 2024`, \"que é mais curto\". Se um dia existir um índice em `OrderDate`, o que muda?"
    opcoes:
      - texto: "Nada, porque os dois filtros devolvem as mesmas linhas."
        explicacao: "O resultado é igual. A pergunta é sobre o caminho que o banco percorre até ele."
      - texto: "A versão com `YEAR` fica mais rápida, porque compara números."
        explicacao: "O custo não está na comparação, e sim no que precisa ser feito com cada linha antes dela."
      - texto: "A versão com `YEAR` dá erro, porque índices não aceitam funções."
        explicacao: "A consulta continua válida e devolve o resultado certo. O efeito é outro."
      - texto: "A versão com `YEAR` percorre tudo, em vez de ir direto ao período."
        correta: true
        explicacao: "O índice está ordenado pela data, e não pelo ano calculado. Com a função na coluna, cada linha precisa ser avaliada."
  - tipo: quiz
    enunciado: "Depois da reunião, três relatórios do Power BI vão usar a lista de clientes com o nome já resolvido pela regra da pergunta 1. Qual é a melhor forma de compartilhar essa regra?"
    opcoes:
      - texto: "Copiar a consulta para dentro de cada relatório."
        explicacao: "Funciona no primeiro dia. Quando a regra mudar, alguém vai esquecer uma das cópias."
      - texto: "Guardar a consulta em uma view no banco."
        correta: true
        explicacao: "Os três leem a view como se fosse uma tabela. Uma correção feita nela chega a todos."
      - texto: "Guardar a consulta em uma CTE no banco."
        explicacao: "Uma CTE só existe dentro da instrução em que foi escrita. Não há como guardá-la para outros usarem."
      - texto: "Criar uma stored procedure sem parâmetros."
        explicacao: "O resultado de uma procedure não pode ser usado em `FROM` nem em `JOIN`, o que limita os relatórios."
  - tipo: quiz
    enunciado: "Na pergunta 1, o nome sai de `COALESCE(s.Name, CONCAT(p.FirstName, N' ', p.LastName))`. Um cliente tem a loja `Bike Mundo` e a pessoa de contato `Ana Souza`. Que nome aparece?"
    opcoes:
      - texto: "Ana Souza"
        explicacao: "Ela apareceria se a ordem dos argumentos fosse a contrária. Veja qual deles é avaliado primeiro."
      - texto: "Bike Mundo Ana Souza"
        explicacao: "Quem junta textos é o `CONCAT`, e ele só envolve o nome e o sobrenome."
      - texto: "Bike Mundo"
        correta: true
        explicacao: "`COALESCE` devolve o primeiro valor não nulo, e a loja vem antes. Para quem não tem loja, `s.Name` é nulo e entra o nome da pessoa."
      - texto: "Nulo, porque há dois nomes possíveis"
        explicacao: "A função existe para escolher entre valores. Ela só devolve nulo se todos forem nulos."
---

A diretoria comercial da Adventure Works vai se reunir na sexta e mandou cinco perguntas. Até então, alguém respondia com uma planilha antiga, e ninguém sabia explicar como os números eram feitos. O time de dados refez tudo em SQL. Este é o registro do que foi decidido, do que deu errado e de como se descobriu.

## O pedido e a primeira decisão

| # | Pergunta | O que o resultado mostra |
|---|---|---|
| 1 | Quem são os 10 maiores clientes? | Código, nome, número de pedidos e valor |
| 2 | Quanto vendemos por mês? | Uma linha por mês, em ordem |
| 3 | Qual o produto mais vendido em cada região? | Território, produto e unidades |
| 4 | Quanto as vendas cresceram de um mês para o outro? | Mês, valor, mês anterior e variação |
| 5 | Quais clientes não compraram em 2025? | Código e nome |

Antes de escrever qualquer consulta, uma dúvida: "venda" é `SubTotal`, sem impostos e frete, ou `TotalDue`, com eles? Os dois são defensáveis. O time levou a dúvida a quem pediu e registrou a resposta:

- **Perguntas 2 e 4 usam `SubTotal`**, porque a diretoria acompanha o que a empresa vendeu.
- **Pergunta 1 usa `TotalDue`**, porque "maior cliente" ali quer dizer quem mais pagou.

A alternativa descartada foi escolher por conta própria e seguir. O número sairia certo para a pergunta errada, e a diferença só apareceria na reunião.

## Pergunta 1: o nome mora em dois lugares

Alguns clientes são lojas, com o nome em `Sales.Store`. Outros são pessoas, com o nome em `Person.Person`.

```sql
SELECT TOP (10)
    c.CustomerID,
    COALESCE(s.Name, CONCAT(p.FirstName, N' ', p.LastName)) AS Cliente,
    COUNT(*)        AS Pedidos,
    SUM(h.TotalDue) AS Total
FROM Sales.SalesOrderHeader AS h
INNER JOIN Sales.Customer AS c ON c.CustomerID = h.CustomerID
LEFT JOIN Sales.Store     AS s ON s.BusinessEntityID = c.StoreID
LEFT JOIN Person.Person   AS p ON p.BusinessEntityID = c.PersonID
GROUP BY c.CustomerID, s.Name, p.FirstName, p.LastName
ORDER BY Total DESC, c.CustomerID;
```

- **Dois `LEFT JOIN`.** Um `INNER JOIN` com lojas eliminaria todas as pessoas. O `LEFT` mantém o cliente e deixa o nome nulo quando ele não está naquela tabela.
- **`COALESCE`** devolve o primeiro valor não nulo da lista. A loja vem primeiro: se um cliente tem loja e pessoa de contato, o relatório mostra a loja. Inverter a ordem mostraria o contato.
- **`CustomerID` no `GROUP BY`.** Agrupar só pelo nome juntaria clientes diferentes com nomes iguais.

O primeiro da lista é o cliente 29818.

## Perguntas 2 e 4: um mês é ano e mês

A primeira versão agrupava por `MONTH(OrderDate)`. A soma dos grupos batia com o total geral, e mesmo assim estava errada: eram 12 linhas, e o banco tem pedidos em 38 meses. Todos os janeiros tinham virado um só. **A soma não denuncia esse erro. A contagem de linhas, sim.**

A versão final usa o primeiro dia de cada mês, e a pergunta 4 aproveita a 2 como CTE:

```sql
WITH VendasPorMes AS (
    SELECT
        DATEFROMPARTS(YEAR(OrderDate), MONTH(OrderDate), 1) AS Mes,
        SUM(SubTotal) AS Total
    FROM Sales.SalesOrderHeader
    GROUP BY DATEFROMPARTS(YEAR(OrderDate), MONTH(OrderDate), 1)
),
ComAnterior AS (
    SELECT Mes, Total, LAG(Total) OVER (ORDER BY Mes) AS MesAnterior
    FROM VendasPorMes
)
SELECT
    Mes, Total, MesAnterior,
    100.0 * (Total - MesAnterior) / NULLIF(MesAnterior, 0) AS VariacaoPct
FROM ComAnterior
ORDER BY Mes;
```

Um trecho do resultado:

| Mes | Total | VariacaoPct |
|---|---|---|
| 2024-01-01 | 2.087.872,46 | (compara com dezembro de 2023) |
| 2024-02-01 | 2.343.260,23 | 12,2 |

O primeiro mês do banco fica com a variação nula. O time descartou a ideia de mostrar zero, que sugeriria estabilidade onde não há com o que comparar.

No fim da tabela, junho de 2025 aparece com 47.491,55, menos de 3% de maio. O cálculo está certo. Como o último mês costuma estar incompleto, o número foi entregue com um aviso, e não com a manchete "vendas despencam".

## Pergunta 3: empate também é resposta

```sql
WITH UnidadesPorProduto AS (
    SELECT
        t.Name          AS Territorio,
        p.Name          AS Produto,
        SUM(d.OrderQty) AS Unidades
    FROM Sales.SalesOrderDetail AS d
    INNER JOIN Sales.SalesOrderHeader AS h ON h.SalesOrderID = d.SalesOrderID
    INNER JOIN Sales.SalesTerritory   AS t ON t.TerritoryID  = h.TerritoryID
    INNER JOIN Production.Product     AS p ON p.ProductID    = d.ProductID
    GROUP BY t.Name, p.Name
),
Posicoes AS (
    SELECT
        Territorio, Produto, Unidades,
        RANK() OVER (PARTITION BY Territorio ORDER BY Unidades DESC) AS Posicao
    FROM UnidadesPorProduto
)
SELECT Territorio, Produto, Unidades
FROM Posicoes
WHERE Posicao = 1
ORDER BY Territorio;
```

São 10 territórios. A decisão foi usar `RANK`: se dois produtos empatarem no topo, os dois aparecem, e o território ocupa duas linhas. `ROW_NUMBER` garantiria uma linha por território, mas esconderia um dos vencedores sem dizer nada.

Aqui a soma é de `OrderQty`, que está no item. Somar um valor do cabeçalho, como `TotalDue`, depois dessa junção repetiria o pedido uma vez por item.

## Pergunta 5: a consulta que não devolveu ninguém

A primeira tentativa juntou clientes e pedidos com `LEFT JOIN` e pôs tudo no `WHERE`: data em 2025 **e** pedido nulo. Voltaram zero linhas, sem erro. Uma linha sem pedido tem data nula e não passa no filtro de período. As duas condições nunca são verdadeiras juntas.

A versão final pergunta pela ausência:

```sql
SELECT c.CustomerID
FROM Sales.Customer AS c
WHERE NOT EXISTS (
    SELECT 1
    FROM Sales.SalesOrderHeader AS h
    WHERE h.CustomerID = c.CustomerID
      AND h.OrderDate >= '20250101'      -- início incluído
      AND h.OrderDate <  '20260101'      -- fim excluído
);
```

São 9.517 clientes. O time abriu o número em dois, porque a ação comercial é diferente:

| Grupo | Clientes |
|---|---|
| Já compraram, mas não em 2025 | 8.816 |
| Nunca compraram | 701 |
| Total sem compra em 2025 | 9.517 |

## A segunda parte: uma tabela que recusa dado ruim

Na mesma semana, o time desenhou a tabela de solicitações internas, usada por uma API. A lição das consultas foi levada para cá: é mais barato impedir o dado errado do que descobri-lo depois.

```sql
CREATE TABLE dbo.Solicitacoes (
    Id          INT IDENTITY(1,1) CONSTRAINT PK_Solicitacoes PRIMARY KEY,
    Titulo      NVARCHAR(120) NOT NULL,
    Solicitante NVARCHAR(120) NOT NULL,
    Area        NVARCHAR(60)  NOT NULL,
    Status      NVARCHAR(20)  NOT NULL CONSTRAINT DF_Solicitacoes_Status DEFAULT N'Aberta',
    CriadaEm    DATETIME2(0)  NOT NULL CONSTRAINT DF_Solicitacoes_CriadaEm DEFAULT SYSDATETIME(),
    CONSTRAINT CK_Solicitacoes_Status CHECK (Status IN (N'Aberta', N'Em análise', N'Aprovada', N'Recusada'))
);
```

`CONSTRAINT` dá nome a uma regra, e o nome aparece na mensagem de erro. O que cada uma faz com uma tentativa de gravação:

| Tentativa | Resultado | Quem decidiu |
|---|---|---|
| Só título, solicitante e área | Grava, com `Aberta` e a data atual | `DEFAULT` |
| Status `Aprovado` | Recusa | `CHECK` |
| Sem título | Recusa | `NOT NULL` |
| Dois registros com o mesmo `Id` | Recusa | `PRIMARY KEY` |

A alternativa descartada foi validar só na aplicação. Funciona até alguém gravar por outro caminho, como um script ou uma carga de planilha. A regra no banco vale para todos.

## Como cada erro foi percebido

| Erro | Deu mensagem? | O que revelou |
|---|---|---|
| Agrupar só pelo mês | Não | Contar linhas: 12, e não 38 |
| Data e nulo no mesmo `WHERE` | Não | Estranhar o zero |
| Último mês incompleto | Não | Comparar com o mês anterior |
| Status fora da lista | Sim | A própria restrição |

Os três primeiros são os perigosos. Nenhum deles interrompe a consulta.

## O que o caso usou do módulo

- **Chaves e JOIN**: `LEFT` para não perder clientes, e atenção ao lado que se repete.
- **Agregação**: o que é uma linha do resultado, e a conferência com o total geral.
- **CTE e janela**: passos com nome, `RANK` para empates e `LAG` para o mês anterior.
- **Ausência**: `NOT EXISTS`, em vez de `NOT IN` ou de um filtro contraditório.
- **Desempenho**: filtros de período por faixa, sem função na coluna, prontos para um índice.
- **Integridade**: tipos e restrições como primeira defesa.
