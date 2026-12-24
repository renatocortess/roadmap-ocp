---
titulo: SQL warehouse e o SQL do Databricks
resumo: Entender quem processa uma consulta no Databricks, o que gera custo e o que muda em relação ao T-SQL.
nivel: basico
tipo: aula
duracaoMin: 60
objetivos:
  - Explicar o que é um SQL warehouse e por que ele liga e desliga
  - Reconhecer o que gera custo em um warehouse e o que não economiza
  - Escolher a versão correta de uma consulta ao passar do T-SQL para o Databricks
  - Diagnosticar uma consulta que não devolve nada por causa de maiúsculas
  - Diferenciar permissão no warehouse de permissão na tabela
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
    descricao: "Percorre o editor SQL na Free Edition, com consultas salvas e histórico. Em inglês; bom para ver como é a tela em que as consultas desta aula rodam."
  - youtubeId: "xOxASzUHg_s"
    titulo: "Getting Started on Databricks SQL for Users"
    canal: "Databricks"
    idioma: en
    duracaoSeg: 1066
    descricao: "Opcional: apresentação oficial do Databricks SQL para quem consome dados. Em inglês, de 2024, com 18 minutos."
referencias:
  - titulo: Conectar-se a um SQL warehouse
    url: https://learn.microsoft.com/pt-br/azure/databricks/compute/sql-warehouse/
    descricao: O que é, como inicia e em que situações liga sozinho. A tradução chama de depósito ou armazém SQL.
    tipo: documentacao
  - titulo: Criar um SQL warehouse
    url: https://learn.microsoft.com/pt-br/azure/databricks/compute/sql-warehouse/create
    descricao: Leia as partes de tamanho, parada automática e escala, que explicam de onde vem o custo.
    tipo: documentacao
  - titulo: Editor SQL do Databricks
    url: https://learn.microsoft.com/pt-br/azure/databricks/sql/user/sql-editor/
    descricao: Mapa da tela e links para parâmetros, resultados e atalhos.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O warehouse está parado, e alguém com permissão para usá-lo executa uma consulta. O que acontece?"
    opcoes:
      - texto: "A consulta falha até um administrador ligar o warehouse."
        explicacao: "Quem tem permissão de uso não precisa do administrador para isso."
      - texto: "A consulta roda na hora, porque os dados não dependem do warehouse."
        explicacao: "Os dados ficam guardados à parte, mas alguém precisa processá-los. Sem computação, não há resposta."
      - texto: "O warehouse liga sozinho, e a consulta roda em seguida."
        correta: true
        explicacao: "A execução o inicia. Por isso a primeira consulta do dia demora mais que as seguintes."
      - texto: "A consulta entra em uma fila e roda na próxima hora cheia."
        explicacao: "Não há horário marcado. Pense no que dispara o início do warehouse."
  - tipo: quiz
    enunciado: "Qual situação gasta computação sem trazer nenhum resultado?"
    opcoes:
      - texto: "Uma tabela grande que ninguém consulta, com o warehouse parado."
        explicacao: "Há o custo de armazenamento, que é outro. A computação está parada."
      - texto: "Um warehouse ligado e ocioso, esperando a parada automática."
        correta: true
        explicacao: "Ele cobra enquanto está ligado, com ou sem consulta. Por isso a parada automática deve ser curta."
      - texto: "Uma consulta salva que ninguém executou."
        explicacao: "Consulta salva é só texto. Ela não ocupa nenhuma máquina."
      - texto: "Um painel com muitos gráficos que ninguém abriu hoje."
        explicacao: "Sem ninguém abrindo nem atualização agendada, o painel não pede nada ao warehouse."
  - tipo: quiz
    enunciado: "Qual versão funciona no Databricks para trazer as 5 reservas de maior valor?"
    opcoes:
      - texto: "`SELECT * FROM reservas ORDER BY valor DESC LIMIT 5`"
        correta: true
        explicacao: "No SQL do Databricks o limite vai no fim, com `LIMIT`, depois da ordenação."
      - texto: "`SELECT TOP (5) * FROM reservas ORDER BY valor DESC`"
        explicacao: "Essa forma é do T-SQL. O Databricks não a reconhece."
      - texto: "`SELECT * FROM reservas LIMIT 5 ORDER BY valor DESC`"
        explicacao: "As duas cláusulas certas estão aí. Repare na posição delas."
      - texto: "`SELECT * FROM reservas ORDER BY valor LIMIT 5`"
        explicacao: "A consulta roda. Confira em que sentido ela ordena."
  - tipo: quiz
    enunciado: |
      Uma pessoa quer economizar e escreve esta consulta sobre uma tabela de 1 TB:

      ```sql
      SELECT * FROM eventos ORDER BY valor DESC LIMIT 10;
      ```

      Por que ela ainda pode ser cara?
    opcoes:
      - texto: "Porque o `LIMIT` é ignorado em tabelas grandes."
        explicacao: "O resultado terá mesmo dez linhas. O custo está no que acontece antes delas."
      - texto: "Porque o warehouse cobra por linha devolvida."
        explicacao: "A cobrança segue o tempo ligado e o tamanho, e não o número de linhas do resultado."
      - texto: "Porque a tabela precisa ser copiada para o warehouse e fica lá."
        explicacao: "O warehouse lê os arquivos, mas não vira dono de uma cópia. Pense no trabalho que a ordenação exige."
      - texto: "Porque é preciso examinar a tabela toda para saber quais são as dez."
        correta: true
        explicacao: "Com `ORDER BY`, o corte acontece no fim. Um filtro por período e só as colunas necessárias reduziriam o que é lido."
  - tipo: quiz
    enunciado: |
      `SELECT DISTINCT status` mostra `confirmed`, `pending` e `cancelled`. A consulta abaixo devolve zero linhas:

      ```sql
      SELECT * FROM reservas WHERE status = 'Confirmed';
      ```

      Qual é a causa?
    opcoes:
      - texto: "Não há nenhuma reserva confirmada na tabela."
        explicacao: "A lista de valores mostra que há pelo menos uma. Compare o texto dela com o do filtro."
      - texto: "A comparação de texto diferencia maiúsculas de minúsculas."
        correta: true
        explicacao: "`'Confirmed'` e `'confirmed'` são valores diferentes aqui. No AdventureWorks, a mesma comparação traria as linhas."
      - texto: "Faltou o `N` antes do texto."
        explicacao: "O prefixo `N` é um costume do T-SQL. No Databricks, o texto vai só entre aspas simples."
      - texto: "O texto deveria estar entre aspas duplas."
        explicacao: "As aspas simples estão certas. O problema está dentro delas."
  - tipo: quiz
    enunciado: "Bruno tem permissão de leitura na tabela `vendas.ouro.pedidos`, mas o editor avisa que ele não pode usar o warehouse escolhido. O que ele deve pedir?"
    opcoes:
      - texto: "Permissão de leitura na tabela."
        explicacao: "Essa ele já tem. A mensagem fala de outro recurso."
      - texto: "Permissão de administrador, que resolve as duas coisas."
        explicacao: "Seria um acesso muito maior que o necessário para rodar uma consulta."
      - texto: "Permissão de uso em um warehouse."
        correta: true
        explicacao: "São controles separados: um diz quais dados ele lê, e o outro, em que computação ele pode rodar consultas."
      - texto: "Uma cópia da tabela em um esquema dele."
        explicacao: "A cópia também precisaria de computação para ser consultada, e o impedimento continuaria."
---

Você sabe SQL e só quer fazer uma pergunta aos dados. No Databricks, isso acontece em um editor no navegador, muito parecido com qualquer outro. O que é novo em relação ao SQL Server é uma escolha antes de rodar: **quem vai processar** a consulta. Dela dependem a espera, o custo e metade das mensagens de erro de quem começa.

## O que é um SQL warehouse

No SQL Server, o servidor guarda e processa. No Databricks, os dados ficam em arquivos, e um **SQL warehouse** é o conjunto de máquinas que se liga para processar consultas SQL. O nome confunde: ele **não guarda dados**. A documentação em português traduz de várias formas, como "depósito" ou "armazém SQL".

O ciclo de vida é este:

```text
Parado ──(alguém consulta)──> Ligando ──> Ligado ──(tempo sem uso)──> Parado
não cobra                                 cobra, com ou sem consulta   não cobra
```

Uma consulta no editor, um painel aberto ou uma atualização do Power BI bastam para ligá-lo. Ele atende a todos que o usam ao mesmo tempo e, depois de um período sem uso, a **parada automática** o desliga.

Existem tipos diferentes. O **serverless** (sem servidor) liga em segundos, porque as máquinas já estão prontas do lado da Databricks. Os tipos Pro e clássico sobem máquinas na conta da empresa e demoram mais.

Isso explica uma dúvida comum: a primeira consulta do dia demora, e a segunda é rápida. A primeira esperou o warehouse ligar. Clicar várias vezes em executar não ajuda.

## Ler uma consulta com parâmetro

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

Quase tudo é SQL conhecido. Há duas novidades. `date_trunc('MONTH', …)` leva qualquer data para o primeiro dia do mês dela, e assim o agrupamento separa os anos. E `:status` é um **parâmetro**: o editor mostra um campo para a pessoa preencher, e a mesma consulta serve a vários casos. Como nas procedures do SQL Server, o valor é tratado como dado, e nunca como comando.

O resultado tem este formato, com números inventados:

| mes | reservas | valor_total |
|---|---|---|
| 2025-01-01 | 120 | 48000.00 |
| 2025-02-01 | 95 | 39900.00 |

Consultas podem ser salvas e compartilhadas. Quem recebe continua precisando de permissão nas tabelas. Um nome como "Reservas por mês e status" ajuda mais que "Consulta 1".

## Do T-SQL para o Databricks

| T-SQL | Databricks SQL |
|---|---|
| `SELECT TOP (10) …` | `SELECT … LIMIT 10`, no fim da consulta |
| `GETDATE()` | `current_timestamp()` |
| `DATEFROMPARTS(YEAR(d), MONTH(d), 1)` | `date_trunc('MONTH', d)` |
| `N'texto'` | `'texto'` |
| `[Nome com espaço]` | `` `Nome com espaço` `` |
| `ISNULL(a, 0)` | `COALESCE(a, 0)` |

Muita coisa não muda: `JOIN`, `GROUP BY`, `HAVING`, `WITH` e as funções de janela. `COALESCE` funciona nos dois, então é uma boa escolha em qualquer lugar.

A diferença que pega de surpresa não está na tabela, porque não dá erro. É a **comparação de texto**. No AdventureWorks, `'black'` e `'Black'` são iguais. No Databricks, por padrão, são diferentes:

| Valor na tabela | Filtro | Encontra? |
|---|---|---|
| `confirmed` | `status = 'confirmed'` | Sim |
| `confirmed` | `status = 'Confirmed'` | Não |

O resultado é uma lista vazia, que parece dizer "não há nenhuma". Ver antes os valores existentes, com `SELECT DISTINCT status`, evita a conclusão errada.

## O que gera custo

O warehouse cobra **pelo tempo ligado**, conforme o tamanho, e não por consulta. Ligado e ocioso também cobra. O tempo da parada automática é configurado por quem administra. O padrão é 10 minutos no serverless e 45 nos outros tipos.

Compare o que reduz e o que não reduz o trabalho:

| Escolha | Efeito |
|---|---|
| Filtrar por período | Lê menos dados |
| Listar só as colunas necessárias | Lê menos, porque os dados são guardados por coluna |
| `SELECT *` em uma tabela larga | Lê todas as colunas, até as que ninguém vai olhar |
| `LIMIT 10` depois de `ORDER BY` ou `GROUP BY` | Mostra pouco, mas processa tudo antes de cortar |

O último item engana muita gente. Para saber quais são as dez maiores vendas, o banco precisa olhar todas.

Em um warehouse compartilhado, há também o outro lado: desligá-lo por economia, sem combinar, interrompe a consulta de outras pessoas.

Você pode ouvir falar da **Free Edition**, a versão gratuita do Databricks que aparece em muitos vídeos. Ela não cobra, e sim limita: há uma cota e, quando ela acaba, a computação para pelo resto do dia. Não é necessária para estudar este módulo, e nenhum dado da empresa deve ir para lá.

## Duas permissões diferentes

Para uma consulta responder, duas portas precisam estar abertas:

| Falta permissão em | O que se vê |
|---|---|
| Tabela | A consulta começa e falha, citando a tabela, o esquema ou o catálogo |
| Warehouse | Nem dá para usar aquela computação, qualquer que seja a tabela |

Um pedido de acesso que diz qual das duas falta é resolvido mais rápido. A aula sobre acessos detalha isso.

## Confusões comuns

**"O warehouse é o data warehouse da empresa."** Um é computação. O outro é um banco voltado a relatórios. O nome é infeliz.

**"Travou."** O mais provável é que o warehouse esteja ligando. O estado aparece ao lado do nome.

**"Coloquei `LIMIT`, então não custa nada."** O limite corta o que se vê, e nem sempre o que se lê.

**"Se devolveu zero linhas, o dado não existe."** Antes de concluir, confira maiúsculas e os valores que a coluna tem.

## O que levar daqui

- SQL warehouse é computação, e não armazenamento.
- Ele liga ao receber uma consulta e desliga sozinho depois de um tempo parado.
- O custo é por tempo ligado, até quando ninguém está usando.
- Quase todo o T-SQL serve: troque `TOP` por `LIMIT` e cuide das maiúsculas.
- Permissão na tabela e permissão no warehouse são separadas.
