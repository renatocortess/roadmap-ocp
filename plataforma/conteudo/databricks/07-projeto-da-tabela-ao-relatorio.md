---
titulo: "Projeto: da tabela ao relatório"
resumo: Encontrar uma tabela no catálogo, documentá-la, responder três perguntas em SQL e levar uma delas para o Power BI.
nivel: avancado
tipo: projeto
duracaoMin: 300
objetivos:
  - Avaliar e documentar uma tabela do Unity Catalog para outra pessoa usar
  - Responder três perguntas de negócio com consultas conferidas no editor SQL
  - Publicar um resumo em view e construir um relatório a partir dela
  - Justificar o modo de conexão e o acesso utilizados
videos: []
referencias:
  - titulo: Amostras de conjuntos de dados
    url: https://learn.microsoft.com/pt-br/azure/databricks/discover/databricks-datasets
    descricao: O que há no catálogo samples, com o tamanho de cada conjunto.
    tipo: documentacao
  - titulo: Limitações da Databricks Free Edition
    url: https://docs.databricks.com/aws/pt/getting-started/free-edition-limitations
    descricao: Leia antes de seguir pelo caminho gratuito, para não gastar a cota do dia.
    tipo: documentacao
  - titulo: Conectar o Power BI Desktop ao Azure Databricks
    url: https://learn.microsoft.com/pt-br/azure/databricks/partners/bi/power-bi/desktop
    descricao: Passo a passo da conexão usada na última parte.
    tipo: documentacao
exercicios: []
---

A área de Operações quer acompanhar um indicador que hoje sai de uma planilha. O dado já está no Databricks, mas ninguém do time sabe em qual tabela, nem o que as colunas significam. Você vai percorrer o caminho inteiro: achar o dado, provar que ele serve, responder às perguntas e entregar um relatório que outra pessoa consiga manter.

## Escolha o seu caminho

**Caminho A: ambiente da empresa.** Se você já tem acesso, combine com o mentor qual tabela usar e qual warehouse ligar. Prefira uma tabela da camada ouro, sem dados pessoais. As três perguntas saem de uma conversa de 15 minutos com quem usa o indicador.

**Caminho B: Databricks Free Edition.** Se você ainda não tem acesso, crie uma conta gratuita. Ela substituiu a antiga Community Edition, citada em muitos vídeos. O que importa saber sobre ela:

- não tem custo e se destina a uso não comercial;
- oferece um SQL warehouse, no menor tamanho (2X-Small), e computação só no modo serverless;
- tem cota: se ela acabar, a computação para pelo resto do dia, sem perder os dados;
- não aceita login corporativo (SSO), então entre com um e-mail seu, por código, Google ou Microsoft;
- **nunca** receba nela dados da empresa.

No caminho B, use `samples.wanderbricks`, que simula uma plataforma de aluguel de temporada. As perguntas são estas:

1. Como evoluem, mês a mês, o número de reservas e o valor total?
2. Quais tipos de imóvel trazem mais receita, e qual é o valor médio por reserva de cada um?
3. Quais imóveis têm nota média alta com pelo menos 5 avaliações válidas?

## O que entregar

- `ficha-da-tabela.md`: a documentação da tabela principal.
- `consultas.sql`: as três consultas comentadas, no SQL do Databricks.
- `view.sql`: a view que alimenta o relatório.
- `relatorio.pbix`: uma página no Power BI, ou capturas de tela se o arquivo não puder ser compartilhado.
- `README.md`: caminho escolhido, respostas em uma frase cada, modo de conexão com a justificativa e o acesso usado.

## Parte 1: achar e documentar

Procure a tabela no Catálogo e preencha a ficha:

```text
Nome completo:         catalogo.esquema.tabela
O que é uma linha:
Dono:
Última atualização:
Período coberto:
Colunas usadas:        nome | tipo | significado | tem nulos?
Origem (linhagem):
Cuidados:              ex.: valores excluídos, status que não devem ser somados
Serve para a pergunta? sim ou não, e por quê
```

Os dados respondem a parte da ficha:

```sql
DESCRIBE TABLE EXTENDED samples.wanderbricks.bookings;

SELECT
    COUNT(*)                                             AS linhas,
    COUNT(DISTINCT booking_id)                           AS reservas,
    MIN(check_in)                                        AS primeira_entrada,
    MAX(check_in)                                        AS ultima_entrada,
    SUM(CASE WHEN total_amount IS NULL THEN 1 ELSE 0 END) AS sem_valor
FROM samples.wanderbricks.bookings;
```

Nos dados de exemplo, a linhagem e o dono podem não aparecer. Escreva "não disponível" em vez de deixar em branco. Quando o significado de uma coluna vier de dedução sua, diga isso na ficha.

## Parte 2: três consultas

Escreva no editor SQL. Cada consulta começa com um comentário que diz a pergunta, o período e como você conferiu o resultado. Para a pergunta 3, este é um começo, porque avaliações excluídas continuam na tabela, marcadas em `is_deleted`:

```sql
SELECT
    r.property_id,
    ROUND(AVG(r.rating), 2) AS nota_media,
    COUNT(r.rating)         AS avaliacoes
FROM samples.wanderbricks.reviews AS r
WHERE r.is_deleted = false
GROUP BY r.property_id
HAVING COUNT(r.rating) >= 5
ORDER BY nota_media DESC, avaliacoes DESC;
```

Falta trazer o nome e o tipo do imóvel, que estão em `properties`. Decida também quais status de reserva entram na receita das perguntas 1 e 2. Uma reserva cancelada conta? Não há resposta única: escolha, escreva o motivo e aplique o mesmo critério nas duas.

## Parte 3: do SQL ao Power BI

1. Transforme uma das consultas em view. Na Free Edition, crie em um esquema seu, como `workspace.default`. Na empresa, pergunte onde você pode criar.
2. Conecte o Power BI Desktop ao warehouse e carregue a view.
3. Monte uma página com um cartão de total, um gráfico principal e um filtro.
4. Compare o total do cartão com o mesmo total no editor SQL.

Se a conexão não for possível, por falta de Windows ou por restrição da rede, baixe o resultado da view no editor SQL e importe o arquivo. Registre no README o que impediu. Vale como entrega, mas o relatório não se atualizará sozinho.

## Caminho sugerido

1. Leia as limitações do ambiente e escolha entre A e B.
2. Faça a ficha antes de qualquer consulta de negócio.
3. Resolva a pergunta 1 e confira a soma dos meses contra o total da tabela.
4. Resolva a 2 e a 3. Conte as linhas antes e depois de cada JOIN.
5. Crie a view a partir da consulta mais útil para um gráfico.
6. Conecte, monte a página e compare os totais.
7. Pare o warehouse, se ele for só seu.
8. Peça a um colega que leia só a ficha e diga o que é uma linha da tabela. Se errar, melhore a ficha.

## Critérios de avaliação

| Critério | Atende quando |
|---|---|
| Ficha útil | Diz o que é uma linha, o período, os nulos e os cuidados, e separa fato de dedução |
| Consultas corretas | Cada uma tem a conferência escrita, e o critério de status é o mesmo em todas |
| JOINs seguros | Nenhum total cresceu por causa de linhas repetidas |
| Relatório confere | O total no Power BI é igual ao do editor SQL |
| Escolhas justificadas | O README explica Import ou DirectQuery em uma frase ligada ao caso |
| Segurança | Nenhum token, senha ou dado real nos arquivos, e o acesso usado está descrito |

## Como entregar

1. Trabalhe em uma branch própria, como `projeto-databricks/seu-nome`.
2. Faça commits pequenos: ficha, consultas, view e relatório.
3. Procure por tokens e nomes de host antes de enviar.
4. Abra um pull request com o mentor como revisor. Na descrição, responda às três perguntas e diga qual foi a maior dúvida sobre o dado.

No caminho A, confirme com o mentor se o arquivo `.pbix` pode ir para o repositório. Ele guarda uma cópia dos dados quando o modo é Import.
