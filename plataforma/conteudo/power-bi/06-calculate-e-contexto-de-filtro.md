---
titulo: "CALCULATE e contexto de filtro"
resumo: Entender de onde vêm os filtros de uma medida e prever o que acontece quando CALCULATE, REMOVEFILTERS e KEEPFILTERS mudam esse conjunto.
nivel: intermediario
tipo: aula
duracaoMin: 70
objetivos:
  - Listar os filtros que atuam em uma célula de um visual
  - Prever o resultado de um CALCULATE que acrescenta, troca ou remove filtros
  - Escolher o denominador certo para a participação de cada item no total
  - Diferenciar contexto de filtro de contexto de linha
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
  - titulo: Função KEEPFILTERS
    url: https://learn.microsoft.com/pt-br/dax/keepfilters-function-dax
    descricao: Mantém o filtro existente e cruza com o novo. Traz um exemplo comparando os dois.
    tipo: documentacao
  - titulo: Função REMOVEFILTERS
    url: https://learn.microsoft.com/pt-br/dax/removefilters-function-dax
    descricao: Limpa filtros de colunas ou tabelas dentro do CALCULATE.
    tipo: documentacao
  - titulo: Modificar contexto de filtro DAX (Microsoft Learn)
    url: https://learn.microsoft.com/pt-br/training/modules/dax-power-bi-modify-filter/
    descricao: O melhor treino para esta aula, em português. As unidades mostram matrizes com o resultado de cada medida, e o "Teste seus conhecimentos" fecha o assunto. Pule a unidade de exercício, que pede o Desktop.
    tipo: ferramenta
  - titulo: DAX.do
    url: https://dax.do/
    descricao: Roda DAX no navegador, com o banco de exemplo Contoso, em inglês. As páginas do dax.guide sobre CALCULATE e KEEPFILTERS têm consultas prontas que abrem nele. Mude um filtro e tente prever o resultado antes de executar.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: |
      A loja vendeu 1.900 em produtos de cor `Vermelha` e 2.100 em produtos de cor `Preta`. Esta medida é usada em uma tabela com `Produto[Cor]` nas linhas:

      ```dax
      Vendas vermelhas = CALCULATE([Total vendas], Produto[Cor] = "Vermelha")
      ```

      O que aparece na linha `Preta`?
    opcoes:
      - texto: "Em branco"
        explicacao: "Seria assim com `KEEPFILTERS`, que cruza os dois filtros. Sem ele, veja o que acontece com o filtro de cor que veio da linha."
      - texto: "2.100"
        explicacao: "Esse é o valor de `[Total vendas]` na linha, sem o `CALCULATE`."
      - texto: "1.900"
        correta: true
        explicacao: "O filtro do `CALCULATE` atua na mesma coluna da linha, `Produto[Cor]`, e substitui o que estava lá. O valor se repete em todas as linhas."
      - texto: "4.000"
        explicacao: "Filtros na mesma coluna não se somam. Um deles vence."
  - tipo: quiz
    enunciado: "A página tem um filtro de mês em `Janeiro`. Você quer a participação de cada categoria nas vendas **do mês**. Qual denominador usar?"
    opcoes:
      - texto: "`CALCULATE([Total vendas], REMOVEFILTERS(Produto[Categoria]))`"
        correta: true
        explicacao: "Remove só o filtro da categoria. O mês continua valendo, e as participações somam 100%."
      - texto: "`CALCULATE([Total vendas], REMOVEFILTERS())`"
        explicacao: "Sem argumentos, remove todos os filtros, inclusive o do mês. As participações deixariam de somar 100%."
      - texto: "`CALCULATE([Total vendas], KEEPFILTERS(Produto[Categoria] = \"Bicicletas\"))`"
        explicacao: "O denominador seria só o de bicicletas, e apenas na linha delas."
      - texto: "`[Total vendas]`"
        explicacao: "Dividir a medida por ela mesma dá 100% em todas as linhas."
  - tipo: quiz
    enunciado: "Um cartão mostra um total menor que o esperado, e a fórmula da medida já foi conferida no resto do relatório. O que verificar primeiro?"
    opcoes:
      - texto: "Se a medida deveria ser uma coluna calculada."
        explicacao: "Trocar o tipo de cálculo não explica um valor certo em um lugar e estranho em outro."
      - texto: "Se o modelo precisa de uma nova atualização."
        explicacao: "Dados velhos afetariam o relatório inteiro, e não só este cartão."
      - texto: "Quais filtros chegam a esse cartão."
        correta: true
        explicacao: "A mesma fórmula dá valores diferentes em contextos diferentes. Painel de filtros, segmentações e cliques em outros visuais entram na lista."
  - tipo: quiz
    enunciado: "A medida `CALCULATE([Total vendas], KEEPFILTERS(Produto[Categoria] = \"Bicicletas\"))` está em uma tabela por categoria. O que aparece na linha `Roupas`?"
    opcoes:
      - texto: "O total de bicicletas, igual ao das outras linhas."
        explicacao: "Isso acontece sem o `KEEPFILTERS`, quando o filtro novo toma o lugar do que veio da linha."
      - texto: "O total de roupas, porque o filtro da linha tem prioridade."
        explicacao: "Nenhum dos dois tem prioridade aqui. Pense no que sobra quando ambos valem."
      - texto: "A soma de roupas e bicicletas."
        explicacao: "Os filtros não se somam. Um produto precisaria atender às duas condições."
      - texto: "Em branco."
        correta: true
        explicacao: "Os dois filtros valem ao mesmo tempo, e nenhum produto é das duas categorias. Sem linhas para somar, o resultado é vazio."
  - tipo: quiz
    enunciado: "A coluna calculada `Teste = SUM(Vendas[ValorVenda])`, criada em `Produto`, mostra 4.000 em todos os produtos. Por quê?"
    opcoes:
      - texto: "Porque falta o relacionamento entre `Produto` e `Vendas`."
        explicacao: "Com o relacionamento no lugar, o resultado seria o mesmo. O motivo é o tipo de contexto."
      - texto: "Porque estar em uma linha não cria um filtro."
        correta: true
        explicacao: "A coluna percorre produto a produto, mas o contexto de linha não filtra. Com `[Total vendas]` no lugar do `SUM`, cada produto mostraria a própria venda."
      - texto: "Porque o `SUM` ignora filtros quando usado fora de uma medida."
        explicacao: "O `SUM` respeita os filtros que existirem. A questão é que ali não existe nenhum."
  - tipo: quiz
    enunciado: "A medida `CALCULATE([Total vendas], Produto[Categoria] = \"Bikes\")` aparece em branco, sem erro. No cadastro, as categorias são `Bicicletas`, `Acessórios` e `Roupas`. Qual é a causa?"
    opcoes:
      - texto: "O texto do filtro não existe nos dados."
        correta: true
        explicacao: "Um valor que não existe é um filtro válido que não encontra linhas. Por isso não há mensagem de erro, só um resultado vazio."
      - texto: "Falta `KEEPFILTERS` em volta da condição."
        explicacao: "Ele muda como o filtro se combina com os outros. O valor procurado continuaria sem ser encontrado."
      - texto: "`CALCULATE` não aceita condição sobre uma dimensão."
        explicacao: "Aceita, e é o uso mais comum. O filtro da dimensão chega ao fato pelo relacionamento."
---

"Quanto as bicicletas representam do total?" Para responder, uma mesma linha da tabela precisa de dois números: o da categoria e o de todas. Só que a linha já vem filtrada para bicicletas. É preciso ignorar esse filtro em metade da conta, e é isso que o `CALCULATE` faz.

## De onde vêm os filtros de uma célula

`[Total vendas]` é só `SUM(Vendas[ValorVenda])`. O valor muda de célula em célula porque cada uma tem um conjunto de filtros, o **contexto de filtro**. Ele junta:

- a linha, a coluna ou o eixo do visual;
- as segmentações de dados da página;
- cliques em outros visuais;
- o painel de filtros, no nível de visual, página ou relatório;
- a segurança em nível de linha, se houver.

Na loja da aula 3, veja o contexto de três células da mesma medida, com e sem um filtro de mês na página:

| Célula | Filtros ativos | Total vendas |
|---|---|---|
| Linha `Bicicletas`, sem filtro de mês | Categoria = Bicicletas | 3.600 |
| Linha `Bicicletas`, página em janeiro | Categoria = Bicicletas e mês = janeiro | 1.800 |
| Linha do total, página em janeiro | Mês = janeiro | 1.900 |

Quando um número parecer errado, faça essa lista antes de mexer na fórmula. Na maioria das vezes, o cálculo está certo e há um filtro esquecido.

## CALCULATE muda o conjunto

A forma é sempre a mesma: primeiro o que calcular, depois o que muda nos filtros.

```dax
Vendas de bicicletas =
CALCULATE(
    [Total vendas],
    Produto[Categoria] = "Bicicletas"
)
```

Há duas regras:

1. Se **não há** filtro naquela coluna, o novo é acrescentado.
2. Se **já há** filtro naquela coluna, o novo **substitui**.

A segunda é a que surpreende. `KEEPFILTERS` muda esse comportamento e faz os dois valerem juntos:

```dax
Vendas de bicicletas (cruza) =
CALCULATE(
    [Total vendas],
    KEEPFILTERS(Produto[Categoria] = "Bicicletas")
)
```

As três medidas lado a lado:

| Categoria | Total vendas | Vendas de bicicletas | Vendas de bicicletas (cruza) |
|---|---|---|---|
| Bicicletas | 3.600 | 3.600 | 3.600 |
| Acessórios | 300 | 3.600 | em branco |
| Roupas | 100 | 3.600 | em branco |
| Total | 4.000 | 3.600 | 3.600 |

Na linha `Roupas`, a segunda coluna trocou o filtro `Roupas` por `Bicicletas`. A terceira exigiu as duas coisas ao mesmo tempo, e nenhum produto atende.

Nenhuma das duas é "a certa". Repetir o valor serve para comparar cada categoria com bicicletas. Cruzar serve quando a linha precisa continuar mandando.

## REMOVEFILTERS e a participação no total

Para responder à pergunta do início, o denominador precisa ignorar a categoria:

```dax
% do total =
DIVIDE(
    [Total vendas],
    CALCULATE([Total vendas], REMOVEFILTERS(Produto[Categoria]))
)
```

| Categoria | Total vendas | Denominador | % do total |
|---|---|---|---|
| Bicicletas | 3.600 | 4.000 | 90% |
| Acessórios | 300 | 4.000 | 7,5% |
| Roupas | 100 | 4.000 | 2,5% |

O alcance do que se remove muda tudo:

| Argumento | O que limpa |
|---|---|
| `REMOVEFILTERS(Produto[Categoria])` | Só a coluna de categoria |
| `REMOVEFILTERS(Produto)` | Todas as colunas de `Produto` |
| `REMOVEFILTERS()` | Todos os filtros do modelo |

A diferença aparece quando a página está filtrada em janeiro, mês em que a loja vendeu 1.900:

| Categoria | Vendas em janeiro | Limpando só a categoria | Limpando tudo |
|---|---|---|---|
| Bicicletas | 1.800 | 1.800 / 1.900 = 94,7% | 1.800 / 4.000 = 45% |
| Acessórios | 100 | 100 / 1.900 = 5,3% | 100 / 4.000 = 2,5% |
| Soma | 1.900 | 100% | 47,5% |

Na última coluna, o denominador ignorou até o mês escolhido. As partes não fecham 100%, e o gráfico não avisa. Remova o mínimo necessário.

Em código antigo, é comum encontrar `ALL` no lugar de `REMOVEFILTERS`. Dentro do `CALCULATE`, as duas fazem o mesmo papel. O nome da segunda diz melhor a intenção.

## Contexto de linha não é filtro

**Contexto de linha** é saber em que linha se está. Ele existe em colunas calculadas e dentro de funções como `SUMX`, e é o que permite escrever `Vendas[Quantidade] * RELATED(Produto[CustoPadrao])`.

Só que estar em uma linha não filtra nada. Compare duas colunas calculadas na tabela `Produto`:

```dax
Teste 1 = SUM(Vendas[ValorVenda])
```

```dax
Teste 2 = [Total vendas]
```

| Produto | Teste 1 | Teste 2 |
|---|---|---|
| Bicicleta de trilha | 4.000 | 2.000 |
| Bicicleta urbana | 4.000 | 1.600 |
| Capacete | 4.000 | 300 |
| Camiseta | 4.000 | 100 |
| Garrafa | 4.000 | em branco |

A fórmula por trás é a mesma. A diferença é que toda medida é avaliada como se estivesse dentro de um `CALCULATE`, e o `CALCULATE` transforma a linha atual em filtro. Isso se chama **transição de contexto**.

A lição prática: dentro de `SUMX` e parecidas, chamar uma medida é diferente de copiar a fórmula dela.

## Confusões comuns

**"A medida está em branco, então não há dados."** Pode ser um valor escrito de outro jeito. `Produto[Categoria] = "Bicicleta"`, no singular, não encontra nada e não dá erro.

**"Filtro com `FILTER(Vendas, ...)`, dá no mesmo."** Em condições simples, o resultado costuma ser igual, mas ele percorre a tabela fato inteira. A condição direta, como `Vendas[Quantidade] > 10`, costuma ser mais rápida.

**"Ponho a medida na condição."** `CALCULATE([Total vendas], [Margem %] > 0.1)` dá erro, porque a condição direta aceita colunas. Para comparar uma medida, aí sim se usa `FILTER`, sobre uma lista de itens: `FILTER(VALUES(Produto[Produto]), [Margem %] > 0.1)`.

## O que levar daqui

- O valor de uma medida depende dos filtros da célula. Liste-os antes de culpar a fórmula.
- `CALCULATE` acrescenta filtro em coluna livre e substitui em coluna já filtrada.
- `KEEPFILTERS` cruza, `REMOVEFILTERS` limpa.
- Participação no total é a medida dividida por ela mesma sem o filtro do item.
- Contexto de linha não filtra. Quem converte a linha em filtro é o `CALCULATE`, presente em toda medida.
