---
titulo: JOINs (INNER, LEFT) e chaves
resumo: Juntar tabelas pelas chaves certas, escolher entre INNER e LEFT JOIN e evitar linhas duplicadas.
nivel: basico
tipo: aula
duracaoMin: 65
objetivos:
  - Reconhecer a chave primária e a chave estrangeira de uma tabela
  - Escolher entre INNER JOIN e LEFT JOIN de acordo com a pergunta
  - Prever quais linhas uma consulta com JOIN devolve
  - Explicar por que um JOIN multiplica linhas e como isso altera um total
videos:
  - youtubeId: "4nbECYDlAwc"
    titulo: "22 - T-SQL - JOINS e INNER JOIN - Selecionar dados de duas ou mais tabelas - SQL Server"
    canal: "Bóson Treinamentos"
    idioma: pt
    duracaoSeg: 810
    descricao: "Apresenta os tipos de JOIN e monta um INNER JOIN no SQL Server, linha por linha. É de 2013 e a tela do SSMS mudou, mas a sintaxe é a mesma. Comece por ele."
  - youtubeId: "HmFUrlQcCJ0"
    titulo: "SQL SERVER - 11 - JOINs - Relacionamento entre tabelas (Inner Join, Right Join, Left Join e outros)"
    canal: "Alessandro Trovato"
    idioma: pt
    duracaoSeg: 2150
    descricao: "Compara INNER, LEFT e RIGHT JOIN sobre as mesmas tabelas e já combina com COUNT e GROUP BY, assunto da próxima aula. Bom para ver o efeito de trocar um tipo pelo outro."
referencias:
  - titulo: Junções (SQL Server)
    url: https://learn.microsoft.com/pt-br/sql/relational-databases/performance/joins
    descricao: Conceito de junção, tipos lógicos e como o banco executa cada um.
    tipo: documentacao
  - titulo: Cláusula FROM com JOIN, APPLY e PIVOT
    url: https://learn.microsoft.com/pt-br/sql/t-sql/queries/from-transact-sql
    descricao: Sintaxe completa do JOIN no T-SQL, com exemplos no AdventureWorks.
    tipo: documentacao
  - titulo: Restrições de chave primária e chave estrangeira
    url: https://learn.microsoft.com/pt-br/sql/relational-databases/tables/primary-and-foreign-key-constraints
    descricao: O que cada chave garante e as regras para criar as duas.
    tipo: documentacao
  - titulo: SQLBolt - Multi-table queries with JOINs
    url: https://sqlbolt.com/lesson/select_queries_with_joins
    descricao: Lição curta em inglês com exercícios corrigidos na hora, no navegador e sem cadastro. Faça esta e a seguinte, sobre OUTER JOIN. A sintaxe do JOIN é a mesma do SQL Server.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Você precisa listar **todos** os produtos e, quando houver, o nome da subcategoria. Qual consulta atende?"
    opcoes:
      - texto: "`Production.Product AS p INNER JOIN Production.ProductSubcategory AS s ON …`"
        explicacao: "O INNER JOIN só devolve produtos que têm subcategoria. Os que estão com `ProductSubcategoryID` nulo somem da lista."
      - texto: "`Production.Product AS p LEFT JOIN Production.ProductSubcategory AS s ON …`"
        correta: true
        explicacao: "O LEFT JOIN mantém todas as linhas da tabela da esquerda. Produtos sem subcategoria aparecem com o nome dela nulo."
      - texto: "`Production.ProductSubcategory AS s LEFT JOIN Production.Product AS p ON …`"
        explicacao: "Aqui a tabela preservada é a de subcategorias. Produtos sem subcategoria continuam de fora."
  - tipo: quiz
    enunciado: "A consulta `Pedidos LEFT JOIN Clientes ON … WHERE Clientes.Cidade = 'Santos'` não trouxe os pedidos sem cliente. Por quê?"
    opcoes:
      - texto: "O LEFT JOIN só funciona quando a chave estrangeira é obrigatória."
        explicacao: "É o contrário: o LEFT JOIN é mais útil quando a chave estrangeira aceita nulo e pode faltar correspondência."
      - texto: "Faltou usar `DISTINCT` no SELECT."
        explicacao: "`DISTINCT` remove linhas repetidas do resultado. Ele não traz de volta linhas que o filtro descartou."
      - texto: "O WHERE descarta as linhas em que `Clientes.Cidade` é nulo."
        correta: true
        explicacao: "Nos pedidos sem cliente, a cidade vem nula, e nulo não é igual a 'Santos'. O filtro na tabela da direita transforma o LEFT JOIN em INNER JOIN. Para preservar os pedidos, leve a condição para o ON."
  - tipo: quiz
    enunciado: "Um pedido tem frete de 10 e três itens. Depois de juntar pedidos com itens, `SUM(Frete)` desse pedido dá 30. O que aconteceu?"
    opcoes:
      - texto: "O pedido se repetiu uma vez por item, e o frete foi somado três vezes."
        correta: true
        explicacao: "Em uma relação de um para muitos, a linha do lado \"um\" se repete para cada linha do lado \"muitos\". Some o frete antes do JOIN, ou agregue os itens em uma subconsulta."
      - texto: "O banco guardou o frete errado."
        explicacao: "O dado está certo na tabela de pedidos. A repetição nasce na consulta."
      - texto: "Era para usar LEFT JOIN no lugar de INNER JOIN."
        explicacao: "Os dois repetem o pedido quando há vários itens. O tipo de JOIN decide o que fazer com quem não tem par, e não evita a multiplicação."
  - tipo: quiz
    enunciado: |
      Considere estas duas tabelas:

      | Produto | SubcategoriaID |
      |---|---|
      | Capacete | 31 |
      | Parafuso | nulo |
      | Bicicleta | 1 |

      | SubcategoriaID | Nome |
      |---|---|
      | 1 | Mountain Bikes |
      | 31 | Helmets |
      | 40 | Bottles |

      Quantas linhas devolve `Produtos INNER JOIN Subcategorias`, ligando pelo `SubcategoriaID`?
    opcoes:
      - texto: "2"
        correta: true
        explicacao: "Só Capacete e Bicicleta têm par. O Parafuso tem a chave nula, e a subcategoria Bottles não tem produto: os dois ficam fora."
      - texto: "3"
        explicacao: "Esse seria o resultado se todos os produtos fossem mantidos. Confira o que o INNER JOIN faz com quem não tem par."
      - texto: "4"
        explicacao: "Você contou também quem ficou sem par, dos dois lados. Veja o que o INNER JOIN exige para devolver uma linha."
      - texto: "9"
        explicacao: "Isso é cada produto combinado com cada subcategoria, o que acontece quando falta a condição de junção."
  - tipo: quiz
    enunciado: |
      O que esta consulta responde?

      ```sql
      SELECT c.Nome
      FROM Clientes AS c
      LEFT JOIN Pedidos AS p
          ON p.ClienteID = c.ClienteID
      WHERE p.PedidoID IS NULL;
      ```
    opcoes:
      - texto: "Quais pedidos estão sem cliente cadastrado."
        explicacao: "A tabela preservada é a que vem antes do LEFT JOIN. Veja qual é ela e o que está sendo listado."
      - texto: "Quais clientes têm pelo menos um pedido."
        explicacao: "Para esses clientes, `p.PedidoID` vem preenchido, e o filtro os descarta."
      - texto: "Todos os clientes, com ou sem pedido."
        explicacao: "Isso vale antes do `WHERE`. O filtro ainda descarta uma parte das linhas."
      - texto: "Quais clientes nunca fizeram um pedido."
        correta: true
        explicacao: "O LEFT JOIN mantém todos os clientes. Quem não tem pedido fica com as colunas de `p` nulas, e o filtro guarda só esses."
  - tipo: quiz
    enunciado: "Em `Production.Product`, a coluna `ProductSubcategoryID` se repete em vários produtos e fica nula em alguns. O que ela é?"
    opcoes:
      - texto: "A chave primária de `Product`."
        explicacao: "Uma chave primária não se repete e não pode ser nula. Esta coluna faz as duas coisas."
      - texto: "Uma chave estrangeira, que aponta para a tabela de subcategorias."
        correta: true
        explicacao: "Ela guarda a chave primária de outra tabela. Vários produtos podem apontar para a mesma subcategoria, e alguns para nenhuma."
      - texto: "Uma coluna com erro de cadastro, porque uma chave não deveria se repetir."
        explicacao: "A regra de não repetir vale para um tipo de chave só. Pense no que esta coluna aponta."
---

O produto está em uma tabela, a subcategoria em outra e a venda em uma terceira. Bancos relacionais guardam cada assunto uma única vez, para que uma correção em um lugar valha em todos. O preço é que quase toda pergunta de negócio precisa juntar tabelas, e é isso que o `JOIN` faz.

## Chaves: como uma tabela aponta para outra

A **chave primária** (PK) identifica cada linha de uma tabela. Ela não se repete e não pode ser nula. Em `Production.ProductSubcategory`, a chave primária é `ProductSubcategoryID`: existe uma única subcategoria 1.

A **chave estrangeira** (FK) é a coluna que guarda a chave primária de outra tabela. Em `Production.Product`, a coluna `ProductSubcategoryID` diz a qual subcategoria o produto pertence.

| Tabela | Chave primária | Chave estrangeira |
|---|---|---|
| `Production.Product` | `ProductID` | `ProductSubcategoryID` |
| `Production.ProductSubcategory` | `ProductSubcategoryID` | `ProductCategoryID` |
| `Production.ProductCategory` | `ProductCategoryID` | não tem |

Identificar as chaves é o primeiro passo de qualquer JOIN, porque a condição quase sempre é "chave estrangeira de uma igual à chave primária da outra".

Os exemplos desta aula usam três produtos e três subcategorias do AdventureWorks:

| ProductID | Name (Product) | ProductSubcategoryID |
|---|---|---|
| 1 | Adjustable Race | nulo |
| 707 | Sport-100 Helmet, Red | 31 |
| 771 | Mountain-100 Silver, 38 | 1 |

| ProductSubcategoryID | Name (ProductSubcategory) |
|---|---|
| 1 | Mountain Bikes |
| 28 | Bottles and Cages |
| 31 | Helmets |

## INNER JOIN: só quem tem par

```sql
SELECT p.Name AS Produto, s.Name AS Subcategoria
FROM Production.Product AS p
INNER JOIN Production.ProductSubcategory AS s
    ON s.ProductSubcategoryID = p.ProductSubcategoryID
ORDER BY p.Name;
```

Leia assim: para cada produto, procure a subcategoria com o mesmo `ProductSubcategoryID` e junte as duas linhas. Se não encontrar, o produto fica fora do resultado:

| Produto | Subcategoria |
|---|---|
| Mountain-100 Silver, 38 | Mountain Bikes |
| Sport-100 Helmet, Red | Helmets |

O `Adjustable Race` sumiu, porque a chave dele é nula. `Bottles and Cages` também não aparece, porque nenhum dos três produtos aponta para ela.

As letras `p` e `s` são apelidos (aliases). Eles encurtam a consulta e deixam claro de onde vem cada coluna. Isso é obrigatório aqui, porque as duas tabelas têm uma coluna `Name`: sem o apelido, o SQL Server devolve erro de nome ambíguo.

Escrever só `JOIN` é o mesmo que `INNER JOIN`. Prefira a forma completa, que diz a sua intenção para quem vai ler.

## LEFT JOIN: todos da esquerda, com ou sem par

Muitos produtos do AdventureWorks são peças internas, sem subcategoria. Na consulta anterior eles sumiram sem aviso. Para mantê-los, troque o tipo do JOIN:

```sql
SELECT p.Name AS Produto, s.Name AS Subcategoria
FROM Production.Product AS p
LEFT JOIN Production.ProductSubcategory AS s
    ON s.ProductSubcategoryID = p.ProductSubcategoryID
ORDER BY p.Name;
```

| Produto | Subcategoria |
|---|---|
| Adjustable Race | NULL |
| Mountain-100 Silver, 38 | Mountain Bikes |
| Sport-100 Helmet, Red | Helmets |

"Esquerda" é a tabela escrita antes do `LEFT JOIN`. Todas as linhas dela aparecem. Quando não há par, as colunas da direita vêm com `NULL`.

A escolha entre os dois sai da pergunta:

- "Quais produtos têm subcategoria, e qual é?" pede `INNER JOIN`.
- "Liste todos os produtos, com a subcategoria se houver" pede `LEFT JOIN`.

Existe também o `RIGHT JOIN`, que preserva a tabela da direita. Ele faz o mesmo que um LEFT com as tabelas trocadas de lugar, e por isso quase ninguém usa: ler sempre da esquerda para a direita é mais fácil.

## Achar quem não tem par

O `NULL` que o LEFT JOIN produz responde a uma pergunta muito comum: quem ficou de fora? Clientes sem pedido, solicitações sem responsável, produtos sem subcategoria:

```sql
SELECT p.ProductID, p.Name
FROM Production.Product AS p
LEFT JOIN Production.ProductSubcategory AS s
    ON s.ProductSubcategoryID = p.ProductSubcategoryID
WHERE s.ProductSubcategoryID IS NULL;
```

Com os três produtos do exemplo, sobra só o `Adjustable Race`.

Use sempre `IS NULL`. A comparação `= NULL` nunca é verdadeira, porque nulo significa "valor desconhecido", e dois desconhecidos não são iguais.

## Filtrar no ON ou no WHERE muda o resultado

Em um INNER JOIN, tanto faz. Em um LEFT JOIN, não. Compare:

```sql
-- A: traz todos os produtos; só preenche a subcategoria se for "Helmets"
FROM Production.Product AS p
LEFT JOIN Production.ProductSubcategory AS s
    ON s.ProductSubcategoryID = p.ProductSubcategoryID
   AND s.Name = N'Helmets'

-- B: traz só os produtos da subcategoria "Helmets"
FROM Production.Product AS p
LEFT JOIN Production.ProductSubcategory AS s
    ON s.ProductSubcategoryID = p.ProductSubcategoryID
WHERE s.Name = N'Helmets'
```

O `ON` decide quem forma par. O `WHERE` roda depois e descarta linhas prontas, inclusive as que vieram com nulo. A versão B virou um INNER JOIN disfarçado.

| Produto | Subcategoria em A | Aparece em B? |
|---|---|---|
| Adjustable Race | NULL | Não |
| Mountain-100 Silver, 38 | NULL | Não |
| Sport-100 Helmet, Red | Helmets | Sim |

## Quando o JOIN multiplica linhas

Um pedido tem um cabeçalho, com o frete, e vários itens. Veja o pedido 1, com frete de 10 e três itens, depois de juntar as duas tabelas:

| Pedido | Frete | Item | Valor do item |
|---|---|---|---|
| 1 | 10 | Capacete | 35 |
| 1 | 10 | Garrafa | 5 |
| 1 | 10 | Luva | 24 |

A linha do lado "um" se repete para cada linha do lado "muitos". Somar o valor dos itens dá 64, que está certo. Somar o frete dá 30, e o pedido só teve 10.

O sinal é a contagem de linhas: se ela cresce depois do JOIN, alguma tabela se repetiu. Há duas saídas: somar só colunas do lado "muitos", ou resumir os itens em uma linha por pedido antes de juntar.

## Confusões comuns

**DISTINCT para esconder repetição.** Se linhas apareceram duplicadas, quase sempre falta uma parte da condição de junção. `DISTINCT` mascara o sintoma e mantém o total errado.

**Juntar pela coluna errada.** Duas colunas com o mesmo nome, como `Name` ou `ModifiedDate`, não são uma relação. Junte por chave.

**Esquecer o ON.** Em um INNER ou LEFT JOIN, o SQL Server acusa erro. Já a forma antiga, com tabelas separadas por vírgula, aceita e devolve todas as combinações possíveis. Não use essa forma.

## O que levar daqui

- A chave estrangeira de uma tabela aponta para a chave primária da outra, e é por elas que se junta.
- `INNER JOIN` devolve só quem tem par. `LEFT JOIN` devolve todos da esquerda.
- `LEFT JOIN` com `IS NULL` encontra o que está faltando.
- Condição sobre a tabela da direita vai no `ON`, se você quer preservar a esquerda.
- Conte as linhas antes e depois de juntar. É o teste mais barato que existe.
