---
titulo: "Ler dados: SELECT, WHERE, ORDER BY e TOP"
resumo: Escolher colunas, filtrar linhas, lidar com nulos e datas e ordenar o resultado de uma consulta.
nivel: basico
tipo: aula
duracaoMin: 90
objetivos:
  - Escrever consultas que trazem só as colunas e as linhas necessárias
  - Combinar filtros com AND, OR, IN, BETWEEN e LIKE sem mudar o sentido da pergunta
  - Filtrar valores nulos com IS NULL e IS NOT NULL
  - Usar TOP junto com ORDER BY para obter um resultado previsível
videos:
  - youtubeId: "bITEhYGrOPQ"
    titulo: "Como usar ORDER BY em consultas SQL e IN, BETWEEN, LIKE e NOT | SQL para Análise de Dados EP. 2"
    canal: "Programação Dinâmica"
    idioma: pt
    duracaoSeg: 810
    descricao: "Mostra ORDER BY, IN, BETWEEN, LIKE e NOT em consultas curtas. É um curso de SQL para análise de dados, com outra base de exemplo; esses comandos têm o mesmo sentido no SQL Server."
  - youtubeId: "ySgQNKMVhOU"
    titulo: "COMO USAR TOP E ORDER BY NO SQL PARA EXTRAIR 10 MAIORES OU 10 MENORES VALORES DE UMA TABELA"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 653
    descricao: "Usa TOP com ORDER BY para tirar os maiores e os menores valores de uma tabela. Complementa a parte final da aula."
referencias:
  - titulo: SELECT (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/queries/select-transact-sql
    descricao: Sintaxe do SELECT e a ordem lógica em que o banco processa cada cláusula.
    tipo: documentacao
  - titulo: LIKE (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/language-elements/like-transact-sql
    descricao: Todos os curingas, com exemplos, e como procurar um caractere que também é curinga.
    tipo: documentacao
  - titulo: NULL e UNKNOWN (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/language-elements/null-and-unknown-transact-sql
    descricao: Por que comparar com nulo não devolve verdadeiro nem falso.
    tipo: documentacao
  - titulo: TOP (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/queries/top-transact-sql
    descricao: Uso do TOP com ORDER BY e a opção WITH TIES, que inclui os empates.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Há 504 produtos e 93 são pretos. A consulta com `WHERE Color <> N'Black'` devolve 163 linhas, e não 411. Por quê?"
    opcoes:
      - texto: "O `<>` não funciona com texto, só com números."
        explicacao: "O operador funciona com texto. As 163 linhas devolvidas estão certas; o que falta são outras."
      - texto: "Os produtos sem cor cadastrada ficaram de fora."
        correta: true
        explicacao: "São 248 produtos com `Color` nulo. Comparar nulo com qualquer valor dá \"desconhecido\", e o `WHERE` só guarda o que é verdadeiro. Para incluí-los, acrescente `OR Color IS NULL`."
      - texto: "O SQL Server removeu as cores repetidas."
        explicacao: "Só `DISTINCT` ou um agrupamento removem repetições. Um `WHERE` nunca faz isso."
  - tipo: quiz
    enunciado: "Qual filtro traz todos os registros de janeiro de 2025 em uma coluna que guarda data e hora?"
    opcoes:
      - texto: "`CriadaEm >= '20250101' AND CriadaEm < '20250201'`"
        correta: true
        explicacao: "A faixa começa no primeiro instante de janeiro e termina antes do primeiro instante de fevereiro. Nenhum horário escapa."
      - texto: "`CriadaEm BETWEEN '20250101' AND '20250131'`"
        explicacao: "Uma data sem hora vale meia-noite. Tudo o que aconteceu no dia 31 depois da meia-noite fica de fora."
      - texto: "`CriadaEm BETWEEN '20250101' AND '20250201'`"
        explicacao: "O `BETWEEN` inclui os dois limites, então entra também o que foi registrado à meia-noite de 1º de fevereiro."
      - texto: "`CriadaEm = '202501'`"
        explicacao: "A igualdade compara com um único instante. Não existe atalho de mês nessa comparação."
  - tipo: quiz
    enunciado: "Uma consulta usa `SELECT TOP (10)` sem `ORDER BY`. O que dá para garantir sobre o resultado?"
    opcoes:
      - texto: "São as dez linhas mais antigas da tabela."
        explicacao: "A tabela não tem uma ordem de chegada garantida. Para as mais antigas, ordene pela data."
      - texto: "São as dez linhas de menor chave primária, porque a tabela é guardada nessa ordem."
        explicacao: "Costuma acontecer em testes simples, e por isso engana. Sem `ORDER BY`, o banco pode ler por outro caminho e devolver outras linhas."
      - texto: "São no máximo dez linhas, sem garantia de quais."
        correta: true
        explicacao: "Sem `ORDER BY`, a escolha é do banco e pode mudar entre execuções. Serve para espiar uma tabela, e não para um relatório."
  - tipo: pratico
    enunciado: |
      A área de vendas pediu: "as 5 maiores vendas pela internet de 2025, com número do pedido, data, cliente e valor total".

      Use `Sales.SalesOrderHeader`. Venda pela internet tem `OnlineOrderFlag = 1`, e o valor total está em `TotalDue`. Em caso de empate no valor, mostre primeiro o menor número de pedido.

      Está pronto quando a primeira linha for o pedido 68897. Se os seus pedidos não chegam a 2025, use o último ano que existir no seu banco; nesse caso os números serão outros.
    solucao: |
      ```sql
      SELECT TOP (5) SalesOrderID, OrderDate, CustomerID, TotalDue
      FROM Sales.SalesOrderHeader
      WHERE OnlineOrderFlag = 1
        AND OrderDate >= '20250101'
        AND OrderDate <  '20260101'
      ORDER BY TotalDue DESC, SalesOrderID;
      ```

      Os pedidos 68897 e 71568 empatam em 2.916,0287. Sem `SalesOrderID` no `ORDER BY`, qualquer um dos dois poderia vir primeiro.
---

A pergunta chega assim: "quais produtos pretos custam mais de 50?". A tabela tem 504 produtos e 25 colunas. Consultar bem é pedir ao banco só o que responde à pergunta, e saber que nada ficou de fora sem você perceber.

Todos os exemplos rodam no AdventureWorks2025. Confira se a janela está nesse banco.

## Escolher as colunas

```sql
SELECT ProductID, Name, Color, ListPrice
FROM Production.Product;
```

`SELECT` diz quais colunas você quer, e `FROM`, de qual tabela. O atalho `SELECT *` traz todas. Ele serve para conhecer uma tabela, mas evite usá-lo no que vai ficar pronto:

- traz dados que ninguém usa, o que custa leitura e rede;
- muda sozinho quando alguém cria ou remove uma coluna, e quebra quem depende do resultado;
- esconde de quem lê o que a consulta realmente precisa.

## Filtrar as linhas com WHERE

```sql
SELECT ProductID, Name, Color, ListPrice
FROM Production.Product
WHERE Color = N'Black'
  AND ListPrice > 50;
```

São 82 linhas. Texto vai entre aspas simples, e o `N` na frente indica texto Unicode, que aceita qualquer alfabeto. Número vai sem aspas.

| Operador | Exemplo | Traz |
|---|---|---|
| `=`, `<>`, `>`, `>=`, `<`, `<=` | `ListPrice >= 100` | Comparação simples; `<>` é "diferente" |
| `IN` | `Color IN (N'Black', N'Red')` | Qualquer valor da lista |
| `BETWEEN` | `ListPrice BETWEEN 100 AND 500` | A faixa, com os dois limites incluídos |
| `LIKE` | `Name LIKE N'Mountain%'` | Texto que segue um padrão |

No `LIKE`, `%` vale por qualquer quantidade de caracteres, inclusive nenhum, e `_` vale por exatamente um. `N'Mountain%'` é "começa com Mountain"; `N'%Helmet%'` é "contém Helmet".

## Juntar AND com OR pede parênteses

"Produtos pretos ou vermelhos que custam mais de 1.000." Compare:

```sql
-- errada: 113 linhas
SELECT ProductID, Name, Color, ListPrice
FROM Production.Product
WHERE Color = N'Black' OR Color = N'Red' AND ListPrice > 1000;

-- certa: 45 linhas
SELECT ProductID, Name, Color, ListPrice
FROM Production.Product
WHERE (Color = N'Black' OR Color = N'Red') AND ListPrice > 1000;
```

O `AND` é avaliado antes do `OR`. A primeira consulta entendeu "todos os pretos, mais os vermelhos acima de 1.000". Use parênteses sempre que misturar os dois. Aqui, `Color IN (N'Black', N'Red') AND ListPrice > 1000` resolve com menos texto.

## NULL significa "não sei"

`NULL` não é zero nem texto vazio: é ausência de valor. Qualquer comparação com ele resulta em "desconhecido", e o `WHERE` só guarda linhas em que a condição é verdadeira. Por isso existe um operador próprio:

```sql
SELECT ProductID, Name
FROM Production.Product
WHERE Color IS NULL;      -- 248 produtos
```

O contrário é `IS NOT NULL`. O efeito que mais surpreende é no "diferente": `Color <> N'Black'` também descarta os 248 produtos sem cor. Se eles interessam, diga isso:

```sql
SELECT ProductID, Name, Color
FROM Production.Product
WHERE Color <> N'Black' OR Color IS NULL;   -- 411 produtos
```

## Filtrar datas sem perder linhas

Uma data escrita sem hora vale meia-noite. Todos os produtos do banco foram modificados em 07/02/2025, por volta das 10h. Veja o que acontece:

```sql
SELECT COUNT(*) FROM Production.Product
WHERE ModifiedDate = '20250207';            -- 0

SELECT COUNT(*) FROM Production.Product
WHERE ModifiedDate >= '20250207'
  AND ModifiedDate <  '20250208';           -- 504
```

(`COUNT(*)` conta as linhas; ele é assunto da aula 4.)

Use sempre esse modelo: **maior ou igual ao início, menor que o dia seguinte ao fim**. Ele funciona com ou sem hora. E escreva a data como `'aaaammdd'`, sem separadores: `'05/02/2025'` pode ser lido como 5 de fevereiro ou 2 de maio, conforme o idioma da conexão.

## Ordenar e limitar

```sql
SELECT TOP (5) ProductID, Name, Color, ListPrice
FROM Production.Product
WHERE Color IN (N'Black', N'Red')
  AND ListPrice BETWEEN 100 AND 1000
ORDER BY ListPrice DESC, Name;
```

`DESC` ordena do maior para o menor; sem ele, vale a ordem crescente (`ASC`). A segunda coluna desempata. Aqui os cinco primeiros são bicicletas `Road-650 Black`, todas a 782,99, e é o nome que decide a ordem entre elas.

Sem `ORDER BY`, nenhuma ordem é garantida, mesmo que o resultado pareça ordenado. `TOP` sem `ORDER BY` devolve linhas quaisquer. Se cortar um empate for injusto, use `TOP (5) WITH TIES`, que inclui todos os empatados com o último.

## A ordem de escrita não é a de execução

Você escreve `SELECT` primeiro, mas o banco processa, em termos lógicos, nesta sequência: `FROM`, `WHERE`, `SELECT`, `ORDER BY`, `TOP`. Isso explica um erro muito comum:

```sql
SELECT ProductID, ListPrice * 0.9 AS PrecoComDesconto
FROM Production.Product
WHERE ListPrice * 0.9 > 1000        -- PrecoComDesconto aqui daria erro
ORDER BY PrecoComDesconto DESC;     -- aqui funciona
```

O apelido nasce no `SELECT`. O `WHERE` roda antes e ainda não o conhece; o `ORDER BY` roda depois.

## Erros comuns

**`WHERE Color = NULL` não devolve nada.** Não há mensagem de erro, só um resultado vazio. Troque por `IS NULL`.

**Aspas duplas em texto.** `"Black"` é lido como nome de coluna, e o erro diz que a coluna é inválida. Texto usa aspas simples.

**`LIKE` sem curinga.** `Name LIKE N'Helmet'` só acha o nome exato. Faltou o `%`.

**Confiar no resultado sem conferir.** Antes de entregar, conte as linhas com e sem o filtro. Se a diferença surpreender, procure nulos e parênteses.

## O que levar daqui

- Liste as colunas pelo nome; `SELECT *` é só para explorar.
- Misturou `AND` com `OR`, use parênteses.
- Nulo se testa com `IS NULL`, e o `<>` também deixa os nulos de fora.
- Para datas, use início incluído e fim excluído.
- Resultado com ordem garantida, só com `ORDER BY`.
