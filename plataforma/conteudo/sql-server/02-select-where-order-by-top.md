---
titulo: "Ler dados: SELECT, WHERE, ORDER BY e TOP"
resumo: Entender como uma consulta escolhe colunas, filtra linhas, trata nulos e datas e ordena o resultado.
nivel: basico
tipo: aula
duracaoMin: 55
objetivos:
  - Prever quais linhas um filtro com AND, OR, IN, BETWEEN ou LIKE devolve
  - Explicar por que nulos ficam fora de comparações e como incluí-los
  - Escolher um filtro de período que não perde registros
  - Reconhecer quando o resultado de TOP e ORDER BY é previsível
  - Explicar por que um apelido funciona no ORDER BY e não no WHERE
videos:
  - youtubeId: "bITEhYGrOPQ"
    titulo: "Como usar ORDER BY em consultas SQL e IN, BETWEEN, LIKE e NOT | SQL para Análise de Dados EP. 2"
    canal: "Programação Dinâmica"
    idioma: pt
    duracaoSeg: 810
    descricao: "Mostra ORDER BY, IN, BETWEEN, LIKE e NOT em consultas curtas. É um curso de SQL para análise de dados, com outra base de exemplo; esses comandos têm o mesmo sentido no SQL Server."
  - youtubeId: "ySgQNKMVhOU"
    titulo: "COMO USAR TOP E ORDER BY NO SQL PARA EXTRAIR 10 MAIORES OU 10 MENORES VALORES DE UMA TABELA"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 653
    descricao: "Usa TOP com ORDER BY para tirar os maiores e os menores valores de uma tabela. Complementa a parte final da aula."
referencias:
  - titulo: SELECT (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/queries/select-transact-sql
    descricao: Sintaxe do SELECT e a ordem lógica em que o banco processa cada cláusula.
    tipo: documentacao
  - titulo: LIKE (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/language-elements/like-transact-sql
    descricao: Todos os curingas, com exemplos, e como procurar um caractere que também é curinga.
    tipo: documentacao
  - titulo: NULL e UNKNOWN (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/language-elements/null-and-unknown-transact-sql
    descricao: Por que comparar com nulo não devolve verdadeiro nem falso.
    tipo: documentacao
  - titulo: SQLBolt - Queries with constraints
    url: https://sqlbolt.com/lesson/select_queries_with_constraints
    descricao: Exercícios de WHERE em inglês, corrigidos na hora, no navegador e sem cadastro. Faça esta lição e as duas seguintes. Uma diferença para o SQL Server é que lá se usa `LIMIT` no fim, e não `TOP`.
    tipo: ferramenta
  - titulo: SQL Practice
    url: https://www.sql-practice.com/
    descricao: Perguntas por nível de dificuldade sobre um banco de hospital, com editor no navegador. Está em inglês; comece pelas fáceis, que usam só SELECT, WHERE e ORDER BY.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "A tabela completa tem 504 produtos, e 93 são pretos. A consulta com `WHERE Color <> N'Black'` devolve 163 linhas, e não 411. Por quê?"
    opcoes:
      - texto: "O `<>` não funciona com texto, só com números."
        explicacao: "O operador funciona com texto. As 163 linhas devolvidas estão certas; o que falta são outras."
      - texto: "Os produtos sem cor cadastrada ficaram de fora."
        correta: true
        explicacao: "São 248 produtos com `Color` nulo. Comparar nulo com qualquer valor dá \"desconhecido\", e o `WHERE` só guarda o que é verdadeiro."
      - texto: "O SQL Server mostrou cada cor uma única vez."
        explicacao: "Um `WHERE` não junta nem remove repetições. Ele decide linha por linha se ela entra."
      - texto: "Os produtos vermelhos foram tratados como pretos."
        explicacao: "Cada linha é comparada com o texto exato do filtro. Vermelho é diferente de preto e entra no resultado."
  - tipo: quiz
    enunciado: |
      Uma tabela tem quatro registros:

      | Id | CriadaEm |
      |---|---|
      | 1 | 2025-01-01 00:00 |
      | 2 | 2025-01-15 09:30 |
      | 3 | 2025-01-31 16:45 |
      | 4 | 2025-02-01 00:00 |

      Qual filtro traz exatamente os registros de janeiro?
    opcoes:
      - texto: "`CriadaEm BETWEEN '20250101' AND '20250131'`"
        explicacao: "Uma data sem hora vale meia-noite. Veja se o registro 3 está antes ou depois desse limite."
      - texto: "`CriadaEm BETWEEN '20250101' AND '20250201'`"
        explicacao: "O `BETWEEN` inclui os dois limites. Confira o que isso faz com o registro 4."
      - texto: "`CriadaEm >= '20250101' AND CriadaEm < '20250201'`"
        correta: true
        explicacao: "A faixa começa no primeiro instante de janeiro e para antes do primeiro instante de fevereiro. Entram 1, 2 e 3."
      - texto: "`CriadaEm > '20250101' AND CriadaEm < '20250201'`"
        explicacao: "O fim da faixa está certo. Olhe o começo: o registro 1 é igual ao limite, e não maior."
  - tipo: quiz
    enunciado: |
      Considere esta tabela de produtos:

      | Name | Color | ListPrice |
      |---|---|---|
      | Capacete | Black | 35 |
      | Bicicleta A | Red | 3500 |
      | Bicicleta B | Black | 780 |
      | Bicicleta C | Silver | 3400 |

      Quantas linhas devolve `WHERE Color = N'Black' OR Color = N'Red' AND ListPrice > 1000`?
    opcoes:
      - texto: "1"
        explicacao: "Você aplicou o preço às duas cores. Sem parênteses, veja qual dos operadores é avaliado primeiro."
      - texto: "2"
        explicacao: "São duas as linhas pretas, mas a outra parte do `OR` também traz alguém."
      - texto: "4"
        explicacao: "A bicicleta prata não atende a nenhum dos dois lados do `OR`."
      - texto: "3"
        correta: true
        explicacao: "O `AND` vem antes do `OR`. A condição vira \"todos os pretos, mais os vermelhos acima de 1000\": Capacete, Bicicleta B e Bicicleta A."
  - tipo: quiz
    enunciado: "Um relatório usa `SELECT TOP (10) * FROM Pedidos`, sem `ORDER BY`, e é apresentado como \"os dez últimos pedidos\". Qual é o problema?"
    opcoes:
      - texto: "O banco não garante quais dez linhas serão devolvidas."
        correta: true
        explicacao: "Sem `ORDER BY`, a escolha é do banco e pode mudar entre execuções. Para os últimos pedidos, falta ordenar pela data, da maior para a menor."
      - texto: "Sem `ORDER BY`, vêm os dez primeiros pedidos, e não os últimos."
        explicacao: "Costuma parecer assim em testes simples, e por isso engana. Uma tabela não tem uma ordem de chegada garantida."
      - texto: "O `TOP` sem `ORDER BY` dá erro de sintaxe."
        explicacao: "O comando roda sem reclamar. É justamente isso que faz o problema passar despercebido."
      - texto: "O `TOP (10)` devolve 10% das linhas, e não dez."
        explicacao: "Para percentual existe a forma `TOP (10) PERCENT`. Sem essa palavra, o número é de linhas."
  - tipo: quiz
    enunciado: |
      Por que esta consulta dá erro de coluna inválida?

      ```sql
      SELECT Name, ListPrice * 0.9 AS PrecoComDesconto
      FROM Production.Product
      WHERE PrecoComDesconto > 1000
      ORDER BY PrecoComDesconto;
      ```
    opcoes:
      - texto: "O apelido não pode ser usado no `ORDER BY`."
        explicacao: "O `ORDER BY` roda no fim e conhece os apelidos. A linha com problema é outra."
      - texto: "Não se pode calcular nada no `SELECT`."
        explicacao: "Contas no `SELECT` são permitidas e muito comuns. O problema é onde o resultado foi usado."
      - texto: "Quando o `WHERE` é avaliado, o apelido ainda não existe."
        correta: true
        explicacao: "Na ordem lógica, o `WHERE` vem antes do `SELECT`, que é onde o apelido nasce. A saída é repetir a conta no filtro."
      - texto: "O apelido precisa estar entre aspas simples no `WHERE`."
        explicacao: "Entre aspas simples ele vira um texto comum, e a comparação passaria a ser entre esse texto e o número."
  - tipo: quiz
    enunciado: "Você procura produtos que tenham `Helmet` em qualquer parte do nome, como `Sport-100 Helmet, Red`. Qual filtro serve?"
    opcoes:
      - texto: "`Name LIKE N'%Helmet%'`"
        correta: true
        explicacao: "O `%` vale por qualquer quantidade de caracteres, inclusive nenhum. Com um de cada lado, a palavra pode estar em qualquer posição."
      - texto: "`Name LIKE N'Helmet'`"
        explicacao: "Sem curinga, o `LIKE` exige o texto inteiro igual. Nenhum produto se chama só \"Helmet\"."
      - texto: "`Name LIKE N'Helmet%'`"
        explicacao: "Este filtro diz algo sobre o começo do nome. Compare com o exemplo do enunciado."
      - texto: "`Name IN (N'Helmet')`"
        explicacao: "O `IN` compara com valores completos de uma lista. Ele não procura um pedaço do texto."
---

A pergunta chega assim: "quais produtos pretos custam mais de 50?". A tabela tem 504 produtos e 25 colunas. Consultar bem é pedir ao banco só o que responde à pergunta, e saber que nada ficou de fora sem você perceber.

Os exemplos usam oito produtos do AdventureWorks. Volte a esta tabela para conferir cada resultado:

| ProductID | Name | Color | ListPrice |
|---|---|---|---|
| 1 | Adjustable Race | NULL | 0.00 |
| 707 | Sport-100 Helmet, Red | Red | 34.99 |
| 708 | Sport-100 Helmet, Black | Black | 34.99 |
| 749 | Road-150 Red, 62 | Red | 3578.27 |
| 765 | Road-650 Black, 58 | Black | 782.99 |
| 771 | Mountain-100 Silver, 38 | Silver | 3399.99 |
| 775 | Mountain-100 Black, 38 | Black | 3374.99 |
| 870 | Water Bottle - 30 oz. | NULL | 4.99 |

## Escolher colunas e linhas

```sql
SELECT Name, ListPrice
FROM Production.Product
WHERE Color = N'Black'
  AND ListPrice > 50;
```

| Name | ListPrice |
|---|---|
| Road-650 Black, 58 | 782.99 |
| Mountain-100 Black, 38 | 3374.99 |

`SELECT` diz quais colunas você quer, `FROM`, de qual tabela, e `WHERE`, quais linhas. O capacete preto ficou fora por causa do preço. Texto vai entre aspas simples, e o `N` na frente indica texto Unicode, que aceita qualquer alfabeto. Número vai sem aspas.

O atalho `SELECT *` traz todas as colunas. Ele serve para conhecer uma tabela, mas não para o que vai ficar pronto: lê dados que ninguém usa, muda sozinho quando alguém cria uma coluna e esconde de quem lê o que a consulta precisa.

| Operador | Exemplo | Traz, na tabela acima |
|---|---|---|
| `=`, `<>`, `>`, `>=`, `<`, `<=` | `ListPrice >= 3000` | 749, 771 e 775 |
| `IN` | `Color IN (N'Black', N'Red')` | 707, 708, 749, 765 e 775 |
| `BETWEEN` | `ListPrice BETWEEN 34.99 AND 782.99` | 707, 708 e 765, porque os dois limites entram |
| `LIKE` | `Name LIKE N'Mountain%'` | 771 e 775 |

No `LIKE`, `%` vale por qualquer quantidade de caracteres, inclusive nenhum, e `_` vale por exatamente um. `N'Mountain%'` é "começa com Mountain". `N'%Helmet%'` é "contém Helmet". Sem nenhum curinga, só passa o texto idêntico.

## Juntar AND com OR pede parênteses

"Produtos pretos ou vermelhos que custam mais de 1.000." Compare:

```sql
-- A: sem parênteses
WHERE Color = N'Black' OR Color = N'Red' AND ListPrice > 1000

-- B: com parênteses
WHERE (Color = N'Black' OR Color = N'Red') AND ListPrice > 1000
```

| Consulta | Produtos devolvidos |
|---|---|
| A | 708, 749, 765 e 775 |
| B | 749 e 775 |

A consulta A trouxe um capacete de 34,99. O `AND` é avaliado antes do `OR`, então ela entendeu "todos os pretos, mais os vermelhos acima de 1.000". No banco completo são 113 linhas contra 45, e nenhuma mensagem avisa.

Use parênteses sempre que misturar os dois. Aqui, `Color IN (N'Black', N'Red') AND ListPrice > 1000` resolve com menos texto.

## NULL significa "não sei"

`NULL` não é zero nem texto vazio: é ausência de valor. Qualquer comparação com ele resulta em "desconhecido", e o `WHERE` só guarda linhas em que a condição é verdadeira. Por isso existem operadores próprios, `IS NULL` e `IS NOT NULL`.

O efeito que mais surpreende é no "diferente":

| Filtro | Produtos devolvidos |
|---|---|
| `Color <> N'Black'` | 707, 749 e 771 |
| `Color <> N'Black' OR Color IS NULL` | 1, 707, 749, 771 e 870 |
| `Color = NULL` | nenhum |

São oito produtos e três são pretos. Quem espera cinco no primeiro filtro recebe três. O banco não sabe a cor de `Adjustable Race`, então não pode afirmar que ela é diferente de preto. No banco completo, esse detalhe esconde 248 produtos.

O último filtro não dá erro, só um resultado vazio. Nem um nulo é igual a outro nulo.

## Filtrar datas sem perder linhas

Uma data escrita sem hora vale **meia-noite**. Veja as solicitações de janeiro em uma coluna que guarda data e hora:

| Id | CriadaEm | `BETWEEN '20250101' AND '20250131'` | `>= '20250101' AND < '20250201'` |
|---|---|---|---|
| 1 | 2025-01-01 00:00 | entra | entra |
| 2 | 2025-01-15 09:30 | entra | entra |
| 3 | 2025-01-31 16:45 | **fica fora** | entra |
| 4 | 2025-02-01 00:00 | fica fora | fica fora |

O `BETWEEN` parou à meia-noite do dia 31 e perdeu quase o dia inteiro. Esticar o fim para 1º de fevereiro traria o registro 4, que não é de janeiro.

O modelo que funciona com ou sem hora é: **maior ou igual ao início, menor que o dia seguinte ao fim**. Escreva a data como `'aaaammdd'`, sem separadores. `'05/02/2025'` pode ser lido como 5 de fevereiro ou 2 de maio, conforme o idioma da conexão.

## Ordenar e limitar

```sql
SELECT TOP (3) Name, ListPrice
FROM Production.Product
ORDER BY ListPrice DESC, Name;
```

| Name | ListPrice |
|---|---|
| Road-150 Red, 62 | 3578.27 |
| Mountain-100 Silver, 38 | 3399.99 |
| Mountain-100 Black, 38 | 3374.99 |

`DESC` ordena do maior para o menor. Sem ele, vale a ordem crescente (`ASC`). A segunda coluna desempata: entre os dois capacetes de 34,99, viria primeiro o `Sport-100 Helmet, Black`, pela ordem alfabética.

Sem `ORDER BY`, nenhuma ordem é garantida, mesmo que o resultado pareça ordenado. `TOP` sem `ORDER BY` devolve linhas quaisquer. Se cortar um empate for injusto, `TOP (3) WITH TIES` inclui todos os empatados com o último.

## A ordem de escrita não é a de execução

Você escreve `SELECT` primeiro, mas o banco processa, em termos lógicos, nesta sequência: `FROM`, `WHERE`, `SELECT`, `ORDER BY`, `TOP`. Isso explica um erro frequente:

```sql
SELECT Name, ListPrice * 0.9 AS PrecoComDesconto
FROM Production.Product
WHERE ListPrice * 0.9 > 1000        -- usar PrecoComDesconto aqui daria erro
ORDER BY PrecoComDesconto DESC;     -- aqui funciona
```

O apelido nasce no `SELECT`. O `WHERE` vem antes e ainda não o conhece. O `ORDER BY` vem depois.

## Confusões comuns

**Aspas duplas em texto.** `"Black"` é lido como nome de coluna, e o erro diz que a coluna é inválida. Texto usa aspas simples.

**Resultado vazio não é prova de que o dado não existe.** Pode ser um `= NULL`, um `LIKE` sem curinga ou um filtro de data que parou cedo.

**Rodou sem erro, então está certo.** Os três deslizes desta aula (nulos, parênteses e datas) rodam sem reclamar. O que os denuncia é contar as linhas com e sem o filtro e estranhar a diferença.

## O que levar daqui

- Liste as colunas pelo nome. `SELECT *` é só para explorar.
- Misturou `AND` com `OR`, use parênteses.
- Nulo se testa com `IS NULL`, e o `<>` também deixa os nulos de fora.
- Para datas, use início incluído e fim excluído.
- Resultado com ordem garantida, só com `ORDER BY`.
