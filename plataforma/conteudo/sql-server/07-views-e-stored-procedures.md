---
titulo: Views e stored procedures
resumo: Entender por que se guarda uma regra dentro do banco e como escolher entre view e stored procedure.
nivel: intermediario
tipo: aula
duracaoMin: 55
objetivos:
  - Explicar o que uma view guarda e o que ela mostra quando os dados mudam
  - Diferenciar parâmetros obrigatórios e opcionais de uma stored procedure
  - Escolher entre view e stored procedure de acordo com o uso
  - Reconhecer como uma view limita o que cada pessoa pode ver
  - Explicar por que parâmetros protegem contra injeção de SQL
videos:
  - youtubeId: "eb71ZN5HX5M"
    titulo: "O QUE SÃO VIEWS E COMO CRIAR E UTILIZAR VIEWS NO SQL SERVER PASSO A PASSO CURSO SQL GRATUITO"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 839
    descricao: "Explica para que serve uma view e mostra uma sendo criada e usada no SQL Server."
  - youtubeId: "uj3QHQOsV3M"
    titulo: "Stored Procedures - Criação e Execução no SQL Server - parte 01"
    canal: "Bóson Treinamentos"
    idioma: pt
    duracaoSeg: 743
    descricao: "Mostra a criação e a execução das primeiras stored procedures. É a parte 1 de uma série de 2013; a tela é antiga, e os comandos são os mesmos."
referencias:
  - titulo: Exibições (views)
    url: https://learn.microsoft.com/pt-br/sql/relational-databases/views/views
    descricao: O que é uma view, os tipos que existem e em que situações ajuda.
    tipo: documentacao
  - titulo: Procedimentos armazenados (Mecanismo de Banco de Dados)
    url: https://learn.microsoft.com/pt-br/sql/relational-databases/stored-procedures/stored-procedures-database-engine
    descricao: Vantagens das procedures, como segurança e reuso, e os tipos disponíveis.
    tipo: documentacao
  - titulo: CREATE PROCEDURE (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/statements/create-procedure-transact-sql
    descricao: Sintaxe completa, parâmetros e uma lista de boas práticas.
    tipo: documentacao
  - titulo: db<>fiddle
    url: https://dbfiddle.uk/
    descricao: Página em inglês que executa SQL no navegador, sem cadastro, e tem SQL Server entre as opções. Serve para ver uma view ou uma procedure curta funcionando com o T-SQL de verdade.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "O time de BI quer trazer para o Power BI uma lista de pedidos já com o nome do território, e filtrar e juntar essa lista lá dentro. O que faz mais sentido manter no banco?"
    opcoes:
      - texto: "Uma view."
        correta: true
        explicacao: "A view se comporta como uma tabela: aparece na lista de fontes, aceita filtros e junções, e guarda a regra em um lugar só."
      - texto: "Uma stored procedure com um parâmetro por filtro."
        explicacao: "O resultado de uma procedure não pode ser usado em um `FROM` nem em um `JOIN`, que é o que o time precisa fazer."
      - texto: "Uma cópia da tabela com o nome do território."
        explicacao: "A cópia fica desatualizada no primeiro pedido novo, e alguém precisa mantê-la."
      - texto: "Uma tabela temporária com o resultado."
        explicacao: "Ela só existe na conexão que a criou e some em seguida. Outro programa não a encontraria."
  - tipo: quiz
    enunciado: "Uma view comum foi criada ontem. Hoje entraram 50 pedidos novos na tabela. O que a view mostra?"
    opcoes:
      - texto: "Os dados de ontem, até alguém recriar a view."
        explicacao: "Seria assim se ela guardasse uma cópia das linhas. Reveja o que fica gravado no banco."
      - texto: "Os dados de ontem, até o servidor reiniciar."
        explicacao: "Reiniciar o servidor não tem relação com o conteúdo de uma view."
      - texto: "Só os 50 pedidos novos."
        explicacao: "A view não registra novidades. Ela responde à mesma pergunta toda vez, sobre a tabela inteira."
      - texto: "Todos os pedidos, com os 50 novos."
        correta: true
        explicacao: "O que está guardado é o texto da consulta. Ela roda no momento do uso, sobre os dados atuais."
  - tipo: quiz
    enunciado: |
      Uma procedure começa assim:

      ```sql
      CREATE PROCEDURE dbo.uspResumo
          @Ano  INT,
          @Area NVARCHAR(60) = NULL
      ```

      O que acontece com `EXEC dbo.uspResumo @Area = N'TI';`?
    opcoes:
      - texto: "Roda com `@Ano` nulo."
        explicacao: "Compare as duas linhas de parâmetros e veja qual delas diz o que usar quando nada é informado."
      - texto: "Dá erro, porque falta um parâmetro obrigatório."
        correta: true
        explicacao: "Parâmetro sem valor padrão é obrigatório. A mensagem diz que a procedure espera o parâmetro `@Ano`."
      - texto: "Roda e traz todos os anos."
        explicacao: "Isso dependeria de um valor padrão para o ano e de um filtro que tratasse esse caso."
      - texto: "Dá erro, porque os parâmetros devem ser informados na ordem."
        explicacao: "Quando são citados pelo nome, a ordem não importa. O problema é outro."
  - tipo: quiz
    enunciado: |
      A procedure da aula filtra com esta condição:

      ```sql
      WHERE Data >= @Inicio AND Data < @Fim
        AND (@Territorio IS NULL OR Territorio = @Territorio)
      ```

      Alguém a chama só com `@Inicio` e `@Fim`. Quais pedidos do período aparecem?
    opcoes:
      - texto: "Nenhum, porque nada é igual a nulo."
        explicacao: "A comparação com nulo de fato não é verdadeira, mas ela é só um dos lados do `OR`."
      - texto: "Só os que estão sem território."
        explicacao: "O `IS NULL` testa o parâmetro, e não a coluna da tabela."
      - texto: "Os de todos os territórios."
        correta: true
        explicacao: "O parâmetro opcional ficou nulo, então o primeiro lado do `OR` é verdadeiro para toda linha, e o filtro de território deixa de atuar."
      - texto: "Só os do primeiro território em ordem alfabética."
        explicacao: "Nada na condição escolhe um território. Avalie os dois lados do `OR` com o parâmetro nulo."
  - tipo: quiz
    enunciado: "A tabela `Funcionarios` tem nome, área e salário. O time de eventos precisa consultar nomes e áreas, e não pode ver salários. Qual saída usa bem o banco?"
    opcoes:
      - texto: "Liberar a tabela e pedir que ninguém selecione a coluna de salário."
        explicacao: "Isso depende da boa vontade de cada um. Um `SELECT *` mostraria tudo."
      - texto: "Dar permissão em uma view que só tem nome e área."
        correta: true
        explicacao: "Quem consulta a view enxerga só as colunas dela. Sem permissão na tabela, não há caminho para o salário."
      - texto: "Liberar a tabela e colocar o salário como a última coluna."
        explicacao: "A posição da coluna não impede ninguém de lê-la."
      - texto: "Enviar uma planilha com nomes e áreas todo mês."
        explicacao: "O salário fica protegido, mas a lista envelhece e o dado sai do controle do banco."
  - tipo: quiz
    enunciado: "Uma pessoa digita `'; DELETE FROM Pedidos; --` em um campo de busca, e a aplicação envia esse texto como valor do parâmetro `@Territorio`. O que acontece?"
    opcoes:
      - texto: "O banco procura um território com esse nome e não encontra nenhum."
        correta: true
        explicacao: "O valor de um parâmetro é tratado como dado, do começo ao fim. O texto nunca é lido como comando."
      - texto: "Os pedidos são apagados."
        explicacao: "Isso poderia acontecer se a aplicação montasse o comando colando o texto dentro dele. Não é o caso descrito."
      - texto: "O banco apaga os pedidos dentro de uma transação e desfaz."
        explicacao: "Nenhuma transação foi aberta, e a questão vem antes: veja se o texto chega a ser executado."
      - texto: "O comando dá erro de sintaxe por causa da aspa."
        explicacao: "A aspa atrapalharia se fizesse parte do comando. Pense em como o banco recebe o valor de um parâmetro."
---

Três pessoas do time escreveram a consulta de "vendas por território". Uma somou o valor com impostos, outra sem, e a terceira esqueceu um filtro. Agora existem três números para a mesma pergunta. Guardar a consulta no banco, com um nome, faz todo mundo partir da mesma regra.

## View: uma consulta com nome

Duas tabelas pequenas servem de exemplo:

| Pedido | TerritorioID | Data | Total |
|---|---|---|---|
| 1 | 6 | 2024-03-10 | 400 |
| 2 | 6 | 2024-08-02 | 300 |
| 3 | 7 | 2024-05-20 | 250 |
| 4 | 7 | 2025-01-15 | 900 |

| TerritorioID | Nome |
|---|---|
| 6 | Canada |
| 7 | France |

Uma **view** é uma consulta guardada que se usa como se fosse uma tabela:

```sql
CREATE OR ALTER VIEW dbo.vPedidosComTerritorio
AS
SELECT
    p.Pedido,
    p.Data,
    t.Nome AS Territorio,
    p.Total
FROM dbo.Pedidos AS p
INNER JOIN dbo.Territorios AS t
    ON t.TerritorioID = p.TerritorioID;
```

`CREATE OR ALTER` cria a view na primeira vez e a atualiza nas seguintes. A partir daí, ninguém precisa lembrar do `JOIN`:

```sql
SELECT Territorio, SUM(Total) AS Soma
FROM dbo.vPedidosComTerritorio
GROUP BY Territorio;
```

| Territorio | Soma |
|---|---|
| Canada | 700 |
| France | 1150 |

**A view não guarda dados.** Ela guarda o texto da consulta, que roda sobre as tabelas toda vez que alguém a usa. Três consequências:

- Está sempre atualizada. Um pedido gravado agora aparece na próxima leitura.
- Uma view lenta é uma consulta lenta com outro nome. Guardar não acelera.
- Se a regra muda, muda em um lugar só, e todo relatório que usa a view acompanha.

Existe um tipo especial, a view indexada, que guarda o resultado. É assunto de quem administra o banco. Neste módulo, "view" é sempre a comum.

## A view também limita o que se vê

Dá para liberar a leitura da view e não a das tabelas. Quem consulta enxerga só as colunas e as linhas que ela mostra.

| Quem | Permissão em `Funcionarios` | Permissão em `vContatos` (nome e área) |
|---|---|---|
| Recursos humanos | Sim | Sim |
| Time de eventos | Não | Sim |

O time de eventos trabalha normalmente e não tem como chegar ao salário. É mais seguro do que pedir que ninguém olhe.

## Stored procedure: uma rotina com parâmetros

Uma **stored procedure** (procedimento armazenado) é um bloco de comandos guardado no banco. Ela recebe parâmetros, pode ter vários passos e pode alterar dados:

```sql
CREATE OR ALTER PROCEDURE dbo.uspVendasPorTerritorio
    @Inicio     DATE,
    @Fim        DATE,                     -- primeiro dia que NÃO entra
    @Territorio NVARCHAR(50) = NULL       -- opcional: nulo traz todos
AS
BEGIN
    SET NOCOUNT ON;                       -- não envia "n linhas afetadas"

    SELECT Territorio, COUNT(*) AS Pedidos, SUM(Total) AS Soma
    FROM dbo.vPedidosComTerritorio
    WHERE Data >= @Inicio
      AND Data <  @Fim
      AND (@Territorio IS NULL OR Territorio = @Territorio)
    GROUP BY Territorio
    ORDER BY Soma DESC;
END;
```

Parâmetros começam com `@` e têm tipo. O que tem `=` na definição é **opcional** e usa aquele valor quando ninguém informa outro. Os demais são **obrigatórios**: sem eles, a chamada falha.

Para usar, a procedure é executada com os valores:

```sql
EXEC dbo.uspVendasPorTerritorio
    @Inicio = '20240101', @Fim = '20250101';
```

| Territorio | Pedidos | Soma |
|---|---|---|
| Canada | 2 | 700 |
| France | 1 | 250 |

O pedido 4, de 2025, ficou fora. Acrescentando `@Territorio = N'Canada'`, volta só a primeira linha.

A última condição do `WHERE` é o que torna o território opcional. Com o parâmetro nulo, `@Territorio IS NULL` é verdadeiro para toda linha, e o filtro deixa passar tudo. Com o parâmetro preenchido, vale o outro lado do `OR`.

## Parâmetros são dados, e nunca comandos

Imagine uma tela de busca que monta o SQL colando o que a pessoa digitou:

```text
Texto digitado:   Canada
Comando montado:  SELECT ... WHERE Territorio = 'Canada'

Texto digitado:   '; DELETE FROM Pedidos; --
Comando montado:  SELECT ... WHERE Territorio = ''; DELETE FROM Pedidos; --'
```

No segundo caso, a aspa fecha o texto antes da hora, e o resto vira um comando de verdade. Esse ataque se chama **injeção de SQL**.

Com parâmetro, comando e valor viajam separados. O banco recebe o texto inteiro como nome de território, procura, não acha e devolve zero linhas. O módulo Node.js volta a esse assunto.

## Quando usar cada uma

| Pergunta | View | Stored procedure |
|---|---|---|
| Dá para usar em `FROM` e em `JOIN`? | Sim | Não |
| Recebe parâmetros? | Não | Sim |
| Pode ter vários passos? | Não | Sim |
| Pode alterar dados? | Não é para isso | Sim |
| Uso típico | Fonte para relatórios | Operação chamada por uma aplicação |

Na dúvida, a view é o começo mais simples. A procedure entra quando há parâmetros obrigatórios, mais de um comando ou alteração de dados.

Em um banco da empresa, você vai ler mais objetos prontos do que criar. Nos nomes, `v` costuma indicar view, e `usp`, procedure, mas cada time tem a sua convenção. Antes de propor um objeto novo em um banco compartilhado, vale perguntar ao mentor se já não existe um.

## Confusões comuns

**"Criei a view, então os dados estão duplicados."** Não há cópia. Apagar uma view comum não apaga nenhuma linha.

**Contar com a ordem da view.** `ORDER BY` dentro dela não é aceito sem `TOP`, e mesmo com ele a ordem final não é garantida. Quem ordena é a consulta que usa a view.

**`SELECT *` em view.** Se a tabela ganhar ou perder colunas, a view pode devolver resultados errados até ser atualizada. As colunas devem ser listadas.

**View sobre view sobre view.** Cada camada esconde junções que talvez ninguém precise, e fica difícil saber por que a consulta é lenta.

**Nome com `sp_`.** Esse prefixo é reservado para as procedures do sistema.

## O que levar daqui

- View é consulta com nome: sempre atual, usável como tabela, sem parâmetros.
- Procedure é rotina: recebe parâmetros, pode ter vários passos e alterar dados.
- As duas servem para que uma regra exista em um lugar só.
- Permissão na view, sem permissão na tabela, limita o que cada um vê.
- Parâmetros são tratados como dados, o que protege contra injeção de SQL.
