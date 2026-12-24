---
titulo: "Inteligência de tempo: acumulado, mês anterior e crescimento"
resumo: Entender o que uma tabela de datas precisa ter, ler as medidas de acumulado e crescimento e reconhecer comparações que enganam.
nivel: intermediario
tipo: aula
duracaoMin: 75
objetivos:
  - Explicar por que o modelo precisa de uma tabela de datas e o que ela deve ter
  - Calcular o acumulado no ano e o crescimento a partir de uma série mensal
  - Interpretar medidas com TOTALYTD e DATEADD
  - Reconhecer períodos incompletos que distorcem a comparação
videos:
  - youtubeId: "wC1sCX_u00E"
    titulo: "Fórmula CALENDAR no Power BI para Criar Tabela Calendário Automática"
    canal: "Hashtag Treinamentos"
    idioma: pt
    duracaoSeg: 1457
    descricao: "Cria a tabela de datas em DAX com CALENDAR, que se ajusta aos dados. Ajuda a ver a tabela pronta, linha por linha. Comece por ele."
  - youtubeId: "twu1MrQuMcU"
    titulo: "Comparar Valores com o Mês Anterior e Variação Percentual no Power BI"
    canal: "Fantastic Info Treinamentos"
    idioma: pt
    duracaoSeg: 1306
    descricao: "Calcula mês atual, mês anterior e variação percentual com a tabela calendário, o mesmo assunto desta aula com outros dados."
referencias:
  - titulo: Implementar cálculos baseados em tempo
    url: https://learn.microsoft.com/pt-br/power-bi/transform-model/desktop-time-intelligence
    descricao: Compara a inteligência de tempo clássica com a baseada em calendário, que está em versão prévia.
    tipo: documentacao
  - titulo: Definir e usar tabelas de datas
    url: https://learn.microsoft.com/pt-br/power-bi/transform-model/desktop-date-tables
    descricao: O que o Power BI exige de uma tabela de datas e o que muda ao marcá-la.
    tipo: documentacao
  - titulo: Função DATEADD
    url: https://learn.microsoft.com/pt-br/dax/dateadd-function-dax
    descricao: Sintaxe para deslocar datas e o comportamento no fim do mês.
    tipo: documentacao
  - titulo: Usar funções de inteligência de dados temporais DAX (Microsoft Learn)
    url: https://learn.microsoft.com/pt-br/training/modules/dax-power-bi-time-intelligence/
    descricao: Duas unidades de leitura em português com exemplos de acumulado e comparação, e o "Teste seus conhecimentos" no fim. Pule a unidade de exercício, que pede o Desktop.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Por que não usar a própria coluna `Vendas[DataPedido]` nas funções de tempo, em vez de uma tabela de datas?"
    opcoes:
      - texto: "Porque funções de tempo só aceitam colunas de texto."
        explicacao: "É o contrário: elas trabalham com uma coluna de datas."
      - texto: "Porque ela pula os dias sem pedido e repete datas."
        correta: true
        explicacao: "A inteligência de tempo clássica pede datas sem repetição e sem falhas. Além disso, o calendário pode filtrar vários fatos ao mesmo tempo."
      - texto: "Porque uma medida não pode ler colunas da tabela fato."
        explicacao: "Pode: `SUM(Vendas[ValorVenda])` faz exatamente isso."
      - texto: "Porque a data do pedido muda depois do envio."
        explicacao: "As duas datas são colunas separadas, e uma não altera a outra."
  - tipo: quiz
    enunciado: |
      Uma empresa vendeu:

      | Mês | Vendas |
      |---|---|
      | 2024-11 | 400 |
      | 2024-12 | 600 |
      | 2025-01 | 300 |
      | 2025-02 | 500 |

      O que `TOTALYTD([Total vendas], Calendario[Data])` mostra em 2025-02?
    opcoes:
      - texto: "1.800"
        explicacao: "Essa é a soma dos quatro meses. O acumulado no ano tem um ponto em que recomeça."
      - texto: "500"
        explicacao: "Esse é só o valor do mês. O acumulado inclui o que veio antes dele no período."
      - texto: "1.400"
        explicacao: "Isso é a soma dos três últimos meses. Veja a que ano pertence cada um."
      - texto: "800"
        correta: true
        explicacao: "O acumulado soma do primeiro dia de 2025 até fevereiro: 300 + 500. Em janeiro, a conta recomeçou."
  - tipo: quiz
    enunciado: "Em março a loja vendeu 200, e em abril, 250. Quanto mostra a medida de crescimento em abril?"
    opcoes:
      - texto: "20%"
        explicacao: "Você dividiu a diferença pelo mês atual: 50 / 250. A base da comparação é o que havia antes."
      - texto: "25%"
        correta: true
        explicacao: "A diferença é 50, e a base é o mês anterior: 50 / 200 = 25%."
      - texto: "50%"
        explicacao: "50 é a diferença em valor, e não em percentual. Falta dividir pela base."
      - texto: "125%"
        explicacao: "Isso é 250 / 200, ou seja, abril em relação a março. O crescimento desconta o que já existia."
  - tipo: quiz
    enunciado: "O relatório é aberto no dia 5 do mês, e o cartão mostra crescimento de −85% em relação ao mês anterior. O que verificar primeiro?"
    opcoes:
      - texto: "Se a tabela de datas foi marcada no modelo."
        explicacao: "Sem isso, o problema apareceria em todos os meses, e não só agora."
      - texto: "Se a fórmula inverteu numerador e denominador."
        explicacao: "Pode acontecer, mas os outros meses também estariam estranhos. A data de hoje já sugere uma explicação."
      - texto: "Se o cartão compara um mês incompleto com um mês inteiro."
        correta: true
        explicacao: "Cinco dias contra trinta quase sempre parecem queda. Mostre o último mês fechado, ou compare o mesmo número de dias."
  - tipo: quiz
    enunciado: "O calendário foi criado com `CALENDAR(DATE(2022,1,1), DATE(2025,12,31))`. Em janeiro de 2026 começam a chegar vendas novas. O que acontece no gráfico por ano?"
    opcoes:
      - texto: "As vendas novas caem em \"(Em branco)\"."
        correta: true
        explicacao: "As datas de 2026 não existem no calendário, então ficam sem par. Se os limites saíssem dos próprios dados, o calendário teria crescido junto."
      - texto: "O ano de 2026 aparece sozinho, porque o calendário se estende."
        explicacao: "Os limites estão escritos na fórmula. Nada nela depende dos dados."
      - texto: "As vendas novas são somadas a 2025, o último ano que existe."
        explicacao: "O Power BI não encaixa uma data em outro ano. Lembre o que acontece com uma chave sem par."
      - texto: "A atualização falha e avisa que faltam datas."
        explicacao: "Uma chave sem par não gera erro. O problema aparece no relatório, sem aviso."
  - tipo: quiz
    enunciado: "A margem passou de 8% para 10%. Qual frase descreve a mudança corretamente?"
    opcoes:
      - texto: "A margem subiu 2%."
        explicacao: "Um aumento de 2% sobre 8% daria 8,16%. Falta dizer em que unidade está esse 2."
      - texto: "A margem subiu 25 pontos percentuais."
        explicacao: "Isso levaria a margem de 8% para 33%. O número 25 está certo com outra unidade."
      - texto: "A margem subiu 2 pontos percentuais, ou 25%."
        correta: true
        explicacao: "A diferença direta é de 2 pontos percentuais. Em relação ao que havia, 2 / 8 = 25%. As duas formas valem, desde que se diga qual é."
---

"Vendemos 1.800 em fevereiro." Isso é bom? Sem comparação, ninguém sabe. As perguntas que vêm em seguida são sempre as mesmas: e no mês passado, quanto cresceu, quanto já fizemos no ano? O DAX tem funções prontas para isso, desde que o modelo tenha uma tabela de datas bem feita.

## Uma linha por dia, sem falhas

As funções de tempo precisam percorrer dias. A coluna de datas das vendas não serve, porque tem buracos nos dias sem pedido e repete a data quando há vários itens. Por isso o modelo ganha uma dimensão só para datas:

| Data | Ano | MesNumero | Mês | AnoMes |
|---|---|---|---|---|
| 01/01/2025 | 2025 | 1 | jan | 2025-01 |
| 02/01/2025 | 2025 | 1 | jan | 2025-01 |
| ... | ... | ... | ... | ... |
| 31/12/2025 | 2025 | 12 | dez | 2025-12 |

Ela pode ser gerada por uma fórmula que tira os limites dos próprios dados:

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
    "AnoMes", FORMAT([Date], "yyyy-mm")
)
```

`CALENDAR` devolve uma linha por dia entre duas datas. Os requisitos são poucos e rígidos: um dia por linha, sem repetição, sem falha no meio e com **anos completos**, mesmo que as vendas não cubram o ano inteiro.

Duas propriedades completam a tabela:

- Ela é **marcada como tabela de datas**, o que diz ao Power BI qual coluna usar e o faz validar os requisitos.
- `Mês` é um texto, e texto se ordena em ordem alfabética: abr, ago, dez, fev. A coluna precisa ser classificada por `MesNumero`. Já `AnoMes` se ordena sozinha, porque `2025-01` vem antes de `2025-02`.

## Uma série para acompanhar

Os exemplos usam cinco meses de uma loja. Os dados de março vão só até o dia 5:

| AnoMes | Total vendas | Acumulado no ano | Mês anterior | Crescimento |
|---|---|---|---|---|
| 2024-11 | 1.000 | 1.000 | em branco | em branco |
| 2024-12 | 1.500 | 2.500 | 1.000 | 50% |
| 2025-01 | 1.200 | 1.200 | 1.500 | −20% |
| 2025-02 | 1.800 | 3.000 | 1.200 | 50% |
| 2025-03 | 450 | 3.450 | 1.800 | −75% |

As próximas seções explicam de onde sai cada coluna.

## Acumulado no ano

```dax
Vendas acumuladas no ano =
IF(
    NOT ISBLANK([Total vendas]),
    TOTALYTD([Total vendas], Calendario[Data])
)
```

`TOTALYTD` soma do primeiro dia do ano até a última data do contexto. Em fevereiro de 2025, são 1.200 + 1.800 = 3.000. Repare em janeiro: o acumulado volta a 1.200, porque o ano recomeçou. Os 2.500 de 2024 ficaram para trás.

O `IF` cuida da aparência. O calendário vai até dezembro, e sem ele os meses que ainda não aconteceram repetiriam 3.450, como uma linha reta que parece dado.

Empresas com ano fiscal diferente do ano civil informam o fim do ano como argumento a mais, por exemplo `"6/30"`. Qual é o caso do time é uma pergunta para o mentor.

## Mês anterior e crescimento

```dax
Vendas mês anterior =
CALCULATE(
    [Total vendas],
    DATEADD(Calendario[Data], -1, MONTH)
)
```

`DATEADD` pega as datas do contexto e as desloca. Em fevereiro, devolve os dias de janeiro, e o `CALCULATE` troca um conjunto pelo outro. Com `-1, YEAR`, a comparação passa a ser com o mesmo mês do ano passado, melhor para negócios com sazonalidade.

O crescimento é a diferença dividida pelo que havia **antes**:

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

`VAR` guarda um resultado com nome e deixa a fórmula legível. Em janeiro de 2025: (1.200 − 1.500) / 1.500 = −20%. Em novembro de 2024, não há mês anterior, e o `DIVIDE` devolve em branco.

O `IF` protege dois casos:

- **Vários meses no contexto.** Na linha de um ano inteiro, "mês anterior" não faz sentido. `HASONEVALUE` só deixa calcular quando há um único mês.
- **Mês sem venda.** Sem a proteção, um mês futuro mostraria queda de 100%.

## O último mês quase sempre engana

Volte à série: março mostra −75%. A fórmula está certa. O que não está certo é concluir que a loja quebrou, porque os dados de março param no dia 5.

| Comparação | Fevereiro | Março | Resultado |
|---|---|---|---|
| Mês inteiro contra 5 dias | 1.800 | 450 | −75% |
| 5 dias contra 5 dias | 300 | 450 | +50% |

Com a mesma quantidade de dias, março está melhor. Antes de levar um número assim para uma reunião, vale perguntar: o mês está fechado? A carga está completa? Falta algum tipo de venda? Um bom relatório mostra a data da última venda e destaca o último mês **fechado**.

## A forma clássica e a baseada em calendário

As funções acima formam a inteligência de tempo **clássica**. A documentação já recomenda outra, a **baseada em calendário**, em que se define um calendário no modelo, dizendo qual coluna é ano, mês e semana, e se passa o nome dele à função. Ela aceita semanas, calendários de varejo e datas com falhas.

Em dezembro de 2026, essa forma continua marcada como versão prévia. A clássica é a que aparece nos relatórios existentes, e por isso vem primeiro. Usar um recurso em prévia no trabalho é uma decisão do time.

## Confusões comuns

**"Datas fixas no calendário são mais simples."** `CALENDAR(DATE(2022,1,1), DATE(2025,12,31))` funciona até a virada do ano. As vendas de 2026 ficam sem par e caem em "(Em branco)".

**"Uso só `Mês` no eixo."** Janeiro de todos os anos vira um ponto só. O eixo pede `AnoMes`, ou o ano junto.

**"Subiu 2%."** Se a margem foi de 8% para 10%, ela subiu 2 **pontos percentuais**, ou **25%** em relação ao que era. São duas contas diferentes, e o texto precisa dizer qual é.

**"O calendário está ligado, então tanto faz a qual data."** Se a relação ativa for com a data de envio, tudo parece funcionar, e nenhum mês bate com o banco.

## O que levar daqui

- Tabela de datas: um dia por linha, sem falhas, anos completos e limites tirados dos dados.
- `TOTALYTD` acumula e recomeça a cada ano. `DATEADD` desloca as datas.
- Crescimento é a diferença dividida pelo período anterior.
- Desconfie do último ponto da série. Mês incompleto parece queda.
