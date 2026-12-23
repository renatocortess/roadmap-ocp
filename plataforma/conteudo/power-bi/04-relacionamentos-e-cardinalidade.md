---
titulo: "Relacionamentos: cardinalidade, direção do filtro e relações inativas"
resumo: Ligar fatos e dimensões, entender por onde o filtro passa e usar uma segunda data com relacionamento inativo.
nivel: intermediario
tipo: aula
duracaoMin: 105
objetivos:
  - Criar relacionamentos de um para muitos entre dimensões e fato
  - Prever por onde um filtro passa em um modelo estrela
  - Justificar quando evitar o filtro nas duas direções
  - Usar um relacionamento inativo com USERELATIONSHIP
videos:
  - youtubeId: "LRhc-zTkCLY"
    titulo: "Relacionamentos no Power BI em 15 minutos"
    canal: "Hashtag Treinamentos"
    idioma: pt
    duracaoSeg: 1002
    descricao: "Explica chave primária, chave estrangeira, fato e dimensão e cria os relacionamentos na tela. Comece por ele."
  - youtubeId: "CFt_ZH8f_Rk"
    titulo: "💔 Relacionamentos Bidirecionais Não são Amorosos no Power BI"
    canal: "Xperiun | Data Analytics"
    idioma: pt
    duracaoSeg: 1604
    descricao: "Mostra o que dá errado ao usar a direção de filtro nos dois sentidos. Assista depois de ler a seção sobre direção."
referencias:
  - titulo: Relações de modelo no Power BI Desktop
    url: https://learn.microsoft.com/pt-br/power-bi/transform-model/desktop-relationships-understand
    descricao: Cardinalidade, direção de filtro, relações ativas e o que acontece com chaves sem par.
    tipo: documentacao
  - titulo: Criar e gerenciar relações
    url: https://learn.microsoft.com/pt-br/power-bi/transform-model/desktop-create-and-manage-relationships
    descricao: Passo a passo na tela, inclusive a mensagem de valores exclusivos.
    tipo: documentacao
  - titulo: Relações ativas e inativas
    url: https://learn.microsoft.com/pt-br/power-bi/guidance/relationships-active-inactive
    descricao: Quando usar relação inativa e quando duplicar a dimensão de datas.
    tipo: documentacao
  - titulo: Função USERELATIONSHIP
    url: https://learn.microsoft.com/pt-br/dax/userelationship-function-dax
    descricao: Sintaxe e restrições, inclusive com segurança em nível de linha.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "No modelo estrela, `Produto` e `Territorio` têm relacionamento de um para muitos com `Vendas`, em direção única. Você seleciona a categoria `Bikes`. O que é filtrado?"
    opcoes:
      - texto: "Só `Vendas`, que passa a mostrar apenas itens de bicicletas."
        correta: true
        explicacao: "O filtro sai do lado \"um\" (`Produto`) e chega ao lado \"muitos\" (`Vendas`). Em direção única, ele não sobe de `Vendas` para `Territorio`."
      - texto: "`Vendas` e também `Territorio`, que fica só com os territórios em que houve venda de bicicletas."
        explicacao: "Para chegar a `Territorio`, o filtro teria que ir do lado \"muitos\" para o \"um\". Isso só acontece com a direção definida como ambas."
      - texto: "Nada, porque o filtro precisa ser aplicado em `Vendas`."
        explicacao: "Filtrar pela dimensão é a forma normal de usar o modelo. O relacionamento leva o filtro até o fato."
  - tipo: quiz
    enunciado: "Um gráfico de vendas por categoria mostra o mesmo valor, 109,8 milhões, em todas as barras. Qual é a causa mais provável?"
    opcoes:
      - texto: "As categorias venderam a mesma coisa."
        explicacao: "E cada uma teria vendido exatamente o total da empresa. Valor idêntico em todas as linhas é sinal de filtro que não chegou."
      - texto: "O visual está em modo de contagem, e não de soma."
        explicacao: "Uma contagem por categoria também variaria, se o filtro estivesse chegando ao fato."
      - texto: "Falta o relacionamento entre `Produto` e `Vendas`."
        correta: true
        explicacao: "Sem ligação, a categoria não filtra o fato, e cada barra soma a tabela inteira. Abra a exibição de modelo e confira a linha entre as duas."
  - tipo: quiz
    enunciado: "`Vendas` tem `DataPedido` e `DataEnvio`, as duas ligadas a `Calendario[Data]`. Por que uma das linhas aparece tracejada?"
    opcoes:
      - texto: "Porque as datas de envio não existem no calendário, e o Power BI sinaliza a falha."
        explicacao: "Datas sem par gerariam um item em branco, e não uma linha tracejada."
      - texto: "Porque só um caminho entre duas tabelas pode estar ativo."
        correta: true
        explicacao: "Com dois caminhos ativos, o Power BI não saberia por qual filtrar. O inativo fica disponível para uso em medidas com `USERELATIONSHIP`."
      - texto: "Porque o relacionamento é de muitos para muitos."
        explicacao: "A cardinalidade aparece como `1` e `*` nas pontas. O tracejado indica se está ativo."
      - texto: "Porque a coluna foi ocultada no modelo."
        explicacao: "Ocultar coluna não muda o relacionamento nem o desenho da linha."
  - tipo: pratico
    enunciado: |
      Complete os relacionamentos da estrela e crie a medida `Vendas por envio`, que soma as vendas pela data de envio. Monte uma tabela com `Calendario[Ano]`, a soma de `ValorVenda` e a sua medida.

      Está pronto quando os totais por ano forem diferentes entre as duas colunas, mas o total geral for igual: 109.846.381,40.
    solucao: |
      Relacionamentos, todos de um para muitos e em direção única:

      | Lado um | Lado muitos | Estado |
      |---|---|---|
      | `Produto[ProdutoID]` | `Vendas[ProdutoID]` | ativo |
      | `Territorio[TerritorioID]` | `Vendas[TerritorioID]` | ativo |
      | `Cliente[ClienteID]` | `Vendas[ClienteID]` | ativo |
      | `Calendario[Data]` | `Vendas[DataPedido]` | ativo |
      | `Calendario[Data]` | `Vendas[DataEnvio]` | inativo |

      ```dax
      Vendas por envio =
      CALCULATE(
          SUM(Vendas[ValorVenda]),
          USERELATIONSHIP(Vendas[DataEnvio], Calendario[Data])
      )
      ```

      Os anos diferem porque o envio acontece cerca de uma semana depois do pedido: o que foi pedido no fim de dezembro conta no ano seguinte. O total é igual porque nenhuma venda se perdeu, só mudou de ano.

      Confira no banco:

      ```sql
      SELECT YEAR(h.ShipDate) AS AnoEnvio, SUM(d.LineTotal) AS Vendas
      FROM Sales.SalesOrderHeader AS h
      INNER JOIN Sales.SalesOrderDetail AS d ON d.SalesOrderID = h.SalesOrderID
      GROUP BY YEAR(h.ShipDate)
      ORDER BY AnoEnvio;
      ```

      Se aparecer uma linha com ano em branco, há datas de envio fora do calendário. Confira se o fim do calendário usa `MAX(Vendas[DataEnvio])`.
---

Você coloca a categoria e o valor vendido em um gráfico, e todas as barras têm o mesmo tamanho. Os dados estão certos. O que falta é dizer ao Power BI como a tabela de produtos se liga à de vendas. Esse vínculo é o **relacionamento**, e é por ele que os filtros andam.

## Um para muitos: a ligação normal de uma estrela

**Cardinalidade** diz quantas linhas de cada lado podem ter o mesmo valor de chave. Entre dimensão e fato, ela é de **um para muitos**: cada produto aparece uma vez em `Produto` e muitas vezes em `Vendas`. Na exibição de modelo, o lado único mostra `1` e o outro mostra `*`.

| Cardinalidade | Quando aparece |
|---|---|
| Um para muitos (`1:*`) | Dimensão e fato. É a que você quer |
| Um para um (`1:1`) | Rara. Em geral, as duas tabelas deveriam ser uma |
| Muitos para muitos (`*:*`) | Chave repetida nos dois lados. Desconfie antes de aceitar |

O nome não é detalhe: no Power BI, quem é dimensão e quem é fato sai justamente do lado do relacionamento em que a tabela está.

## Criar os relacionamentos

Ao carregar tabelas, o Power BI tenta adivinhar ligações pelo nome das colunas. Às vezes acerta, às vezes liga o que não devia. Confira sempre:

1. Abra a exibição **Modelo**.
2. Arraste `Produto[ProdutoID]` até `Vendas[ProdutoID]`. Se a linha já existe, dê dois cliques nela.
3. Confira na janela: cardinalidade de um para muitos, direção de filtro **Única**, relação ativa.
4. Repita com `Territorio` e `Cliente`.

Se aparecer "uma das colunas deve ter valores exclusivos", a dimensão tem chave repetida. Volte ao Power Query e descubra por quê, antes de remover duplicatas às cegas.

## O filtro desce da dimensão para o fato

A seta no meio da linha mostra a direção. Selecionar `Bikes` filtra `Produto`, o relacionamento leva a seleção para `Vendas`, e a soma considera só aqueles itens.

O filtro vai do lado `1` para o lado `*`. Escolher bicicletas não reduz a lista de territórios.

Existe a opção **Ambas**, em que o filtro também sobe. Ela parece resolver problemas e costuma criar outros: consultas mais lentas e, com vários fatos, mais de um caminho possível entre duas tabelas, o que torna o resultado ambíguo. Deixe em Única e só mude com um motivo que você saiba explicar.

## Duas datas e um só calendário

`Vendas` tem a data do pedido e a do envio. Para testar, crie um calendário mínimo em **Modelagem > Nova tabela**:

```dax
Calendario =
SELECTCOLUMNS(
    CALENDAR(
        DATE(YEAR(MIN(Vendas[DataPedido])), 1, 1),
        DATE(YEAR(MAX(Vendas[DataEnvio])), 12, 31)
    ),
    "Data", [Date],
    "Ano", YEAR([Date])
)
```

`CALENDAR` gera uma linha por dia entre duas datas. As datas saem dos próprios dados, então o calendário cresce sozinho a cada atualização.

Agora ligue `Calendario[Data]` a `Vendas[DataPedido]` e depois a `Vendas[DataEnvio]`. A primeira linha fica contínua, a segunda fica **tracejada**. Só pode haver um caminho ativo entre duas tabelas, e o segundo nasce **inativo**.

Uma relação inativa não faz nada sozinha. Você a liga dentro de um cálculo:

```dax
Vendas por envio =
CALCULATE(
    SUM(Vendas[ValorVenda]),
    USERELATIONSHIP(Vendas[DataEnvio], Calendario[Data])
)
```

`CALCULATE` é assunto da aula 6. Por ora, leia assim: some as vendas usando a ligação pela data de envio, só nesta conta.

Se o relatório precisa filtrar pelas duas datas ao mesmo tempo ("pedidos de maio enviados em junho"), a saída é outra: duas tabelas de data, uma para cada papel, ambas com relação ativa.

## Chave sem par vira linha em branco

E se `Vendas` tiver um `ProdutoID` que não existe em `Produto`? O Power BI não descarta a venda. Ele cria uma linha em branco na dimensão e soma tudo ali. Se um gráfico mostra a categoria "(Em branco)", não a esconda com um filtro: falta cadastro na dimensão, ou alguma etapa do Power Query removeu linhas demais.

## Erros comuns

**Data com hora de um lado e só data do outro.** `31/05/2025 14:30` não é igual a `31/05/2025`. O relacionamento é criado, e quase nada encontra par. Transforme em data no Power Query, como fizemos em `Vendas`.

**Tipos diferentes na chave.** Texto `"10"` e número `10` não combinam. As duas colunas precisam ter o mesmo tipo.

**Usar o campo do fato no filtro.** Se o relatório filtra por `Vendas[ProdutoID]`, a seleção não alcança outros fatos. Filtre sempre pela dimensão. Para evitar engano, oculte as chaves do fato: botão direito, **Ocultar na exibição de relatório**.

**Aceitar muitos para muitos porque o aviso sumiu.** Quase sempre indica dimensão com chave repetida, e os totais podem não fechar.

## O que levar daqui

- Dimensão no lado um, fato no lado muitos, direção única.
- O filtro desce da dimensão para o fato. Valor igual em todas as linhas indica que ele não chegou.
- Só um caminho entre duas tabelas fica ativo. O outro é usado com `USERELATIONSHIP`.
- "(Em branco)" em um gráfico é aviso de cadastro faltando.
- Confira o que a detecção automática criou.
