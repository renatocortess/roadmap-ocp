---
titulo: "Modelo estrela: fatos no centro, dimensões em volta"
resumo: Separar fatos de dimensões, evitar a tabela única e montar a estrela de vendas a partir do AdventureWorks.
nivel: basico
tipo: aula
duracaoMin: 130
objetivos:
  - Classificar uma tabela como fato ou dimensão
  - Definir o grão de uma tabela fato em uma frase
  - Explicar por que a tabela única produz totais errados
  - Montar a estrela de vendas do AdventureWorks no Power Query
videos:
  - youtubeId: "uAxEtj2uobk"
    titulo: "[Power BI] - Criando tabelas FATO e DIMENSÃO no Power BI (Star Schema)"
    canal: "Inova BI"
    idioma: pt
    duracaoSeg: 1324
    descricao: "Constrói tabelas fato e dimensão no Power BI e liga as duas em um modelo estrela. É de 2020 e a tela mudou um pouco, mas o raciocínio é o mesmo desta aula."
referencias:
  - titulo: Entender o esquema em estrela e a importância para o Power BI
    url: https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema
    descricao: O texto de referência sobre fatos, dimensões, grão e casos especiais.
    tipo: documentacao
  - titulo: Técnicas de redução de dados para modelos de importação
    url: https://learn.microsoft.com/pt-br/power-bi/guidance/import-modeling-data-reduction
    descricao: Como manter o modelo pequeno, tirando colunas e linhas que ninguém usa.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Qual destas tabelas é uma **dimensão** no modelo de vendas?"
    opcoes:
      - texto: "Uma linha por item vendido, com quantidade, preço unitário, desconto e valor"
        explicacao: "Isso é um acontecimento que se mede. É a tabela fato."
      - texto: "Uma linha por território, com nome, país e grupo"
        correta: true
        explicacao: "Ela descreve algo e tem uma linha por item descrito. Serve para filtrar e agrupar as vendas."
      - texto: "Uma linha por devolução, com data, produto e quantidade devolvida"
        explicacao: "Devolução também é acontecimento, com data e quantidade. Seria uma segunda tabela fato."
  - tipo: quiz
    enunciado: "Você juntou pedidos e itens em uma tabela só. O pedido 43659 tem 12 itens, e a coluna `SubTotal` do pedido aparece nas 12 linhas. O que acontece ao somar `SubTotal`?"
    opcoes:
      - texto: "O Power BI percebe a repetição e conta uma vez só."
        explicacao: "A soma percorre todas as linhas. O Power BI não sabe que aquele valor pertence ao pedido."
      - texto: "A soma dá erro, porque o valor não pertence ao grão da tabela."
        explicacao: "Não há erro nenhum, e esse é o perigo. O número aparece, errado."
      - texto: "O valor do pedido entra 12 vezes no total."
        correta: true
        explicacao: "O grão da tabela é o item, mas a coluna é do pedido. Some uma coluna do mesmo grão, como `LineTotal`."
  - tipo: quiz
    enunciado: "`Product`, `ProductSubcategory` e `ProductCategory` são três tabelas no banco. No modelo do Power BI, o que a recomendação do esquema estrela sugere?"
    opcoes:
      - texto: "Juntar as três em uma dimensão `Produto`."
        correta: true
        explicacao: "Uma dimensão só tem menos relacionamentos para o filtro atravessar e deixa categoria, subcategoria e produto na mesma lista de campos."
      - texto: "Manter as três separadas e ligadas em sequência, exatamente como estão no banco."
        explicacao: "Isso é um floco de neve. Funciona, mas cria mais tabelas, mais relacionamentos e impede uma hierarquia única."
      - texto: "Copiar categoria e subcategoria para dentro da tabela de vendas."
        explicacao: "O texto se repetiria em cada item vendido, e o modelo voltaria a ser uma tabela única."
  - tipo: pratico
    enunciado: |
      Monte as consultas `Vendas`, `Produto`, `Territorio` e `Cliente` descritas nesta aula e carregue as quatro.

      Está pronto quando:

      - `Vendas` tiver 121.317 linhas;
      - um cartão com a soma de `ValorVenda` mostrar 109.846.381,40 (aumente as casas decimais na formatação);
      - `Produto` tiver 504 linhas e nenhuma categoria vazia.
    solucao: |
      `Vendas` e `Produto` estão completas no texto. Faltam as duas menores.

      `Territorio`:

      ```m
      let
          Fonte = Sql.Database("localhost", "AdventureWorks2025"),
          Tabela = Fonte{[Schema = "Sales", Item = "SalesTerritory"]}[Data],
          Colunas = Table.SelectColumns(Tabela, {"TerritoryID", "Name", "CountryRegionCode", "Group"}),
          Nomes = Table.RenameColumns(
              Colunas,
              {
                  {"TerritoryID", "TerritorioID"},
                  {"Name", "Territorio"},
                  {"CountryRegionCode", "Pais"},
                  {"Group", "Grupo"}
              }
          )
      in
          Nomes
      ```

      `Cliente`, com uma classificação simples: se há loja ligada ao cadastro, é uma revenda.

      ```m
      let
          Fonte = Sql.Database("localhost", "AdventureWorks2025"),
          Tabela = Fonte{[Schema = "Sales", Item = "Customer"]}[Data],
          Colunas = Table.SelectColumns(Tabela, {"CustomerID", "StoreID"}),
          ComTipo = Table.AddColumn(
              Colunas,
              "TipoCliente",
              each if [StoreID] = null then "Pessoa" else "Loja",
              type text
          ),
          Final = Table.RenameColumns(Table.SelectColumns(ComTipo, {"CustomerID", "TipoCliente"}), {{"CustomerID", "ClienteID"}})
      in
          Final
      ```

      Para conferir os números no banco:

      ```sql
      SELECT COUNT(*) AS Linhas, SUM(LineTotal) AS ValorVenda
      FROM Sales.SalesOrderDetail;
      ```

      Se `Vendas` tem mais de 121.317 linhas, a junção multiplicou itens: confira se você usou `SalesOrderID` dos dois lados. Se tem menos, algum filtro sobrou.
---

A ideia parece ótima: um SELECT gigante com pedido, item, produto e cliente em uma tabela só, e o relatório inteiro em cima dela. Na primeira soma aparece um faturamento de 2,6 bilhões, quando a empresa vendeu 110 milhões. O modelo de dados é o que separa um relatório confiável de um chute bem desenhado.

## Fato registra, dimensão descreve

- **Tabela fato**: guarda acontecimentos que se medem. Uma venda, uma solicitação, uma leitura de sensor. Tem muitas linhas, números e chaves. Cresce todos os dias.
- **Tabela dimensão**: descreve quem, o quê, onde e quando. Produto, cliente, território, data. Tem uma linha por item e muitas colunas de texto.

O teste é a pergunta de negócio: "**valor vendido** por **categoria** e por **mês**". O que você soma vem do fato. O que vem depois do "por" vem das dimensões.

Desenhado, o fato fica no centro e as dimensões em volta, como pontas de uma estrela:

```text
              Calendario
                  |
  Produto ---- Vendas ---- Territorio
                  |
               Cliente
```

## O grão: o que é uma linha?

**Grão** é o que cada linha da tabela fato representa. Defina em uma frase antes de criar qualquer coisa. Aqui: "uma linha por item de pedido".

O grão decide quais colunas podem entrar. Quantidade e valor do item, sim. O frete não: ele é do pedido inteiro, e se repetiria em cada item.

## Por que não uma tabela única

**Totais errados.** `SubTotal` pertence ao pedido. Em uma tabela no grão do item, somar essa coluna dá 2.596.470.456,68, cerca de 24 vezes o valor certo, 109.846.381,40.

**Peso.** O nome da categoria se repetiria em 121 mil linhas. Na dimensão, ele aparece uma vez por produto.

**Mais de um fato.** Quando entrar uma tabela de metas ou de devoluções, as duas compartilham as mesmas dimensões. Com tabela única, não há onde ligar.

**Itens que não venderam.** O AdventureWorks tem 504 produtos e só 266 foram vendidos. Na tabela única, os outros 238 não existem, e a pergunta "o que está parado?" fica sem resposta.

## Montar o fato de vendas

O valor está em `Sales.SalesOrderDetail`, e a data, o cliente e o território estão em `Sales.SalesOrderHeader`. Crie uma consulta em branco, abra o **Editor Avançado** e cole:

```m
let
    Fonte = Sql.Database("localhost", "AdventureWorks2025"),
    Itens = Fonte{[Schema = "Sales", Item = "SalesOrderDetail"]}[Data],
    ItensColunas = Table.SelectColumns(
        Itens,
        {"SalesOrderID", "SalesOrderDetailID", "ProductID", "OrderQty", "UnitPrice", "LineTotal"}
    ),
    Pedidos = Fonte{[Schema = "Sales", Item = "SalesOrderHeader"]}[Data],
    PedidosColunas = Table.SelectColumns(
        Pedidos,
        {"SalesOrderID", "OrderDate", "ShipDate", "CustomerID", "TerritoryID"}
    ),
    // Cada item encontra exatamente um pedido, então a junção não multiplica linhas
    Juntas = Table.NestedJoin(ItensColunas, {"SalesOrderID"}, PedidosColunas, {"SalesOrderID"}, "Pedido", JoinKind.Inner),
    Expandida = Table.ExpandTableColumn(Juntas, "Pedido", {"OrderDate", "ShipDate", "CustomerID", "TerritoryID"}),
    // Só a data: a hora atrapalharia o relacionamento com o calendário
    Tipos = Table.TransformColumnTypes(Expandida, {{"OrderDate", type date}, {"ShipDate", type date}}),
    Nomes = Table.RenameColumns(
        Tipos,
        {
            {"SalesOrderID", "PedidoID"},
            {"SalesOrderDetailID", "ItemID"},
            {"ProductID", "ProdutoID"},
            {"OrderQty", "Quantidade"},
            {"UnitPrice", "PrecoUnitario"},
            {"LineTotal", "ValorVenda"},
            {"OrderDate", "DataPedido"},
            {"ShipDate", "DataEnvio"},
            {"CustomerID", "ClienteID"},
            {"TerritoryID", "TerritorioID"}
        }
    )
in
    Nomes
```

Chame a consulta de `Vendas`. O cliente e o território entram só como chave. Os nomes ficam nas dimensões.

## Montar a dimensão de produto

No banco, o produto aponta para a subcategoria, que aponta para a categoria. No modelo, as três viram uma tabela:

```m
let
    Fonte = Sql.Database("localhost", "AdventureWorks2025"),
    Produtos = Table.SelectColumns(
        Fonte{[Schema = "Production", Item = "Product"]}[Data],
        {"ProductID", "Name", "Color", "StandardCost", "ListPrice", "ProductSubcategoryID"}
    ),
    Subcategorias = Table.SelectColumns(
        Fonte{[Schema = "Production", Item = "ProductSubcategory"]}[Data],
        {"ProductSubcategoryID", "ProductCategoryID", "Name"}
    ),
    Categorias = Table.SelectColumns(
        Fonte{[Schema = "Production", Item = "ProductCategory"]}[Data],
        {"ProductCategoryID", "Name"}
    ),
    // LeftOuter mantém os produtos sem subcategoria
    ComSub = Table.NestedJoin(Produtos, {"ProductSubcategoryID"}, Subcategorias, {"ProductSubcategoryID"}, "S", JoinKind.LeftOuter),
    AbreSub = Table.ExpandTableColumn(ComSub, "S", {"ProductCategoryID", "Name"}, {"ProductCategoryID", "Subcategoria"}),
    ComCat = Table.NestedJoin(AbreSub, {"ProductCategoryID"}, Categorias, {"ProductCategoryID"}, "C", JoinKind.LeftOuter),
    AbreCat = Table.ExpandTableColumn(ComCat, "C", {"Name"}, {"Categoria"}),
    Colunas = Table.SelectColumns(
        AbreCat,
        {"ProductID", "Name", "Subcategoria", "Categoria", "Color", "StandardCost", "ListPrice"}
    ),
    Nomes = Table.RenameColumns(
        Colunas,
        {{"ProductID", "ProdutoID"}, {"Name", "Produto"}, {"Color", "Cor"}, {"StandardCost", "CustoPadrao"}, {"ListPrice", "PrecoLista"}}
    ),
    SemVazios = Table.ReplaceValue(Nomes, null, "Sem classificação", Replacer.ReplaceValue, {"Subcategoria", "Categoria"}),
    CorPreenchida = Table.ReplaceValue(SemVazios, null, "Sem cor", Replacer.ReplaceValue, {"Cor"})
in
    CorPreenchida
```

Repare que é o mesmo raciocínio do `LEFT JOIN`: com junção interna, os 209 produtos sem subcategoria sumiriam. Se você fez a consulta `Produto` da aula anterior, substitua o código dela por este.

`Territorio` e `Cliente` são simples e ficam para o exercício. O calendário começa na próxima aula e fica completo na aula 7.

## Erros comuns

**Colocar números na dimensão e somar.** `PrecoLista` descreve o produto. Somar preços de lista não responde a pergunta nenhuma. Quantidade e valor vendidos vêm do fato.

**Misturar grãos no mesmo fato.** Linhas de item e linhas de total do pedido na mesma tabela fazem qualquer soma contar duas vezes. Um fato, um grão.

**Dimensão com chave repetida.** Se `Produto` tiver o mesmo `ProdutoID` duas vezes, o relacionamento da próxima aula não será de um para muitos. Confira com **Distribuição de colunas**: distintos e exclusivos precisam ser iguais ao total de linhas.

**Trazer coluna "por via das dúvidas".** Cada coluna pesa no arquivo e polui a lista de campos. É fácil acrescentar depois.

## O que levar daqui

- Fato registra acontecimentos e guarda números. Dimensão descreve e serve para filtrar e agrupar.
- Escreva o grão em uma frase antes de montar o fato, e só aceite colunas desse grão.
- Tabela única repete valores e infla somas sem avisar.
- Junte produto, subcategoria e categoria em uma dimensão só.
- Confira linhas e total contra o banco antes de desenhar qualquer gráfico.
