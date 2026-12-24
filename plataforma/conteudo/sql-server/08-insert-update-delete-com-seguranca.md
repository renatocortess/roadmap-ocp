---
titulo: INSERT, UPDATE e DELETE com segurança
resumo: Entender o que cada comando altera e por que a rotina de testar o filtro, abrir transação e conferir as linhas evita acidentes.
nivel: intermediario
tipo: aula
duracaoMin: 60
objetivos:
  - Prever o que um INSERT grava nas colunas que não foram informadas
  - Prever quantas linhas um UPDATE ou DELETE altera a partir do filtro
  - Explicar o que uma transação permite desfazer e quando não há volta
  - Decidir entre COMMIT e ROLLBACK a partir de @@ROWCOUNT
  - Reconhecer o risco de uma transação deixada aberta
videos:
  - youtubeId: "gJyg3oOf9Ls"
    titulo: "Comando UPDATE - Atualizando registros em uma tabela no SQL Server"
    canal: "Bóson Treinamentos"
    idioma: pt
    duracaoSeg: 619
    descricao: "Mostra o UPDATE no SQL Server, com e sem filtro. Comece por ele se o comando for novo para você."
  - youtubeId: "OQjYN4bomoo"
    titulo: "Curso SQL Server Para Iniciantes (Aula 23) - Transações"
    canal: "Zurubabel"
    idioma: pt
    duracaoSeg: 585
    descricao: "Demonstra BEGIN TRAN, ROLLBACK e COMMIT em menos de 10 minutos."
  - youtubeId: "Jaranqt5MPY"
    titulo: "Transações no SQL Server: BEGIN TRAN, COMMIT e ROLLBACK na Prática[DE DBA PARA DBA]"
    canal: "Techt4lks"
    idioma: pt
    duracaoSeg: 957
    descricao: "Aprofunda as transações do ponto de vista de quem cuida do banco, inclusive o que acontece quando um UPDATE roda sem transação aberta. É de 2026."
referencias:
  - titulo: UPDATE (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/queries/update-transact-sql
    descricao: Sintaxe completa do UPDATE, com exemplos de filtro e de alteração com base em outra tabela.
    tipo: documentacao
  - titulo: BEGIN TRANSACTION (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/language-elements/begin-transaction-transact-sql
    descricao: O que uma transação garante e o efeito de deixá-la aberta.
    tipo: documentacao
  - titulo: "@@ROWCOUNT (Transact-SQL)"
    url: https://learn.microsoft.com/pt-br/sql/t-sql/functions/rowcount-transact-sql
    descricao: Quais comandos definem o valor e quais o zeram.
    tipo: documentacao
  - titulo: PostgreSQL Exercises - Modifying data
    url: https://pgexercises.com/questions/updates/
    descricao: Exercícios em inglês de INSERT, UPDATE e DELETE sobre um banco de clube, corrigidos no navegador. O erro lá não afeta ninguém. A sintaxe básica dos três comandos é a mesma do SQL Server.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Alguém rodou um `UPDATE` sem `WHERE` em uma tabela de produção, sem abrir transação. O que `ROLLBACK` faz agora?"
    opcoes:
      - texto: "Desfaz o último comando, como um Ctrl+Z."
        explicacao: "O SQL Server não tem um desfazer automático. Veja sobre o que o `ROLLBACK` atua."
      - texto: "Dá erro e não desfaz nada, porque a alteração já foi confirmada."
        correta: true
        explicacao: "Sem `BEGIN TRANSACTION`, cada comando é confirmado assim que termina. A saída é avisar o responsável pelo banco na hora, porque talvez seja preciso recorrer a um backup."
      - texto: "Desfaz só as linhas que ninguém leu depois."
        explicacao: "Não existe esse meio-termo. O que foi confirmado fica confirmado, com ou sem leitura."
      - texto: "Pergunta quais linhas devem voltar ao valor antigo."
        explicacao: "O banco não guarda uma lista de escolhas para você. Ele não faz perguntas nesse momento."
  - tipo: quiz
    enunciado: "Depois de `BEGIN TRANSACTION` e de um `UPDATE` correto, a pessoa saiu para almoçar sem encerrar a transação. Qual é o risco principal?"
    opcoes:
      - texto: "O SQL Server confirma sozinho depois de alguns minutos."
        explicacao: "Não há confirmação automática por tempo. A transação espera por alguém."
      - texto: "Os dados alterados se perdem no mesmo instante."
        explicacao: "Eles continuam lá, pendentes. O problema é o que essa pendência causa."
      - texto: "O `UPDATE` roda de novo quando a pessoa voltar."
        explicacao: "O comando já foi executado uma vez. Ele não se repete."
      - texto: "Outras pessoas ficam esperando as linhas alteradas."
        correta: true
        explicacao: "A transação segura bloqueios até terminar. Telas e relatórios que precisam dessas linhas podem parar de responder."
  - tipo: quiz
    enunciado: |
      O `UPDATE` abaixo alterou 3 linhas. O que o último comando mostra?

      ```sql
      UPDATE Solicitacoes SET Status = N'Em análise' WHERE Area = N'TI';

      SELECT Titulo FROM Solicitacoes WHERE Id = 1;   -- devolve 1 linha

      SELECT @@ROWCOUNT AS Linhas;
      ```
    opcoes:
      - texto: "1"
        correta: true
        explicacao: "`@@ROWCOUNT` se refere ao comando imediatamente anterior, que foi o `SELECT` de uma linha. O 3 do `UPDATE` já foi substituído."
      - texto: "3"
        explicacao: "Esse era o valor logo depois do `UPDATE`. Veja o que aconteceu entre ele e a leitura."
      - texto: "4"
        explicacao: "A função não soma os comandos do script."
      - texto: "0"
        explicacao: "Um `SELECT` também define o valor da função, com o número de linhas que devolveu."
  - tipo: quiz
    enunciado: "O `SELECT` de teste trouxe 1 linha. Dentro da transação, o `UPDATE` correspondente informa 48 linhas afetadas. O que fazer?"
    opcoes:
      - texto: "Dar `COMMIT`, porque o `UPDATE` terminou sem erro."
        explicacao: "Um `UPDATE` errado também termina sem erro. O sinal de alerta está na diferença entre os dois números."
      - texto: "Dar `COMMIT` e corrigir depois as 47 linhas a mais."
        explicacao: "Depois de confirmar, o valor antigo dessas linhas não está mais à mão. Corrigir pode ser impossível."
      - texto: "Dar `ROLLBACK` e comparar os dois filtros."
        correta: true
        explicacao: "O número não é o esperado, e a transação ainda está aberta. Desfazer não custa nada, e a causa costuma ser um `WHERE` diferente do testado."
      - texto: "Rodar o `UPDATE` de novo para ver se o número muda."
        explicacao: "O filtro é o mesmo, então o efeito também seria. Repetir não explica as 47 linhas a mais."
  - tipo: quiz
    enunciado: |
      A tarefa é aprovar a compra de cadeiras. A tabela está assim:

      | Id | Titulo | Solicitante | Status |
      |---|---|---|---|
      | 1 | Compra de cadeiras | Ana | Aberta |
      | 2 | Acesso ao painel | Bruno | Em análise |
      | 3 | Monitor adicional | Carla | Em análise |
      | 4 | Troca de notebook | Ana | Aberta |

      O que faz `UPDATE Solicitacoes SET Status = N'Aprovada' WHERE Solicitante = N'Ana'`?
    opcoes:
      - texto: "Aprova só a compra de cadeiras, que é a primeira da Ana."
        explicacao: "O comando não para na primeira linha encontrada. Ele altera todas as que atendem ao filtro."
      - texto: "Aprova a compra de cadeiras e a troca de notebook."
        correta: true
        explicacao: "As linhas 1 e 4 são da Ana. Para atingir uma solicitação só, o filtro precisa ser pela chave: `WHERE Id = 1`."
      - texto: "Dá erro, porque há mais de uma linha da Ana."
        explicacao: "Alterar várias linhas é permitido. O banco não sabe que você queria uma só."
      - texto: "Troca o solicitante de todas as linhas para Ana."
        explicacao: "Quem recebe valor novo é a coluna do `SET`. A do `WHERE` só escolhe as linhas."
  - tipo: quiz
    enunciado: |
      Na tabela `Solicitacoes`, `Id` é `IDENTITY` e `Status` tem `DEFAULT N'Aberta'`. O que este comando grava?

      ```sql
      INSERT INTO Solicitacoes (Titulo, Solicitante, Area)
      VALUES (N'Cabo de rede', N'Davi', N'TI');
      ```
    opcoes:
      - texto: "Nada: dá erro, porque faltam duas colunas."
        explicacao: "Deixar uma coluna de fora só é erro quando o banco não tem de onde tirar o valor. Veja o que as duas têm de especial."
      - texto: "Uma linha com `Id` e `Status` nulos."
        explicacao: "Nulo entraria se não houvesse outra regra para essas colunas. As duas têm uma."
      - texto: "Uma linha com `Id` 0 e `Status` vazio."
        explicacao: "O banco não usa zero nem texto vazio como substituto. Reveja o que cada coluna define."
      - texto: "Uma linha com o próximo `Id` e `Status` igual a `Aberta`."
        correta: true
        explicacao: "O `IDENTITY` gera o número, e o `DEFAULT` preenche o status. Por isso os dois podem ficar fora da lista."
---

`UPDATE` sem `WHERE` é o acidente clássico de quem trabalha com banco de dados. O comando está certo, roda em menos de um segundo e altera a tabela inteira. Não há janela de "tem certeza?". O que protege é uma rotina, seguida até quando a alteração parece boba.

Os exemplos partem sempre desta tabela, `Solicitacoes`:

| Id | Titulo | Solicitante | Area | Status |
|---|---|---|---|---|
| 1 | Compra de cadeiras | Ana | Operações | Aberta |
| 2 | Acesso ao painel | Bruno | Financeiro | Em análise |
| 3 | Monitor adicional | Carla | TI | Em análise |
| 4 | Troca de notebook | Ana | TI | Aberta |
| 5 | Reembolso de transporte | Bruno | Financeiro | Recusada |

## INSERT: o que você informa e o que o banco completa

```sql
INSERT INTO Solicitacoes (Titulo, Solicitante, Area)
VALUES (N'Cabo de rede', N'Davi', N'TI');
```

| Id | Titulo | Solicitante | Area | Status |
|---|---|---|---|---|
| 6 | Cabo de rede | Davi | TI | Aberta |

Duas colunas ficaram fora da lista e mesmo assim têm valor:

- `Id` é `IDENTITY`: o banco gera o próximo número.
- `Status` tem `DEFAULT N'Aberta'`: o valor padrão entra quando ninguém informa outro.

Se uma coluna não aceita nulo e não tem nenhuma dessas regras, deixá-la de fora dá erro.

A lista de colunas depois do nome da tabela é opcional, e omiti-la é má ideia. Sem ela, os valores entram pela ordem das colunas da tabela. No dia em que alguém criar uma coluna nova, o comando quebra.

## UPDATE: o WHERE decide tudo

A tarefa é "aprovar a solicitação 2". O que muda é o `SET`, e quem escolhe as linhas é o `WHERE`:

| Comando | Linhas alteradas |
|---|---|
| `UPDATE … SET Status = N'Aprovada' WHERE Id = 2` | 1: a linha 2 |
| `UPDATE … SET Status = N'Aprovada' WHERE Solicitante = N'Bruno'` | 2: as linhas 2 e 5 |
| `UPDATE … SET Status = N'Aprovada'` | Todas |

O segundo parece razoável e aprovou um reembolso que já tinha sido recusado. Filtrar pela **chave primária** evita isso, porque ela não se repete. O terceiro é o acidente clássico. Nenhum dos três dá erro.

## Transação: poder voltar atrás

Uma **transação** é um conjunto de alterações que vale por inteiro ou não vale. Enquanto ela está aberta, dá para desistir.

- `BEGIN TRANSACTION` abre.
- `COMMIT TRANSACTION` confirma e torna definitivo.
- `ROLLBACK TRANSACTION` desfaz tudo o que aconteceu desde a abertura.

Sem o `BEGIN TRANSACTION`, cada comando é confirmado assim que termina. Um `ROLLBACK` rodado depois dá erro, porque não há transação para desfazer.

## A rotina completa, comentada

```sql
-- 1. O filtro é testado como SELECT. Veio 1 linha, a certa.
SELECT Id, Titulo, Status
FROM Solicitacoes
WHERE Id = 2;

-- 2. A transação é aberta.
BEGIN TRANSACTION;

-- 3. O SELECT vira UPDATE, com o mesmo WHERE.
UPDATE Solicitacoes
SET Status = N'Aprovada'
WHERE Id = 2;

-- 4. A quantidade é conferida.
SELECT @@ROWCOUNT AS LinhasAfetadas;      -- esperado: 1

-- 5. Bateu, então confirma. Se não batesse, seria ROLLBACK.
COMMIT TRANSACTION;
```

O número do passo 4 é o que decide o passo 5. `@@ROWCOUNT` devolve quantas linhas o comando **anterior** afetou ou devolveu. Um `SELECT` no meio do caminho troca o valor. Por isso ele é lido logo em seguida.

Agora a mesma rotina com um erro:

```sql
BEGIN TRANSACTION;

UPDATE Solicitacoes
SET Status = N'Recusada';                 -- faltou o WHERE

SELECT @@ROWCOUNT AS LinhasAfetadas;      -- 5, e não 1

ROLLBACK TRANSACTION;
```

O 5 denunciou o problema, e o `ROLLBACK` devolveu a tabela ao estado de antes. Os cinco passos são os mesmos. A diferença é que aqui eles salvaram os dados.

Quando a alteração faz parte de um script, a decisão pode ficar escrita nele:

```sql
BEGIN TRANSACTION;

UPDATE Solicitacoes
SET Status = N'Aprovada'
WHERE Area = N'TI' AND Status = N'Em análise';

DECLARE @Linhas INT = @@ROWCOUNT;         -- guarda antes que outro comando troque

IF @Linhas = 1
    COMMIT TRANSACTION;
ELSE
    ROLLBACK TRANSACTION;
```

Na tabela do exemplo, só a linha 3 atende, e o script confirma. Rodado pela segunda vez, nenhuma linha atende mais, a contagem dá 0 e ele desfaz.

## DELETE segue a mesma rotina

`DELETE FROM Solicitacoes WHERE Status = N'Recusada'` apaga a linha 5. Sem o `WHERE`, apaga todas.

Excluir perde história. Em muitos sistemas a linha não é apagada: só muda de situação e continua no banco, para que se possa explicar o que aconteceu. Antes de propor uma exclusão, descubra qual é a regra do sistema.

## Em dados reais

- **Autorização.** O normal, no começo, é ter só permissão de leitura. Alterar dados da empresa é decisão combinada com o responsável.
- **Servidor e banco certos.** Muito acidente é o comando correto no ambiente errado, com produção aberta no lugar de teste.
- **Uma segunda pessoa.** Dois pares de olhos sobre um `WHERE` pegam quase tudo.
- **Um caminho de volta.** Guardar as linhas originais ou confirmar que existe backup, porque depois do `COMMIT` o valor antigo não está mais na tabela.

## Confusões comuns

**Executar só um pedaço.** As ferramentas de consulta rodam apenas o trecho selecionado. Se a seleção parou antes do `WHERE`, o que rodou foi um `UPDATE` sem filtro.

**"Deixei a transação aberta para decidir depois."** As linhas alteradas ficam bloqueadas, e quem precisa delas espera. Uma transação deve durar o tempo da conferência. `SELECT @@TRANCOUNT` mostra quantas estão abertas na conexão, e o certo ao terminar é 0.

**Estranhar um número pulado no Id.** Um `INSERT` desfeito consome o número do `IDENTITY`. Buracos na sequência são normais e não indicam linha apagada.

## O que levar daqui

- O `WHERE` do `UPDATE` é o mesmo do `SELECT` que o testou.
- Filtre pela chave primária quando a intenção é alterar uma linha.
- Saiba quantas linhas espera e compare com `@@ROWCOUNT`.
- `ROLLBACK` só desfaz o que está em uma transação aberta.
- Transação aberta bloqueia os outros. Confira e encerre logo.
