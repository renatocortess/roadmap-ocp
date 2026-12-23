---
titulo: "Medidas e colunas calculadas: quando usar cada uma"
resumo: Diferenciar medida de coluna calculada, criar as medidas de vendas e margem e organizá-las em uma tabela própria.
nivel: intermediario
tipo: aula
duracaoMin: 100
objetivos:
  - Explicar quando uma medida é calculada e quando uma coluna é calculada
  - Escolher entre medida e coluna calculada para uma necessidade concreta
  - Escrever medidas com SUM, SUMX, DISTINCTCOUNT e DIVIDE
  - Organizar as medidas em uma tabela só para elas
videos:
  - youtubeId: "tzkfHVefgWo"
    titulo: "[Power BI] DAX: Medida versus Coluna Calculada"
    canal: "Karine Lago"
    idioma: pt
    duracaoSeg: 675
    descricao: "Compara as duas lado a lado e mostra o efeito do filtro em cada uma. É de 2017 e a tela mudou, mas o conceito é o mesmo."
  - youtubeId: "H5IdBmYvOOA"
    titulo: "[POWER BI] COLUNAS CALCULADAS Vs MEDIDAS  - Qual é melhor? Saiba a MELHOR OPÇÃO"
    canal: "Grupo Ninja"
    idioma: pt
    duracaoSeg: 542
    descricao: "Segunda explicação do mesmo assunto, com outros exemplos. Bom para fixar se a diferença ainda não ficou clara."
referencias:
  - titulo: Opções de cálculo no Power BI Desktop
    url: https://learn.microsoft.com/pt-br/power-bi/transform-model/desktop-calculations-options
    descricao: Compara coluna personalizada, coluna calculada, tabela calculada, medida e cálculo visual.
    tipo: documentacao
  - titulo: Criar medidas para análise de dados
    url: https://learn.microsoft.com/pt-br/power-bi/transform-model/desktop-measures
    descricao: Como criar medidas e organizá-las em uma tabela própria e em pastas.
    tipo: documentacao
  - titulo: Função DIVIDE ou operador de divisão
    url: https://learn.microsoft.com/pt-br/dax/best-practices/dax-divide-function-operator
    descricao: Quando usar cada um e por que devolver em branco costuma ser melhor que zero.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O relatório precisa de um filtro com as faixas de preço \"até 100\", \"100 a 1.000\" e \"acima de 1.000\". O que usar?"
    opcoes:
      - texto: "Uma medida, porque medidas são sempre a melhor escolha."
        explicacao: "Medida não pode ser colocada em uma segmentação de dados. Ela devolve um valor para o contexto, e não uma lista de itens para escolher."
      - texto: "Uma coluna na dimensão `Produto`, criada no Power Query ou em DAX."
        correta: true
        explicacao: "Filtrar e agrupar exige um valor gravado em cada linha. Se puder, crie no Power Query, que comprime melhor e mantém a regra junto da limpeza."
      - texto: "Um cartão para cada faixa, com três medidas diferentes e nenhum filtro na página."
        explicacao: "Mostraria três números, mas ninguém conseguiria filtrar os outros visuais pela faixa."
  - tipo: quiz
    enunciado: "Você criou a coluna calculada `Margem % da linha` em `Vendas` e colocou a **média** dela em um cartão. A medida `[Margem %]` mostra outro valor. Qual está certo para \"margem da empresa\"?"
    opcoes:
      - texto: "A média da coluna, porque considera cada venda individualmente."
        explicacao: "Ela dá o mesmo peso a uma venda de 5 e a uma de 5.000. A margem da empresa depende do dinheiro, e não do número de linhas."
      - texto: "Os dois, porque a diferença é só de arredondamento."
        explicacao: "São contas diferentes: média de percentuais e percentual do total. A distância pode ser grande."
      - texto: "A medida, que divide a margem total pela venda total."
        correta: true
        explicacao: "Percentual se calcula sobre os totais: primeiro soma, depois divide. A medida faz isso em qualquer recorte."
  - tipo: quiz
    enunciado: "Em uma tabela por categoria, `[Pedidos]` mostra 18.368, 2.650, 9.877 e 19.524. A soma dá 50.419, mas o total mostra 31.465. O que aconteceu?"
    opcoes:
      - texto: "Um mesmo pedido pode ter itens de várias categorias."
        correta: true
        explicacao: "Ele conta uma vez em cada categoria e uma vez só no total. O total de uma medida é recalculado, e não somado a partir das linhas."
      - texto: "Há pedidos sem categoria que foram retirados do total."
        explicacao: "Pedidos a menos no total não explicariam uma soma maior nas linhas. E nenhum produto vendido está sem categoria."
      - texto: "`DISTINCTCOUNT` devolve um valor aproximado em tabelas grandes."
        explicacao: "A contagem é exata. Confira com `COUNT(DISTINCT SalesOrderID)` no banco."
  - tipo: pratico
    enunciado: |
      Crie a tabela `Medidas` com `[Total vendas]`, `[Total custo]`, `[Margem]`, `[Margem %]`, `[Pedidos]` e uma medida sua, `[Ticket médio]`, com o valor médio por pedido.

      Está pronto quando uma tabela por `Produto[Categoria]` mostrar margem de aproximadamente 8,39% para `Bikes` e 50,03% para `Accessories`, e o total mostrar 8,53%.
    solucao: |
      As cinco primeiras estão no texto. A sexta reaproveita duas delas:

      ```dax
      Ticket médio = DIVIDE([Total vendas], [Pedidos])
      ```

      Valores esperados:

      | Categoria | Total vendas | Margem % | Pedidos |
      |---|---|---|---|
      | Bikes | 94.651.172,70 | 8,39% | 18.368 |
      | Components | 11.802.593,29 | 4,15% | 2.650 |
      | Clothing | 2.120.542,52 | 14,57% | 9.877 |
      | Accessories | 1.272.072,88 | 50,03% | 19.524 |
      | Total | 109.846.381,40 | 8,53% | 31.465 |

      O ticket médio geral fica perto de 3.491,07.

      Se a margem vier 100%, o custo está em branco: confira o relacionamento entre `Produto` e `Vendas`. Se o custo for igual em todas as categorias, também.
---

O gerente quer ver a margem percentual por categoria, por mês e no total. Você cria uma coluna com a margem de cada venda, arrasta para o gráfico, e os números não batem com os do financeiro. A conta de cada linha está certa. O erro foi calcular na hora errada.

## Uma é gravada, a outra é calculada na hora

O Power BI usa a linguagem **DAX** para cálculos no modelo. Com ela você cria dois objetos que parecem iguais e se comportam de formas opostas:

| | Coluna calculada | Medida |
|---|---|---|
| Quando calcula | Na atualização dos dados | Quando o visual é desenhado |
| Onde fica o resultado | Gravado em cada linha, ocupa memória | Não é gravado |
| O que enxerga | A linha atual | Os filtros do momento |
| Serve em filtro, eixo e legenda | Sim | Não |
| Muda com a seleção do usuário | Não | Sim |

A pergunta que decide: **o resultado precisa mudar quando alguém clica em um filtro?** Se sim, é medida. Se você precisa agrupar ou filtrar por ele, é coluna.

Na dúvida, medida. E se for mesmo uma coluna, tente criá-la antes, no Power Query ou no banco: ela fica mais compacta do que uma coluna calculada em DAX, e a regra fica junto das outras limpezas.

## Criar as medidas de vendas

Clique em **Nova medida** e escreva uma por vez:

```dax
Total vendas = SUM(Vendas[ValorVenda])
```

```dax
Pedidos = DISTINCTCOUNT(Vendas[PedidoID])
```

Por que não contar linhas? Porque o grão é o item. Um pedido com 12 itens contaria 12 vezes. `DISTINCTCOUNT` conta cada pedido uma vez.

O custo está em outra tabela, então é preciso calcular linha a linha:

```dax
Total custo =
SUMX(
    Vendas,
    Vendas[Quantidade] * RELATED(Produto[CustoPadrao])
)
```

`SUMX` percorre `Vendas`, faz a conta em cada linha e soma no fim. `RELATED` busca, pelo relacionamento, o custo do produto daquela linha. As funções terminadas em X (`SUMX`, `AVERAGEX`) trabalham assim, e por isso você não precisa de uma coluna calculada como apoio.

Agora combine o que já existe:

```dax
Margem = [Total vendas] - [Total custo]
```

```dax
Margem % = DIVIDE([Margem], [Total vendas])
```

Medidas podem usar outras medidas. Se a regra de venda mudar, você corrige em um lugar. Defina o formato em **Ferramentas de medida**: moeda para valores, percentual para `Margem %`.

Uma simplificação que você precisa declarar no relatório: usamos o custo **atual** do produto. O AdventureWorks guarda o histórico em `Production.ProductCostHistory`, e uma margem contábil exigiria o custo da época de cada venda.

## DIVIDE no lugar da barra

Com a barra, dividir por zero ou por um valor vazio pode mostrar "Infinito" no relatório. Acontece muito no crescimento: o mês atual tem venda, e o anterior não tem nenhuma. `DIVIDE` devolve em branco nesses casos.

Resista a pedir zero como terceiro argumento. "Margem de 0%" é uma informação, e "não houve venda" é outra. Além disso, visuais escondem linhas em branco e mostram linhas com zero.

Quando o denominador é um número fixo, como `/ 1000`, use a barra mesmo.

## Percentual não se soma nem se tira média

As margens por categoria são 8,39%, 4,15%, 14,57% e 50,03%. A média desses números é 19,28%. A margem real da empresa é 8,53%, porque bicicletas são 86% da receita.

A medida acerta porque refaz a conta em cada recorte: soma vendas, soma custos e só então divide. Na linha do total, ela calcula para o total. É o mesmo motivo pelo qual a soma das linhas pode ser diferente do total, e isso não é defeito.

## Uma tabela só para medidas

Medidas podem morar em qualquer tabela, e logo ficam espalhadas. Reúna:

1. **Página Inicial > Inserir dados**. Deixe uma coluna vazia, chame a tabela de `Medidas` e carregue.
2. Selecione cada medida e, em **Ferramentas de medida**, mude a **Tabela inicial** para `Medidas`.
3. Oculte a coluna que veio com a tabela. Oculte a coluna, e não a tabela.
4. Recolha e abra o painel **Dados**. A tabela sobe para o topo da lista.

Mover não quebra nada: medidas são chamadas só pelo nome, como `[Total vendas]`. Colunas levam a tabela na frente, como `Vendas[ValorVenda]`. Siga essa convenção e qualquer pessoa saberá, só de ler, qual é qual.

## Erros comuns

**"Não é possível determinar um valor único para a coluna".** Você usou uma coluna solta em uma medida, como `Margem = Vendas[ValorVenda] - 10`. A medida enxerga muitas linhas e não sabe qual escolher. Use uma agregação, como `SUM`.

**Arrastar o campo numérico direto para o visual.** Funciona, com uma soma automática que ninguém nomeou nem formatou. Crie a medida explícita: ela pode ser reaproveitada em outras contas.

**Coluna calculada no fato para tudo.** Cada uma grava 121 mil valores aqui, e milhões em um caso real. Prefira `SUMX`.

**Formatar com `FORMAT` dentro da medida.** O resultado vira texto e deixa de ordenar e somar. Use o formato da medida.

## O que levar daqui

- Coluna calculada é gravada na atualização. Medida é calculada conforme os filtros do momento.
- Precisa filtrar ou agrupar por ela? Coluna. O resto é medida.
- Some primeiro e divida depois. Média de percentuais engana.
- `DIVIDE` protege contra zero e devolve em branco.
- O total de uma medida é recalculado, e pode ser diferente da soma das linhas.
