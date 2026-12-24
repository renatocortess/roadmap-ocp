---
titulo: "Modelo estrela: fatos no centro, dimensões em volta"
resumo: Separar fatos de dimensões, definir o que é uma linha da tabela fato e entender por que a tabela única infla os totais.
nivel: basico
tipo: aula
duracaoMin: 60
objetivos:
  - Classificar uma tabela como fato ou dimensão
  - Definir o grão de uma tabela fato em uma frase
  - Prever o total errado que uma tabela única produz
  - Explicar por que produto, subcategoria e categoria viram uma dimensão só
videos:
  - youtubeId: "uAxEtj2uobk"
    titulo: "[Power BI] - Criando tabelas FATO e DIMENSÃO no Power BI (Star Schema)"
    canal: "Inova BI"
    idioma: pt
    duracaoSeg: 1324
    descricao: "Constrói tabelas fato e dimensão no Power BI e liga as duas em um modelo estrela. É de 2020 e a tela mudou um pouco, mas o raciocínio é o mesmo desta aula. Acompanhe a decisão de cada coluna, e não os cliques."
referencias:
  - titulo: Entender o esquema em estrela e a importância para o Power BI
    url: https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema
    descricao: O texto de referência sobre fatos, dimensões, grão e casos especiais.
    tipo: documentacao
  - titulo: Técnicas de redução de dados para modelos de importação
    url: https://learn.microsoft.com/pt-br/power-bi/guidance/import-modeling-data-reduction
    descricao: Por que tirar colunas e linhas que ninguém usa deixa o modelo menor e mais rápido.
    tipo: documentacao
  - titulo: Estruturar um modelo semântico no Power BI (Microsoft Learn)
    url: https://learn.microsoft.com/pt-br/training/modules/design-model-power-bi/
    descricao: Leia as unidades sobre tabelas, dimensões e granularidade e responda ao "Verifique o seu conhecimento". O texto está em português de Portugal. Pule a unidade de exercício, que pede o Desktop.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Qual destas tabelas é uma **dimensão** em um modelo de vendas?"
    opcoes:
      - texto: "Uma linha por item vendido, com quantidade, desconto e valor."
        explicacao: "Isso é um acontecimento que se mede, e cresce a cada venda."
      - texto: "Uma linha por território, com nome, país e grupo."
        correta: true
        explicacao: "Ela descreve algo e tem uma linha por item descrito. Serve para filtrar e agrupar as vendas."
      - texto: "Uma linha por devolução, com data, produto e quantidade."
        explicacao: "Devolução também é um acontecimento, com data e quantidade."
      - texto: "Uma linha por visita ao site, com hora e duração."
        explicacao: "Cada visita acontece uma vez e tem um número para medir. Procure a tabela que descreve alguma coisa."
  - tipo: quiz
    enunciado: |
      Alguém juntou pedidos e itens em uma tabela só:

      | Pedido | Item | ValorItem | SubTotalDoPedido |
      |---|---|---|---|
      | 201 | Mesa | 300 | 500 |
      | 201 | Cadeira | 200 | 500 |
      | 202 | Luminária | 100 | 100 |

      A empresa vendeu 600. Quanto dá a soma de `SubTotalDoPedido`?
    opcoes:
      - texto: "600, porque o Power BI conta cada pedido uma vez."
        explicacao: "A soma percorre todas as linhas. O Power BI não sabe que aquele valor pertence ao pedido."
      - texto: "500, porque só o maior valor é considerado."
        explicacao: "Uma soma não escolhe o maior. Percorra as três linhas da coluna."
      - texto: "Nenhum valor: a coluna dá erro, por ser de outro grão."
        explicacao: "Não há erro nenhum, e esse é o perigo. O número aparece."
      - texto: "1.100, porque o pedido 201 entra duas vezes."
        correta: true
        explicacao: "São 500 + 500 + 100. O valor do pedido se repete em cada item. A coluna certa para somar é `ValorItem`, que está no grão da tabela."
  - tipo: quiz
    enunciado: "Uma tabela fato de solicitações tem o grão \"uma linha por solicitação\". Qual coluna **não** cabe nela?"
    opcoes:
      - texto: "A quantidade de solicitações que a área fez no ano."
        correta: true
        explicacao: "Esse número é da área no ano, e não de uma solicitação. Ele se repetiria em todas as linhas da área, e somá-lo daria um total sem sentido."
      - texto: "A data em que a solicitação foi criada."
        explicacao: "Cada solicitação tem uma data de criação, então a coluna está no grão."
      - texto: "A chave da área que pediu."
        explicacao: "Cada solicitação é de uma área. A chave é o que liga o fato à dimensão."
      - texto: "O valor estimado da compra."
        explicacao: "É um número que pertence àquela solicitação. Pode ser somado sem repetição."
  - tipo: quiz
    enunciado: "No banco, produto, subcategoria e categoria são três tabelas. O que o esquema estrela recomenda no modelo do Power BI?"
    opcoes:
      - texto: "Manter as três ligadas em sequência, como estão no banco."
        explicacao: "Isso é um floco de neve. Funciona, mas o filtro atravessa mais relacionamentos, e os campos ficam espalhados."
      - texto: "Copiar o nome da categoria para cada linha de venda."
        explicacao: "O texto se repetiria em cada item vendido, e o modelo voltaria na direção da tabela única."
      - texto: "Juntar as três em uma dimensão `Produto`."
        correta: true
        explicacao: "Uma dimensão só tem menos relacionamentos para o filtro atravessar e deixa os três níveis na mesma lista de campos."
  - tipo: quiz
    enunciado: "O gerente pergunta quais produtos **não** venderam nada no mês. Por que uma tabela única de vendas não responde?"
    opcoes:
      - texto: "Porque ela só tem linhas do que foi vendido."
        correta: true
        explicacao: "O produto que não vendeu não gerou linha e, portanto, não existe ali. Ele só aparece em uma dimensão com o cadastro completo."
      - texto: "Porque ela não guarda a data de cada venda."
        explicacao: "Ela pode ter a data. O problema continua mesmo com todas as colunas do pedido."
      - texto: "Porque uma tabela única não aceita filtros por produto."
        explicacao: "Aceita: basta existir a coluna. O que falta são linhas, e não um filtro."
  - tipo: quiz
    enunciado: "A dimensão `Produto` foi montada com uma junção **interna** entre produto e subcategoria. No relatório, parte das vendas caiu em \"(Em branco)\". Qual é a causa mais provável?"
    opcoes:
      - texto: "Os produtos sem subcategoria ficaram fora da dimensão."
        correta: true
        explicacao: "A junção interna descarta quem não tem par. As vendas desses produtos ficam sem linha correspondente na dimensão. A junção à esquerda manteria todos."
      - texto: "A subcategoria deveria estar na tabela de vendas."
        explicacao: "O texto no fato não traria de volta um produto que sumiu do cadastro."
      - texto: "Alguns produtos aparecem repetidos na dimensão."
        explicacao: "Repetição impediria o relacionamento de um para muitos. \"(Em branco)\" indica que faltou uma linha, e não que sobrou."
---

A ideia parece ótima: juntar pedido, item, produto e cliente em uma tabela só e montar o relatório inteiro em cima dela. No banco de exemplo AdventureWorks, a primeira soma feita assim mostra um faturamento de 2,6 bilhões, quando a empresa vendeu 110 milhões. Nenhuma mensagem de erro aparece. O modelo de dados é o que separa um relatório confiável de um chute bem desenhado.

## Fato registra, dimensão descreve

- **Tabela fato**: guarda acontecimentos que se medem. Uma venda, uma solicitação, uma leitura de sensor. Tem muitas linhas, números e chaves, e cresce todos os dias.
- **Tabela dimensão**: descreve quem, o quê, onde e quando. Produto, cliente, território, data. Tem uma linha por item e várias colunas de texto.

O teste é a pergunta de negócio: "**valor vendido** por **categoria** e por **mês**". O que se soma vem do fato. O que vem depois do "por" vem das dimensões.

Desenhado, o fato fica no centro e as dimensões em volta, como pontas de uma estrela:

```text
              Calendario
                  |
  Produto ---- Vendas ---- Territorio
```

## A loja que vamos usar

As próximas aulas usam esta loja, pequena o bastante para conferir cada conta de cabeça. O fato `Vendas`:

| ItemID | PedidoID | DataPedido | DataEnvio | ProdutoID | TerritorioID | Quantidade | ValorVenda |
|---|---|---|---|---|---|---|---|
| 1 | 101 | 10/01/2025 | 14/01/2025 | 1 | 1 | 1 | 1.000 |
| 2 | 101 | 10/01/2025 | 14/01/2025 | 3 | 1 | 2 | 100 |
| 3 | 102 | 25/01/2025 | 03/02/2025 | 2 | 2 | 1 | 800 |
| 4 | 103 | 08/02/2025 | 12/02/2025 | 4 | 1 | 2 | 100 |
| 5 | 103 | 08/02/2025 | 12/02/2025 | 3 | 1 | 4 | 200 |
| 6 | 104 | 20/02/2025 | 05/03/2025 | 1 | 3 | 1 | 1.000 |
| 7 | 105 | 12/03/2025 | 15/03/2025 | 2 | 2 | 1 | 800 |

A soma de `ValorVenda` é **4.000**.

A dimensão `Produto`:

| ProdutoID | Produto | Categoria | Cor | CustoPadrao |
|---|---|---|---|---|
| 1 | Bicicleta de trilha | Bicicletas | Preta | 800 |
| 2 | Bicicleta urbana | Bicicletas | Vermelha | 640 |
| 3 | Capacete | Acessórios | Vermelha | 20 |
| 4 | Camiseta | Roupas | Preta | 30 |
| 5 | Garrafa | Acessórios | Azul | 5 |

A dimensão `Territorio`:

| TerritorioID | Territorio | Regiao |
|---|---|---|
| 1 | Santos | Sudeste |
| 2 | Curitiba | Sul |
| 3 | Recife | Nordeste |

Repare que `Vendas` não tem nomes. Ela tem chaves, que apontam para as dimensões, e números. O nome "Bicicleta de trilha" está escrito uma vez, embora tenha sido vendida duas.

## O grão: o que é uma linha?

**Grão** é o que cada linha da tabela fato representa. Ele se define em uma frase, antes de qualquer coluna. Aqui: "uma linha por item de pedido". Por isso o pedido 101 ocupa duas linhas.

O grão decide que colunas podem entrar. Quantidade e valor do item, sim. O frete não: ele é do pedido inteiro e se repetiria em cada item.

O teste de cada coluna é perguntar: "este valor pertence a **uma linha** deste grão?". Se ele pertence a algo maior, como o pedido, a área ou o ano, somar vai contar em dobro.

## O que dá errado com a tabela única

**Os totais inflam.** Suponha que cada item traga também o subtotal do pedido:

| ItemID | PedidoID | ValorVenda | SubTotalDoPedido |
|---|---|---|---|
| 1 | 101 | 1.000 | 1.100 |
| 2 | 101 | 100 | 1.100 |
| 3 | 102 | 800 | 800 |
| 4 | 103 | 100 | 300 |
| 5 | 103 | 200 | 300 |
| 6 | 104 | 1.000 | 1.000 |
| 7 | 105 | 800 | 800 |
| **Soma** | | **4.000** | **5.400** |

Os pedidos 101 e 103 têm dois itens cada, então o subtotal deles entrou duas vezes. O excesso é 1.100 + 300 = 1.400. É o mesmo defeito que leva o AdventureWorks de 110 milhões a 2,6 bilhões.

**O que não vendeu some.** A Garrafa existe no cadastro e não aparece em nenhuma venda. Em uma tabela única, ela não teria linha nenhuma, e a pergunta "o que está parado?" ficaria sem resposta.

**Não há onde ligar um segundo fato.** Quando entrar uma tabela de metas ou de devoluções, ela pode usar as mesmas dimensões. Com a tabela única, seria preciso repetir tudo.

**O peso aumenta.** Em 7 linhas não faz diferença. Em milhões, repetir o nome da categoria em cada venda ocupa memória à toa.

## Várias tabelas do banco, uma dimensão

No banco, o produto costuma apontar para a subcategoria, que aponta para a categoria. No modelo, as três viram uma tabela só. A forma em sequência se chama **floco de neve**. Ela funciona, mas obriga o filtro a atravessar mais ligações e espalha os campos por três lugares.

A união é feita no Power Query, com o mesmo raciocínio do `LEFT JOIN`:

| Junção | Produto sem subcategoria |
|---|---|
| Externa esquerda (`JoinKind.LeftOuter`) | Fica, com a subcategoria nula, que pode virar `Sem classificação` |
| Interna (`JoinKind.Inner`) | Some da dimensão, e as vendas dele ficam sem dono |

## Confusões comuns

**"Tem número, então é fato."** `CustoPadrao` é número e está na dimensão, porque descreve o produto. Somar os custos do cadastro não responde a nenhuma pergunta. O que define o fato é registrar um acontecimento.

**"Ponho uma linha de total por pedido, para facilitar."** Linhas de item e linhas de total na mesma tabela fazem qualquer soma contar duas vezes. Um fato, um grão.

**"A dimensão pode ter o produto repetido, um por preço."** A chave precisa ser única na dimensão. Se `ProdutoID` aparece duas vezes, a ligação da próxima aula deixa de ser de um para muitos.

**"Trago todas as colunas, por garantia."** Cada coluna pesa e polui a lista de campos. Acrescentar depois é fácil.

## O que levar daqui

- Fato registra acontecimentos e guarda números. Dimensão descreve e serve para filtrar e agrupar.
- O grão se escreve em uma frase, e só entram colunas que pertencem a ele.
- A tabela única repete valores e infla somas sem avisar.
- Produto, subcategoria e categoria viram uma dimensão só, com junção à esquerda.
