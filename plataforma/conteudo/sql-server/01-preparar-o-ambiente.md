---
titulo: "Servidor, banco, tabela e tipos de dados"
resumo: Entender como o SQL Server organiza os dados, que papel tem cada ferramenta e como escolher o tipo de uma coluna.
nivel: basico
tipo: aula
duracaoMin: 45
objetivos:
  - Diferenciar servidor, instância, banco de dados e ferramenta de consulta
  - Reconhecer cada parte do nome completo de uma tabela
  - Escolher o tipo de dado adequado para uma coluna
  - Prever o que o banco faz com um valor que não cabe na coluna
  - Explicar por que uma consulta não encontra uma tabela que existe
videos:
  - youtubeId: "pCpr4gRjBsI"
    titulo: "2 - T-SQL - Bancos de Dados, SGBDR, Tipos de Dados - SQL Server"
    canal: "Bóson Treinamentos"
    idioma: pt
    duracaoSeg: 521
    descricao: "Explica o que é um banco relacional e o que são tabelas, campos, registros e tipos de dados. É de 2013, mas trata de conceitos que não mudaram. Comece por ele."
  - youtubeId: "bTUnv7tfeKc"
    titulo: "Curso de SQL Server para Iniciantes (Aula 2) - Tipos de Dados"
    canal: "Zurubabel"
    idioma: pt
    duracaoSeg: 488
    descricao: "Percorre os tipos de dados do SQL Server e comenta qual usar em cada caso. Complementa a parte de tipos desta aula, em 8 minutos."
referencias:
  - titulo: Bancos de dados (SQL Server)
    url: https://learn.microsoft.com/pt-br/sql/relational-databases/databases/databases
    descricao: Como instância, banco, esquema e objetos se encaixam. Leia a parte de informações básicas.
    tipo: documentacao
  - titulo: Tipos de dados (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/data-types/data-types-transact-sql
    descricao: A lista completa dos tipos, por categoria, com link para os limites de cada um.
    tipo: documentacao
  - titulo: Bancos de dados de exemplo AdventureWorks
    url: https://learn.microsoft.com/pt-br/sql/samples/adventureworks-install-configure
    descricao: Página oficial do banco usado nos exemplos, com a diferença entre as versões OLTP, DW e LT.
    tipo: documentacao
  - titulo: Explorar conceitos fundamentais de dados relacionais
    url: https://learn.microsoft.com/pt-br/training/modules/explore-relational-data-offerings/
    descricao: Módulo curto do Microsoft Learn, em português, para ler no navegador. Termina com uma avaliação sobre tabelas, normalização e objetos do banco. Para registrar o resultado, é preciso entrar com uma conta.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Ana desinstalou o SSMS do computador. O relatório do Power BI que lê o mesmo banco continuou atualizando. Por quê?"
    opcoes:
      - texto: "Porque o SSMS deixa uma cópia do banco no computador antes de sair."
        explicacao: "O SSMS não guarda os dados de ninguém. Pense em qual das peças faz isso."
      - texto: "Porque o Power BI passou a guardar o banco no lugar do SSMS."
        explicacao: "Um relatório pode ter uma cópia dos números, mas não assume o lugar do servidor. Ele continuou buscando os dados em algum lugar."
      - texto: "Porque os dados estão no servidor, e os dois são só clientes dele."
        correta: true
        explicacao: "Quem guarda os dados e responde às consultas é o SQL Server. Tirar um cliente não afeta os outros."
      - texto: "Porque a atualização estava agendada, e vai parar na próxima execução."
        explicacao: "O agendamento diz quando buscar, e não de onde. A desinstalação do SSMS não interfere nas próximas buscas."
  - tipo: quiz
    enunciado: |
      O banco AdventureWorks aparece na lista do servidor, mas esta consulta falha:

      ```sql
      SELECT Name FROM Production.Product;
      ```

      ```text
      Nome de objeto 'Production.Product' inválido.
      ```

      Qual é a causa mais provável?
    opcoes:
      - texto: "A consulta está rodando em outro banco do mesmo servidor."
        correta: true
        explicacao: "Cada janela trabalha em um banco por vez. No `master`, por exemplo, não existe `Production.Product`, e a mensagem é exatamente essa."
      - texto: "Faltou escrever `dbo.` antes do nome da tabela."
        explicacao: "`dbo` é o nome de um esquema. Veja se a consulta já não informa um."
      - texto: "O servidor está desligado."
        explicacao: "Com o servidor fora do ar não haveria resposta sobre a tabela, e sim um erro de conexão."
      - texto: "A tabela existe, mas está sem nenhuma linha."
        explicacao: "Uma tabela vazia devolve um resultado vazio, sem mensagem de erro."
  - tipo: quiz
    enunciado: "Em `Vendas.Financeiro.Notas`, usado em uma consulta do SQL Server, o que é `Financeiro`?"
    opcoes:
      - texto: "O banco de dados."
        explicacao: "O nome vai do maior para o menor. Confira em que posição o banco aparece."
      - texto: "A tabela."
        explicacao: "A tabela é o nível mais específico. Veja onde ela fica na ordem dos três nomes."
      - texto: "A instância."
        explicacao: "A instância faz parte do endereço de conexão, com uma barra invertida, e não deste nome com pontos."
      - texto: "O esquema."
        correta: true
        explicacao: "A ordem é banco, esquema e tabela. O esquema agrupa tabelas de um mesmo assunto dentro do banco."
  - tipo: quiz
    enunciado: "Uma coluna guarda o código das lojas. O código `00457` foi gravado e voltou como `457`. Qual foi a decisão errada?"
    opcoes:
      - texto: "Usar `NVARCHAR(5)`, que corta os zeros para economizar espaço."
        explicacao: "Uma coluna de texto devolve os caracteres como foram gravados. Ela não corta zeros."
      - texto: "Usar `INT` para um código que tem zeros à esquerda."
        correta: true
        explicacao: "Para um número, 00457 e 457 são o mesmo valor. Código, CEP e telefone são identificadores, ninguém soma: devem ser texto."
      - texto: "Permitir `NULL` na coluna."
        explicacao: "Aceitar nulo define se o valor pode faltar. Aqui o valor existe, só que mudado."
      - texto: "Usar `DECIMAL(5,0)` no lugar de `INT`."
        explicacao: "Os dois são tipos numéricos e tratam o zero à esquerda do mesmo jeito. Trocar um pelo outro não resolve."
  - tipo: quiz
    enunciado: "Uma coluna `Valor` foi criada como `DECIMAL(7,2)`. Qual destes valores **não** cabe nela?"
    opcoes:
      - texto: "`99999.99`"
        explicacao: "São sete dígitos no total, dois deles depois do ponto. Compare com o que os parênteses dizem."
      - texto: "`100000.00`"
        correta: true
        explicacao: "Com sete dígitos ao todo e dois reservados para as casas decimais, sobram cinco antes do ponto. Este valor precisa de seis."
      - texto: "`0.50`"
        explicacao: "O valor usa menos dígitos que o limite. O tipo define o máximo, e não o mínimo."
      - texto: "`12345.67`"
        explicacao: "Conte os dígitos dos dois lados do ponto e compare com o 7."
  - tipo: quiz
    enunciado: "Uma aplicação tenta gravar uma solicitação com o texto `semana que vem` na coluna `CriadaEm`, do tipo `DATETIME2`. O que acontece?"
    opcoes:
      - texto: "A linha é gravada, com `CriadaEm` nulo."
        explicacao: "O banco não troca um valor inválido por nulo por conta própria. Isso esconderia o problema."
      - texto: "A linha é gravada com o texto, e o erro só aparece em um relatório."
        explicacao: "Isso acontece em uma planilha. Pense no que o tipo da coluna garante."
      - texto: "O banco grava a data de hoje no lugar do texto."
        explicacao: "Um valor padrão só entra quando ninguém informa a coluna. Aqui ela foi informada."
      - texto: "O comando dá erro, e a linha não é gravada."
        correta: true
        explicacao: "O tipo é uma regra. Se o valor não pode ser convertido em data, a gravação inteira é recusada."
---

Chega a primeira pergunta de trabalho: "quantos pedidos entraram este mês?". Alguém responde "está no servidor de vendas, no banco comercial, tabela de pedidos". Para seguir essa indicação, você precisa saber o que é cada uma dessas peças e como elas se encaixam.

## Quem guarda e quem pergunta

O **SQL Server** é um programa que guarda dados e responde a consultas. O computador em que ele roda costuma ser chamado de servidor. Ninguém trabalha sentado na frente dele: as pessoas usam outros programas, os **clientes**, que mandam perguntas pela rede e recebem respostas.

O cliente mais usado pelo time de dados é o **SSMS** (SQL Server Management Studio). Nele se escreve a consulta e se lê o resultado. Há outros:

| Cliente | Para que se conecta |
|---|---|
| SSMS ou VS Code | Escrever consultas e examinar o banco |
| Power BI | Buscar dados para um relatório |
| Uma API ou um app | Ler e gravar o que as pessoas usam na tela |

Todos falam com o mesmo servidor. Fechar um deles não afeta os outros, porque nenhum guarda o banco. Se dez pessoas abrem o SSMS, existem dez janelas e um único conjunto de dados.

## Do servidor até a linha

Dentro do servidor, a organização vai do maior para o menor:

```text
Servidor SRV01
└─ Instância (o SQL Server em execução)
   ├─ Banco master              (uso interno do SQL Server)
   └─ Banco AdventureWorks2025
      ├─ Esquema Production
      │  ├─ Tabela Product
      │  └─ Tabela ProductCategory
      └─ Esquema Sales
         └─ Tabela SalesOrderHeader
```

- **Instância** é uma cópia do SQL Server em execução. Um computador pode ter mais de uma. A instância padrão atende só pelo nome do computador, `SRV01`. As outras têm nome próprio, depois de uma barra invertida: `SRV01\RELATORIOS`.
- **Banco de dados** é o conjunto de tabelas de um sistema ou assunto. Uma instância tem vários, separados entre si.
- **Esquema** é uma divisão dentro do banco, que agrupa tabelas e ajuda a dar permissões. O esquema padrão se chama `dbo`.
- **Tabela** é onde as linhas ficam.

O nome completo de uma tabela segue a mesma ordem, com pontos:

```sql
SELECT Name
FROM AdventureWorks2025.Production.Product;
--   banco              esquema    tabela
```

Quase sempre se escreve só `Production.Product`. Nesse caso, o SQL Server procura no banco em que a janela está. É daí que vem o erro mais comum de quem começa: a tabela existe, mas a janela está no `master`, e a resposta é "nome de objeto inválido". O comando `USE AdventureWorks2025;` troca o banco da janela.

## Uma tabela tem regras, uma planilha não

Uma tabela parece uma planilha, com colunas e linhas. A diferença é que cada coluna tem um nome, um **tipo de dado** e regras, definidos antes da primeira linha:

```sql
CREATE TABLE dbo.Solicitacoes (
    Id          INT           NOT NULL,   -- número inteiro
    Titulo      NVARCHAR(120) NOT NULL,   -- texto de até 120 caracteres
    Area        NVARCHAR(60)  NOT NULL,
    ValorPedido DECIMAL(10,2) NULL,       -- pode ficar sem valor
    CriadaEm    DATETIME2(0)  NOT NULL    -- data e hora, sem fração de segundo
);
```

Esta é uma versão simplificada da tabela que aparece em vários módulos. Com três linhas, ela fica assim:

| Id | Titulo | Area | ValorPedido | CriadaEm |
|---|---|---|---|---|
| 1 | Compra de cadeiras | Operações | 1250.00 | 2026-10-05 09:30:00 |
| 2 | Acesso ao painel | Financeiro | NULL | 2026-11-12 14:10:00 |
| 3 | Troca de notebook | TI | 4800.90 | 2026-12-01 11:00:00 |

`NULL` quer dizer que o valor não existe ou não é conhecido. Não é zero nem texto vazio. A solicitação 2 não custa zero: ela não tem valor informado. `NOT NULL` proíbe essa ausência.

Em uma planilha, dá para escrever "semana que vem" na coluna de datas. Aqui, não. O banco tenta converter o valor para o tipo da coluna. Se não consegue, recusa a gravação inteira:

```text
Falha ao converter data e/ou hora da cadeia de caracteres.
```

Parece rígido, e é essa rigidez que permite confiar em um filtro por data ou em uma soma feita anos depois.

## Escolher o tipo de cada coluna

| Tipo | Guarda | Bom para |
|---|---|---|
| `INT` | Inteiros, até cerca de 2,1 bilhões | Identificadores, quantidades |
| `DECIMAL(p,s)` | Números exatos, com casas decimais fixas | Dinheiro, percentuais |
| `NVARCHAR(n)` | Texto em qualquer alfabeto, até o limite `n` | Nomes, títulos, códigos |
| `DATE` | Só a data | Vencimento, aniversário |
| `DATETIME2` | Data e hora | Momento em que algo aconteceu |
| `BIT` | 0, 1 ou nulo | Sim ou não |

Em `DECIMAL(10,2)`, o primeiro número é o **total** de dígitos, somando os dois lados do ponto, e o segundo é quantos ficam depois dele. Então sobram 8 dígitos antes do ponto, e o maior valor é 99999999.99.

Duas perguntas resolvem quase toda dúvida de tipo:

1. **Alguém vai fazer conta com isso?** CEP, telefone e matrícula são feitos de dígitos, mas ninguém soma dois CEPs. Guarde como texto. Em uma coluna `INT`, o código `00457` vira 457, e o zero se perde.
2. **A hora importa?** Se não importa, `DATE` evita confusão nos filtros. Se importa, `DATETIME2`.

Guardar tudo como texto parece mais fácil e cobra depois. Em texto, `'10'` vem antes de `'9'`, porque a comparação é feita caractere por caractere. Ordenação, soma e filtro por período deixam de funcionar como se espera.

## O banco dos exemplos: AdventureWorks

As próximas aulas usam o **AdventureWorks**, um banco de exemplo da Microsoft. Ele representa uma fábrica de bicicletas fictícia, com produtos, clientes e pedidos. Os esquemas mostram os assuntos: `Production` tem produtos, `Sales` tem vendas e `Person` tem pessoas.

Ele existe em três versões. A **OLTP** registra cada pedido, como o banco de um sistema de vendas, e é a que usamos. A **DW** reorganiza os dados para análise, e a **LT** é reduzida. As tabelas mudam de uma para outra.

Uma primeira consulta, só para reconhecer as peças:

```sql
USE AdventureWorks2025;                       -- banco

SELECT TOP (3) ProductID, Name, ListPrice     -- colunas
FROM Production.Product                       -- esquema e tabela
ORDER BY ListPrice DESC, ProductID;
```

| ProductID | Name | ListPrice |
|---|---|---|
| 749 | Road-150 Red, 62 | 3578.27 |
| 750 | Road-150 Red, 44 | 3578.27 |
| 751 | Road-150 Red, 48 | 3578.27 |

A próxima aula explica cada parte. Você não precisa ter o banco para estudar: as linhas necessárias aparecem no texto.

## Confusões comuns

- **"Abri o SSMS, então abri o banco."** O SSMS é a janela. O banco está no servidor, e outras pessoas o usam ao mesmo tempo.
- **"SQL Server e SQL são a mesma coisa."** SQL é a linguagem. SQL Server é um dos produtos que a entendem. O dialeto dele se chama **T-SQL** (Transact-SQL) e tem palavras próprias, como `TOP`.
- **"O banco está vazio, a tabela sumiu."** Antes de concluir isso, confira em que servidor e em que banco a janela está. A empresa costuma ter ambientes separados, de teste e de produção, com os mesmos nomes de tabela. O mentor confirma qual é qual.

## O que levar daqui

- O servidor guarda e responde. SSMS, Power BI e aplicações só perguntam.
- O nome completo é `banco.esquema.tabela`. Sem o banco, vale o da janela.
- O tipo é uma regra: valor que não cabe é recusado.
- Dígitos com que ninguém faz conta são texto.
- `NULL` é ausência de valor, e não zero.
