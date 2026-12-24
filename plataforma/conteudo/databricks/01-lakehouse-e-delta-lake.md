---
titulo: Lakehouse e Delta Lake
resumo: Entender onde os dados ficam no Databricks, o que o Delta Lake acrescenta aos arquivos e o que muda em relação ao SQL Server.
nivel: basico
tipo: aula
duracaoMin: 40
objetivos:
  - Diferenciar data lake, data warehouse e lakehouse
  - Explicar como o Delta Lake oferece transações sobre arquivos
  - Interpretar o histórico de uma tabela Delta e escolher a versão a recuperar
  - Escolher entre SQL Server e Databricks de acordo com o uso
  - Reconhecer o que a chave primária não garante no Databricks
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
  - titulo: Explorar o Azure Databricks
    url: https://learn.microsoft.com/pt-br/training/modules/explore-azure-databricks/
    descricao: Módulo do Microsoft Learn em português, para ler no navegador, com uma avaliação no fim. Leia as unidades de cargas de trabalho e de principais conceitos, e pule o exercício, que pede um ambiente do Azure. Para registrar o resultado da avaliação, é preciso entrar com uma conta.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "O que o Delta Lake acrescenta a uma pasta de arquivos Parquet?"
    opcoes:
      - texto: "Um servidor de banco de dados que guarda uma cópia dos arquivos."
        explicacao: "Não há cópia em outro servidor. Os dados continuam nos arquivos."
      - texto: "Um log que diz quais arquivos valem em cada versão da tabela."
        correta: true
        explicacao: "É esse registro que permite gravar por inteiro ou não gravar, e também voltar a versões anteriores."
      - texto: "Uma conversão dos arquivos para o formato do SQL Server."
        explicacao: "Os arquivos seguem em Parquet, um formato aberto. O SQL Server não participa."
      - texto: "Uma senha para cada arquivo, que controla quem pode ler."
        explicacao: "Controle de acesso é papel do catálogo, assunto da próxima aula. Aqui se trata de como a tabela é gravada."
  - tipo: quiz
    enunciado: |
      `DESCRIBE HISTORY` mostra isto para uma tabela:

      | version | operation | O que foi feito |
      |---|---|---|
      | 0 | CREATE TABLE | Criação, sem linhas |
      | 1 | WRITE | Carga das 200 solicitações |
      | 2 | UPDATE | `UPDATE` sem `WHERE`, que trocou todos os status |

      Qual versão tem os dados como estavam antes do acidente?
    opcoes:
      - texto: "Versão 0"
        explicacao: "Nesse ponto a tabela tinha acabado de nascer. Veja se já havia alguma linha."
      - texto: "Versão 2"
        explicacao: "Uma versão mostra a tabela depois da operação que a criou. Esta já inclui o problema."
      - texto: "Versão 1"
        correta: true
        explicacao: "Ela é o estado logo depois da carga e antes da alteração errada. `VERSION AS OF 1` lê, e `RESTORE` recupera."
      - texto: "Nenhuma, porque o `UPDATE` alterou os arquivos."
        explicacao: "O Delta não altera arquivos no lugar: ele grava novos e anota no log quais valem. Os antigos continuam legíveis por um prazo."
  - tipo: quiz
    enunciado: "Uma tabela do Databricks declara `PRIMARY KEY` em `id`. Você vai usá-la em um `JOIN`. O que essa declaração permite concluir?"
    opcoes:
      - texto: "Que `id` não se repete, como no SQL Server."
        explicacao: "A mesma palavra tem efeitos diferentes nos dois produtos. Veja a tabela de comparação da aula."
      - texto: "Que a consulta por `id` usa um índice."
        explicacao: "No Databricks, declarar a chave não cria um índice como no SQL Server."
      - texto: "Que a gravação de um `id` repetido é recusada."
        explicacao: "Essa verificação não acontece na gravação. A linha repetida entraria sem aviso."
      - texto: "Que alguém pretendia que `id` fosse único, e só isso."
        correta: true
        explicacao: "A restrição é informativa. Antes do `JOIN`, vale conferir com `GROUP BY` e `HAVING COUNT(*) > 1`."
  - tipo: quiz
    enunciado: "Um aplicativo registra cada solicitação no momento em que a pessoa clica em enviar, uma linha por vez, e a lê de volta em seguida. Onde essa gravação deveria acontecer?"
    opcoes:
      - texto: "No SQL Server, feito para muitas gravações pequenas."
        correta: true
        explicacao: "É o trabalho típico de um banco de aplicação. O Databricks entra depois, para analisar o conjunto."
      - texto: "No Databricks, porque o volume total pode crescer."
        explicacao: "O volume pesa na análise. Aqui o que define a escolha é o padrão de uso: uma linha de cada vez, com resposta imediata."
      - texto: "Em um data lake, com um arquivo por solicitação."
        explicacao: "Seriam milhares de arquivos minúsculos, sem regra de formato e difíceis de consultar."
      - texto: "Em qualquer um, porque os dois aceitam SQL."
        explicacao: "A linguagem é parecida, mas cada produto foi construído para um tipo de trabalho."
  - tipo: quiz
    enunciado: "Uma carga está gravando dez arquivos em uma tabela Delta e cai no sexto. O que vê quem consulta a tabela logo depois?"
    opcoes:
      - texto: "Os seis arquivos que chegaram, até a carga ser refeita."
        explicacao: "Isso aconteceria em uma pasta comum. Pense em quando uma gravação passa a valer."
      - texto: "Um erro, até alguém apagar os arquivos incompletos."
        explicacao: "A tabela continua consultável. Os arquivos que sobraram não chegam a atrapalhar."
      - texto: "A tabela como estava antes da carga."
        correta: true
        explicacao: "A gravação só vale quando é anotada no log, no fim. Como isso não ocorreu, os seis arquivos são ignorados."
      - texto: "A tabela vazia, porque a carga foi desfeita."
        explicacao: "Desfazer a carga não apaga o que já existia. Só o que ela tentava acrescentar fica de fora."
  - tipo: quiz
    enunciado: "À noite, toda a computação do Databricks é desligada. O que acontece com as tabelas?"
    opcoes:
      - texto: "São descarregadas e precisam ser recriadas de manhã."
        explicacao: "Elas não moram na computação. Pense em onde os arquivos ficam."
      - texto: "Continuam guardadas, mas ninguém as consulta até religar."
        correta: true
        explicacao: "Armazenamento e processamento são separados. Os arquivos ficam na nuvem, e a computação só é necessária para ler."
      - texto: "Continuam guardadas e podem ser consultadas mais devagar."
        explicacao: "A primeira parte está certa. Falta pensar em quem faria o trabalho de ler os arquivos."
      - texto: "Ficam só com a última versão, e o histórico se perde."
        explicacao: "O histórico depende de um prazo de retenção, e não de a computação estar ligada."
---

Você conhece o SQL Server: um servidor que guarda tabelas e responde consultas. Isso funciona bem até a empresa querer guardar tudo, de vendas a registros de sensores, por anos. O volume cresce, o preço também, e parte dos dados nem tem formato de tabela. O Databricks nasceu desse problema. Para consultá-lo bem, basta entender onde os dados ficam.

## Data lake, data warehouse e lakehouse

| | Data warehouse | Data lake | Lakehouse |
|---|---|---|---|
| Guarda | Tabelas organizadas | Arquivos de qualquer tipo | Arquivos organizados como tabelas |
| Ponto forte | Consulta confiável e rápida | Guarda muito por pouco | Os dois |
| Ponto fraco | Caro e rígido para tudo o mais | Vira bagunça fácil | Mais peças para entender |

Um **data warehouse** (armazém de dados) é um banco voltado a relatórios. Um **data lake** (lago de dados) é um grande depósito de arquivos na nuvem. O **lakehouse** junta os dois: os dados ficam em arquivos baratos, e uma camada por cima faz com que se comportem como tabelas.

Outra diferença importa no dia a dia. No Databricks, **guardar e processar são coisas separadas**. Os arquivos ficam no armazenamento da nuvem. Para consultá-los, é preciso ligar um recurso de **computação**, isto é, máquinas que leem, respondem e depois desligam. Com a computação desligada ninguém consulta nada, mas os dados continuam lá.

## Delta Lake: arquivos com transações

Imagine uma tabela feita de cem arquivos. Uma carga está gravando mais dez quando a conexão cai no sexto. Quem consultar agora vê uma carga pela metade? Em uma pasta comum, sim.

O **Delta Lake** resolve isso com um **log de transações**, um registro que diz quais arquivos fazem parte da tabela em cada momento:

```text
Pasta comum:   100 arquivos + 6 da carga que caiu  → a consulta lê 106
Tabela Delta:  o log lista 100 arquivos            → a consulta lê 100
```

Uma gravação só passa a valer quando é anotada no log, no fim. Se falhar no meio, os arquivos incompletos são ignorados. É a mesma ideia da transação do SQL Server: tudo ou nada.

Os dados ficam em **Parquet**, um formato aberto que guarda por coluna, bom para somar milhões de linhas. No Databricks, toda tabela é Delta por padrão.

## O log guarda o passado

O Delta não altera arquivos no lugar. Cada mudança grava arquivos novos, e o log anota quais passam a valer. Por isso dá para ler a tabela como ela era antes. Acompanhe um acidente conhecido:

```sql
CREATE TABLE solicitacoes_treino (id INT, titulo STRING, status STRING);

INSERT INTO solicitacoes_treino VALUES
    (1, 'Compra de cadeiras', 'Aberta'),
    (2, 'Acesso ao painel',   'Em análise'),
    (3, 'Troca de notebook',  'Aprovada');

UPDATE solicitacoes_treino SET status = 'Recusada';   -- faltou o WHERE
```

| id | Antes do `UPDATE` | Depois |
|---|---|---|
| 1 | Aberta | Recusada |
| 2 | Em análise | Recusada |
| 3 | Aprovada | Recusada |

`DESCRIBE HISTORY solicitacoes_treino` lista cada gravação, com data, autor e operação. Resumindo a saída, da mais antiga para a mais nova:

| version | operation |
|---|---|
| 0 | CREATE TABLE |
| 1 | WRITE |
| 2 | UPDATE |

Cada versão é o estado da tabela **depois** daquela operação. O estado bom é o da versão 1, e dois comandos chegam até ele:

```sql
SELECT * FROM solicitacoes_treino VERSION AS OF 1;        -- só lê o passado
RESTORE TABLE solicitacoes_treino TO VERSION AS OF 1;     -- volta a tabela
```

O `RESTORE` não apaga o erro da história. Ele cria uma versão 3, com o conteúdo da 1.

Ler versões antigas se chama **viagem no tempo** (time travel), e ajuda a responder "por que o número de ontem era outro?". Ela tem prazo. Por padrão, o histórico fica 30 dias, e a consulta a versões antigas vale para os últimos 7, porque os arquivos velhos são apagados. Não é um backup.

## O que muda em relação ao SQL Server

| Tema | SQL Server | Databricks |
|---|---|---|
| Feito para | Muitas gravações pequenas, de aplicações | Leituras grandes, de análise |
| Limitar linhas | `SELECT TOP (10) …` | `SELECT … LIMIT 10` |
| Nome da tabela | `esquema.tabela` | `catalogo.esquema.tabela` |
| Chave primária | Impede repetição | Só informa; não impede |
| Texto entre aspas | `N'texto'` | `'texto'` |

O SQL que você já estudou vale quase inteiro: `JOIN`, `GROUP BY`, CTE e funções de janela são iguais. A linha que mais causa erro é a da chave primária. No Databricks, ela **não bloqueia duplicatas**. Uma chave repetida multiplica linhas em um `JOIN` e infla totais. Esta consulta mostra se há repetição:

```sql
SELECT id, COUNT(*) AS repeticoes
FROM solicitacoes_treino
GROUP BY id
HAVING COUNT(*) > 1;        -- nenhuma linha: não há repetição
```

## Bronze, prata e ouro

Você vai ouvir esses três nomes. São camadas de qualidade, uma forma comum de organizar um lakehouse:

- **Bronze**: o dado como chegou, sem limpeza.
- **Prata** (silver): validado e limpo.
- **Ouro** (gold): pronto para relatórios e decisões.

Quem consome dados procura primeiro na camada ouro. Se a tabela só existe em bronze, o caminho é falar com o time de dados, e não limpá-la por conta própria. Cada empresa adapta os nomes, então confirme com o mentor como é na sua.

## Confusões comuns

**"Lakehouse é só um banco maior."** Ele troca a resposta rápida a pequenas gravações pela capacidade de ler muito de uma vez. Uma API que grava uma linha por vez pertence ao SQL Server.

**"Tenho o histórico, então não preciso de backup."** Passado o prazo, a versão antiga não abre mais.

**"Tem chave primária, então não repete."** Aqui a chave é uma declaração de intenção.

**"Desligaram o cluster e perdemos a tabela."** Cluster é um conjunto de máquinas. A tabela está nos arquivos.

## O que levar daqui

- Lakehouse é um depósito de arquivos que se comporta como banco de dados.
- O Delta Lake registra cada gravação em um log: tudo ou nada, com histórico.
- Armazenamento e computação são separados.
- O SQL é quase o mesmo, com `LIMIT` no lugar de `TOP`.
- Chave primária no Databricks informa, mas não impede repetição.
