---
titulo: INSERT, UPDATE e DELETE com segurança
resumo: Alterar dados com uma rotina que evita acidentes, testando antes, usando transação e conferindo as linhas afetadas.
nivel: intermediario
tipo: aula
duracaoMin: 95
objetivos:
  - Inserir, alterar e excluir linhas informando colunas e filtros
  - Testar com SELECT o filtro de um UPDATE ou DELETE antes de executar
  - Usar transação para conferir uma alteração e desfazê-la se estiver errada
  - Validar com @@ROWCOUNT se a quantidade de linhas afetadas é a esperada
videos:
  - youtubeId: "gJyg3oOf9Ls"
    titulo: "Comando UPDATE - Atualizando registros em uma tabela no SQL Server"
    canal: "Bóson Treinamentos"
    idioma: pt
    duracaoSeg: 619
    descricao: "Mostra o UPDATE no SQL Server, com e sem filtro. Comece por ele se nunca alterou dados."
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
exercicios:
  - tipo: quiz
    enunciado: "Você rodou `UPDATE` sem `WHERE` em uma tabela de produção, sem abrir transação. O que `ROLLBACK` faz agora?"
    opcoes:
      - texto: "Desfaz o último comando, como um Ctrl+Z."
        explicacao: "O SQL Server não tem desfazer automático. `ROLLBACK` só atua sobre uma transação aberta."
      - texto: "Nada: devolve erro, porque a alteração já foi confirmada."
        correta: true
        explicacao: "Sem `BEGIN TRANSACTION`, cada comando é confirmado assim que termina. A saída é avisar o responsável pelo banco na hora, porque talvez seja preciso recorrer a um backup."
      - texto: "Desfaz só as linhas que ainda não foram lidas por outra pessoa."
        explicacao: "Não existe esse meio-termo. Ou a transação está aberta e desfaz tudo, ou não há o que desfazer."
  - tipo: quiz
    enunciado: "Depois de `BEGIN TRANSACTION` e de um `UPDATE` correto, você foi almoçar sem confirmar. Qual é o risco principal?"
    opcoes:
      - texto: "O SQL Server confirma sozinho depois de alguns minutos."
        explicacao: "Não há confirmação automática por tempo. A transação fica aberta até alguém encerrá-la."
      - texto: "Os dados alterados se perdem no mesmo instante."
        explicacao: "Eles continuam lá, pendentes. Só voltam atrás com `ROLLBACK` ou se a conexão cair."
      - texto: "O `UPDATE` roda de novo quando você voltar."
        explicacao: "O comando já foi executado uma vez. Ele não se repete."
      - texto: "Outras pessoas ficam travadas, esperando as linhas que você alterou."
        correta: true
        explicacao: "A transação segura bloqueios até terminar. Aplicações podem parar de responder. Abra, confira e encerre logo."
  - tipo: quiz
    enunciado: "Qual comando mostra quantas linhas o `UPDATE` anterior alterou?"
    opcoes:
      - texto: "`SELECT @@ROWCOUNT;` logo depois do `UPDATE`."
        correta: true
        explicacao: "A função guarda o número de linhas do último comando. Qualquer comando no meio troca esse valor, por isso ela vem imediatamente depois."
      - texto: "`SELECT COUNT(*) FROM Tabela;` logo depois do `UPDATE`."
        explicacao: "Isso conta todas as linhas da tabela, alteradas ou não."
      - texto: "`SELECT @@ROWCOUNT;` no fim do script, depois das conferências."
        explicacao: "Nesse ponto o valor já é o da última conferência, e não o do `UPDATE`."
  - tipo: pratico
    enunciado: |
      Use a tabela `#Solicitacoes` criada na aula (rode de novo o primeiro bloco se fechou a janela).

      Aprove todas as solicitações **Em análise** da área de **TI**, seguindo a rotina completa: SELECT, transação, UPDATE, conferência e decisão. O script deve confirmar sozinho se exatamente 1 linha foi alterada e desfazer em qualquer outro caso.

      Está pronto quando a solicitação "Monitor adicional" estiver `Aprovada` e nenhuma outra tiver mudado.
    solucao: |
      ```sql
      -- 1. testar o filtro: tem que vir 1 linha
      SELECT Id, Titulo, Area, Status
      FROM #Solicitacoes
      WHERE Area = N'TI' AND Status = N'Em análise';

      -- 2. alterar dentro de uma transação e decidir pela contagem
      BEGIN TRANSACTION;

      UPDATE #Solicitacoes
      SET Status = N'Aprovada'
      WHERE Area = N'TI' AND Status = N'Em análise';

      DECLARE @Linhas INT = @@ROWCOUNT;

      IF @Linhas = 1
      BEGIN
          COMMIT TRANSACTION;
          PRINT 'Confirmado.';
      END
      ELSE
      BEGIN
          ROLLBACK TRANSACTION;
          PRINT CONCAT('Desfeito: ', @Linhas, ' linhas, era esperada 1.');
      END;

      -- 3. conferir o resultado
      SELECT Id, Titulo, Area, Status FROM #Solicitacoes ORDER BY Id;
      ```

      O valor de `@@ROWCOUNT` vai para uma variável na linha seguinte ao `UPDATE`, porque o próprio `IF` já o alteraria.

      Rode uma segunda vez: agora nenhuma linha atende ao filtro, a contagem dá 0 e o script desfaz. É o comportamento esperado.
---

`UPDATE` sem `WHERE` é o acidente clássico de quem trabalha com banco de dados. O comando está certo, roda em menos de um segundo e altera a tabela inteira. Não há janela de "tem certeza?". O que protege você é uma rotina, seguida sempre, até quando a alteração parece boba.

## Uma tabela para praticar

Tudo aqui acontece em uma tabela temporária, que some quando você fecha a janela. Rode os blocos desta aula **na mesma janela**, em ordem:

```sql
DROP TABLE IF EXISTS #Solicitacoes;

CREATE TABLE #Solicitacoes (
    Id          INT IDENTITY(1,1) PRIMARY KEY,
    Titulo      NVARCHAR(120) NOT NULL,
    Solicitante NVARCHAR(120) NOT NULL,
    Area        NVARCHAR(60)  NOT NULL,
    Status      NVARCHAR(20)  NOT NULL DEFAULT N'Aberta'
);

INSERT INTO #Solicitacoes (Titulo, Solicitante, Area, Status)
VALUES
    (N'Compra de cadeiras',     N'Ana',   N'Operações',  N'Aberta'),
    (N'Acesso ao painel',       N'Bruno', N'Financeiro', N'Em análise'),
    (N'Monitor adicional',      N'Carla', N'TI',         N'Em análise'),
    (N'Troca de notebook',      N'Ana',   N'TI',         N'Aberta'),
    (N'Reembolso de transporte', N'Bruno', N'Financeiro', N'Recusada');
```

Sobre o `INSERT`: liste sempre as colunas. Sem a lista, os valores entram pela ordem das colunas da tabela, e uma coluna nova quebra o comando. `Id` fica de fora porque `IDENTITY` o gera sozinho, e o que tem `DEFAULT` pode ser omitido.

## A rotina em cinco passos

A tarefa: "aprovar a solicitação 2".

**1. Escreva o filtro como SELECT.**

```sql
SELECT Id, Titulo, Status
FROM #Solicitacoes
WHERE Id = 2;
```

Veio o que você esperava? Quantas linhas? Guarde esse número: aqui, 1.

**2. Abra uma transação.** Uma **transação** é um conjunto de alterações que vale por inteiro ou não vale. Enquanto ela está aberta, dá para voltar atrás.

**3. Troque o SELECT pelo UPDATE, mantendo o mesmo `WHERE`.**

**4. Confira as linhas afetadas e o resultado.**

```sql
BEGIN TRANSACTION;

UPDATE #Solicitacoes
SET Status = N'Aprovada'
WHERE Id = 2;

SELECT @@ROWCOUNT AS LinhasAfetadas;      -- esperado: 1

SELECT Id, Titulo, Status FROM #Solicitacoes ORDER BY Id;
```

`@@ROWCOUNT` devolve quantas linhas o comando anterior afetou. Leia logo em seguida, porque qualquer outro comando troca o valor.

**5. Decida.** Tudo certo, `COMMIT TRANSACTION;` torna a mudança definitiva. Algo estranho, `ROLLBACK TRANSACTION;` desfaz. Nesta vez, confirme:

```sql
COMMIT TRANSACTION;
```

## O acidente, de propósito

Agora erre em um lugar seguro. Rode o `UPDATE` sem filtro, dentro de uma transação:

```sql
BEGIN TRANSACTION;

UPDATE #Solicitacoes
SET Status = N'Recusada';                 -- faltou o WHERE

SELECT @@ROWCOUNT AS LinhasAfetadas;      -- 5, e não 1

ROLLBACK TRANSACTION;

SELECT Id, Titulo, Status FROM #Solicitacoes ORDER BY Id;
```

O 5 denunciou o erro, e o `ROLLBACK` devolveu os dados. Sem o `BEGIN TRANSACTION`, cada comando é confirmado assim que termina, e não haveria o que desfazer.

Repare no hábito que evita o problema: escrever o `WHERE` antes do `SET`, ou partir de um `SELECT` que já funciona.

## DELETE segue a mesma rotina

```sql
SELECT * FROM #Solicitacoes WHERE Status = N'Recusada';   -- 1 linha

BEGIN TRANSACTION;

DELETE FROM #Solicitacoes
WHERE Status = N'Recusada';

SELECT @@ROWCOUNT AS LinhasAfetadas;      -- esperado: 1

ROLLBACK TRANSACTION;                     -- aqui era só um ensaio
```

Excluir perde história. Em muitos sistemas, a linha só muda de situação (`Status = N'Recusada'`) e continua no banco. Pergunte qual é a regra antes de apagar qualquer coisa.

## Antes de tocar em dados reais

- Confira em que servidor e em que banco você está. O canto inferior da janela do SSMS mostra os dois.
- Peça autorização e combine o que será alterado. Nos seus primeiros meses, o normal é ter só permissão de leitura.
- Peça que alguém leia o script. Duas pessoas olhando um `WHERE` pegam quase tudo.
- Tenha como voltar: guarde as linhas originais ou confirme que existe backup.

## Erros comuns

**Executar só um pedaço.** O SSMS roda o trecho selecionado. Se a seleção parou antes do `WHERE`, você executou um `UPDATE` sem filtro. Olhe a seleção antes do F5.

**Esquecer a transação aberta.** As linhas alteradas ficam bloqueadas, e outras pessoas esperam. `SELECT @@TRANCOUNT;` mostra quantas transações estão abertas na sua janela; o certo ao terminar é 0.

**Filtrar pelo nome em vez do identificador.** `WHERE Solicitante = N'Ana'` pega todas as solicitações da Ana, e de qualquer outra Ana. Use a chave primária.

**Estranhar um número pulado no Id.** Um `INSERT` desfeito consome o número do `IDENTITY`. Buracos na sequência são normais.

## O que levar daqui

- Primeiro `SELECT`, depois `UPDATE` ou `DELETE`, com o mesmo `WHERE`.
- `BEGIN TRANSACTION` antes, `COMMIT` ou `ROLLBACK` logo depois de conferir.
- Saiba quantas linhas espera e compare com `@@ROWCOUNT`.
- Sem transação aberta, não existe desfazer.
- Em dados reais, só com autorização e com um segundo par de olhos.
