---
titulo: SQL warehouse e editor SQL
resumo: Rodar consultas sem notebook, entender o que é um warehouse e evitar custo com computação ligada sem necessidade.
nivel: basico
tipo: aula
duracaoMin: 75
objetivos:
  - Explicar o que é um SQL warehouse e por que ele liga e desliga
  - Rodar, salvar e parametrizar uma consulta no editor SQL
  - Reconhecer o que gera custo em um warehouse
  - Adaptar uma consulta de T-SQL para o SQL do Databricks
videos:
  - youtubeId: "7bBcJcHZ0eo"
    titulo: "AI/BI Genie + Databricks SQL Serverless + Unity Catalog Demo using Airbnb Valencia Data (Portuguese)"
    canal: "Caio Moreno"
    idioma: pt
    duracaoSeg: 620
    descricao: "Demonstração de Databricks SQL com warehouse serverless, Unity Catalog e Genie sobre dados de aluguel de imóveis. O título é em inglês, mas a narração é em português."
  - youtubeId: "Om_2bgB9wc0"
    titulo: "Exploring SQL Editor, Queries and Query History in Databricks Free Edition"
    canal: "Data Science Basics | AI"
    idioma: en
    duracaoSeg: 915
    descricao: "Percorre o editor SQL na Free Edition, com consultas salvas e histórico. Em inglês; é o que mostra a tela mais parecida com a que você vai usar."
  - youtubeId: "xOxASzUHg_s"
    titulo: "Getting Started on Databricks SQL for Users"
    canal: "Databricks"
    idioma: en
    duracaoSeg: 1066
    descricao: "Apresentação oficial do Databricks SQL para quem consome dados. Em inglês, de 2024, com 18 minutos."
referencias:
  - titulo: Conectar-se a um SQL warehouse
    url: https://learn.microsoft.com/pt-br/azure/databricks/compute/sql-warehouse/
    descricao: O que é, como iniciar e em que situações ele liga sozinho. A tradução chama de depósito ou armazém SQL.
    tipo: documentacao
  - titulo: Criar um SQL warehouse
    url: https://learn.microsoft.com/pt-br/azure/databricks/compute/sql-warehouse/create
    descricao: Tamanho, parada automática e escala. Útil para entender a configuração, mesmo sem permissão para criar.
    tipo: documentacao
  - titulo: Editor SQL do Databricks
    url: https://learn.microsoft.com/pt-br/azure/databricks/sql/user/sql-editor/
    descricao: Mapa da tela e links para parâmetros, resultados e atalhos.
    tipo: documentacao
  - titulo: Limitações da Databricks Free Edition
    url: https://docs.databricks.com/aws/pt/getting-started/free-edition-limitations
    descricao: O que a edição gratuita permite e o que acontece quando a cota acaba.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O warehouse está parado e você executa uma consulta nele. O que acontece?"
    opcoes:
      - texto: "A consulta falha, e você precisa pedir a um administrador para ligá-lo."
        explicacao: "Quem tem permissão de uso não precisa do administrador para isso."
      - texto: "A consulta roda, porque os dados não dependem do warehouse."
        explicacao: "Os dados ficam guardados à parte, mas alguém precisa processá-los. Sem computação, não há resposta."
      - texto: "O warehouse liga sozinho, e a consulta roda em seguida."
        correta: true
        explicacao: "Se você tem permissão para usá-lo, a execução o inicia. Por isso a primeira consulta do dia demora mais."
  - tipo: quiz
    enunciado: "Qual situação gera custo sem trazer nenhum resultado?"
    opcoes:
      - texto: "Uma tabela grande que ninguém consulta, com o warehouse parado."
        explicacao: "Há o custo de armazenamento, que é pequeno. A computação parada não cobra."
      - texto: "Um warehouse ligado e ocioso, esperando a parada automática."
        correta: true
        explicacao: "Ele cobra enquanto está ligado, com ou sem consulta. Por isso a parada automática deve ser curta."
      - texto: "Uma consulta salva que ninguém executou."
        explicacao: "Consulta salva é só texto. Ela só consome quando roda."
  - tipo: quiz
    enunciado: "Qual versão funciona no Databricks para trazer as 5 reservas de maior valor?"
    opcoes:
      - texto: "`SELECT * FROM samples.wanderbricks.bookings ORDER BY total_amount DESC LIMIT 5`"
        correta: true
        explicacao: "No SQL do Databricks o limite vai no fim, com `LIMIT`."
      - texto: "`SELECT TOP (5) * FROM samples.wanderbricks.bookings ORDER BY total_amount DESC`"
        explicacao: "`TOP` é do T-SQL. O Databricks não reconhece."
      - texto: "`SELECT * FROM samples.wanderbricks.bookings LIMIT 5 ORDER BY total_amount DESC`"
        explicacao: "A ordem está trocada. O `LIMIT` vem depois do `ORDER BY`."
  - tipo: pratico
    enunciado: |
      No editor SQL, escreva uma consulta que mostre, por **tipo de imóvel**, o número de reservas e o valor total, do maior para o menor valor. Use `samples.wanderbricks.bookings` e `samples.wanderbricks.properties`.

      Salve com um nome que diga o que ela responde e pare o warehouse ao terminar.

      Está pronto quando a soma da coluna de reservas for igual ao `COUNT(*)` da tabela `bookings`.
    solucao: |
      ```sql
      SELECT
          p.property_type            AS tipo_de_imovel,
          COUNT(*)                   AS reservas,
          ROUND(SUM(b.total_amount), 2) AS valor_total
      FROM samples.wanderbricks.bookings AS b
      LEFT JOIN samples.wanderbricks.properties AS p
          ON p.property_id = b.property_id
      GROUP BY p.property_type
      ORDER BY valor_total DESC;

      SELECT COUNT(*) AS reservas FROM samples.wanderbricks.bookings;
      ```

      O `LEFT JOIN` mantém reservas sem imóvel correspondente, que apareceriam com tipo nulo. Se a soma ficar **maior** que o total, algum `property_id` se repete em `properties`: lembre que o Databricks não impede duplicatas.

      Um bom nome para salvar é "Reservas por tipo de imóvel". "Consulta 1" não ajuda ninguém.
---

Você sabe SQL e só quer fazer uma pergunta aos dados. Não precisa de notebook, de Python nem de instalar nada: o Databricks tem um editor SQL no navegador. O que é novo em relação ao SSMS é uma escolha antes de rodar, a de **quem vai processar** a consulta.

## O que é um SQL warehouse

No SQL Server, o servidor guarda e processa. No Databricks, os dados ficam em arquivos, e um **SQL warehouse** é o conjunto de máquinas que você liga para processar consultas SQL. O nome confunde: ele não guarda dados. A documentação em português traduz de várias formas, como "depósito" ou "armazém SQL".

O ciclo de vida é este:

1. Está parado. Não cobra e não responde.
2. Alguém executa uma consulta, abre um painel ou atualiza o Power BI. Ele liga sozinho.
3. Fica ligado, atendendo a todos que o usam.
4. Passa um tempo sem uso, e a **parada automática** o desliga.

Existem tipos diferentes. O **serverless** (sem servidor) liga em segundos, porque as máquinas já estão prontas do lado da Databricks. Os tipos Pro e clássico sobem máquinas na conta da empresa e demoram mais. A Databricks recomenda o serverless quando disponível.

## Rodar a primeira consulta

1. Na barra lateral, clique em **Editor SQL**.
2. No alto, escolha o warehouse. Na Free Edition há um só. Na empresa, pergunte qual é o do seu time.
3. Cole e execute:

```sql
SELECT
    status,
    COUNT(*)                    AS reservas,
    ROUND(AVG(total_amount), 2) AS valor_medio
FROM samples.wanderbricks.bookings
GROUP BY status
ORDER BY reservas DESC;
```

A primeira execução pode demorar, porque o warehouse está ligando. As seguintes são rápidas. O resultado aparece embaixo, e o botão **+** ao lado dele cria um gráfico a partir da mesma consulta.

Dê um nome à consulta para guardá-la. Ela pode ser compartilhada, e quem recebe continua precisando de permissão nas tabelas.

## Parâmetros: a mesma consulta para vários casos

Em vez de editar o filtro a cada uso, escreva um parâmetro com dois-pontos:

```sql
SELECT
    date_trunc('MONTH', check_in) AS mes,
    COUNT(*)                      AS reservas,
    ROUND(SUM(total_amount), 2)   AS valor_total
FROM samples.wanderbricks.bookings
WHERE status = :status
GROUP BY date_trunc('MONTH', check_in)
ORDER BY mes;
```

O editor cria um campo `status` acima do resultado. Digite um dos valores que apareceram na consulta anterior, exatamente como está escrito lá, porque a comparação diferencia maiúsculas de minúsculas. Como nas procedures do SQL Server, o valor é tratado como dado, e nunca como comando.

## Do T-SQL para o Databricks

| T-SQL | Databricks SQL |
|---|---|
| `SELECT TOP (10) …` | `SELECT … LIMIT 10` |
| `GETDATE()` | `current_timestamp()` |
| `DATEFROMPARTS(YEAR(d), MONTH(d), 1)` | `date_trunc('MONTH', d)` |
| `N'texto'` | `'texto'` |
| `[Nome com espaço]` | `` `Nome com espaço` `` |
| `ISNULL(a, 0)` | `COALESCE(a, 0)` |

Muita coisa não muda: `JOIN`, `GROUP BY`, `HAVING`, `WITH` e as funções de janela. `COALESCE` funciona nos dois, então prefira sempre ele. A outra diferença que pega de surpresa é a comparação de texto. No AdventureWorks, `'black'` e `'Black'` são iguais; aqui, por padrão, são diferentes.

## O que gera custo

O warehouse cobra **pelo tempo ligado**, conforme o tamanho, e não por consulta. Ligado e ocioso também cobra. Três hábitos cuidam disso:

- **Confira a parada automática.** O padrão é 10 minutos no serverless e 45 nos outros tipos. Quem configura é o administrador.
- **Filtre cedo e liste colunas.** Os dados são guardados por coluna, então `SELECT *` em uma tabela larga lê muito mais do que o necessário.
- **Desligue quando for o último a usar.** Em um warehouse compartilhado, não pare nada sem combinar: outras pessoas podem estar no meio de uma consulta.

O `LIMIT` ajuda a ler o resultado, mas não garante economia. Com `ORDER BY` ou `GROUP BY`, o banco processa tudo antes de cortar.

Na **Free Edition** não há cobrança, e sim cota. Você tem um warehouse no menor tamanho (2X-Small). Se a cota acabar, a computação para pelo resto do dia; em casos extremos, pelo resto do mês. Os dados não se perdem.

## Erros comuns

**Tabela enorme no warehouse pequeno.** O catálogo `samples` tem o esquema `tpch`, com cerca de 1 TB. Uma soma sem filtro ali pode consumir a sua cota do dia. Para treinar, use `wanderbricks` ou `nyctaxi`.

**Achar que travou.** Veja o estado do warehouse antes de clicar de novo. Se está iniciando, espere.

**Texto que não casa.** `WHERE status = 'Confirmed'` não acha `confirmed`. Liste os valores antes com `SELECT DISTINCT`.

**"Você não tem permissão para usar este warehouse."** Permissão no warehouse e permissão na tabela são separadas. Diga qual das duas falta ao pedir acesso.

## O que levar daqui

- SQL warehouse é computação, e não armazenamento.
- Ele liga ao receber uma consulta e desliga sozinho depois de um tempo parado.
- O custo é por tempo ligado, até quando ninguém está usando.
- Quase todo o seu T-SQL serve: troque `TOP` por `LIMIT` e cuide das maiúsculas.
- Salve consultas com nomes que digam o que elas respondem.
