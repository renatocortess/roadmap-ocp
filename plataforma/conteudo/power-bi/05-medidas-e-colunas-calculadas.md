---
titulo: "Medidas e colunas calculadas: quando usar cada uma"
resumo: Diferenciar medida de coluna calculada, ler as medidas de vendas e margem e entender por que o total nem sempre é a soma das linhas.
nivel: intermediario
tipo: aula
duracaoMin: 65
objetivos:
  - Explicar em que momento uma medida e uma coluna calculada são calculadas
  - Escolher entre medida e coluna calculada para uma necessidade concreta
  - Prever o resultado de medidas com SUM, SUMX, DISTINCTCOUNT e DIVIDE
  - Explicar por que o total de uma medida pode diferir da soma das linhas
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
  - titulo: Função DIVIDE ou operador de divisão
    url: https://learn.microsoft.com/pt-br/dax/best-practices/dax-divide-function-operator
    descricao: Quando usar cada um e por que devolver em branco costuma ser melhor que zero.
    tipo: documentacao
  - titulo: Escrever fórmulas DAX para modelos semânticos (Microsoft Learn)
    url: https://learn.microsoft.com/pt-br/training/modules/dax-power-bi-write-formulas/
    descricao: Leitura em português sobre tipos de cálculo, funções e variáveis, com "Teste seus conhecimentos" no fim. Todo no navegador. O login gratuito só registra o resultado.
    tipo: ferramenta
  - titulo: DAX.do
    url: https://dax.do/
    descricao: Editor que roda DAX no navegador, sobre um banco de exemplo de vendas em inglês chamado Contoso. Ele executa consultas, então a medida precisa estar dentro de um EVALUATE. Bom para mudar uma fórmula pronta e ver o que acontece.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "O relatório precisa de um filtro com as faixas de preço \"até 100\", \"100 a 1.000\" e \"acima de 1.000\". O que usar?"
    opcoes:
      - texto: "Uma medida que devolva o nome da faixa."
        explicacao: "Medida não pode ser colocada em um filtro para escolher itens. Ela devolve um valor para o contexto, e não uma lista."
      - texto: "Três medidas, uma para cada faixa."
        explicacao: "Mostrariam três números, mas ninguém conseguiria filtrar os outros visuais pela faixa."
      - texto: "Uma coluna na dimensão `Produto`."
        correta: true
        explicacao: "Filtrar e agrupar exige um valor gravado em cada linha. Se der, a coluna nasce no Power Query ou no banco, junto das outras regras de limpeza."
      - texto: "Uma cor diferente nos gráficos para cada faixa."
        explicacao: "Cor ajuda a enxergar a faixa, mas não dá a ninguém o que escolher em um filtro."
  - tipo: quiz
    enunciado: |
      Veja vendas e custos de duas lojas:

      | Loja | Vendas | Custo | Margem % |
      |---|---|---|---|
      | Centro | 900 | 810 | 10% |
      | Praia | 100 | 50 | 50% |

      Qual é a margem percentual da empresa?
    opcoes:
      - texto: "14%"
        correta: true
        explicacao: "A margem total é 1.000 − 860 = 140, e 140 sobre 1.000 dá 14%. Primeiro se soma, depois se divide."
      - texto: "30%"
        explicacao: "Essa é a média entre 10% e 50%. Ela dá o mesmo peso a uma loja que vende 900 e a outra que vende 100."
      - texto: "60%"
        explicacao: "Percentuais de partes diferentes não se somam. Volte aos valores em dinheiro."
      - texto: "10%"
        explicacao: "Essa é só a margem da loja maior. A outra também pesa no resultado."
  - tipo: quiz
    enunciado: "Na loja, `[Pedidos]` mostra 4 em Bicicletas, 2 em Acessórios e 1 em Roupas. A soma é 7, mas o total mostra 5. O que explica a diferença?"
    opcoes:
      - texto: "Dois pedidos foram cancelados e saíram do total."
        explicacao: "A medida não conhece cancelamento. Ela conta os pedidos que estão em `Vendas`."
      - texto: "O total deveria ser 7, e a medida está com defeito."
        explicacao: "A loja tem cinco pedidos, do 101 ao 105. O total está certo: veja por que as linhas somam mais."
      - texto: "A medida ignora as categorias com menos de dois pedidos."
        explicacao: "Roupas tem um pedido e aparece com 1. Nenhuma categoria foi ignorada."
      - texto: "Há pedidos com itens de mais de uma categoria."
        correta: true
        explicacao: "Os pedidos 101 e 103 têm itens de duas categorias cada. Eles contam uma vez em cada linha e uma vez só no total, que é recalculado."
  - tipo: quiz
    enunciado: |
      A tabela `Itens` tem estas linhas:

      | Produto | Quantidade | PrecoUnitario |
      |---|---|---|
      | Caneta | 10 | 2 |
      | Caderno | 3 | 15 |

      Quanto devolve `SUMX(Itens, Itens[Quantidade] * Itens[PrecoUnitario])`?
    opcoes:
      - texto: "221"
        explicacao: "Isso é (10 + 3) × (2 + 15): soma as colunas primeiro e multiplica depois. O `SUMX` faz na ordem inversa."
      - texto: "65"
        correta: true
        explicacao: "O `SUMX` calcula linha a linha, 10 × 2 = 20 e 3 × 15 = 45, e soma no fim."
      - texto: "45"
        explicacao: "Essa é só a linha do Caderno. A função percorre todas as linhas."
      - texto: "30"
        explicacao: "Isso é a soma de todos os números das duas colunas. A expressão pede uma multiplicação em cada linha."
  - tipo: quiz
    enunciado: "O gerente troca o ano no filtro da página. O que muda?"
    opcoes:
      - texto: "Os valores gravados na coluna calculada `Margem da linha`."
        explicacao: "A coluna foi calculada na última atualização e está gravada. O filtro só escolhe quais linhas aparecem."
      - texto: "O resultado da medida `[Margem %]`."
        correta: true
        explicacao: "A medida é calculada quando o visual é desenhado, com os filtros daquele momento. Outro ano, outra conta."
      - texto: "Os dois, porque ambos são escritos em DAX."
        explicacao: "A linguagem é a mesma, e o momento do cálculo é diferente. É essa a distinção que importa."
      - texto: "Nenhum dos dois, até a próxima atualização dos dados."
        explicacao: "Isso vale para um deles. O outro é refeito a cada interação com a página."
  - tipo: quiz
    enunciado: "A medida `Margem = Vendas[ValorVenda] - 10` dá o erro \"não é possível determinar um valor único para a coluna\". Por quê?"
    opcoes:
      - texto: "A medida enxerga várias linhas, e falta dizer como resumi-las."
        correta: true
        explicacao: "Uma medida trabalha sobre o conjunto filtrado, e não sobre uma linha. Uma agregação, como `SUM(Vendas[ValorVenda])`, resolve."
      - texto: "A coluna tem valores repetidos, e o DAX exige valores únicos."
        explicacao: "Valores repetidos são normais em uma coluna de valor. O problema está em pedir um valor a uma coluna inteira."
      - texto: "Uma medida só pode usar outras medidas, e não colunas."
        explicacao: "Pode usar colunas, desde que dentro de uma função que as resuma."
---

O gerente quer ver a margem percentual por categoria, por mês e no total. Alguém cria uma coluna com a margem de cada venda, coloca a média dela no gráfico, e os números não batem com os do financeiro. A conta de cada linha está certa. O erro foi calcular na hora errada.

## Uma é gravada, a outra é calculada na hora

O Power BI usa a linguagem **DAX** para cálculos no modelo. Com ela se criam dois objetos que parecem iguais e se comportam de formas opostas:

| | Coluna calculada | Medida |
|---|---|---|
| Quando calcula | Na atualização dos dados | Quando o visual é desenhado |
| Onde fica o resultado | Gravado em cada linha, ocupa memória | Não é gravado |
| O que enxerga | A linha atual | O conjunto de linhas que passou pelos filtros |
| Serve em filtro, eixo e legenda | Sim | Não |
| Muda com a seleção de quem lê | Não | Sim |

A pergunta que decide: **o resultado precisa mudar quando alguém mexe em um filtro?** Se sim, é medida. Se é preciso agrupar ou filtrar por ele, é coluna.

Quando for mesmo uma coluna, o melhor lugar para criá-la costuma ser antes, no Power Query ou no banco. Ela fica mais compacta do que uma coluna calculada em DAX, e a regra fica junto das outras limpezas.

## As medidas da loja, uma a uma

As contas usam as sete vendas da aula 3. A mais simples soma uma coluna:

```dax
Total vendas = SUM(Vendas[ValorVenda])
```

Sem filtro, são 1.000 + 100 + 800 + 100 + 200 + 1.000 + 800 = **4.000**.

Para contar pedidos, não dá para contar linhas, porque o grão é o item, e o pedido 101 ocupa duas. `DISTINCTCOUNT` conta cada código uma vez:

```dax
Pedidos = DISTINCTCOUNT(Vendas[PedidoID])
```

São sete linhas e cinco códigos diferentes, de 101 a 105. O resultado é **5**.

O custo unitário está em outra tabela, então a conta precisa ser feita linha a linha:

```dax
Total custo =
SUMX(
    Vendas,
    Vendas[Quantidade] * RELATED(Produto[CustoPadrao])
)
```

`SUMX` percorre `Vendas`, faz a conta em cada linha e soma no fim. `RELATED` busca, pelo relacionamento, o custo do produto daquela linha:

| ItemID | Produto | Quantidade | CustoPadrao | Conta da linha |
|---|---|---|---|---|
| 1 | Bicicleta de trilha | 1 | 800 | 800 |
| 2 | Capacete | 2 | 20 | 40 |
| 3 | Bicicleta urbana | 1 | 640 | 640 |
| 4 | Camiseta | 2 | 30 | 60 |
| 5 | Capacete | 4 | 20 | 80 |
| 6 | Bicicleta de trilha | 1 | 800 | 800 |
| 7 | Bicicleta urbana | 1 | 640 | 640 |
| | | | **Soma** | **3.060** |

As funções terminadas em X (`SUMX`, `AVERAGEX`) trabalham assim. A conta de cada linha existe só durante o cálculo, e por isso não é preciso gravar uma coluna de apoio.

Medidas podem usar outras medidas:

```dax
Margem = [Total vendas] - [Total custo]
```

```dax
Margem % = DIVIDE([Margem], [Total vendas])
```

A margem é 4.000 − 3.060 = **940**, e 940 / 4.000 = **23,5%**. Se a regra de custo mudar, ela é corrigida em um lugar, e as outras acompanham.

Uma convenção ajuda a ler DAX: medidas aparecem só com o nome, como `[Total vendas]`, e colunas levam a tabela na frente, como `Vendas[ValorVenda]`.

## Percentual não se soma nem se tira média

As mesmas medidas, agora por categoria:

| Categoria | Total vendas | Total custo | Margem | Margem % | Pedidos |
|---|---|---|---|---|---|
| Bicicletas | 3.600 | 2.880 | 720 | 20% | 4 |
| Acessórios | 300 | 120 | 180 | 60% | 2 |
| Roupas | 100 | 60 | 40 | 40% | 1 |
| **Total** | **4.000** | **3.060** | **940** | **23,5%** | **5** |

A média de 20%, 60% e 40% é 40%. A margem real é 23,5%, porque as bicicletas são 90% da receita e têm a menor margem. A média trata as três categorias como se tivessem o mesmo tamanho.

A medida acerta porque refaz a conta em cada recorte: soma as vendas, soma os custos e só então divide. Na linha do total, ela calcula **para o total**.

É por isso também que a coluna `Pedidos` não soma: 4 + 2 + 1 = 7, e o total é 5. O pedido 101 tem uma bicicleta e um capacete, e o 103 tem uma camiseta e um capacete. Cada um conta uma vez em duas categorias e uma vez só no total. Isso não é defeito.

## DIVIDE no lugar da barra

Suponha uma tabela de metas em que a categoria Acessórios ficou sem meta cadastrada. Ela vendeu 300, e o relatório quer mostrar o percentual da meta. O denominador está vazio:

| Fórmula | O que aparece em Acessórios |
|---|---|
| `[Total vendas] / [Meta]` | Infinito |
| `DIVIDE([Total vendas], [Meta])` | Em branco |
| `DIVIDE([Total vendas], [Meta], 0)` | 0% |

A terceira forma parece mais arrumada e diz outra coisa. "Atingiu 0% da meta" é uma informação, e "não há meta" é outra. Além disso, os visuais costumam esconder linhas em branco e mostrar linhas com zero.

Quando o denominador é um número fixo, como `/ 1000`, a barra resolve.

## Confusões comuns

**"Arrasto o campo para o gráfico e ele já soma."** Soma, com uma conta automática sem nome nem formato. A medida escrita pode ser reaproveitada em outras e tem uma definição que se lê.

**"Crio uma coluna calculada no fato, é mais fácil de conferir."** Ela grava um valor por linha. São sete na loja e milhões em um caso real. `SUMX` chega ao mesmo total sem gravar.

**"A medida serve para o filtro lateral."** Não serve para escolher itens. Uma medida não tem lista de valores: ela só responde quando recebe um contexto.

**"Uso `FORMAT` na medida para mostrar o símbolo de moeda."** O resultado vira texto e deixa de ordenar e somar como número. O formato é uma propriedade da medida, à parte da fórmula.

## O que levar daqui

- Coluna calculada é gravada na atualização. Medida é calculada conforme os filtros do momento.
- Precisa filtrar ou agrupar por ela? Coluna. O resto é medida.
- `SUMX` calcula linha a linha e soma no fim. `DISTINCTCOUNT` conta cada valor uma vez.
- Some primeiro e divida depois. Média de percentuais engana.
- O total de uma medida é recalculado, e pode ser diferente da soma das linhas.
