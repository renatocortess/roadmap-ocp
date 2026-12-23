---
titulo: Ler um notebook sem medo
resumo: Entender um notebook feito por outra pessoa, com células em SQL e Python, e saber em que ordem ele foi executado.
nivel: basico
tipo: aula
duracaoMin: 75
objetivos:
  - Identificar a linguagem e a função de cada célula de um notebook
  - Explicar por que a ordem de execução pode ser diferente da ordem na tela
  - Traduzir para SQL as operações mais comuns de PySpark
  - Reproduzir o resultado de um notebook com segurança
videos:
  - youtubeId: "jwILj55PYn0"
    titulo: "SQL e Python no Databricks"
    canal: "Wallace Camargo"
    idioma: pt
    duracaoSeg: 630
    descricao: "Cria um notebook com células em Python e em SQL sobre um CSV. Usa a Community Edition, descontinuada em 2025: na Free Edition você pula a criação do cluster, e o restante segue igual."
  - youtubeId: "zhUtu0J8LWg"
    titulo: "Tutorial - Notebook Basics | Databricks Academy"
    canal: "Databricks"
    idioma: en
    duracaoSeg: 279
    descricao: "Tutorial oficial da Databricks sobre o básico de notebooks, em menos de 5 minutos. Em inglês, de 2022."
referencias:
  - titulo: Notebooks do Databricks
    url: https://learn.microsoft.com/pt-br/azure/databricks/notebooks/
    descricao: Página inicial do assunto, com links para edição, execução e colaboração.
    tipo: documentacao
  - titulo: Desenvolver código em notebooks
    url: https://learn.microsoft.com/pt-br/azure/databricks/notebooks/notebooks-code
    descricao: Comandos %sql, %python e %md, e como o resultado de uma célula SQL chega ao Python.
    tipo: documentacao
  - titulo: Executar notebooks do Databricks
    url: https://learn.microsoft.com/pt-br/azure/databricks/notebooks/run-notebook
    descricao: Executar uma célula, várias ou todas, e como interromper.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Uma célula começa com `%sql` em um notebook cuja linguagem padrão é Python. O que isso significa?"
    opcoes:
      - texto: "O notebook inteiro passa a ser SQL a partir dali."
        explicacao: "O comando vale só para a célula em que aparece. A próxima volta à linguagem padrão."
      - texto: "Só aquela célula é executada como SQL."
        correta: true
        explicacao: "Os comandos com `%` no início trocam a linguagem da célula. É comum misturar SQL para consultar e Python para tratar."
      - texto: "A célula é um comentário e não é executada."
        explicacao: "Texto explicativo usa `%md`. Uma célula `%sql` roda normalmente."
  - tipo: quiz
    enunciado: "Ao lado das células aparece a última execução: a 1 e a 3 rodaram hoje às 10h, e a 2, que fica entre elas, rodou ontem. O que concluir?"
    opcoes:
      - texto: "Falta uma célula, que foi apagada."
        explicacao: "O horário só diz quando cada célula rodou. Ele não informa nada sobre células apagadas."
      - texto: "A célula 2 demorou um dia para terminar."
        explicacao: "O horário mostra quando ela foi executada. A duração aparece à parte."
      - texto: "A célula 2 está com erro."
        explicacao: "Um erro aparece como mensagem embaixo da célula. Um horário antigo não indica falha."
      - texto: "As células não rodaram na ordem da página, então o resultado da 3 pode estar baseado em dados de ontem."
        correta: true
        explicacao: "A célula 3 usou o que a 2 deixou na memória na véspera. Só uma execução completa, do zero, confirma o resultado."
  - tipo: quiz
    enunciado: "Qual SQL equivale a `df.filter(\"status = 'Aberta'\").groupBy(\"area\").count()`?"
    opcoes:
      - texto: "`SELECT area, COUNT(*) FROM df WHERE status = 'Aberta' GROUP BY area`"
        correta: true
        explicacao: "`filter` é o `WHERE`, `groupBy` é o `GROUP BY` e `count` conta as linhas de cada grupo."
      - texto: "`SELECT COUNT(area) FROM df WHERE status = 'Aberta'`"
        explicacao: "Isso daria um único número. O `groupBy` devolve uma linha por área."
      - texto: "`SELECT area, COUNT(*) FROM df GROUP BY area HAVING status = 'Aberta'`"
        explicacao: "O filtro vem antes do agrupamento, então é `WHERE`. Além disso, `status` não faz parte do grupo."
  - tipo: pratico
    enunciado: |
      Monte um notebook com as quatro células da aula. Depois:

      1. execute só a célula 4, com a sessão recém-iniciada, e anote a mensagem de erro;
      2. use **Limpar estado e executar tudo** e confira que agora funciona;
      3. escreva em uma célula de texto, em duas frases, por que o erro aconteceu.

      Está pronto quando o notebook rodar inteiro de uma vez, sem intervenção.
    solucao: |
      O erro é um `NameError`, dizendo que o nome `reservas` não está definido. A célula 4 usa uma variável criada na célula 3, e nada tinha sido executado ainda.

      Uma explicação possível para a célula de texto:

      ```text
      A célula 4 depende da variável "reservas", criada na célula 3.
      Em uma sessão nova essa variável não existe, então é preciso executar as células de cima antes.
      ```

      Se o erro não apareceu, a sessão ainda guardava a variável de uma execução anterior. Limpe o estado pelo menu **Executar** e tente de novo, começando pela célula 4.
---

Alguém do time manda um link: "o cálculo está neste notebook". Você abre e vê blocos de SQL, trechos de Python, gráficos e resultados sem data. Seu objetivo não é virar engenheiro de dados. É responder a três perguntas: de onde vêm os dados, o que foi feito com eles e se o resultado ainda vale.

## Um notebook é um documento que executa

Um **notebook** é uma página feita de **células**. Cada célula tem texto ou código, e o resultado aparece logo embaixo dela. A explicação, a consulta e o gráfico ficam no mesmo lugar.

A linguagem padrão aparece no alto da página. Uma célula pode usar outra, indicada na primeira linha:

| Começo da célula | O que é |
|---|---|
| `%sql` | SQL |
| `%python` | Python |
| `%md` | Texto formatado (Markdown) |
| nada | A linguagem padrão do notebook |

Para rodar código, o notebook precisa estar ligado a uma computação, escolhida no alto. Na Free Edition, é a opção serverless.

## Quatro células para praticar

Crie um notebook em **Novo**, **Notebook**, com Python como linguagem padrão. A primeira célula explica o objetivo:

```text
%md
## Reservas por status
Fonte: samples.wanderbricks.bookings
```

A segunda consulta com SQL, como no editor:

```sql
%sql
SELECT status, COUNT(*) AS reservas
FROM samples.wanderbricks.bookings
GROUP BY status
ORDER BY reservas DESC
```

A terceira carrega a mesma tabela em Python:

```python
reservas = spark.read.table("samples.wanderbricks.bookings")
display(reservas.limit(5))
```

E a quarta faz em Python o que a segunda fez em SQL:

```python
from pyspark.sql import functions as F

resumo = (
    reservas
    .groupBy("status")
    .agg(F.count("*").alias("reservas"))
    .orderBy(F.col("reservas").desc())
)
display(resumo)
```

Execute uma célula com **Shift+Enter**. As células 2 e 4 devolvem os mesmos números. São dois jeitos de escrever a mesma pergunta.

## Python que você já sabe ler

O Python desses notebooks quase sempre usa **PySpark**, a biblioteca que processa dados no Databricks. O objeto principal é o **DataFrame**, que pode ser lido como "uma tabela na memória". As operações têm par direto em SQL:

| PySpark | SQL |
|---|---|
| `spark.read.table("a.b.c")` | `FROM a.b.c` |
| `.select("x", "y")` | `SELECT x, y` |
| `.filter("x > 10")` ou `.where(...)` | `WHERE x > 10` |
| `.groupBy("x").agg(...)` | `GROUP BY x` |
| `.join(outra, "id", "left")` | `LEFT JOIN outra USING (id)` |
| `.withColumn("novo", ...)` | `SELECT *, ... AS novo` |
| `.orderBy(...)` | `ORDER BY ...` |

Leia de cima para baixo: cada linha recebe a tabela da anterior e devolve outra. `display()` mostra o resultado. Muitas vezes você nem precisa ler o Python inteiro, porque existe `spark.sql("SELECT ...")`, que é SQL dentro de Python.

## A ordem de execução é o que engana

As células podem ser executadas em qualquer ordem. O notebook guarda na memória as variáveis criadas, e vale **a última execução**, e não a posição na página. Três situações comuns:

- Alguém alterou a célula 2 e não executou de novo a 4. O resultado da 4 é antigo.
- Uma célula que criava uma variável foi apagada. Para quem criou funciona, porque a variável ainda está na memória. Para você, dá erro.
- O gráfico foi salvo há dois meses. Os dados mudaram, e ele não.

Ao lado do botão de executar, cada célula mostra quando rodou pela última vez e quanto demorou. Passe o mouse para ver os detalhes. Se uma célula de cima é mais recente que uma de baixo, desconfie.

O teste definitivo é começar do zero, com a opção **Limpar estado e executar tudo**, no menu **Executar**. Ela apaga as variáveis da memória antes de rodar. Se rodar até o fim, o resultado é reproduzível.

## Antes de executar o notebook de outra pessoa

Ler não altera nada. Executar pode alterar. Procure por comandos que gravam:

```text
INSERT, UPDATE, DELETE, MERGE, DROP, CREATE OR REPLACE
.write, .saveAsTable(...)
```

Se encontrar algum, **não execute** antes de falar com o autor. Um **Executar tudo** pode regravar uma tabela usada por relatórios. O caminho seguro é clonar o notebook para a sua pasta e trocar o destino por uma tabela sua, ou remover a célula que grava.

## Um roteiro de leitura

1. Leia o título e as células de texto. Qual pergunta ele responde?
2. Ache as fontes: procure `FROM`, `read.table` e `JOIN`.
3. Ache os filtros: `WHERE`, `filter`. É neles que os números costumam divergir.
4. Veja o que é uma linha no resultado final.
5. Procure gravações.
6. Confira a data da última execução.

## Erros comuns

**"NameError: name 'x' is not defined".** A célula que cria `x` ainda não rodou nesta sessão. Execute as de cima.

**Copiar um número de um notebook parado.** Execute de novo antes de usar em um relatório.

**Usar um notebook como fonte de relatório.** Notebook é para explorar e processar. O relatório deve ler uma tabela ou uma view.

**Editar o notebook original.** Clone primeiro. Outras pessoas podem estar com ele aberto, e as edições aparecem para todos.

## O que levar daqui

- Cada célula tem uma linguagem; `%sql`, `%python` e `%md` indicam qual.
- PySpark se lê como SQL em passos.
- Vale a ordem de execução, e não a ordem na página.
- Limpar o estado e executar tudo é a prova de que o resultado se repete.
- Procure comandos que gravam antes de executar o notebook de alguém.
