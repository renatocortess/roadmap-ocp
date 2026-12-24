---
titulo: Ler um notebook sem medo
resumo: Entender um notebook feito por outra pessoa, com células em SQL e Python, e avaliar se o resultado ainda vale.
nivel: basico
tipo: aula
duracaoMin: 50
objetivos:
  - Identificar a linguagem de cada célula de um notebook
  - Explicar por que o resultado na tela pode estar desatualizado
  - Traduzir para SQL as operações mais comuns de PySpark
  - Diagnosticar uma variável que não existe na sessão
  - Reconhecer uma célula que altera dados antes de executá-la
videos:
  - youtubeId: "jwILj55PYn0"
    titulo: "SQL e Python no Databricks"
    canal: "Wallace Camargo"
    idioma: pt
    duracaoSeg: 630
    descricao: "Mostra um notebook com células em Python e em SQL sobre um mesmo arquivo. Usa a Community Edition, descontinuada em 2025, então a tela é diferente da atual; repare em como as duas linguagens convivem."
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
  - titulo: Usar Apache Spark no Azure Databricks
    url: https://learn.microsoft.com/pt-br/training/modules/use-apache-spark-azure-databricks/
    descricao: Módulo do Microsoft Learn em português. Para este assunto, leia as unidades "Conhecer o Spark" e "Usar o Spark em notebooks", e pule a criação de cluster e o exercício, que pedem um ambiente do Azure.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Uma célula começa com `%sql` em um notebook cuja linguagem padrão é Python. O que isso significa?"
    opcoes:
      - texto: "O notebook inteiro passa a ser SQL a partir dali."
        explicacao: "Pense no alcance do comando. A célula seguinte, sem nada no começo, continuaria em qual linguagem?"
      - texto: "Só aquela célula é executada como SQL."
        correta: true
        explicacao: "Os comandos com `%` no início trocam a linguagem da célula. É comum misturar SQL para consultar e Python para tratar."
      - texto: "A célula é um comentário e não é executada."
        explicacao: "Texto explicativo usa outro comando. Esta célula roda normalmente."
      - texto: "O Python da célula é convertido em SQL."
        explicacao: "O Databricks não traduz o código. Ele espera que o conteúdo já esteja na linguagem indicada."
  - tipo: quiz
    enunciado: "Ao lado das células aparece a última execução: a 1 e a 3 rodaram hoje às 10h, e a 2, que fica entre elas e trata os dados, rodou ontem. O que concluir?"
    opcoes:
      - texto: "A célula 2 demorou um dia para terminar."
        explicacao: "O horário mostra quando ela foi executada. A duração é outra informação."
      - texto: "A célula 2 está com erro."
        explicacao: "Um erro aparece como mensagem embaixo da célula. Um horário antigo não indica falha."
      - texto: "O resultado da 3 pode estar baseado em dados de ontem."
        correta: true
        explicacao: "A célula 3 usou o que a 2 deixou na memória na véspera. Só uma execução completa, do zero, confirma o resultado."
      - texto: "O notebook foi executado de cima para baixo, sem problema."
        explicacao: "Nesse caso, os três horários seriam próximos e estariam em sequência."
  - tipo: quiz
    enunciado: "Qual SQL equivale a `df.filter(\"status = 'Aberta'\").groupBy(\"area\").count()`?"
    opcoes:
      - texto: "`SELECT COUNT(area) FROM df WHERE status = 'Aberta'`"
        explicacao: "Isso daria um único número. Veja o que o `groupBy` faz com o resultado."
      - texto: "`SELECT area, COUNT(*) FROM df GROUP BY area HAVING status = 'Aberta'`"
        explicacao: "Compare a ordem dos passos no Python com o momento em que cada filtro do SQL atua."
      - texto: "`SELECT area, status, COUNT(*) FROM df GROUP BY area, status`"
        explicacao: "Aqui todos os status entram na conta, e o grupo tem uma coluna a mais."
      - texto: "`SELECT area, COUNT(*) FROM df WHERE status = 'Aberta' GROUP BY area`"
        correta: true
        explicacao: "`filter` é o `WHERE`, `groupBy` é o `GROUP BY` e `count` conta as linhas de cada grupo."
  - tipo: quiz
    enunciado: |
      Carla abre o notebook de um colega, executa só a última célula e recebe:

      ```text
      NameError: name 'reservas' is not defined
      ```

      Para o colega, a mesma célula funcionou. Qual é a causa mais provável?
    opcoes:
      - texto: "A célula que cria `reservas` não rodou na sessão da Carla."
        correta: true
        explicacao: "A variável existe só na memória de quem executou a célula que a cria. Em uma sessão nova, é preciso rodar as de cima antes."
      - texto: "A tabela `reservas` foi apagada do catálogo."
        explicacao: "O erro fala de um nome do Python, e não de uma tabela. Tabela ausente dá outra mensagem."
      - texto: "Carla não tem permissão para ler os dados."
        explicacao: "Falta de permissão aparece com esse motivo na mensagem. Aqui o Python nem chegou a procurar dados."
      - texto: "O notebook está na linguagem errada."
        explicacao: "A mensagem é do Python, então a célula foi lida como Python, como deveria."
  - tipo: quiz
    enunciado: "O colega que fez um notebook está de férias, e você só quer entender o resultado. Qual destas células **não** deve ser executada sem falar com ele?"
    opcoes:
      - texto: "`display(resumo.limit(20))`"
        explicacao: "Ela mostra vinte linhas na tela. Nada é gravado."
      - texto: "`resumo.write.mode(\"overwrite\").saveAsTable(\"vendas.ouro.resumo\")`"
        correta: true
        explicacao: "Ela substitui o conteúdo de uma tabela da camada ouro, que pode alimentar relatórios. Ler o notebook é seguro; gravar, não."
      - texto: "`resumo = vendas.groupBy(\"area\").count()`"
        explicacao: "Ela cria uma variável na memória da sessão. As tabelas do catálogo não mudam."
      - texto: "`vendas = spark.read.table(\"vendas.ouro.pedidos\")`"
        explicacao: "Repare no verbo do comando: ele traz dados para a sessão, sem devolver nada."
  - tipo: quiz
    enunciado: |
      `reservas` tem estas linhas:

      | id | status | valor |
      |---|---|---|
      | 1 | confirmed | 100 |
      | 2 | cancelled | 300 |
      | 3 | confirmed | 250 |

      O que mostra o código abaixo?

      ```python
      display(
          reservas
          .filter("status = 'confirmed'")
          .orderBy(F.col("valor").desc())
          .select("id")
      )
      ```
    opcoes:
      - texto: "1 e 3, nesta ordem"
        explicacao: "As linhas estão certas. Confira a coluna e o sentido da ordenação."
      - texto: "2, 3 e 1, nesta ordem"
        explicacao: "A ordenação está certa. Um dos passos anteriores deixa uma linha de fora."
      - texto: "3 e 1, nesta ordem"
        correta: true
        explicacao: "O filtro mantém as linhas 1 e 3. Do maior valor para o menor, vem a 3, com 250, e depois a 1, com 100."
      - texto: "250 e 100, nesta ordem"
        explicacao: "Você acompanhou bem o filtro e a ordem. Veja que coluna o último passo escolhe."
---

Alguém do time manda um link: "o cálculo está neste notebook". Você abre e vê blocos de SQL, trechos de Python, gráficos e resultados sem data. Seu objetivo não é virar engenheiro de dados. É responder a três perguntas: de onde vêm os dados, o que foi feito com eles e se o resultado ainda vale.

## Um notebook é um documento que executa

Um **notebook** é uma página feita de **células**. Cada célula tem texto ou código, e o resultado aparece logo embaixo dela. A explicação, a consulta e o gráfico ficam no mesmo lugar.

O notebook tem uma linguagem padrão, mostrada no alto da página. Uma célula pode usar outra, indicada na primeira linha. A troca vale só para ela:

| Começo da célula | O que é |
|---|---|
| `%sql` | SQL |
| `%python` | Python |
| `%md` | Texto formatado (Markdown) |
| nada | A linguagem padrão do notebook |

Para rodar código, o notebook precisa estar ligado a uma computação, assim como uma consulta precisa de um SQL warehouse.

## Quatro células, lidas uma a uma

Este é um notebook pequeno, com Python como linguagem padrão. A primeira célula explica o objetivo e a fonte:

```text
%md
## Reservas por status
Fonte: samples.wanderbricks.bookings
```

A segunda consulta com SQL:

```sql
%sql
SELECT status, COUNT(*) AS reservas
FROM samples.wanderbricks.bookings
GROUP BY status
ORDER BY reservas DESC
```

A terceira carrega a mesma tabela em Python e guarda em uma variável chamada `reservas`:

```python
reservas = spark.read.table("samples.wanderbricks.bookings")
```

E a quarta faz em Python o que a segunda fez em SQL:

```python
from pyspark.sql import functions as F

resumo = (
    reservas                                      # a tabela da célula 3
    .groupBy("status")                            # GROUP BY status
    .agg(F.count("*").alias("reservas"))          # COUNT(*) AS reservas
    .orderBy(F.col("reservas").desc())            # ORDER BY reservas DESC
)
display(resumo)                                   # mostra na tela
```

As células 2 e 4 devolvem os mesmos números. São dois jeitos de escrever a mesma pergunta. Repare em uma diferença: a 2 funciona sozinha, e a 4 depende de a 3 ter rodado antes.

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

Leia de cima para baixo: cada linha recebe a tabela da anterior e devolve outra. Acompanhe com quatro solicitações:

| id | area | status |
|---|---|---|
| 1 | TI | Aberta |
| 2 | TI | Aprovada |
| 3 | Financeiro | Aberta |
| 4 | TI | Aberta |

```python
solicitacoes.filter("status = 'Aberta'").groupBy("area").count()
```

O `filter` deixa passar 1, 3 e 4. O `groupBy` com `count` devolve TI com 2 e Financeiro com 1. Muitas vezes você nem precisa ler o Python inteiro, porque existe `spark.sql("SELECT ...")`, que é SQL dentro de Python.

## A ordem de execução é o que engana

As células podem ser executadas em qualquer ordem. O notebook guarda na memória da **sessão** as variáveis criadas, e vale a última execução, e não a posição na página.

| Situação | O que se vê | O que é verdade |
|---|---|---|
| A célula 2 foi alterada, e a 4 não rodou de novo | Um resultado embaixo da 4 | Ele veio da versão antiga da 2 |
| A célula que criava uma variável foi apagada | Para o autor, tudo funciona | Para qualquer outra pessoa, dá erro |
| O gráfico foi salvo há dois meses | Um gráfico normal, sem aviso | Os dados mudaram, e ele não |

Cada célula mostra quando rodou pela última vez. Se uma célula de cima é mais recente que uma de baixo, desconfie do resultado de baixo.

O teste definitivo é começar do zero: apagar as variáveis da memória e executar tudo, em ordem. Se rodar até o fim, o resultado é **reproduzível**, isto é, outra pessoa consegue chegar ao mesmo número.

É também o que explica o erro mais visto por quem abre o notebook de alguém:

```text
NameError: name 'reservas' is not defined
```

A variável existe na sessão do autor. Na sua, a célula que a cria ainda não rodou.

## Ler é seguro, executar pode não ser

Ler não altera nada. Executar pode alterar. Estes são os sinais de que uma célula **grava**:

```text
INSERT, UPDATE, DELETE, MERGE, DROP, CREATE OR REPLACE
.write, .saveAsTable(...)
```

Um "executar tudo" em um notebook com uma dessas linhas pode regravar uma tabela usada por relatórios. O caminho prudente é falar com o autor, ou trabalhar em uma cópia do notebook que grave em outro lugar.

## Um roteiro de leitura

1. O título e as células de texto: qual pergunta o notebook responde?
2. As fontes: `FROM`, `read.table` e `JOIN`.
3. Os filtros: `WHERE` e `filter`. É neles que os números costumam divergir.
4. O que é uma linha no resultado final.
5. As gravações.
6. A data da última execução.

## Confusões comuns

**Copiar um número de um notebook parado.** O resultado na tela é uma foto. Ele não se atualiza quando os dados mudam.

**Usar um notebook como fonte de relatório.** Notebook é para explorar e processar. O relatório deve ler uma tabela ou uma view.

**Achar que a edição é só sua.** O notebook é compartilhado, e as mudanças aparecem para todos. Quem quer experimentar trabalha em uma cópia.

## O que levar daqui

- Cada célula tem uma linguagem. `%sql`, `%python` e `%md` indicam qual.
- PySpark se lê como SQL em passos.
- Vale a ordem de execução, e não a ordem na página.
- Rodar tudo do zero é a prova de que o resultado se repete.
- Procure comandos que gravam antes de executar o notebook de alguém.
