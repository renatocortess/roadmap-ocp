---
titulo: Índices e plano de execução
resumo: Entender como o banco acha as linhas, ler o básico de um plano de execução e reconhecer filtros que impedem o uso de um índice.
nivel: avancado
tipo: aula
duracaoMin: 65
objetivos:
  - Explicar o que é um índice e diferenciar seek de scan
  - Interpretar um plano de execução simples a partir das linhas lidas e devolvidas
  - Escolher a forma de um filtro que permite usar o índice
  - Reconhecer uma conversão implícita e sua causa
  - Avaliar se vale a pena criar um índice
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
    descricao: "Opcional: aula de uma hora sobre leitura de planos de execução para iniciantes, publicada em 2026 pela IDERA. Em inglês; não encontramos uma equivalente em português."
referencias:
  - titulo: Guia de arquitetura e design de índices
    url: https://learn.microsoft.com/pt-br/sql/relational-databases/sql-server-index-design-guide
    descricao: Como os índices funcionam por dentro e como escolher colunas. É longo; leia a introdução e a parte de índices não clusterizados.
    tipo: documentacao
  - titulo: Operadores lógicos e físicos do plano
    url: https://learn.microsoft.com/pt-br/sql/relational-databases/showplan-logical-and-physical-operators-reference
    descricao: Dicionário dos ícones do plano. Consulte quando encontrar um que não conhece.
    tipo: documentacao
  - titulo: Precedência de tipo de dado (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/data-types/data-type-precedence-transact-sql
    descricao: A regra que decide qual lado de uma comparação é convertido.
    tipo: documentacao
  - titulo: Teste de 3 minutos sobre índices
    url: https://use-the-index-luke.com/3-minute-quiz
    descricao: Cinco perguntas em inglês que mostram uma consulta e um índice e pedem o seu palpite. Escolha SQL Server no começo. Cada resposta vem com explicação, e a maioria das pessoas erra pelo menos duas.
    tipo: ferramenta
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
      - texto: "`WHERE DATEDIFF(MONTH, OrderDate, '20250101') = 0`"
        explicacao: "A coluna está dentro de uma função. O resultado só é conhecido depois de calculá-la linha por linha."
  - tipo: quiz
    enunciado: "Alguém propõe criar um índice para cada coluna de uma tabela que recebe pedidos o dia inteiro, \"por garantia\". Qual é o principal argumento contra?"
    opcoes:
      - texto: "O SQL Server aceita um único índice por tabela."
        explicacao: "Esse limite vale só para um dos tipos de índice. Do outro tipo podem existir vários."
      - texto: "Índices demais deixam qualquer `SELECT` mais lento."
        explicacao: "Um índice sem uso não atrapalha a leitura desse jeito. Pense no que acontece quando um pedido é gravado."
      - texto: "Índices só funcionam em colunas que são chave."
        explicacao: "Dá para indexar outras colunas, e é comum fazer isso com datas e nomes usados em filtros."
      - texto: "Cada gravação teria que atualizar todos eles."
        correta: true
        explicacao: "Todo `INSERT` mexe em cada índice da tabela, e eles ainda ocupam espaço. Vale criar para filtros e junções frequentes, e não por precaução."
  - tipo: quiz
    enunciado: "Uma consulta sem filtro, que alimenta um relatório anual, devolve quase todas as linhas da tabela. O plano mostra um scan. O que concluir?"
    opcoes:
      - texto: "O índice está corrompido e precisa ser recriado."
        explicacao: "Um scan não indica defeito. É uma das formas normais de leitura."
      - texto: "É esperado, porque a consulta precisa ler quase tudo."
        correta: true
        explicacao: "Ir direto ao ponto compensa quando poucas linhas interessam. Para ler quase tudo, percorrer é o caminho mais barato."
      - texto: "Falta um índice, porque um scan é sempre um erro."
        explicacao: "Depende de quantas linhas a consulta devolve em relação às que leu. Compare os dois números neste caso."
      - texto: "O plano mostrado é o de outra consulta."
        explicacao: "Nada no caso sugere isso. A leitura mostrada combina com o que a consulta pede."
  - tipo: quiz
    enunciado: |
      Este é o resumo do plano de uma consulta em `Person.Person`, que tem um índice por `LastName`:

      ```text
      Filtro:             SUBSTRING(LastName, 1, 3) = N'Smi'
      Operação:           Index Scan
      Linhas lidas:       19.972
      Linhas devolvidas:  105
      ```

      Qual filtro devolve as mesmas linhas lendo só o trecho necessário?
    opcoes:
      - texto: "`LastName LIKE N'Smi%'`"
        correta: true
        explicacao: "A coluna fica sozinha, e o padrão começa com texto fixo. O banco vai direto ao trecho dos sobrenomes que começam com \"Smi\"."
      - texto: "`LastName LIKE N'%Smi%'`"
        explicacao: "Com um curinga no começo, não dá para saber em que ponto do índice entrar. E o resultado também mudaria."
      - texto: "`LEFT(LastName, 3) = N'Smi'`"
        explicacao: "A função é outra, e a situação é a mesma: ela precisa ser calculada em cada linha."
      - texto: "`UPPER(LastName) LIKE N'SMI%'`"
        explicacao: "O padrão está bom. O que atrapalha é o que foi feito com a coluna antes de comparar."
  - tipo: quiz
    enunciado: |
      `NationalIDNumber` é uma coluna `NVARCHAR(15)` com índice. A consulta abaixo mostra um scan e um aviso com o termo `CONVERT_IMPLICIT`:

      ```sql
      SELECT BusinessEntityID
      FROM HumanResources.Employee
      WHERE NationalIDNumber = 295847284;
      ```

      O que está acontecendo?
    opcoes:
      - texto: "O índice não aceita colunas de texto."
        explicacao: "Índices em texto são comuns, e o índice de sobrenomes da aula é um exemplo. Olhe para o valor comparado."
      - texto: "O número tem dígitos demais para a coluna."
        explicacao: "São nove dígitos, e a coluna aceita quinze caracteres. O problema não é o tamanho."
      - texto: "O banco converte a coluna em número, linha por linha."
        correta: true
        explicacao: "Os tipos são diferentes, e quem cede é o texto. A conversão funciona como uma função na coluna. Comparar com `N'295847284'` resolve."
      - texto: "O banco converte o valor em texto antes de procurar."
        explicacao: "Se fosse assim, a coluna ficaria intacta e o índice seria usado. O plano mostra o contrário."
  - tipo: quiz
    enunciado: "Um índice foi criado em `(LastName, FirstName)`, nessa ordem. Qual busca **não** consegue ir direto ao trecho certo?"
    opcoes:
      - texto: "`WHERE LastName = N'Smith'`"
        explicacao: "O sobrenome é a primeira coluna da ordenação. Todos os Smith estão juntos."
      - texto: "`WHERE FirstName = N'Ana'`"
        correta: true
        explicacao: "As pessoas chamadas Ana estão espalhadas por todos os sobrenomes. É como procurar pelo primeiro nome em uma lista telefônica."
      - texto: "`WHERE LastName = N'Smith' AND FirstName = N'Ana'`"
        explicacao: "O filtro usa as duas colunas na ordem do índice. É o caso ideal para ele."
      - texto: "`WHERE LastName LIKE N'Sm%'`"
        explicacao: "O começo do sobrenome é conhecido, então o trecho é contínuo dentro do índice."
---

A consulta que respondia na hora agora leva 40 segundos. A tabela cresceu, e a forma como o banco procura as linhas passou a importar. Antes de culpar o servidor, é preciso saber **o que ele está fazendo**. O SQL Server mostra isso em um desenho chamado plano de execução.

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

## Ler um plano de execução

O **plano de execução** é o roteiro que o banco montou para responder à consulta. As ferramentas, como o SSMS, mostram esse roteiro como um desenho: ícones ligados por setas. Lê-se **da direita para a esquerda**. À direita estão as leituras de tabelas e índices, e à esquerda, o resultado. Setas mais grossas carregam mais linhas.

Veja duas consultas em `Person.Person`, do AdventureWorks, que tem 19.972 pessoas e um índice que começa por `LastName`:

```sql
-- A
SELECT LastName, FirstName FROM Person.Person WHERE LastName = N'Smith';

-- B
SELECT LastName, FirstName FROM Person.Person WHERE UPPER(LastName) = N'SMITH';
```

| | Consulta A | Consulta B |
|---|---|---|
| Operação no plano | Index Seek | Index Scan |
| Linhas lidas | 103 | 19.972 |
| Linhas devolvidas | 103 | 103 |

As duas devolvem as mesmas 103 pessoas. A primeira leu só o que precisava. A segunda leu a tabela inteira para descartar quase tudo. **A distância entre linhas lidas e linhas devolvidas** é a pista mais útil para quem está começando.

Outra medida comum são as **leituras lógicas**: quantas páginas de 8 KB o banco leu. Ela é melhor que o tempo para comparar duas versões, porque o tempo varia com o que mais estiver rodando no servidor.

## Função na coluna desliga o índice

Por que a consulta B não usou o atalho? O índice guarda `LastName` em ordem, e não `UPPER(LastName)`. Para saber quem atende ao filtro, o banco precisou calcular a função em cada pessoa.

A regra: a coluna fica **sozinha** de um lado da comparação, e a conta vai para o outro.

| Impede o seek | Permite o seek |
|---|---|
| `YEAR(OrderDate) = 2025` | `OrderDate >= '20250101' AND OrderDate < '20260101'` |
| `LEFT(LastName, 3) = N'Smi'` | `LastName LIKE N'Smi%'` |
| `ListPrice * 0.9 > 1000` | `ListPrice > 1000 / 0.9` |

Um filtro que consegue usar o índice é chamado de **SARGable** na documentação e nas conversas com quem administra bancos.

O `LIKE` só ajuda quando o começo do texto é conhecido. `LIKE N'%Smi%'` procura no meio, e não há por onde entrar no índice.

## A ordem das colunas no índice importa

Um índice pode ter mais de uma coluna. Este está em `(LastName, FirstName)`:

| LastName | FirstName |
|---|---|
| Silva | Ana |
| Silva | Bruno |
| Smith | Ana |
| Smith | Carla |
| Souza | Ana |

É a ordem de uma lista telefônica. Achar todos os Smith é fácil, porque estão juntos. Achar todas as Anas, não: elas estão espalhadas, e é preciso percorrer a lista inteira. Um índice serve bem aos filtros que usam a **primeira** coluna dele.

## Conversão implícita: a função que você não escreveu

```sql
-- NationalIDNumber é NVARCHAR(15)
WHERE NationalIDNumber = 295847284       -- número: scan
WHERE NationalIDNumber = N'295847284'    -- texto: seek
```

O primeiro filtro compara texto com número. Quando os tipos diferem, o SQL Server converte o de menor precedência, e texto perde para número. Então ele converte **a coluna**, linha por linha, como se houvesse uma função ali. O plano mostra um alerta e o termo `CONVERT_IMPLICIT`.

A correção é comparar com o tipo da coluna. O problema é comum em parâmetros enviados por aplicações, e é um dos motivos para declarar o tipo de cada um.

## Quando criar um índice

`Sales.SalesOrderHeader` não tem índice em `OrderDate`. Um filtro por período, mesmo bem escrito, percorre a tabela toda. Este índice muda isso:

```sql
CREATE INDEX IX_SalesOrderHeader_OrderDate
ON Sales.SalesOrderHeader (OrderDate)    -- coluna do filtro, em ordem
INCLUDE (SubTotal);                      -- guardada junto, sem ordenar
```

| Consulta por janeiro de 2025 | Sem o índice | Com o índice |
|---|---|---|
| Operação | Clustered Index Scan | Index Seek |
| O que é lido | A tabela inteira, 31.465 pedidos | Só os pedidos de janeiro |

O `INCLUDE` deixa o índice responder sozinho. Sem ele, o banco acharia os pedidos no índice e teria que ir à tabela buscar o `SubTotal` de cada um. Essa ida extra aparece no plano como **Key Lookup**.

Todo índice cobra um preço: ocupa espaço e precisa ser atualizado a cada `INSERT`, `UPDATE` e `DELETE`. Três perguntas ajudam a decidir:

1. O filtro é usado com frequência, ou foi uma consulta de um dia?
2. Ele devolve uma parte pequena da tabela?
3. A tabela recebe muitas gravações?

Em um banco da empresa, quem decide é o responsável por ele. Levar a consulta, o plano e as leituras vale mais que dizer "está lento".

## Confusões comuns

**"Todo scan é problema."** Para somar a tabela inteira, percorrer é o caminho mais barato.

**Aceitar toda sugestão de índice.** O SSMS às vezes mostra "Índice Ausente". É uma sugestão feita para uma única consulta, que ignora índices parecidos que já existem.

**Medir uma vez só.** Na primeira execução, os dados vêm do disco. Na segunda, da memória. A segunda parece mais rápida sem que nada tenha melhorado.

**Procurar o problema só no índice.** Muitas consultas lentas trazem colunas demais, linhas demais ou têm um JOIN que multiplica. A pergunta vem antes do índice.

**Concluir a partir de uma tabela pequena.** Com poucas linhas, tudo é rápido, e o banco pode preferir o scan mesmo com o índice disponível.

## O que levar daqui

- Seek vai direto, e scan percorre tudo. O contexto diz se isso é ruim.
- Compare linhas lidas com linhas devolvidas.
- A coluna fica sozinha no filtro, sem função e sem conta.
- Comparar com o tipo certo evita a conversão implícita.
- Índice acelera leitura e encarece escrita.
