---
titulo: Índices e plano de execução
resumo: Entender como o banco acha as linhas, ler o básico de um plano de execução e reescrever filtros que impedem o uso de um índice.
nivel: avancado
tipo: aula
duracaoMin: 110
objetivos:
  - Explicar o que é um índice e a diferença entre seek e scan
  - Abrir o plano de execução real no SSMS e localizar a etapa que lê as tabelas
  - Reescrever filtros com função na coluna para que usem o índice
  - Reconhecer uma conversão implícita e corrigir o tipo do valor
videos:
  - youtubeId: "j1n6NX11-G4"
    titulo: "Como usar ÍNDICES no Banco de Dados (SQL Server)"
    canal: "Nerd dos Dados"
    idioma: pt
    duracaoSeg: 796
    descricao: "Mostra o ganho de um índice em uma consulta no SQL Server, em 13 minutos. Bom primeiro contato."
  - youtubeId: "_C6vXSCazts"
    titulo: "SQL SERVER - 36 - ÍNDICES - CREATE INDEX - Como acelerar a perfomance das suas consultas"
    canal: "Alessandro Trovato"
    idioma: pt
    duracaoSeg: 799
    descricao: "Cria um índice em uma tabela e discute quando pedir ajuda a quem administra o banco. O próprio autor avisa que é só uma introdução."
  - youtubeId: "VYuNckGAAxw"
    titulo: "SQL Server Execution Plans for Beginners: Query Tuning with Jeff Iannucci"
    canal: "IDERA Data Tools"
    idioma: en
    duracaoSeg: 3597
    descricao: "Aula de uma hora sobre leitura de planos de execução para iniciantes, publicada em 2026 pela IDERA. Em inglês; não encontramos uma equivalente em português."
referencias:
  - titulo: Guia de arquitetura e design de índices
    url: https://learn.microsoft.com/pt-br/sql/relational-databases/sql-server-index-design-guide
    descricao: Como os índices funcionam por dentro e como escolher colunas. É longo; leia a introdução e a parte de índices não clusterizados.
    tipo: documentacao
  - titulo: Exibir um plano de execução real
    url: https://learn.microsoft.com/pt-br/sql/relational-databases/performance/display-an-actual-execution-plan
    descricao: Passo a passo no SSMS para ligar e ler o plano.
    tipo: documentacao
  - titulo: Operadores lógicos e físicos do plano
    url: https://learn.microsoft.com/pt-br/sql/relational-databases/showplan-logical-and-physical-operators-reference
    descricao: Dicionário dos ícones do plano. Consulte quando encontrar um que não conhece.
    tipo: documentacao
  - titulo: Precedência de tipo de dado (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/data-types/data-type-precedence-transact-sql
    descricao: A regra que decide qual lado de uma comparação é convertido.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Existe um índice em `OrderDate`. Qual filtro permite que o banco vá direto às linhas de janeiro de 2025?"
    opcoes:
      - texto: "`WHERE YEAR(OrderDate) = 2025 AND MONTH(OrderDate) = 1`"
        explicacao: "As funções precisam ser calculadas em cada linha, então o banco percorre o índice inteiro."
      - texto: "`WHERE CONVERT(VARCHAR(7), OrderDate, 120) = '2025-01'`"
        explicacao: "Também transforma a coluna antes de comparar. O índice está ordenado por data, e não por esse texto."
      - texto: "`WHERE OrderDate >= '20250101' AND OrderDate < '20250201'`"
        correta: true
        explicacao: "A coluna aparece sozinha, sem função, e o filtro é uma faixa. O banco acha o começo da faixa e lê até o fim dela."
  - tipo: quiz
    enunciado: "Por que não criar um índice para cada coluna da tabela?"
    opcoes:
      - texto: "Cada `INSERT`, `UPDATE` e `DELETE` também precisa atualizar os índices, que ocupam espaço."
        correta: true
        explicacao: "Índice acelera a leitura e encarece a escrita. Vale criar para filtros e junções frequentes, e não por precaução."
      - texto: "O SQL Server aceita um único índice por tabela."
        explicacao: "O limite de um é só para o índice clusterizado. Podem existir vários não clusterizados."
      - texto: "Índices deixam o `SELECT` mais lento."
        explicacao: "O efeito comum é o oposto. O custo aparece na escrita e no espaço."
  - tipo: quiz
    enunciado: "Uma consulta que devolve quase todas as linhas da tabela mostra um scan no plano. O que concluir?"
    opcoes:
      - texto: "O índice está corrompido e precisa ser recriado."
        explicacao: "Um scan não indica defeito. É só uma forma de leitura."
      - texto: "É esperado: para ler quase tudo, percorrer é o caminho mais barato."
        correta: true
        explicacao: "Seek compensa quando poucas linhas interessam. Se a consulta precisa mesmo de tudo, o scan é a escolha certa."
      - texto: "Falta um índice, porque todo scan é um erro."
        explicacao: "Scan é problema quando a consulta devolve poucas linhas de uma tabela grande."
      - texto: "O SSMS está mostrando o plano estimado."
        explicacao: "O plano estimado e o real podem mostrar scan do mesmo jeito. Isso não explica a escolha."
  - tipo: pratico
    enunciado: |
      A consulta abaixo usa `SUBSTRING` na coluna e aparece com **Index Scan** no plano:

      ```sql
      SELECT LastName, FirstName
      FROM Person.Person
      WHERE SUBSTRING(LastName, 1, 3) = N'Smi';
      ```

      Reescreva para que o plano mostre **Index Seek**, com o mesmo resultado. Está pronto quando as duas versões devolverem 105 linhas e só a sua mostrar o seek.
    solucao: |
      ```sql
      SELECT LastName, FirstName
      FROM Person.Person
      WHERE LastName LIKE N'Smi%';
      ```

      A coluna fica sozinha de um lado, e o padrão começa com texto fixo. O índice `IX_Person_LastName_FirstName_MiddleName` está ordenado por sobrenome, então o banco vai direto ao trecho dos que começam com "Smi".

      Com `LIKE N'%Smi%'` o scan voltaria: sem saber como o nome começa, não há por onde entrar no índice.
---

A consulta que respondia na hora agora leva 40 segundos. A tabela cresceu, e a forma como o banco procura as linhas passou a importar. Antes de culpar o servidor, descubra **o que ele está fazendo**. O SQL Server mostra isso em um desenho chamado plano de execução.

## Índice: o mesmo do fim de um livro

Para achar um assunto em um livro sem índice, você folheia tudo. Com o índice, vai direto à página. No banco é igual. Um **índice** guarda os valores de uma ou mais colunas em ordem, junto com o endereço das linhas.

- **Índice clusterizado**: é a própria tabela, ordenada por uma chave. Só pode haver um por tabela e, em geral, é o da chave primária.
- **Índice não clusterizado**: uma estrutura à parte, com algumas colunas em ordem. Podem existir vários.

O banco lê um índice de duas formas:

| Leitura | O que faz | Boa quando |
|---|---|---|
| **Seek** (busca) | Vai direto ao trecho que interessa | Poucas linhas atendem ao filtro |
| **Scan** (verificação) | Percorre tudo do começo ao fim | Quase todas as linhas interessam |

Nenhuma é errada por si. O alerta é um scan em uma tabela grande para devolver meia dúzia de linhas.

## Ver o plano no SSMS

1. No menu **Consulta**, clique em **Incluir Plano de Execução Real**.
2. Execute a consulta.
3. Abra a aba **Plano de execução**, ao lado dos resultados.

```sql
USE AdventureWorks2025;
GO

SET STATISTICS IO ON;    -- mostra as leituras na aba Mensagens

SELECT LastName, FirstName
FROM Person.Person
WHERE LastName = N'Smith';
```

Leia o desenho **da direita para a esquerda**: à direita estão as leituras de tabelas e índices; à esquerda, o resultado. Setas mais grossas carregam mais linhas. Passe o mouse sobre um ícone para ver os detalhes.

Aqui aparece **Index Seek** em `IX_Person_LastName_FirstName_MiddleName`. O índice está ordenado por sobrenome, e as 103 pessoas chamadas Smith estão juntas nele. Na aba **Mensagens**, anote o número de **leituras lógicas**: quantas páginas de 8 KB o banco leu. É a medida mais estável para comparar duas versões, porque o tempo varia com o que mais estiver rodando.

## Função na coluna desliga o índice

```sql
SELECT LastName, FirstName
FROM Person.Person
WHERE UPPER(LastName) = N'SMITH';
```

O resultado é igual, e o plano mudou para **Index Scan**. O índice guarda `LastName`, e não `UPPER(LastName)`. Para saber quem atende ao filtro, o banco calculou a função nas 19.972 pessoas. Compare as leituras lógicas das duas consultas.

A regra: deixe a coluna **sozinha** de um lado da comparação e leve a conta para o outro lado.

| Evite | Prefira |
|---|---|
| `YEAR(OrderDate) = 2025` | `OrderDate >= '20250101' AND OrderDate < '20260101'` |
| `LEFT(LastName, 3) = N'Smi'` | `LastName LIKE N'Smi%'` |
| `ListPrice * 0.9 > 1000` | `ListPrice > 1000 / 0.9` |

Um filtro que consegue usar o índice é chamado de **SARGable** na documentação e nas conversas com quem administra bancos.

## Conversão implícita: a função que você não escreveu

```sql
SELECT BusinessEntityID, NationalIDNumber
FROM HumanResources.Employee
WHERE NationalIDNumber = 295847284;       -- número: scan

SELECT BusinessEntityID, NationalIDNumber
FROM HumanResources.Employee
WHERE NationalIDNumber = N'295847284';    -- texto: seek
```

A coluna é `NVARCHAR(15)`, e o primeiro filtro compara texto com número. Quando os tipos diferem, o SQL Server converte o de menor precedência, e texto perde para número. Então ele converte **a coluna**, linha por linha, como se você tivesse escrito uma função. O plano marca a operação com um alerta amarelo e o termo `CONVERT_IMPLICIT`.

A correção é usar o tipo da coluna. O problema é comum em parâmetros enviados por aplicações, e é um dos motivos para declarar o tipo de cada um.

## Criar um índice e medir

`Sales.SalesOrderHeader` não tem índice em `OrderDate`. Rode a consulta, veja o **Clustered Index Scan** e anote as leituras lógicas:

```sql
SELECT OrderDate, SubTotal
FROM Sales.SalesOrderHeader
WHERE OrderDate >= '20250101' AND OrderDate < '20250201';
```

Agora crie o índice e rode a mesma consulta:

```sql
CREATE INDEX IX_SalesOrderHeader_OrderDate
ON Sales.SalesOrderHeader (OrderDate)
INCLUDE (SubTotal);
```

O plano passa a mostrar **Index Seek**, com muito menos leituras. `INCLUDE` guarda `SubTotal` junto, sem ordenar por ele. Assim o índice responde sozinho. Sem isso, o banco teria que ir à tabela buscar o valor de cada linha, operação que aparece no plano como **Key Lookup**.

Desfaça o teste:

```sql
DROP INDEX IX_SalesOrderHeader_OrderDate ON Sales.SalesOrderHeader;
SET STATISTICS IO OFF;
```

Todo índice cobra um preço: ocupa espaço e precisa ser atualizado a cada `INSERT`, `UPDATE` e `DELETE`. Em um banco da empresa, quem decide é o responsável por ele. Leve a consulta, o plano e as leituras antes e depois; isso vale mais que "está lento".

## Erros comuns

**Aceitar toda sugestão de índice.** O SSMS às vezes mostra "Índice Ausente" em verde. É uma sugestão feita para uma única consulta, que ignora os índices parecidos que já existem.

**Medir uma vez só.** Na primeira execução, os dados vêm do disco; na segunda, da memória. Compare leituras lógicas, ou descarte a primeira medida.

**Procurar o problema só no índice.** Muitas consultas lentas trazem colunas demais, linhas demais ou têm um JOIN que multiplica. Reveja a pergunta antes.

**Testar com tabela pequena.** Com poucas linhas, tudo é rápido e o banco pode preferir o scan. O problema só aparece com volume real.

## O que levar daqui

- Seek vai direto; scan percorre tudo. O contexto diz se isso é ruim.
- O plano de execução mostra o que o banco fez. Leia da direita para a esquerda.
- Deixe a coluna sozinha no filtro, sem função e sem conta.
- Compare com o tipo certo, para evitar conversão implícita.
- Índice acelera leitura e encarece escrita. Meça antes e depois.
