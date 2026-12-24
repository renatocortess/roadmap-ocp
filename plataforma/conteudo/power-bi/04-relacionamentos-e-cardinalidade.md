---
titulo: "Relacionamentos: cardinalidade, direção do filtro e relações inativas"
resumo: Entender como fatos e dimensões se ligam, por onde o filtro passa e o que fazer quando há duas datas para um calendário.
nivel: intermediario
tipo: aula
duracaoMin: 70
objetivos:
  - Reconhecer a cardinalidade de um relacionamento a partir das chaves
  - Prever por onde um filtro passa em um modelo estrela
  - Diagnosticar totais repetidos e itens "(Em branco)"
  - Explicar para que serve um relacionamento inativo
videos:
  - youtubeId: "LRhc-zTkCLY"
    titulo: "Relacionamentos no Power BI em 15 minutos"
    canal: "Hashtag Treinamentos"
    idioma: pt
    duracaoSeg: 1002
    descricao: "Explica chave primária, chave estrangeira, fato e dimensão e mostra os relacionamentos na tela. Comece por ele."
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
    enunciado: "No modelo estrela da loja, `Produto` e `Territorio` se ligam a `Vendas` de um para muitos, em direção única. Alguém seleciona a categoria `Roupas`. O que é filtrado?"
    opcoes:
      - texto: "`Vendas` e também `Territorio`, que fica só com Santos."
        explicacao: "Para chegar a `Territorio`, o filtro teria que subir do lado \"muitos\" para o lado \"um\". Veja o que a direção única permite."
      - texto: "Só `Territorio`, porque a categoria já está em `Produto`."
        explicacao: "As duas dimensões não têm ligação direta. O caminho passa pelo fato."
      - texto: "Só `Vendas`, que passa a ter apenas o item da Camiseta."
        correta: true
        explicacao: "O filtro sai do lado \"um\" (`Produto`) e chega ao lado \"muitos\" (`Vendas`). Em direção única, ele não continua até `Territorio`."
      - texto: "Nada, porque o filtro precisa ser aplicado em `Vendas`."
        explicacao: "Filtrar pela dimensão é a forma normal de usar o modelo. O relacionamento leva o filtro até o fato."
  - tipo: quiz
    enunciado: |
      Uma tabela do relatório mostra isto:

      | Categoria | Total vendido |
      |---|---|
      | Bicicletas | 4.000 |
      | Acessórios | 4.000 |
      | Roupas | 4.000 |

      O total da loja é 4.000. Qual é a causa mais provável?
    opcoes:
      - texto: "Falta o relacionamento entre `Produto` e `Vendas`."
        correta: true
        explicacao: "Sem ligação, a categoria não filtra o fato, e cada linha soma a tabela inteira. Valor idêntico em todas as linhas é o sinal clássico."
      - texto: "As vendas foram carregadas três vezes."
        explicacao: "Nesse caso o total da loja também teria triplicado, e ele está certo."
      - texto: "O visual está contando linhas em vez de somar valores."
        explicacao: "Uma contagem também mudaria de categoria para categoria, se o filtro estivesse chegando ao fato."
      - texto: "Há um produto sem categoria no cadastro."
        explicacao: "Isso criaria uma linha a mais, em branco. Não igualaria as outras três."
  - tipo: quiz
    enunciado: |
      Veja a coluna de chave de duas tabelas:

      | Tabela | Valores de `AreaID` |
      |---|---|
      | `Areas` | 1, 2, 3 |
      | `Solicitacoes` | 1, 1, 2, 3, 3, 3 |

      Qual é a cardinalidade entre `Areas` e `Solicitacoes`?
    opcoes:
      - texto: "Um para um, porque as duas têm os mesmos códigos."
        explicacao: "Um para um exige que a chave não se repita em nenhum dos lados. Olhe os valores da segunda tabela."
      - texto: "Um para muitos."
        correta: true
        explicacao: "Em `Areas`, cada código aparece uma vez. Em `Solicitacoes`, ele se repete. É a ligação normal entre dimensão e fato."
      - texto: "Muitos para muitos, porque há códigos repetidos."
        explicacao: "Só um dos lados tem repetição. Para ser muitos para muitos, os dois precisariam ter."
  - tipo: quiz
    enunciado: "`Vendas` tem `DataPedido` e `DataEnvio`, as duas ligadas a `Calendario[Data]`. Uma das linhas aparece tracejada no diagrama. O que isso significa?"
    opcoes:
      - texto: "Que há datas de envio fora do calendário."
        explicacao: "Datas sem par apareceriam como \"(Em branco)\" nos visuais. O desenho da linha não muda por isso."
      - texto: "Que esse relacionamento é de muitos para muitos."
        explicacao: "A cardinalidade aparece nas pontas, como `1` e `*`. O traço indica outra coisa."
      - texto: "Que esse relacionamento foi criado automaticamente."
        explicacao: "O Power BI não distingue no desenho o que ele detectou do que alguém criou."
      - texto: "Que esse relacionamento está inativo."
        correta: true
        explicacao: "Só um caminho entre duas tabelas pode estar ativo. O outro fica disponível para medidas que o chamem com `USERELATIONSHIP`."
  - tipo: quiz
    enunciado: "O total por ano da medida `Vendas por envio` é diferente do total por ano das vendas comuns, mas o total geral das duas é igual. O que isso indica?"
    opcoes:
      - texto: "Que a medida está errada, porque os anos deveriam bater."
        explicacao: "Um pedido de 30 de dezembro pode ser enviado em janeiro. Pense em qual ano cada medida o coloca."
      - texto: "Que algumas vendas mudaram de ano, sem que nenhuma se perdesse."
        correta: true
        explicacao: "Uma medida usa a data do pedido, e a outra, a do envio. As vendas são as mesmas, distribuídas em anos diferentes."
      - texto: "Que o relacionamento com a data de envio não foi usado."
        explicacao: "Se não tivesse sido usado, as duas medidas dariam o mesmo valor em cada ano."
  - tipo: quiz
    enunciado: "Uma venda chega com `ProdutoID` 9, que não existe em `Produto`. O que o relatório por categoria mostra?"
    opcoes:
      - texto: "A venda aparece em uma linha \"(Em branco)\"."
        correta: true
        explicacao: "O Power BI não descarta a venda: ele a reúne em uma linha em branco da dimensão. O conserto é completar o cadastro, e não esconder a linha."
      - texto: "A venda some, e o total geral fica menor."
        explicacao: "O valor continua no fato e no total. Falta só a que categoria atribuir."
      - texto: "A venda é somada à primeira categoria da lista."
        explicacao: "O Power BI não escolhe uma categoria por conta própria."
      - texto: "O relatório para com erro de chave inválida."
        explicacao: "Um banco com chave estrangeira recusaria a linha. O modelo do Power BI aceita e sinaliza de outra forma."
---

Um gráfico de vendas por categoria mostra todas as barras do mesmo tamanho. Os dados estão certos. O que falta é dizer ao Power BI como a tabela de produtos se liga à de vendas. Esse vínculo é o **relacionamento**, e é por ele que os filtros andam.

## Um para muitos: a ligação normal de uma estrela

**Cardinalidade** diz quantas linhas de cada lado podem ter o mesmo valor de chave. Compare a coluna `ProdutoID` nas duas tabelas da loja:

| Tabela | Valores de `ProdutoID` | Repete? |
|---|---|---|
| `Produto` | 1, 2, 3, 4, 5 | Não |
| `Vendas` | 1, 3, 2, 4, 3, 1, 2 | Sim |

Cada produto aparece uma vez no cadastro e pode aparecer muitas vezes nas vendas. É uma ligação de **um para muitos**. No diagrama do modelo, o lado único mostra `1`, e o outro mostra `*`.

| Cardinalidade | Quando aparece |
|---|---|
| Um para muitos (`1:*`) | Dimensão e fato. É a que se quer |
| Um para um (`1:1`) | Rara. Em geral, as duas tabelas deveriam ser uma |
| Muitos para muitos (`*:*`) | Chave repetida nos dois lados. Desconfie antes de aceitar |

Se o Power BI avisa que "uma das colunas deve ter valores exclusivos", a dimensão tem chave repetida. A pergunta útil é por que ela se repete. Remover duplicatas às cegas pode apagar o registro certo.

## O filtro desce da dimensão para o fato

Uma seta no meio da linha mostra a direção. Veja o que acontece quando alguém seleciona a categoria `Acessórios`:

```text
1. Produto fica com 2 linhas: Capacete (3) e Garrafa (5)
2. O relacionamento leva os códigos 3 e 5 para Vendas
3. Vendas fica com os itens 2 e 5, que são do Capacete
4. A soma de ValorVenda considera só eles: 100 + 200 = 300
```

Repetindo para cada categoria, o visual mostra:

| Categoria | Com relacionamento | Sem relacionamento |
|---|---|---|
| Bicicletas | 3.600 | 4.000 |
| Acessórios | 300 | 4.000 |
| Roupas | 100 | 4.000 |
| Total | 4.000 | 4.000 |

A coluna da direita é o defeito do começo da aula. Sem ligação, o filtro para em `Produto`, e cada linha soma a tabela inteira de vendas.

O filtro vai do lado `1` para o lado `*`, e só nesse sentido. Selecionar `Acessórios` não reduz a lista de territórios, embora esses itens só tenham sido vendidos em Santos.

Existe a direção **Ambas**, em que o filtro também sobe do fato para a dimensão. Ela parece resolver problemas e costuma criar outros: consultas mais lentas e, quando há mais de um fato, mais de um caminho possível entre duas tabelas, o que torna o resultado ambíguo. A regra é deixar em **Única** e só mudar com um motivo que se saiba explicar.

## Duas datas e um só calendário

`Vendas` tem a data do pedido e a do envio, e o relatório tem um único `Calendario`, com uma linha por dia. As duas colunas podem se ligar a ele, mas só pode haver **um caminho ativo** entre duas tabelas. O segundo fica **inativo** e aparece tracejado:

```text
Calendario[Data]  1 ————————> *  Vendas[DataPedido]   (ativo)
Calendario[Data]  1 - - - - > *  Vendas[DataEnvio]    (inativo)
```

Uma relação inativa não faz nada sozinha. Ela é ligada dentro de um cálculo:

```dax
Vendas por envio =
CALCULATE(
    SUM(Vendas[ValorVenda]),
    USERELATIONSHIP(Vendas[DataEnvio], Calendario[Data])
)
```

`CALCULATE` é assunto da aula 6. Por ora, leia assim: some as vendas usando a ligação pela data de envio, só nesta conta. O resultado na loja:

| Mês | Pela data do pedido | Pela data de envio |
|---|---|---|
| Janeiro | 1.900 | 1.100 |
| Fevereiro | 1.300 | 1.100 |
| Março | 800 | 1.800 |
| Total | 4.000 | 4.000 |

O pedido 102, de 800, foi feito em janeiro e enviado em fevereiro. O 104, de 1.000, foi feito em fevereiro e enviado em março. Nenhuma venda se perdeu. Elas mudaram de mês, e por isso o total é o mesmo.

Se o relatório precisa filtrar pelas duas datas **ao mesmo tempo** ("pedidos de fevereiro enviados em março"), a saída é outra: duas tabelas de data, uma para cada papel, as duas com relação ativa.

## Chave sem par vira linha em branco

Imagine uma venda com `ProdutoID` 9, que não existe no cadastro. O Power BI não descarta a venda. Ele cria uma linha em branco na dimensão e soma ali tudo o que ficou sem par.

Um "(Em branco)" em um gráfico é, portanto, um aviso: falta cadastro na dimensão, ou alguma etapa do Power Query removeu linhas demais. Esconder a linha com um filtro faz o aviso sumir e deixa a soma das barras diferente do total.

## Confusões comuns

**"As datas são iguais, mas nada combina."** `31/05/2025 14:30` não é igual a `31/05/2025`. Se um lado tem hora e o outro não, o relacionamento é criado e quase nada encontra par. O mesmo vale para o texto `"10"` e o número `10`.

**"O Power BI detectou as ligações, então estão certas."** Ele adivinha pelo nome das colunas. Às vezes acerta, às vezes liga o que não devia.

**"Tanto faz filtrar por `Produto[ProdutoID]` ou `Vendas[ProdutoID]`."** O filtro pelo campo do fato não alcança outros fatos do modelo. Filtre pela dimensão. É por isso que os times costumam ocultar as chaves do fato.

**"Aceitei muitos para muitos e o aviso sumiu."** O aviso sumiu, e a chave repetida continua lá. Os totais podem não fechar.

## O que levar daqui

- Dimensão no lado um, fato no lado muitos, direção única.
- O filtro desce da dimensão para o fato. Valor igual em todas as linhas indica que ele não chegou.
- Só um caminho entre duas tabelas fica ativo. O outro é usado com `USERELATIONSHIP`.
- "(Em branco)" em um gráfico é aviso de cadastro faltando.
