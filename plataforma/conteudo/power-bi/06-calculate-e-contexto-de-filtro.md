---
titulo: "CALCULATE e contexto de filtro"
resumo: Entender de onde vêm os filtros de uma medida e mudar esse conjunto com CALCULATE, REMOVEFILTERS e KEEPFILTERS.
nivel: intermediario
tipo: aula
duracaoMin: 110
objetivos:
  - Listar os filtros que atuam em uma célula de um visual
  - Diferenciar contexto de filtro de contexto de linha
  - Escrever medidas com CALCULATE que acrescentam, trocam ou removem filtros
  - Calcular a participação de cada item no total
videos:
  - youtubeId: "tZyx1YULUO8"
    titulo: "Função DAX CALCULATE - A Fórmula mais Importante do Power BI!"
    canal: "Dados de Valor"
    idioma: pt
    duracaoSeg: 698
    descricao: "Aplica filtros com CALCULATE em exemplos simples. Bom para ver a função na tela antes de estudar os casos em que o resultado surpreende."
  - youtubeId: "16quZweaM2Q"
    titulo: "[ POWER BI ] Como Usar e Qual a Principal Diferença Entre CALCULATE ( ) e CALCULATE + FILTER ( )?"
    canal: "Pedro Paulo | Automação & Inteligência Artificial"
    idioma: pt
    duracaoSeg: 731
    descricao: "Compara o filtro direto com o uso de FILTER, inclusive no desempenho. Assista por último, como aprofundamento."
referencias:
  - titulo: Função CALCULATE
    url: https://learn.microsoft.com/pt-br/dax/calculate-function-dax
    descricao: Regras oficiais de como cada argumento acrescenta ou substitui filtros.
    tipo: documentacao
  - titulo: Função REMOVEFILTERS
    url: https://learn.microsoft.com/pt-br/dax/removefilters-function-dax
    descricao: Limpa filtros de colunas ou tabelas dentro do CALCULATE.
    tipo: documentacao
  - titulo: Função KEEPFILTERS
    url: https://learn.microsoft.com/pt-br/dax/keepfilters-function-dax
    descricao: Mantém o filtro existente e cruza com o novo. Traz um exemplo comparando os dois.
    tipo: documentacao
  - titulo: Função ALL
    url: https://learn.microsoft.com/pt-br/dax/all-function-dax
    descricao: Diferença entre ALL sobre tabela, sobre coluna e ALLEXCEPT.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "`Vendas vermelhas = CALCULATE([Total vendas], Produto[Cor] = \"Red\")`. Em uma tabela com `Produto[Cor]` nas linhas, o que aparece na linha `Black`?"
    opcoes:
      - texto: "Em branco, porque uma linha preta não tem vendas vermelhas."
        explicacao: "Seria assim com `KEEPFILTERS`, que cruza os dois filtros. Sem ele, o filtro de cor da linha é trocado."
      - texto: "O total das vendas vermelhas."
        correta: true
        explicacao: "O filtro do CALCULATE atua na mesma coluna da linha, `Produto[Cor]`, e substitui o que estava lá. O valor se repete em todas as linhas."
      - texto: "O total das vendas pretas somado ao das vermelhas."
        explicacao: "Filtros na mesma coluna não se somam. O novo substitui o anterior."
  - tipo: quiz
    enunciado: "Você quer a participação de cada categoria no total, respeitando o ano escolhido na segmentação. Qual denominador usar?"
    opcoes:
      - texto: "`CALCULATE([Total vendas], REMOVEFILTERS(Produto[Categoria]))`"
        correta: true
        explicacao: "Remove só o filtro da categoria. O ano escolhido no calendário continua valendo, e a soma das participações dá 100%."
      - texto: "`CALCULATE([Total vendas], REMOVEFILTERS())`"
        explicacao: "Sem argumentos, remove todos os filtros, inclusive o do ano. As participações deixariam de somar 100%."
      - texto: "`CALCULATE([Total vendas], KEEPFILTERS(Produto[Categoria] = \"Bikes\"))`"
        explicacao: "O denominador seria só o de bicicletas, e apenas na linha delas."
      - texto: "`[Total vendas]`"
        explicacao: "Dividir a medida por ela mesma dá 100% em todas as linhas."
  - tipo: quiz
    enunciado: "A coluna calculada `Teste = SUM(Vendas[ValorVenda])`, criada em `Produto`, mostra 109.846.381,40 em todas as linhas. Por quê?"
    opcoes:
      - texto: "Porque o relacionamento entre as tabelas está inativo e precisa ser ligado."
        explicacao: "Com o relacionamento ativo, o resultado seria o mesmo. O problema é o tipo de contexto."
      - texto: "Porque colunas calculadas não aceitam funções de agregação."
        explicacao: "Aceitam, tanto que o valor apareceu."
      - texto: "Porque contexto de linha não filtra."
        correta: true
        explicacao: "A coluna percorre produto a produto, mas estar em uma linha não cria filtro. Trocar por `[Total vendas]` resolve, porque uma medida converte a linha em filtro."
  - tipo: pratico
    enunciado: |
      Crie a medida `% do total` com a participação de cada categoria. Depois crie `Vendas vermelhas` em duas versões, com e sem `KEEPFILTERS`, e coloque as duas em uma tabela com `Produto[Cor]`.

      Está pronto quando `Bikes` mostrar 86,17% e você conseguir explicar por que as duas versões diferem na linha `Black`.
    solucao: |
      ```dax
      % do total =
      DIVIDE(
          [Total vendas],
          CALCULATE([Total vendas], REMOVEFILTERS(Produto[Categoria]))
      )
      ```

      ```dax
      Vendas vermelhas = CALCULATE([Total vendas], Produto[Cor] = "Red")
      ```

      ```dax
      Vendas vermelhas (cruza) =
      CALCULATE([Total vendas], KEEPFILTERS(Produto[Cor] = "Red"))
      ```

      Resultado por categoria: Bikes 86,17%, Components 10,74%, Clothing 1,93%, Accessories 1,16%.

      Na linha `Black`:

      - a primeira versão mostra 21.623.269,54, porque trocou o filtro `Black` por `Red`;
      - a segunda fica em branco, porque exige as duas cores ao mesmo tempo, e nenhum produto atende.

      Em uma tabela por **categoria**, as duas versões dão o mesmo valor. Categoria e cor são colunas diferentes, então não há filtro de cor para substituir.
---

"Quanto as bicicletas representam do total?" Para responder, uma mesma linha da tabela precisa de dois números: o da categoria e o de todas. Só que a linha já vem filtrada para bicicletas. Você precisa de um jeito de ignorar esse filtro em metade da conta, e é isso que o `CALCULATE` faz.

## De onde vêm os filtros de uma célula

`[Total vendas]` é só `SUM(Vendas[ValorVenda])`. O valor muda de célula em célula porque cada uma tem um conjunto de filtros, o **contexto de filtro**. Ele junta:

- a linha, a coluna ou o eixo do visual;
- as segmentações de dados da página;
- cliques em outros visuais;
- o painel **Filtros**, no nível de visual, página ou relatório;
- a segurança em nível de linha, se houver.

Quando um número parecer errado, faça essa lista antes de mexer na fórmula. Na maioria das vezes, o cálculo está certo e há um filtro que você esqueceu.

## CALCULATE muda o conjunto

A forma é sempre a mesma: primeiro o que calcular, depois o que muda nos filtros.

```dax
Vendas de bicicletas =
CALCULATE(
    [Total vendas],
    Produto[Categoria] = "Bikes"
)
```

Há duas regras:

1. Se **não há** filtro naquela coluna, o novo é acrescentado.
2. Se **já há** filtro naquela coluna, o novo **substitui**.

A segunda regra é a que surpreende. Em uma tabela por categoria, essa medida mostra 94.651.172,70 em todas as linhas, inclusive em `Clothing`. O filtro da linha era sobre `Produto[Categoria]`, e o seu também é. Ficou o seu.

Isso é útil para comparar cada categoria com bicicletas. Se não é o que você quer, use `KEEPFILTERS`.

## KEEPFILTERS cruza em vez de trocar

```dax
Vendas de bicicletas (cruza) =
CALCULATE(
    [Total vendas],
    KEEPFILTERS(Produto[Categoria] = "Bikes")
)
```

Agora valem os dois filtros ao mesmo tempo. Na linha `Bikes`, o valor aparece. Em `Clothing`, nenhum produto é das duas categorias, e a célula fica em branco.

## REMOVEFILTERS e a participação no total

Para responder à pergunta do início, o denominador precisa ignorar a categoria:

```dax
% do total =
DIVIDE(
    [Total vendas],
    CALCULATE([Total vendas], REMOVEFILTERS(Produto[Categoria]))
)
```

| Categoria | Total vendas | % do total |
|---|---|---|
| Bikes | 94.651.172,70 | 86,17% |
| Components | 11.802.593,29 | 10,74% |
| Clothing | 2.120.542,52 | 1,93% |
| Accessories | 1.272.072,88 | 1,16% |

Escolha com cuidado o alcance:

| Argumento | O que limpa |
|---|---|
| `REMOVEFILTERS(Produto[Categoria])` | Só a coluna de categoria |
| `REMOVEFILTERS(Produto)` | Todas as colunas de `Produto` |
| `REMOVEFILTERS()` | Todos os filtros do modelo |

Você vai encontrar muito código com `ALL` no lugar de `REMOVEFILTERS`. Dentro do `CALCULATE`, as duas fazem o mesmo papel. `ALL` também devolve uma tabela e serve em outros lugares, como em `COUNTROWS(ALL(Produto))`. Para limpar filtros, prefira `REMOVEFILTERS`, cujo nome diz a intenção.

## Contexto de linha não é filtro

**Contexto de linha** é saber em que linha se está. Ele existe em colunas calculadas e dentro de funções como `SUMX`. É ele que permite escrever `Vendas[Quantidade] * RELATED(Produto[CustoPadrao])`.

Só que estar em uma linha não filtra nada. Crie duas colunas calculadas em `Produto` para comparar:

```dax
Teste 1 = SUM(Vendas[ValorVenda])
```

```dax
Teste 2 = [Total vendas]
```

`Teste 1` repete o total da empresa em cada produto. `Teste 2` mostra as vendas daquele produto. A diferença: toda medida é avaliada como se estivesse dentro de um `CALCULATE`, e o `CALCULATE` transforma a linha atual em filtro. Isso se chama **transição de contexto**.

Apague as duas colunas depois do teste. Na prática, a lição é simples: dentro de `SUMX` e parecidas, chamar uma medida é diferente de copiar a fórmula dela.

## Erros comuns

**Filtrar com `FILTER` na tabela inteira.** `CALCULATE([Total vendas], FILTER(Vendas, Vendas[Quantidade] > 10))` percorre a tabela fato. A condição direta, `Vendas[Quantidade] > 10`, faz o mesmo em casos simples e costuma ser mais rápida. Reserve `FILTER` para condições que comparam medidas.

**Usar medida na condição direta.** `CALCULATE([Total vendas], [Margem %] > 0.1)` dá erro: a condição direta aceita colunas. Aí, sim, use `FILTER(VALUES(Produto[Produto]), [Margem %] > 0.1)`.

**Escrever o valor errado.** `Produto[Categoria] = "Bicicletas"` devolve em branco, sem erro. O AdventureWorks está em inglês. Copie o texto exato dos dados.

**Remover filtros demais.** Com `REMOVEFILTERS()`, a participação ignora até o ano escolhido na página. Remova o mínimo necessário.

## O que levar daqui

- O valor de uma medida depende dos filtros da célula. Liste-os antes de culpar a fórmula.
- `CALCULATE` acrescenta filtro em coluna livre e substitui em coluna já filtrada.
- `KEEPFILTERS` cruza, `REMOVEFILTERS` limpa.
- Participação no total é a medida dividida por ela mesma sem o filtro do item.
- Contexto de linha não filtra. Quem converte a linha em filtro é o `CALCULATE`, presente em toda medida.
