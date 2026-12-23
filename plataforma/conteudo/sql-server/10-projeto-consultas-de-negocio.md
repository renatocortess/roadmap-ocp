---
titulo: "Projeto: consultas de negócio e a tabela de Solicitações"
resumo: Responder cinco perguntas de vendas com consultas comentadas e criar o banco que será usado no módulo Node.js.
nivel: avancado
tipo: projeto
duracaoMin: 360
objetivos:
  - Responder cinco perguntas de negócio com consultas legíveis e conferidas
  - Justificar por escrito as escolhas de coluna, filtro e tipo de JOIN
  - Criar um banco e uma tabela com regras que impedem dados inválidos
  - Entregar os scripts por pull request, prontos para outra pessoa rodar
videos: []
referencias:
  - titulo: CREATE TABLE (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/statements/create-table-transact-sql
    descricao: Sintaxe das colunas e das restrições PRIMARY KEY, DEFAULT e CHECK usadas na parte 2.
    tipo: documentacao
  - titulo: Funções de janela e cláusula OVER
    url: https://learn.microsoft.com/pt-br/sql/t-sql/queries/select-over-clause-transact-sql
    descricao: Consulta rápida para as perguntas 3 e 4.
    tipo: documentacao
exercicios: []
---

A diretoria comercial da Adventure Works vai se reunir na sexta e mandou cinco perguntas. Quem as responde hoje abre uma planilha antiga, e ninguém sabe explicar como os números foram feitos. Seu trabalho é entregar respostas que outra pessoa consiga conferir. Depois, você prepara o banco de solicitações internas que a API do módulo Node.js vai usar.

## O que entregar

- Uma pasta `sql/` com sete arquivos:
  - `01-maiores-clientes.sql`
  - `02-vendas-por-mes.sql`
  - `03-produto-por-regiao.sql`
  - `04-crescimento-mensal.sql`
  - `05-clientes-sem-compra.sql`
  - `06-criar-solicitacoes.sql`
  - `07-dados-de-exemplo.sql`
- Um `README.md` na mesma pasta, com a resposta de cada pergunta em uma ou duas frases e a ordem de execução dos scripts.

Cada arquivo de consulta começa com um comentário neste modelo:

```sql
-- Pergunta: quais são os 10 maiores clientes?
-- Valor usado: TotalDue (inclui impostos e frete), porque ...
-- Período: todos os pedidos do banco
-- Conferência: ...
```

A linha de conferência diz como você verificou o número. Uma soma comparada com o total geral, uma segunda forma de escrever a consulta ou uma contagem de linhas já bastam.

## Parte 1: cinco perguntas no AdventureWorks

| # | Pergunta | O que o resultado mostra |
|---|---|---|
| 1 | Quem são os 10 maiores clientes? | Código, nome, número de pedidos e valor total |
| 2 | Quanto vendemos por mês? | Uma linha por mês, com pedidos e valor, em ordem de data |
| 3 | Qual o produto mais vendido em cada região? | Uma região por linha, com produto e unidades |
| 4 | Quanto as vendas cresceram de um mês para o outro? | Mês, valor, valor do mês anterior e variação em % |
| 5 | Quais clientes não compraram em 2025? | Código e nome |

Pontos de atenção, um por pergunta:

1. **O nome do cliente** pode estar em dois lugares. Se `Sales.Customer` tem `StoreID`, o cliente é uma loja, e o nome está em `Sales.Store`. Se não tem, é uma pessoa, em `Person.Person`. Dois `LEFT JOIN` e um `COALESCE` resolvem.
2. **Mês é ano e mês.** Agrupar só por `MONTH` mistura janeiro de vários anos. O banco tem pedidos em 38 meses.
3. **Região** é o território, em `Sales.SalesTerritory`, e "mais vendido" é em unidades. Decida o que fazer com empates e escreva a decisão no comentário.
4. **O primeiro mês** não tem com o que comparar. Deixe nulo; não invente zero. Avise no README se o último mês parece incompleto.
5. **"Sem compra em 2025"** inclui quem nunca comprou? Liste os dois casos e diga no README quantos são de cada um.

Para conferir o caminho sem receber a resposta pronta:

- na pergunta 1, o primeiro cliente é o 29818;
- na pergunta 3, são 10 linhas se não houver empate no topo;
- na pergunta 5, são 9.517 clientes, contando os 701 que nunca compraram.

Esses números valem para o AdventureWorks2025. Em outra versão do banco, troque o ano pelo último disponível e registre isso.

## Parte 2: o banco de Solicitações

Em `06-criar-solicitacoes.sql`, crie um banco próprio e a tabela. Use exatamente estes nomes de colunas, porque a API do módulo Node.js conta com eles:

```sql
CREATE DATABASE EstudoSolicitacoes;
GO

USE EstudoSolicitacoes;
GO

CREATE TABLE dbo.Solicitacoes (
    Id          INT IDENTITY(1,1) CONSTRAINT PK_Solicitacoes PRIMARY KEY,
    Titulo      NVARCHAR(120) NOT NULL,
    Solicitante NVARCHAR(120) NOT NULL,
    Area        NVARCHAR(60)  NOT NULL,
    Status      NVARCHAR(20)  NOT NULL CONSTRAINT DF_Solicitacoes_Status DEFAULT N'Aberta',
    CriadaEm    DATETIME2(0)  NOT NULL CONSTRAINT DF_Solicitacoes_CriadaEm DEFAULT SYSDATETIME(),
    CONSTRAINT CK_Solicitacoes_Status CHECK (Status IN (N'Aberta', N'Em análise', N'Aprovada', N'Recusada'))
);
```

Três recursos são novos aqui:

- `CONSTRAINT` dá nome a uma regra. Com nome, a mensagem de erro diz qual regra foi quebrada.
- `DEFAULT` preenche a coluna quando ninguém informa o valor.
- `CHECK` recusa o que não obedece à condição. Um status escrito `Aprovado` não entra.

Em `07-dados-de-exemplo.sql`, insira pelo menos 12 solicitações inventadas, com os quatro status, as áreas Operações, Financeiro e TI e datas em meses diferentes. Use nomes como Ana, Bruno e Carla. **Não use nome, e-mail nem pedido de pessoas reais.** O começo pode ser assim:

```sql
USE EstudoSolicitacoes;
GO

INSERT INTO dbo.Solicitacoes (Titulo, Solicitante, Area, Status, CriadaEm)
VALUES
    (N'Compra de cadeiras', N'Ana',   N'Operações',  N'Aberta',     '2026-10-05T09:30:00'),
    (N'Acesso ao painel',   N'Bruno', N'Financeiro', N'Em análise', '2026-11-12T14:10:00'),
    (N'Troca de notebook',  N'Carla', N'TI',         N'Aprovada',   '2026-12-01T11:00:00');
```

Depois prove que as regras funcionam. Cada comando abaixo deve falhar; anote no README qual restrição barrou cada um:

```sql
-- status que não existe
INSERT INTO dbo.Solicitacoes (Titulo, Solicitante, Area, Status)
VALUES (N'Teste', N'Ana', N'TI', N'Aprovado');

-- título ausente
INSERT INTO dbo.Solicitacoes (Solicitante, Area)
VALUES (N'Ana', N'TI');
```

## Caminho sugerido

1. Crie a branch e os sete arquivos vazios. Escreva só os comentários do topo: eles fazem você fixar a pergunta antes da consulta.
2. Resolva a pergunta 2, a mais simples, e faça a conferência: a soma dos meses tem que bater com o total da tabela.
3. Siga para a 4, que aproveita a 2 como CTE. Depois 1, 5 e 3.
4. Para cada consulta, monte por partes. Rode o miolo, confira algumas linhas, e só então acrescente o próximo passo.
5. Crie o banco da parte 2, insira os dados e teste as duas inserções que devem falhar.
6. Feche tudo, abra uma janela nova e rode os arquivos na ordem do README. Se algo depender do que estava aberto antes, vai aparecer agora.
7. Peça a um colega que rode a pergunta 1 seguindo só o seu README.

## Critérios de avaliação

| Critério | Atende quando |
|---|---|
| Respostas corretas | Os números batem com as pistas acima e a conferência de cada arquivo está escrita |
| Consultas legíveis | Colunas listadas, apelidos claros, CTEs com nome que diz o que é cada linha |
| Filtros bem escritos | Datas com início incluído e fim excluído, sem função na coluna |
| Decisões explicadas | O comentário diz por que `TotalDue` ou `SubTotal`, e como empates e nulos foram tratados |
| Banco pronto para a API | Nomes iguais aos do modelo, 12 linhas ou mais, as duas inserções inválidas recusadas |
| Reproduzível | Outra pessoa roda tudo, na ordem do README, sem perguntar nada |

## Como entregar

1. Trabalhe em uma branch própria, como `projeto-sql/seu-nome`.
2. Faça um commit por pergunta, com mensagem que diga o que foi respondido.
3. Abra um pull request e coloque o mentor como revisor. Na descrição, copie as cinco respostas do README.
4. Não inclua senhas nem o arquivo `.bak` no repositório.

Guarde o banco `EstudoSolicitacoes`. No módulo Node.js, a aula de conexão com o SQL Server começa por ele.
