---
titulo: JOINs (INNER, LEFT) e chaves
resumo: Juntar tabelas pelas chaves certas, escolher entre INNER e LEFT JOIN e evitar linhas duplicadas.
nivel: basico
tipo: aula
duracaoMin: 95
objetivos:
  - Explicar o que são chave primária e chave estrangeira e achar as duas em uma tabela
  - Escolher entre INNER JOIN e LEFT JOIN de acordo com a pergunta
  - Encontrar registros sem correspondência usando LEFT JOIN com IS NULL
  - Reconhecer quando um JOIN multiplicou linhas e corrigir a consulta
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
  - tipo: pratico
    enunciado: |
      No AdventureWorks, liste os **produtos que nunca foram vendidos**, com `ProductID` e `Name`, em ordem alfabética.

      Dica: um produto vendido aparece em `Sales.SalesOrderDetail`. Está pronto quando nenhum `ProductID` da sua lista existir nessa tabela.
    solucao: |
      ```sql
      SELECT p.ProductID, p.Name
      FROM Production.Product AS p
      LEFT JOIN Sales.SalesOrderDetail AS d
          ON d.ProductID = p.ProductID
      WHERE d.SalesOrderDetailID IS NULL
      ORDER BY p.Name;
      ```

      O LEFT JOIN mantém todos os produtos. Quem nunca foi vendido não acha par, então as colunas de `d` vêm nulas, e o `WHERE` guarda só esses.

      Teste a coluna que é **chave primária** da tabela da direita (`SalesOrderDetailID`). Ela nunca é nula em uma linha que existe, então um nulo ali só pode significar falta de par.

      Para conferir, use outra forma de escrever a mesma pergunta. O número de linhas tem que ser igual:

      ```sql
      SELECT COUNT(*)
      FROM Production.Product AS p
      WHERE NOT EXISTS (
          SELECT 1 FROM Sales.SalesOrderDetail AS d WHERE d.ProductID = p.ProductID
      );
      ```
  - tipo: pratico
    enunciado: |
      Monte uma lista com o nome do produto, o nome da subcategoria e o nome da **categoria**. Inclua os produtos sem classificação e mostre o texto `Sem categoria` para eles.

      Você vai precisar de três tabelas: `Production.Product`, `Production.ProductSubcategory` e `Production.ProductCategory`.
    solucao: |
      ```sql
      SELECT
          p.Name                               AS Produto,
          s.Name                               AS Subcategoria,
          COALESCE(c.Name, N'Sem categoria')   AS Categoria
      FROM Production.Product AS p
      LEFT JOIN Production.ProductSubcategory AS s
          ON s.ProductSubcategoryID = p.ProductSubcategoryID
      LEFT JOIN Production.ProductCategory AS c
          ON c.ProductCategoryID = s.ProductCategoryID
      ORDER BY Categoria, Subcategoria, Produto;
      ```

      Os dois JOINs precisam ser LEFT. Se o segundo fosse INNER, os produtos sem subcategoria seriam descartados nele: a coluna `s.ProductCategoryID` está nula, e nulo não encontra par.

      `COALESCE` devolve o primeiro valor que não é nulo da lista.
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

No SSMS, abra a tabela no Pesquisador de Objetos e expanda **Chaves** para ver as duas. Antes de escrever um JOIN, faça essa busca: a condição quase sempre é "chave estrangeira de uma igual à chave primária da outra".

## INNER JOIN: só quem tem par

```sql
SELECT p.Name AS Produto, s.Name AS Subcategoria
FROM Production.Product AS p
INNER JOIN Production.ProductSubcategory AS s
    ON s.ProductSubcategoryID = p.ProductSubcategoryID
ORDER BY p.Name;
```

Leia assim: para cada produto, procure a subcategoria com o mesmo `ProductSubcategoryID` e junte as duas linhas. Se não encontrar, o produto fica fora do resultado.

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

## Erros comuns

**O total ficou maior que o esperado.** Um pedido tem vários itens. Ao juntar `Sales.SalesOrderHeader` com `Sales.SalesOrderDetail`, o cabeçalho se repete em cada item, e somar `Freight` ou `TotalDue` conta o mesmo valor várias vezes. Para reconhecer, conte as linhas antes e depois do JOIN:

```sql
SELECT COUNT(*) FROM Sales.SalesOrderHeader;

SELECT COUNT(*)
FROM Sales.SalesOrderHeader AS h
INNER JOIN Sales.SalesOrderDetail AS d
    ON d.SalesOrderID = h.SalesOrderID;
```

Se o número cresceu, some apenas colunas do lado "muitos" (como `LineTotal`), ou agregue os itens antes de juntar.

**DISTINCT para esconder repetição.** Se linhas apareceram duplicadas, quase sempre falta uma parte da condição de junção. `DISTINCT` mascara o sintoma e mantém o total errado.

**Juntar pela coluna errada.** Duas colunas com o mesmo nome, como `Name` ou `ModifiedDate`, não são uma relação. Junte por chave.

**Esquecer o ON.** Em um INNER ou LEFT JOIN, o SQL Server acusa erro. Já a forma antiga, com tabelas separadas por vírgula, aceita e devolve todas as combinações possíveis. Não use essa forma.

## O que levar daqui

- A chave estrangeira de uma tabela aponta para a chave primária da outra, e é por elas que se junta.
- `INNER JOIN` devolve só quem tem par. `LEFT JOIN` devolve todos da esquerda.
- `LEFT JOIN` com `IS NULL` encontra o que está faltando.
- Condição sobre a tabela da direita vai no `ON`, se você quer preservar a esquerda.
- Conte as linhas antes e depois de juntar. É o teste mais barato que existe.
