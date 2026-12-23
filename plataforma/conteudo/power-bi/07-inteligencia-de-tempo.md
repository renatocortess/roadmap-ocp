---
titulo: "Inteligência de tempo: acumulado, mês anterior e crescimento"
resumo: Completar a tabela de datas e calcular acumulado no ano, mês anterior e crescimento percentual sem cair nas armadilhas.
nivel: intermediario
tipo: aula
duracaoMin: 120
objetivos:
  - Criar uma tabela de datas completa e marcá-la no modelo
  - Calcular acumulado no ano com TOTALYTD
  - Calcular mês anterior e crescimento percentual com DATEADD
  - Reconhecer períodos incompletos que distorcem a comparação
videos:
  - youtubeId: "wC1sCX_u00E"
    titulo: "Fórmula CALENDAR no Power BI para Criar Tabela Calendário Automática"
    canal: "Hashtag Treinamentos"
    idioma: pt
    duracaoSeg: 1457
    descricao: "Cria a tabela de datas em DAX com CALENDAR, que se ajusta aos dados. É a base de tudo nesta aula. Comece por ele."
  - youtubeId: "twu1MrQuMcU"
    titulo: "Comparar Valores com o Mês Anterior e Variação Percentual no Power BI"
    canal: "Fantastic Info Treinamentos"
    idioma: pt
    duracaoSeg: 1306
    descricao: "Calcula mês atual, mês anterior e variação percentual com a tabela calendário, o mesmo objetivo desta aula com outros dados."
referencias:
  - titulo: Implementar cálculos baseados em tempo
    url: https://learn.microsoft.com/pt-br/power-bi/transform-model/desktop-time-intelligence
    descricao: Compara a inteligência de tempo clássica com a baseada em calendário, que está em versão prévia.
    tipo: documentacao
  - titulo: Definir e usar tabelas de datas
    url: https://learn.microsoft.com/pt-br/power-bi/transform-model/desktop-date-tables
    descricao: Como marcar a tabela de datas e o que o Power BI valida.
    tipo: documentacao
  - titulo: Função DATEADD
    url: https://learn.microsoft.com/pt-br/dax/dateadd-function-dax
    descricao: Sintaxe para deslocar datas e o comportamento no fim do mês.
    tipo: documentacao
  - titulo: Função TOTALYTD
    url: https://learn.microsoft.com/pt-br/dax/totalytd-function-dax
    descricao: Acumulado no ano, com a opção de ano fiscal.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Por que não usar a própria coluna `Vendas[DataPedido]` nas funções de tempo, em vez de criar um calendário?"
    opcoes:
      - texto: "Porque funções de tempo só aceitam texto."
        explicacao: "É o contrário: elas trabalham com uma coluna de datas."
      - texto: "Porque ela só tem os dias em que houve pedido e se repete a cada item."
        correta: true
        explicacao: "A inteligência de tempo clássica pede uma coluna de datas sem repetição e sem falhas. Além disso, o calendário filtra vários fatos ao mesmo tempo."
      - texto: "Porque o Power BI não permite usar colunas do fato em medidas, só colunas das dimensões."
        explicacao: "Permite, e você faz isso em `SUM(Vendas[ValorVenda])`."
  - tipo: quiz
    enunciado: "O relatório é aberto no dia 5 do mês, e o cartão mostra crescimento de −85%. O que verificar primeiro?"
    opcoes:
      - texto: "Se o mês atual está incompleto."
        correta: true
        explicacao: "Cinco dias comparados com um mês inteiro sempre parecem queda. Mostre o último mês fechado, ou compare o mesmo número de dias."
      - texto: "Se o `DIVIDE` está invertendo o numerador e o denominador da conta de crescimento."
        explicacao: "Pode acontecer, mas a data já explica o número. Confira o período antes de mexer na fórmula."
      - texto: "Se o calendário está marcado como tabela de datas duas vezes."
        explicacao: "Uma tabela é marcada uma vez só. E isso não produziria uma queda desse tipo."
  - tipo: quiz
    enunciado: "No eixo do gráfico, os meses aparecem como abr, ago, dez, fev. Como corrigir?"
    opcoes:
      - texto: "Trocar o gráfico de linhas por um de colunas."
        explicacao: "O tipo de gráfico não muda a ordem do campo de texto."
      - texto: "Renomear os meses para 01-jan, 02-fev e assim por diante, direto no visual."
        explicacao: "Colocar o número no nome até ordena, mas polui o eixo e teria que ser refeito em cada visual."
      - texto: "Criar uma medida que devolva o número do mês e colocá-la no eixo."
        explicacao: "Medida não pode ir para o eixo de categorias."
      - texto: "Classificar a coluna `Mês` pela coluna `MesNumero`."
        correta: true
        explicacao: "Em **Ferramentas de coluna > Classificar por coluna**, a ordem passa a valer para todos os visuais."
  - tipo: pratico
    enunciado: |
      Crie `[Vendas acumuladas no ano]`, `[Vendas mês anterior]` e `[Crescimento % mês]`. Monte uma tabela com `Calendario[AnoMes]`, `[Total vendas]` e as três medidas.

      Está pronto quando:

      - o acumulado do último mês de um ano for igual ao total daquele ano;
      - o crescimento de um mês escolhido por você bater com a conta feita à mão;
      - meses sem venda não aparecerem com −100%.
    solucao: |
      As medidas estão no texto. No AdventureWorks2025, um trecho para conferir:

      | AnoMes | Total vendas | Mês anterior | Crescimento | Acumulado no ano |
      |---|---|---|---|---|
      | 2024-05 | 3.258.341,13 | 2.533.057,41 | 28,63% | 13.629.568,64 |
      | 2024-06 | 5.063.798,38 | 3.258.341,13 | 55,41% | 18.693.367,02 |
      | 2024-07 | 4.918.580,19 | 5.063.798,38 | −2,87% | 23.611.947,21 |

      Se você usa outra versão do banco, as datas são outras. Gere a sua referência no SQL Server:

      ```sql
      WITH Meses AS (
          SELECT
              DATEFROMPARTS(YEAR(h.OrderDate), MONTH(h.OrderDate), 1) AS Mes,
              SUM(d.LineTotal) AS Vendas
          FROM Sales.SalesOrderHeader AS h
          INNER JOIN Sales.SalesOrderDetail AS d ON d.SalesOrderID = h.SalesOrderID
          GROUP BY DATEFROMPARTS(YEAR(h.OrderDate), MONTH(h.OrderDate), 1)
      )
      SELECT
          Mes,
          Vendas,
          LAG(Vendas) OVER (ORDER BY Mes) AS MesAnterior,
          Vendas / LAG(Vendas) OVER (ORDER BY Mes) - 1 AS Crescimento,
          SUM(Vendas) OVER (PARTITION BY YEAR(Mes) ORDER BY Mes) AS AcumuladoNoAno
      FROM Meses
      ORDER BY Mes;
      ```

      Se todas as linhas de mês anterior vierem em branco, confira a relação ativa com `DataPedido` e se o calendário tem todos os dias.
---

"Vendemos 5 milhões em junho." Isso é bom? Sem comparação, ninguém sabe. As perguntas que vêm em seguida são sempre as mesmas: e no mês passado, quanto cresceu, quanto já fizemos no ano? O DAX tem funções prontas para isso, desde que o modelo tenha uma tabela de datas bem feita.

## Uma tabela de datas completa

Na aula 4 você criou um `Calendario` mínimo. Selecione a tabela e troque a fórmula por esta:

```dax
Calendario =
SELECTCOLUMNS(
    CALENDAR(
        DATE(YEAR(MIN(Vendas[DataPedido])), 1, 1),
        DATE(YEAR(MAX(Vendas[DataEnvio])), 12, 31)
    ),
    "Data", [Date],
    "Ano", YEAR([Date]),
    "MesNumero", MONTH([Date]),
    "Mês", FORMAT([Date], "mmm", "pt-BR"),
    "AnoMes", FORMAT([Date], "yyyy-mm"),
    "Trimestre", "T" & QUARTER([Date])
)
```

Os requisitos são poucos e rígidos: uma linha por dia, sem repetição, sem falha no meio e com **anos completos**. Por isso o calendário começa em 1º de janeiro e termina em 31 de dezembro, mesmo que as vendas não cubram o ano inteiro.

Faça três ajustes:

1. **Marque a tabela.** Botão direito em `Calendario`, **Marcar como tabela de datas**, e escolha a coluna `Data`. O Power BI valida os requisitos acima.
2. **Ordene os meses.** Selecione `Mês` e, em **Ferramentas de coluna > Classificar por coluna**, escolha `MesNumero`. Sem isso, a ordem é alfabética. `AnoMes` já ordena sozinha, porque `2024-05` vem antes de `2024-06`.
3. **Desligue a data/hora automática** nas opções do arquivo atual, em **Carregamento de Dados**. Ela cria uma tabela oculta para cada coluna de data, o que aumenta o arquivo e confunde.

A partir daqui, use sempre os campos de `Calendario` nos visuais, e nunca `Vendas[DataPedido]`.

## Acumulado no ano

```dax
Vendas acumuladas no ano =
IF(
    NOT ISBLANK([Total vendas]),
    TOTALYTD([Total vendas], Calendario[Data])
)
```

`TOTALYTD` soma do primeiro dia do ano até a última data do contexto. Em junho, soma de janeiro a junho, e em janeiro recomeça.

O `IF` cuida da aparência. O calendário vai até dezembro, e sem ele os meses que ainda não aconteceram repetiriam o último acumulado, como uma linha reta que parece dado.

Se a empresa usa ano fiscal, há um argumento a mais com o fim do ano, como `"6/30"`. Confirme com o mentor qual é o do time.

## Mês anterior e crescimento

```dax
Vendas mês anterior =
CALCULATE(
    [Total vendas],
    DATEADD(Calendario[Data], -1, MONTH)
)
```

`DATEADD` pega as datas do contexto e as desloca. Em junho, devolve os dias de maio, e o `CALCULATE` troca um conjunto pelo outro. Mude para `-1, YEAR` e você tem o mesmo mês do ano passado, uma comparação melhor para negócios com sazonalidade.

O crescimento é a diferença dividida pelo que havia antes:

```dax
Crescimento % mês =
VAR Atual = [Total vendas]
VAR Anterior = [Vendas mês anterior]
RETURN
    IF(
        HASONEVALUE(Calendario[AnoMes]) && NOT ISBLANK(Atual),
        DIVIDE(Atual - Anterior, Anterior)
    )
```

`VAR` guarda um resultado com nome e deixa a fórmula legível. O `IF` protege dois casos:

- **Mais de um mês no contexto.** Na linha de um ano, "mês anterior" não faz sentido. `HASONEVALUE` só deixa calcular quando há um único mês.
- **Mês sem venda.** Um mês futuro mostraria queda de 100%.

## O último mês quase sempre engana

No AdventureWorks2025, os pedidos vão até 29/06/2025. Olhe o fim da série:

| AnoMes | Total vendas | Crescimento |
|---|---|---|
| 2025-04 | 5.222.758,74 | 4,71% |
| 2025-05 | 1.908.059,49 | −63,47% |
| 2025-06 | 47.491,55 | −97,51% |

A fórmula está certa. O que não está certo é concluir que a empresa quebrou. Antes de levar um número assim para uma reunião, pergunte: o mês está fechado? A carga está completa? Falta algum tipo de venda? No relatório, mostre a data da última venda e destaque o último mês **fechado**.

## Uma forma mais nova, ainda em versão prévia

As funções acima formam a inteligência de tempo **clássica**. A documentação já recomenda outra, a **baseada em calendário**: você define um calendário em **Opções de calendário**, na tabela de datas, dizendo qual coluna é ano, qual é mês e qual é semana, e passa o nome dele à função, como em `TOTALYTD([Total vendas], 'Calendário fiscal')`.

Ela aceita semanas, calendários de varejo e datas com falhas. Em dezembro de 2026, continua marcada como versão prévia e precisa ser ligada em **Opções > Recursos de visualização**. Aprenda a clássica primeiro, porque é a que você vai encontrar nos relatórios existentes, e pergunte ao mentor antes de usar um recurso em prévia no trabalho.

## Erros comuns

**Datas fixas no calendário.** `CALENDAR(DATE(2022,1,1), DATE(2025,12,31))` funciona até a virada do ano, e então as vendas novas caem em "(Em branco)". Calcule os limites a partir dos dados.

**Usar só `Mês` no eixo.** Janeiro de todos os anos vira um ponto só. Use `AnoMes`, ou coloque `Ano` junto.

**Calendário ligado à data errada.** Se a relação ativa for com `DataEnvio`, tudo parece funcionar, e nenhum mês bate com o banco.

**Confundir percentual com ponto percentual.** Se a margem foi de 8% para 10%, ela subiu 2 pontos percentuais, ou 25%. Escreva qual dos dois você está mostrando.

## O que levar daqui

- Tabela de datas: um dia por linha, sem falhas, anos completos, marcada no modelo.
- `TOTALYTD` acumula, `DATEADD` desloca, `CALCULATE` aplica.
- Proteja o crescimento contra meses vazios e contextos com vários meses.
- Desconfie do último ponto da série. Mês incompleto parece queda.
- A inteligência de tempo baseada em calendário existe e está em versão prévia.
