---
titulo: Lakehouse e Delta Lake
resumo: Entender onde os dados ficam no Databricks, o que o Delta Lake acrescenta aos arquivos e o que muda em relação ao SQL Server.
nivel: basico
tipo: aula
duracaoMin: 70
objetivos:
  - Explicar a diferença entre data lake, data warehouse e lakehouse
  - Descrever como o Delta Lake oferece transações sobre arquivos
  - Consultar uma versão anterior de uma tabela Delta
  - Comparar uma tabela do Databricks com uma do SQL Server
videos:
  - youtubeId: "ifaP92L-eec"
    titulo: "Introdução ao Databricks[Parte 2]- Lakehouse Platform e o que é o Databricks"
    canal: "Portech TV"
    idioma: pt
    duracaoSeg: 584
    descricao: "Explica o que é o Databricks e como o lakehouse junta data lake e data warehouse. Menos de 10 minutos, bom para antes da leitura."
referencias:
  - titulo: O que é um data lakehouse?
    url: https://learn.microsoft.com/pt-br/azure/databricks/lakehouse/
    descricao: Visão geral da arquitetura e das duas tecnologias que a sustentam, Delta Lake e Unity Catalog.
    tipo: documentacao
  - titulo: O que é o Delta Lake no Azure Databricks?
    url: https://learn.microsoft.com/pt-br/azure/databricks/delta/
    descricao: O formato padrão das tabelas, com links para cada recurso.
    tipo: documentacao
  - titulo: Trabalhar com o histórico da tabela
    url: https://learn.microsoft.com/pt-br/azure/databricks/tables/history
    descricao: Histórico, consulta a versões anteriores, restauração e prazos de retenção.
    tipo: documentacao
  - titulo: Databricks Free Edition
    url: https://docs.databricks.com/aws/pt/getting-started/free-edition
    descricao: A edição gratuita usada nos exemplos deste módulo, com o link de inscrição.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O que o Delta Lake acrescenta a uma pasta de arquivos Parquet?"
    opcoes:
      - texto: "Um servidor de banco de dados que guarda uma cópia dos arquivos."
        explicacao: "Não há cópia em outro servidor. Os dados continuam nos arquivos."
      - texto: "Um log de transações, que diz quais arquivos valem em cada versão da tabela."
        correta: true
        explicacao: "É esse registro que permite gravar por inteiro ou não gravar, e também voltar a versões anteriores."
      - texto: "Uma conversão dos arquivos para o formato do SQL Server."
        explicacao: "Os arquivos seguem em Parquet, um formato aberto. O SQL Server não participa."
  - tipo: quiz
    enunciado: "Uma tabela do Databricks tem `PRIMARY KEY` em `id`. O que isso garante?"
    opcoes:
      - texto: "Que o valor nunca é nulo nem repetido, como no SQL Server."
        explicacao: "No SQL Server, sim. No Databricks a chave primária é informativa, e a unicidade não é verificada na gravação."
      - texto: "Que a consulta por `id` sempre usa um índice."
        explicacao: "A chave não cria um índice como no SQL Server."
      - texto: "Só informa a intenção: pode haver valores repetidos."
        correta: true
        explicacao: "A restrição documenta o modelo e ajuda o otimizador. Se a unicidade importa para você, confira com `GROUP BY` e `HAVING COUNT(*) > 1`."
  - tipo: pratico
    enunciado: |
      Crie a tabela `solicitacoes_treino` da aula, rode o `UPDATE` errado e recupere os dados com `RESTORE`.

      Está pronto quando o histórico da tabela mostrar quatro operações e os três status originais estiverem de volta.

      Se você ainda não tem acesso a um ambiente, crie uma conta na Databricks Free Edition. Use um e-mail seu e nunca coloque dados da empresa lá.
    solucao: |
      ```sql
      DESCRIBE HISTORY solicitacoes_treino;

      RESTORE TABLE solicitacoes_treino TO VERSION AS OF 1;

      SELECT id, titulo, status FROM solicitacoes_treino ORDER BY id;

      DESCRIBE HISTORY solicitacoes_treino;
      ```

      O histórico final tem as versões 0 (criação), 1 (inserção), 2 (alteração errada) e 3 (restauração). O `RESTORE` não apaga o erro da história: ele cria uma versão nova com o conteúdo da antiga.

      Se você rodou algum comando mais de uma vez, os números serão outros. Olhe a coluna `operation` e use a versão logo depois da inserção.
---

Você conhece o SQL Server: um servidor que guarda tabelas e responde consultas. Isso funciona bem até a empresa querer guardar tudo, de vendas a registros de sensores, por anos. O volume cresce, o preço também, e parte dos dados nem tem formato de tabela. O Databricks nasceu desse problema. Para consultá-lo bem, basta entender onde os dados ficam.

## Data lake, data warehouse e lakehouse

| | Data warehouse | Data lake | Lakehouse |
|---|---|---|---|
| Guarda | Tabelas organizadas | Arquivos de qualquer tipo | Arquivos organizados como tabelas |
| Ponto forte | Consulta confiável e rápida | Guarda muito por pouco | Os dois |
| Ponto fraco | Caro e rígido para tudo o mais | Vira bagunça fácil | Mais peças para entender |

Um **data warehouse** (armazém de dados) é um banco voltado a relatórios. Um **data lake** (lago de dados) é um grande depósito de arquivos na nuvem. O **lakehouse** junta os dois: os dados ficam em arquivos baratos, e uma camada por cima faz com que se comportem como tabelas.

Outra diferença importa no dia a dia. No Databricks, **guardar e processar são coisas separadas**. Os arquivos ficam no armazenamento da nuvem. Para consultá-los, você liga um recurso de computação, que lê, responde e depois desliga. Ninguém consulta nada com a computação desligada, mas os dados continuam lá.

## Delta Lake: arquivos com transações

Imagine uma tabela feita de cem arquivos. Alguém está gravando mais dez quando a conexão cai. Quem consultar agora vê metade da carga? Em uma pasta comum, sim.

O **Delta Lake** resolve isso com um **log de transações**, um registro que diz quais arquivos fazem parte da tabela em cada momento. Uma gravação só passa a valer quando é anotada no log. Se falhar no meio, os arquivos incompletos são ignorados. É a mesma ideia da transação do SQL Server: tudo ou nada.

Os dados ficam em **Parquet**, um formato aberto que guarda por coluna, bom para somar milhões de linhas. No Databricks, toda tabela é Delta por padrão. Você não precisa pedir.

## Ver o log funcionando

O log guarda o passado, então dá para voltar no tempo. Os comandos abaixo rodam no editor SQL ou em um notebook. Na Free Edition, o catálogo em que você pode criar tabelas costuma se chamar `workspace`; confira o nome em **Catálogo**, na barra lateral.

```sql
USE CATALOG workspace;
USE SCHEMA default;

CREATE OR REPLACE TABLE solicitacoes_treino (
    id     INT,
    titulo STRING,
    status STRING
);

INSERT INTO solicitacoes_treino VALUES
    (1, 'Compra de cadeiras', 'Aberta'),
    (2, 'Acesso ao painel',   'Em análise'),
    (3, 'Troca de notebook',  'Aprovada');
```

Agora o acidente clássico, um `UPDATE` sem `WHERE`:

```sql
UPDATE solicitacoes_treino SET status = 'Recusada';

SELECT * FROM solicitacoes_treino;                    -- tudo recusado

DESCRIBE HISTORY solicitacoes_treino;                 -- cada gravação é uma versão

SELECT * FROM solicitacoes_treino VERSION AS OF 1;    -- como estava antes
```

`DESCRIBE HISTORY` lista cada gravação, com data, usuário e operação. `VERSION AS OF` lê uma versão antiga. Esse recurso se chama **viagem no tempo** (time travel), e ajuda a responder "por que o número de ontem era outro?".

Ele tem prazo. Por padrão, o histórico fica 30 dias, e a consulta a versões antigas vale para os últimos 7, porque os arquivos velhos são apagados. Não é um backup.

## O que muda em relação ao SQL Server

| Tema | SQL Server | Databricks |
|---|---|---|
| Feito para | Muitas gravações pequenas, de aplicações | Leituras grandes, de análise |
| Limitar linhas | `SELECT TOP (10) …` | `SELECT … LIMIT 10` |
| Nome da tabela | `esquema.tabela` | `catalogo.esquema.tabela` |
| Chave primária | Impede repetição | Só informa; não impede |
| Texto entre aspas | `N'texto'` | `'texto'` |

O SQL que você já sabe vale quase inteiro: `JOIN`, `GROUP BY`, CTE e funções de janela são iguais. A linha que mais causa erro é a da chave primária. No Databricks, ela **não bloqueia duplicatas**. Teste a unicidade antes de confiar em um JOIN:

```sql
SELECT id, COUNT(*) AS repeticoes
FROM solicitacoes_treino
GROUP BY id
HAVING COUNT(*) > 1;
```

## Bronze, prata e ouro

Você vai ouvir esses três nomes. São camadas de qualidade, uma forma comum de organizar um lakehouse:

- **Bronze**: o dado como chegou, sem limpeza.
- **Prata** (silver): validado e limpo.
- **Ouro** (gold): pronto para relatórios e decisões.

Para consumir dados, comece pela camada ouro. Se a tabela que você precisa só existe em bronze, fale com o time de dados antes de tratá-la por conta própria. Cada empresa adapta os nomes, então confirme com o mentor como é na sua.

## Erros comuns

**Tratar o Databricks como banco de aplicação.** Uma API que grava uma linha por vez pertence ao SQL Server. O lakehouse é para analisar muito de uma vez.

**Escrever `SELECT TOP`.** Aqui é `LIMIT`, no fim da consulta.

**Contar com a viagem no tempo como backup.** Passado o prazo, a versão antiga não abre mais.

**Confiar na chave primária declarada.** Confira duplicatas com a consulta acima.

## O que levar daqui

- Lakehouse é um depósito de arquivos que se comporta como banco de dados.
- O Delta Lake registra cada gravação em um log: tudo ou nada, com histórico.
- Armazenamento e computação são separados; consultar exige computação ligada.
- O SQL é quase o mesmo, com `LIMIT` no lugar de `TOP`.
- Chave primária no Databricks informa, mas não impede repetição.
