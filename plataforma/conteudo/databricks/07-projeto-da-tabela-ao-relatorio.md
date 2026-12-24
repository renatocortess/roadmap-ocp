---
titulo: "Estudo de caso: da tabela ao relatório"
resumo: Analisar um caso já resolvido, da escolha da tabela no catálogo ao relatório no Power BI, com as decisões e os erros do caminho.
nivel: avancado
tipo: projeto
duracaoMin: 70
objetivos:
  - Justificar a escolha de uma tabela a partir do que é uma linha dela
  - Diagnosticar totais que cresceram, sumiram ou não batem entre duas telas
  - Prever o efeito de mudar o modo de conexão, o horário ou a identidade do relatório
  - Reconhecer o que uma view deve levar para que as taxas saiam certas
videos: []
referencias:
  - titulo: O que é uma exibição (view)?
    url: https://learn.microsoft.com/pt-br/azure/databricks/views/
    descricao: O que uma view guarda e quais permissões são verificadas quando alguém a consulta.
    tipo: documentacao
  - titulo: Trabalhar com o histórico da tabela
    url: https://learn.microsoft.com/pt-br/azure/databricks/tables/history
    descricao: Para rever a consulta a versões anteriores, usada na investigação do total que não batia.
    tipo: documentacao
  - titulo: Entidades de serviço para o Power BI
    url: https://learn.microsoft.com/pt-br/azure/databricks/partners/bi/power-bi/m2m
    descricao: Por que uma identidade de máquina é mais segura que um token pessoal na conexão do Power BI.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Se o time tivesse usado `solicitacoes_eventos` com `COUNT(*)` para contar solicitações, qual seria o resultado?"
    opcoes:
      - texto: "1.200, porque as duas tabelas tratam das mesmas solicitações."
        explicacao: "As solicitações são as mesmas, mas a função conta linhas. Veja o que é uma linha nessa tabela."
      - texto: "Um erro, porque `id` se repete na tabela."
        explicacao: "Contar linhas com identificador repetido é permitido. O problema não apareceria como mensagem."
      - texto: "3.900, contando cada mudança de status."
        correta: true
        explicacao: "A mesma solicitação aparece uma vez por mudança. O número seria mais de três vezes o real, sem nenhum aviso."
      - texto: "2.700, só as mudanças feitas depois da abertura."
        explicacao: "Você descontou uma linha por solicitação. O `COUNT(*)` não faz esse desconto."
  - tipo: quiz
    enunciado: "O total subiu de 1.200 para 1.500 depois do `JOIN` com `areas`. A tabela `areas` declara `PRIMARY KEY` em `area_id`. Por que a declaração não evitou o problema?"
    opcoes:
      - texto: "No Databricks, ela informa a intenção, mas não impede repetição."
        correta: true
        explicacao: "A segunda linha da área 3 foi gravada sem que nada a recusasse. A unicidade precisa ser conferida com uma consulta."
      - texto: "A chave primária só vale quando o `JOIN` é `INNER`."
        explicacao: "O tipo de junção decide o que fazer com quem não tem par. Os dois tipos repetiriam as linhas da TI."
      - texto: "A chave deveria estar na tabela de solicitações, e não na de áreas."
        explicacao: "A tabela de solicitações tem a chave dela, que é outra. Quem se repetiu foi a área."
      - texto: "Faltou criar um índice para a chave funcionar."
        explicacao: "Índice trata de velocidade de leitura. O caso é de linhas a mais."
  - tipo: quiz
    enunciado: "Alguém propõe corrigir o total trocando `COUNT(*)` por `COUNT(DISTINCT s.id)`, sem mexer no `JOIN`. O que ainda ficaria errado se a view também somasse uma coluna `s.valor`?"
    opcoes:
      - texto: "Nada, porque o `DISTINCT` elimina as linhas repetidas da consulta inteira."
        explicacao: "Ele age só dentro da função em que foi escrito. As outras contas continuam vendo todas as linhas."
      - texto: "O valor sairia menor, porque solicitações de mesmo valor seriam somadas uma vez."
        explicacao: "Isso aconteceria com um `SUM(DISTINCT …)`. A proposta não muda a soma."
      - texto: "O valor de todas as áreas dobraria, porque o `JOIN` repete todas as linhas."
        explicacao: "Só uma das áreas tem duas linhas na tabela `areas`. As outras duas aparecem uma vez."
      - texto: "O valor da TI sairia em dobro, porque as linhas dela continuam repetidas."
        correta: true
        explicacao: "A contagem ficaria certa e esconderia o defeito, que passaria para a soma. Corrigir a repetição antes do `JOIN` resolve as duas contas."
  - tipo: quiz
    enunciado: "Se a view levasse a taxa de aprovação pronta por área e um cartão tirasse a média das três, o que apareceria no lugar de 80%?"
    opcoes:
      - texto: "80%, porque a média das taxas é igual à taxa geral."
        explicacao: "Só seria igual se as três áreas tivessem o mesmo número de decididas. Confira a coluna."
      - texto: "Cerca de 81,7%, dando à TI o mesmo peso de Operações."
        correta: true
        explicacao: "É a conta 75 + 80 + 90, dividida por 3. A TI tem metade das decididas de Operações e pesaria igual."
      - texto: "60%, porque o cartão dividiria pelo total de solicitações."
        explicacao: "Esse é o efeito de outro erro, o do denominador. Aqui as taxas já estão calculadas sobre as decididas."
      - texto: "245%, porque o cartão somaria as três taxas."
        explicacao: "Isso ocorreria com uma soma. O enunciado fala em média."
  - tipo: quiz
    enunciado: "A primeira consulta de aprovadas usava `status = 'aprovada'` e devolveu zero em todas as áreas. O que o time verificou para achar a causa?"
    opcoes:
      - texto: "Se o warehouse estava ligado na hora da consulta."
        explicacao: "Houve resposta, então a computação funcionou. O zero é o resultado de um filtro."
      - texto: "Se quem consultou tinha permissão para ver aprovações."
        explicacao: "Falta de permissão aparece como erro, e não como uma contagem igual a zero."
      - texto: "Que valores existem na coluna, com `SELECT DISTINCT status`."
        correta: true
        explicacao: "A lista mostrou `Aprovada`, com maiúscula. No Databricks, a comparação de texto diferencia as duas formas."
      - texto: "Se a tabela tinha sido restaurada para uma versão antiga."
        explicacao: "O histórico ajudou em outro momento do caso. Aqui os dados estavam corretos."
  - tipo: quiz
    enunciado: "Na segunda-feira, o relatório mostrava 1.200 solicitações, e o editor SQL, 1.215. Qual evidência fechou o diagnóstico?"
    opcoes:
      - texto: "A versão anterior da tabela tinha exatamente 1.200 linhas."
        correta: true
        explicacao: "O relatório estava certo para um momento passado. A cópia foi feita às 4h, e a carga das 5h criou a versão nova."
      - texto: "O `JOIN` da view repetia 15 solicitações."
        explicacao: "Uma repetição na view deixaria o relatório com mais linhas, e não com menos."
      - texto: "Quinze solicitações tinham a área nula e foram descartadas."
        explicacao: "O `LEFT JOIN` da view mantém quem não tem área. Pense no horário de cada número."
      - texto: "O filtro de status do relatório escondia 15 linhas."
        explicacao: "Seria uma boa hipótese, mas o total comparado não tinha filtro. A resposta veio do histórico da tabela."
  - tipo: quiz
    enunciado: "O gestor pede para trocar o relatório para DirectQuery, \"para ficar sempre atual\". A carga continua diária, às 5h. O que mudaria na prática?"
    opcoes:
      - texto: "Os números passariam a mudar ao longo do dia."
        explicacao: "Eles mudam quando a tabela muda. Veja com que frequência isso acontece."
      - texto: "O warehouse ficaria desligado por mais tempo."
        explicacao: "Pense no que cada clique provoca nesse modo e em quem precisa responder."
      - texto: "O relatório abriria mais rápido, sem a cópia para carregar."
        explicacao: "É a cópia que permite responder na hora. Sem ela, cada visual espera por uma consulta."
      - texto: "Cada uso geraria consultas ao warehouse, com os mesmos números."
        correta: true
        explicacao: "Entre uma carga e outra, o dado não muda. O custo e a espera aumentariam sem trazer informação nova."
  - tipo: quiz
    enunciado: "Por que o time não deixou a atualização rodando com o token pessoal da Ana, que já funcionava?"
    opcoes:
      - texto: "Porque o Power BI não aceita token pessoal para o Databricks."
        explicacao: "A opção existe e funcionou no teste. O motivo foi outro."
      - texto: "Porque o relatório dependeria dela e teria todo o acesso dela."
        correta: true
        explicacao: "Se o token vencesse ou a Ana mudasse de área, a atualização pararia. E, se vazasse, abriria muito mais que uma view."
      - texto: "Porque um token pessoal só permite ler tabelas, e não views."
        explicacao: "O token age com as permissões da pessoa. Ele leria tudo o que ela lê, views incluídas."
      - texto: "Porque uma entidade de serviço não precisa de permissões."
        explicacao: "Ela precisa, como qualquer identidade. A lista concedida a ela aparece no caso."
  - tipo: quiz
    enunciado: "Bruno abriu o notebook antigo para conferir o número 1.050 e pensou em usar \"executar tudo\". Qual foi o motivo para não fazer isso?"
    opcoes:
      - texto: "O notebook estava em Python, e o relatório usa SQL."
        explicacao: "A linguagem não muda o resultado nem cria risco. Pense no que cada célula faz com as tabelas."
      - texto: "Executar tudo apagaria o histórico das tabelas lidas."
        explicacao: "Ler uma tabela não altera o histórico dela. O risco está em outra operação."
      - texto: "A última célula sobrescreve uma tabela usada por outras pessoas."
        correta: true
        explicacao: "Ler o notebook é seguro. Executar a célula com `overwrite` trocaria o conteúdo de `resumo_areas`."
      - texto: "O número mostrado mudaria, e a versão antiga se perderia."
        explicacao: "Atualizar o número na tela seria até desejável. O problema é o que mais aconteceria junto."
  - tipo: quiz
    enunciado: "O dono vai remover a coluna `area_id` de `solicitacoes` e quer saber quem será afetado. A linhagem para a frente mostra a view e um painel do Databricks. O que falta considerar?"
    opcoes:
      - texto: "Dependentes que a linhagem não enxerga, como relatórios de fora."
        correta: true
        explicacao: "Ela registra o que passou pelo Databricks e mostra só o que cada pessoa pode ver. O mapa inicia a conversa, e o aviso aos usuários a completa."
      - texto: "Nada, porque a linhagem lista todos os que usam a tabela."
        explicacao: "Lembre dos limites dela: o que passa por fora e o que a pessoa não tem permissão para ver."
      - texto: "As tabelas de origem, que também perderiam a coluna."
        explicacao: "Uma mudança segue o caminho do dado, da origem para o destino. As origens não são alteradas."
      - texto: "As versões antigas da tabela, que perderiam a coluna também."
        explicacao: "As versões anteriores guardam a tabela como era. E elas não são usuários a avisar."
---

Toda segunda-feira, a área de Operações apresentava um número tirado de uma planilha: quantas solicitações cada área abriu e quantas foram aprovadas. Quem montava a planilha saiu de férias, e ninguém conseguiu repetir a conta. O dado já estava no Databricks. Ana e Bruno ficaram com a tarefa de achá-lo e transformá-lo em um relatório que outra pessoa consiga manter.

Este é o registro do que decidiram, do que deu errado e de como perceberam. Os nomes e os números são inventados.

## Três tabelas com nome parecido

A busca por "solicitacoes" no catálogo trouxe:

| Tabela | Descrição | Linhas | `id` diferentes |
|---|---|---|---|
| `operacoes.bronze.solicitacoes_brutas` | vazia | 4.310 | 1.260 |
| `operacoes.prata.solicitacoes_eventos` | "Mudanças de status" | 3.900 | 1.200 |
| `operacoes.ouro.solicitacoes` | "Uma linha por solicitação, com o status atual" | 1.200 | 1.200 |

As duas últimas colunas vieram de uma consulta com `COUNT(*)` e `COUNT(DISTINCT id)`, e decidiram a escolha. Em `ouro.solicitacoes`, os dois números são iguais: uma linha é uma solicitação. Em `solicitacoes_eventos`, a mesma solicitação aparece uma vez a cada mudança de status.

**Descartado:** usar a camada bronze, por ser "a mais completa". Ela tem registros ainda não validados, e limpá-la seria refazer o trabalho do time de dados.

## Um número pronto que não servia

Alguém lembrou de um notebook com "essa mesma conta". Ele mostrava 1.050 solicitações. Lendo as células, sem executar, Bruno notou duas coisas:

- a última execução tinha dois meses, então o 1.050 era uma foto antiga;
- a última célula gravava:

```python
resumo.write.mode("overwrite").saveAsTable("operacoes.ouro.resumo_areas")
```

Um "executar tudo" substituiria uma tabela que outro time usava. O notebook serviu para entender os filtros da conta original, e só.

## O total que cresceu sozinho

O nome da área fica em outra tabela, `operacoes.ouro.areas`. A primeira versão juntava as duas e contava:

| Área | Antes do `JOIN`, por `area_id` | Depois do `JOIN` |
|---|---|---|
| Operações | 500 | 500 |
| Financeiro | 400 | 400 |
| TI | 300 | 600 |
| **Total** | **1.200** | **1.500** |

A comparação com o total conhecido revelou o erro, e a consulta de repetidos mostrou a origem:

| area_id | nome | gestor |
|---|---|---|
| 1 | Operações | Carla |
| 2 | Financeiro | Davi |
| 3 | TI | Elisa |
| 3 | TI | Fábio |

A gestão da TI mudou, e a linha antiga ficou. A tabela declara `PRIMARY KEY` em `area_id`, mas no Databricks isso só informa a intenção. Cada solicitação da TI encontrou dois pares.

**Decisão:** reduzir `areas` a uma linha por área **antes** do `JOIN` e avisar o dono da tabela.

**Descartado:** trocar a contagem por `COUNT(DISTINCT id)`. O número sairia certo, e a repetição continuaria ali, pronta para inflar a próxima soma.

## Aprovadas sobre o quê?

A primeira contagem de aprovadas deu zero. O filtro era `status = 'aprovada'`, e um `SELECT DISTINCT status` mostrou que o valor gravado é `Aprovada`. No Databricks, a diferença de maiúscula basta para não encontrar nada.

Corrigido o texto, veio a dúvida que importava. A taxa de aprovação divide pelo total ou só pelo que já foi decidido?

| Área | Total | Aprovadas | Recusadas | Sem decisão | Sobre o total | Sobre as decididas |
|---|---|---|---|---|---|---|
| Operações | 500 | 300 | 100 | 100 | 60% | 75% |
| Financeiro | 400 | 240 | 60 | 100 | 60% | 80% |
| TI | 300 | 180 | 20 | 100 | 60% | 90% |
| **Todas** | **1.200** | **720** | **180** | **300** | **60%** | **80%** |

Sobre o total, as três áreas parecem iguais. Uma solicitação que ainda espera resposta conta contra a área, como se tivesse sido recusada. Ana levou as duas versões a quem usa o número, e a escolha foi **sobre as decididas**. A definição foi escrita na descrição da view, para ninguém precisar adivinhar.

## A view que alimenta o relatório

```sql
CREATE OR REPLACE VIEW operacoes.ouro.solicitacoes_por_mes AS
WITH areas_unicas AS (
    SELECT DISTINCT area_id, nome          -- uma linha por área, sem o gestor
    FROM operacoes.ouro.areas
)
SELECT
    date_trunc('MONTH', s.criada_em) AS mes,
    a.nome                           AS area,
    COUNT(*)                         AS solicitacoes,
    SUM(CASE WHEN s.status = 'Aprovada' THEN 1 ELSE 0 END) AS aprovadas,
    SUM(CASE WHEN s.status IN ('Aprovada', 'Recusada') THEN 1 ELSE 0 END) AS decididas
FROM operacoes.ouro.solicitacoes AS s
LEFT JOIN areas_unicas AS a
    ON a.area_id = s.area_id
GROUP BY date_trunc('MONTH', s.criada_em), a.nome;
```

- **`LEFT JOIN`**: uma solicitação sem área cadastrada aparece com o nome nulo, em vez de sumir.
- **`aprovadas` e `decididas`, e não a taxa pronta.** O Power BI divide uma pela outra em qualquer recorte: 720 por 900 dá 80%. A média das três taxas daria (75 + 80 + 90) / 3, cerca de 81,7%, porque a TI pesaria tanto quanto Operações.
- **Uma view, e não uma consulta colada no Power BI.** A regra fica no catálogo, com nome, descrição e linhagem.

Quem criou a view foi o dono do esquema, a pedido do time.

## Modo, horário e identidade

O relatório é visto às segundas, e a carga da tabela roda todo dia às 5h. A escolha foi **Import**, com uma atualização por dia. O **DirectQuery** foi descartado: a cada clique, o warehouse responderia com números que não mudaram desde a madrugada.

Na primeira segunda-feira, os totais não bateram:

| Onde | Solicitações |
|---|---|
| Relatório | 1.200 |
| Editor SQL | 1.215 |

O histórico da tabela explicou:

```sql
DESCRIBE HISTORY operacoes.ouro.solicitacoes;              -- versão 58, hoje às 5h

SELECT COUNT(*)
FROM operacoes.ouro.solicitacoes VERSION AS OF 57;         -- 1200
```

O relatório estava certo, só que para a versão anterior. A atualização tinha sido agendada para as 4h, uma hora **antes** da carga. Passou para as 7h. O warehouse costuma estar parado nesse horário, e isso não atrapalha: ele liga sozinho quando a atualização começa.

Faltava decidir **quem** o relatório é. No teste, ele usava um token pessoal da Ana. Para a versão definitiva, o time pediu uma entidade de serviço com quatro permissões:

```text
USE CATALOG  em operacoes
USE SCHEMA   em operacoes.ouro
SELECT       em operacoes.ouro.solicitacoes_por_mes
CAN USE      no SQL warehouse do time
```

Repare que não há `SELECT` nas tabelas de origem. Em um SQL warehouse, quem consulta a view precisa de permissão na view, e o acesso às tabelas é verificado em nome do dono dela. Se essa credencial vazar, ela abre um resumo por mês e área, sem nomes de pessoas. O token da Ana foi revogado no mesmo dia.

## Como cada erro foi percebido

| Erro | Deu mensagem? | O que revelou |
|---|---|---|
| Área repetida no `JOIN` | Não | Comparar com o total de antes: 1.200 e 1.500 |
| `'aprovada'` com minúscula | Não | Estranhar o zero e listar os valores |
| Atualização antes da carga | Não | Comparar relatório e editor, e consultar a versão anterior |

Nenhum deles interrompeu nada. Os três apareceram porque alguém tinha um número de referência e o comparou.

## O que o caso usou do módulo

- **Lakehouse e Delta**: camadas bronze, prata e ouro, chave que só informa e leitura de uma versão anterior.
- **Unity Catalog**: o que é uma linha, a descrição, o dono e a linhagem. Ela mostra quem depende da view dentro do Databricks, mas um relatório de fora pode não aparecer.
- **SQL warehouse**: maiúsculas na comparação e computação que liga sozinha.
- **Notebook**: ler antes de executar e desconfiar de resultado antigo.
- **Power BI**: Import com horário certo, e contagens no lugar da taxa pronta.
- **Acesso**: entidade de serviço com o mínimo necessário, no lugar de um token pessoal.
