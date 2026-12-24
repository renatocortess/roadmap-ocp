---
titulo: "Subconsultas, EXISTS e CTEs"
resumo: Entender como uma consulta usa o resultado de outra e como dividir consultas grandes em partes com nome.
nivel: intermediario
tipo: aula
duracaoMin: 65
objetivos:
  - Reconhecer quando uma subconsulta precisa devolver um único valor
  - Diferenciar EXISTS de JOIN pelo número de linhas que devolvem
  - Explicar por que NOT IN falha quando a lista tem um nulo
  - Prever o resultado de uma consulta dividida em CTEs
  - Escolher entre subconsulta, EXISTS, CTE e tabela temporária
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
  - titulo: SQLZoo - SELECT within SELECT
    url: https://sqlzoo.net/wiki/SELECT_within_SELECT_Tutorial
    descricao: Dez exercícios em inglês sobre subconsultas, com uma tabela de países e correção no navegador. Os cinco primeiros cobrem o que esta aula ensina.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Você quer saber quais pessoas não são clientes. A versão com `NOT IN (SELECT PersonID FROM Sales.Customer)` devolve zero linhas, e a versão com `NOT EXISTS` devolve 853. O que explica a diferença?"
    opcoes:
      - texto: "Há clientes com `PersonID` nulo na lista."
        correta: true
        explicacao: "\"Diferente de nulo\" é desconhecido, então a condição nunca fica verdadeira para ninguém. `NOT EXISTS` procura um par e não sofre com isso."
      - texto: "O `NOT IN` tem um limite de valores na lista."
        explicacao: "A quantidade não é o problema. Uma lista do mesmo tamanho, com outro conteúdo, funcionaria."
      - texto: "O `NOT EXISTS` conta pessoas repetidas."
        explicacao: "Ele devolve cada pessoa no máximo uma vez, porque só testa se existe um par."
      - texto: "Todas as pessoas são clientes, e o 853 está errado."
        explicacao: "O zero é que é suspeito. Pense em que valor, dentro da lista, faria a comparação nunca ser verdadeira."
  - tipo: quiz
    enunciado: "As três consultas usam uma subconsulta. Qual delas dá erro na execução?"
    opcoes:
      - texto: "`WHERE ProductID IN (SELECT ProductID FROM …)`, com 300 linhas na subconsulta."
        explicacao: "O `IN` espera uma lista e aceita quantas linhas vierem."
      - texto: "`WHERE EXISTS (SELECT 1 FROM …)`, com nenhuma linha na subconsulta."
        explicacao: "A ausência de linhas também é uma resposta para o `EXISTS`: o teste é falso."
      - texto: "`WHERE ListPrice > (SELECT ListPrice FROM …)`, com 5 linhas na subconsulta."
        correta: true
        explicacao: "Um operador como `>` compara com um único valor. Se a subconsulta devolver mais de um, o SQL Server interrompe com erro."
  - tipo: quiz
    enunciado: |
      Clientes: Ana (1), Bruno (2) e Carla (3). Na tabela de pedidos, Ana tem dois pedidos, Bruno tem um e Carla, nenhum.

      ```sql
      SELECT c.Nome
      FROM Clientes AS c
      WHERE EXISTS (
          SELECT 1 FROM Pedidos AS p WHERE p.ClienteID = c.ClienteID
      );
      ```

      Quais nomes aparecem?
    opcoes:
      - texto: "Ana, Ana e Bruno"
        explicacao: "Esse seria o resultado de juntar as duas tabelas. O teste de existência não repete a linha de fora."
      - texto: "Ana e Bruno"
        correta: true
        explicacao: "Para cada cliente, a pergunta é só \"tem algum pedido?\". Ana tem dois, e ainda assim aparece uma vez."
      - texto: "Carla"
        explicacao: "Ela não tem pedido. Esse seria o resultado do teste contrário."
      - texto: "Ana, Bruno e Carla"
        explicacao: "Para uma das três, a subconsulta não encontra nenhuma linha."
  - tipo: quiz
    enunciado: |
      A tabela de pedidos tem quatro linhas: Ana 100, Ana 300, Bruno 200 e Carla 60. O que esta consulta devolve?

      ```sql
      WITH TotalPorCliente AS (
          SELECT Cliente, SUM(Valor) AS Total
          FROM Pedidos
          GROUP BY Cliente
      )
      SELECT Cliente
      FROM TotalPorCliente
      WHERE Total > (SELECT AVG(Total) FROM TotalPorCliente);
      ```
    opcoes:
      - texto: "Ana e Bruno"
        explicacao: "Você comparou com a média dos pedidos, que é 165. A subconsulta tira a média de outra coluna."
      - texto: "Nenhum cliente"
        explicacao: "A média fica entre o menor e o maior total, então pelo menos um cliente passa dela."
      - texto: "Só Bruno"
        explicacao: "Some os valores por cliente antes de comparar. Há um total maior que o dele."
      - texto: "Só Ana"
        correta: true
        explicacao: "Os totais são 400, 200 e 60, e a média deles é 220. Só Ana passa. A média é dos clientes, e não dos pedidos."
  - tipo: quiz
    enunciado: "Depois de definir uma CTE, alguém escreve um `SELECT` que a usa e, em seguida, um segundo `SELECT` que também a usa. O segundo falha com \"nome de objeto inválido\". Por quê?"
    opcoes:
      - texto: "Uma CTE só pode ser citada uma vez."
        explicacao: "Ela pode ser citada mais de uma vez. O problema é onde a segunda citação está."
      - texto: "A CTE vale apenas para a instrução logo depois dela."
        correta: true
        explicacao: "Ela é um nome temporário dentro de uma instrução. Para reaproveitar em várias, existem a tabela temporária e a view."
      - texto: "Faltou um `GO` entre os dois comandos."
        explicacao: "O `GO` separaria os comandos em lotes diferentes, e o segundo `SELECT` continuaria sem conhecer a CTE."
      - texto: "O primeiro `SELECT` apagou os dados da CTE."
        explicacao: "Um `SELECT` só lê. Além disso, a CTE não chega a guardar dados."
  - tipo: quiz
    enunciado: "Um script calcula um resumo pesado, que leva dois minutos, e usa esse resumo em cinco instruções seguidas. O que serve melhor para guardar o resumo?"
    opcoes:
      - texto: "Uma tabela temporária, como `#Resumo`."
        correta: true
        explicacao: "Ela guarda as linhas prontas enquanto a conexão durar. O cálculo pesado acontece uma vez, e as cinco instruções leem o resultado."
      - texto: "Uma CTE no começo do script."
        explicacao: "Ela organiza o texto de uma instrução. Veja quantas instruções precisam do resumo e o que a CTE guarda."
      - texto: "Uma subconsulta repetida em cada instrução."
        explicacao: "O cálculo seria refeito em cada uma, e o mesmo texto ficaria copiado em cinco lugares."
      - texto: "Um `EXISTS` em cada instrução."
        explicacao: "O `EXISTS` responde se há alguma linha. Ele não entrega os valores do resumo."
---

"Quais produtos custam mais que a média?" Para responder, você precisa primeiro da média, e só depois dos produtos. Muitas perguntas são assim, com uma resposta que depende de outra. Dá para rodar duas consultas e copiar o número, mas o número envelhece. É melhor deixar uma consulta alimentar a outra.

Os exemplos usam estas duas tabelas inventadas:

| ClienteID | Nome |
|---|---|
| 1 | Ana |
| 2 | Bruno |
| 3 | Carla |
| 4 | Davi |

| PedidoID | CodCliente | Valor |
|---|---|---|
| 10 | 1 | 100 |
| 11 | 1 | 300 |
| 12 | 2 | 200 |
| 13 | NULL | 50 |
| 14 | 3 | 90 |

O pedido 13 foi feito no balcão, sem cliente identificado. Ele vai causar problema mais adiante.

## Subconsulta que devolve um valor

```sql
SELECT PedidoID, Valor
FROM Pedidos
WHERE Valor > (SELECT AVG(Valor) FROM Pedidos);
```

| PedidoID | Valor |
|---|---|
| 11 | 300 |
| 12 | 200 |

A consulta entre parênteses é a **subconsulta**. Ela devolve a média, 740 dividido por 5, que dá 148. A consulta de fora usa esse valor no filtro. Se entrar um pedido novo amanhã, a média se ajusta sozinha.

Com `>`, `<` ou `=`, a subconsulta precisa devolver um valor só. Se vier mais de uma linha, o SQL Server interrompe com erro. Quando a resposta é uma lista, usa-se `IN`:

```sql
SELECT Nome
FROM Clientes
WHERE ClienteID IN (SELECT CodCliente FROM Pedidos WHERE Valor >= 200);   -- lista: 1 e 2
```

O resultado é Ana e Bruno.

## EXISTS: só importa se existe

"Quais clientes já fizeram pelo menos um pedido?" Não interessa quantos, nem quais:

```sql
SELECT c.Nome
FROM Clientes AS c
WHERE EXISTS (
    SELECT 1
    FROM Pedidos AS p
    WHERE p.CodCliente = c.ClienteID
);
```

Repare que a parte de dentro usa `c.ClienteID`, que vem de fora. Isso é uma **subconsulta correlacionada**: leia como "para cada cliente, existe algum pedido dele?". O `1` é só um marcador, porque o `EXISTS` não olha as colunas, apenas se veio alguma linha.

Compare com a versão que junta as tabelas:

| Forma | Resultado |
|---|---|
| `EXISTS` | Ana, Bruno, Carla |
| `INNER JOIN` | Ana, Ana, Bruno, Carla |

O `JOIN` repete Ana, uma vez por pedido. Para uma pergunta de "tem ou não tem", o `EXISTS` devolve cada um uma vez só. `NOT EXISTS` responde o contrário: quem nunca pediu, que aqui é Davi.

## A armadilha do NOT IN com nulo

"Quais clientes nunca fizeram um pedido?" Duas formas parecem iguais:

```sql
-- A
SELECT Nome FROM Clientes
WHERE ClienteID NOT IN (SELECT CodCliente FROM Pedidos);

-- B
SELECT c.Nome FROM Clientes AS c
WHERE NOT EXISTS (
    SELECT 1 FROM Pedidos AS p WHERE p.CodCliente = c.ClienteID
);
```

A forma B devolve Davi. A forma A não devolve **ninguém**.

A lista de A é 1, 1, 2, nulo e 3. Para Davi, o `NOT IN` pergunta: "4 é diferente de 1, de 2, de 3 e também de nulo?". Diante do nulo, a resposta é "não sei", e o `WHERE` só guarda o que é verdadeiro. Basta um nulo na lista para o resultado inteiro sumir, sem mensagem de erro.

No AdventureWorks acontece o mesmo. Ao procurar pessoas que não são clientes, o `NOT IN` devolve 0 e o `NOT EXISTS` devolve 853. Para perguntas de ausência, prefira `NOT EXISTS`.

## CTE: dar nome a cada parte

Agora uma pergunta de três passos: "quais clientes gastaram acima da média dos clientes?". Primeiro o total por cliente, depois a média desses totais, por fim a comparação. A **CTE** (common table expression, ou expressão de tabela comum) dá nome às partes:

```sql
WITH TotalPorCliente AS (
    SELECT CodCliente, SUM(Valor) AS Total
    FROM Pedidos
    WHERE CodCliente IS NOT NULL
    GROUP BY CodCliente
),
Media AS (
    SELECT AVG(Total) AS MediaGeral
    FROM TotalPorCliente
)
SELECT t.CodCliente, t.Total, m.MediaGeral
FROM TotalPorCliente AS t
CROSS JOIN Media AS m
WHERE t.Total > m.MediaGeral;
```

Leia de cima para baixo, como uma receita. O que cada passo produz:

1. `TotalPorCliente`: cliente 1 com 400, cliente 2 com 200 e cliente 3 com 90.
2. `Media`: 690 dividido por 3, que dá 230.
3. A consulta final compara cada total com 230.

| CodCliente | Total | MediaGeral |
|---|---|---|
| 1 | 400 | 230 |

Cada parte pode usar as anteriores. O `CROSS JOIN` combina cada cliente com a única linha da média. Repare que 230 é a média **dos clientes**, diferente dos 148 da média dos pedidos. O nome da CTE deixa claro o que é cada linha.

Quando uma consulta assim dá um número estranho, a investigação é por partes: olhar o resultado da primeira CTE, conferir se cada linha é o que se espera e seguir para a próxima.

## O que uma CTE não é

Ela não guarda resultado. É um nome para uma consulta, vale só para a instrução seguinte e, se for citada duas vezes, pode ser calculada duas vezes. Quando um passo pesado é reutilizado em várias instruções, uma **tabela temporária** costuma ser melhor:

```sql
SELECT CodCliente, SUM(Valor) AS Total
INTO #TotalPorCliente              -- o # marca a tabela como temporária
FROM Pedidos
GROUP BY CodCliente;
```

Ela guarda as linhas de verdade, é visível só na conexão que a criou e some quando essa conexão fecha.

| Situação | Use |
|---|---|
| Comparar com um único valor | Subconsulta |
| Saber se existe ou falta um par | `EXISTS` ou `NOT EXISTS` |
| Consulta com vários passos | CTE |
| Passo pesado usado em várias instruções | Tabela temporária |

## Confusões comuns

**Coluna que não existe na tabela de dentro.** Em `WHERE ClienteID IN (SELECT ClienteID FROM Pedidos)`, a tabela `Pedidos` não tem `ClienteID`: a coluna se chama `CodCliente`. O banco não reclama. Ele usa o `ClienteID` da tabela de fora, compara cada cliente com ele mesmo e devolve os quatro. Com apelidos, como `p.ClienteID`, o erro aparece.

**"Sintaxe incorreta próxima à palavra-chave 'with'."** A instrução anterior não terminou com ponto e vírgula.

**ORDER BY dentro da CTE.** Não é permitido sem `TOP`. A ordenação vai no `SELECT` final.

**"Usei CTE para ficar mais rápido."** Ela melhora a leitura. A velocidade costuma ser a mesma da versão aninhada.

## O que levar daqui

- Subconsulta comparada com `=` ou `>` precisa devolver um único valor.
- `EXISTS` responde "tem ou não tem", sem repetir linhas.
- Para "não está em", use `NOT EXISTS`, que não é afetado por nulos.
- CTE divide a consulta em passos com nome, e vale para uma instrução só.
- Quem guarda o resultado é a tabela temporária.
