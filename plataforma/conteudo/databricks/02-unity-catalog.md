---
titulo: "Unity Catalog: encontrar e entender um dado"
resumo: Navegar por catálogo, esquema e tabela, ler a descrição das colunas e usar a linhagem para saber de onde um dado veio.
nivel: basico
tipo: aula
duracaoMin: 70
objetivos:
  - Escrever o nome completo de uma tabela com catálogo, esquema e tabela
  - Localizar uma tabela no Catálogo e avaliar se ela serve para a sua pergunta
  - Consultar a descrição das colunas pela tela e por SQL
  - Usar a linhagem para descobrir a origem de uma tabela e quem depende dela
videos:
  - youtubeId: "5iv9VPOumes"
    titulo: "Governança de Dados na prática com Databricks Unity Catalog"
    canal: "Databricks Brazil"
    idioma: pt
    duracaoSeg: 3401
    descricao: "Sessão do canal da Databricks no Brasil sobre governança com Unity Catalog, com busca, documentação e linhagem. Tem quase uma hora e é de 2024; use para ver os recursos em ação, porque a tela mudou desde então."
referencias:
  - titulo: O que é o Unity Catalog?
    url: https://learn.microsoft.com/pt-br/azure/databricks/data-governance/unity-catalog/
    descricao: Modelo de objetos e funções do catálogo. Na tradução da página aparece como Catálogo do Unity.
    tipo: documentacao
  - titulo: O que é o Explorador de Catálogos?
    url: https://learn.microsoft.com/pt-br/azure/databricks/catalog-explorer/
    descricao: A tela usada para procurar tabelas e ver seus detalhes.
    tipo: documentacao
  - titulo: Linhagem de dados no Unity Catalog
    url: https://learn.microsoft.com/pt-br/azure/databricks/data-governance/unity-catalog/data-lineage
    descricao: O que a linhagem registra, o que é preciso para vê-la e suas limitações.
    tipo: documentacao
  - titulo: Conjunto de dados Wanderbricks
    url: https://learn.microsoft.com/pt-br/azure/databricks/discover/wanderbricks-dataset
    descricao: Tabelas e relações do conjunto de exemplo usado neste módulo.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Em `samples.wanderbricks.bookings`, o que é `wanderbricks`?"
    opcoes:
      - texto: "O esquema."
        correta: true
        explicacao: "A ordem é catálogo, esquema e tabela. O esquema agrupa tabelas de um mesmo assunto dentro do catálogo `samples`."
      - texto: "O catálogo."
        explicacao: "O catálogo é o primeiro nível, `samples`."
      - texto: "O servidor."
        explicacao: "O nome não inclui servidor. A computação que vai executar a consulta é escolhida à parte."
  - tipo: quiz
    enunciado: "Você precisa mudar o tipo de uma coluna em uma tabela usada por outros times. Onde ver quem será afetado?"
    opcoes:
      - texto: "Na amostra de dados da tabela."
        explicacao: "A amostra mostra valores, e não quem os consome."
      - texto: "Na descrição da coluna."
        explicacao: "A descrição diz o que a coluna significa. Raramente lista quem depende dela."
      - texto: "Na linhagem da tabela, no sentido do que vem depois dela."
        correta: true
        explicacao: "A linhagem mostra tabelas, notebooks e painéis que leem aquela tabela. Itens que você não tem permissão para ver podem faltar, então confirme também com o dono."
      - texto: "No histórico de versões da tabela."
        explicacao: "O histórico mostra gravações passadas, e não os consumidores."
  - tipo: quiz
    enunciado: "Você achou três tabelas com nomes parecidos: `vendas`, `vendas_final` e `vendas_v2`. Qual é o melhor próximo passo?"
    opcoes:
      - texto: "Usar `vendas_final`, porque o nome indica que é a versão boa."
        explicacao: "Nome não é garantia. É comum existir uma versão mais nova que a \"final\"."
      - texto: "Comparar descrição, dono, data de atualização e linhagem, e confirmar com o dono."
        correta: true
        explicacao: "Esses sinais mostram qual delas está viva e é usada. O dono dá a palavra final."
      - texto: "Juntar as três com `UNION` para não perder nada."
        explicacao: "As linhas repetidas inflariam qualquer total."
  - tipo: pratico
    enunciado: |
      Faça a ficha da tabela `samples.wanderbricks.bookings` com: nome completo, o que é uma linha, três colunas com seus tipos, número de linhas e os valores que existem em `status`.

      Está pronto quando outra pessoa conseguir dizer, lendo só a sua ficha, se a tabela responde a "quantas reservas foram canceladas?".
    solucao: |
      ```sql
      DESCRIBE TABLE samples.wanderbricks.bookings;

      SELECT COUNT(*) AS linhas,
             COUNT(DISTINCT booking_id) AS reservas
      FROM samples.wanderbricks.bookings;

      SELECT status, COUNT(*) AS reservas
      FROM samples.wanderbricks.bookings
      GROUP BY status
      ORDER BY reservas DESC;
      ```

      Se `linhas` e `reservas` são iguais, cada linha é uma reserva. Essa é a informação mais importante da ficha, porque diz o que um `COUNT(*)` conta.

      Copie os valores de `status` exatamente como aparecem, com maiúsculas e minúsculas. É por eles que se responde à pergunta sobre cancelamentos: se um dos valores indica cancelamento, a tabela serve.
---

"A tabela de clientes está no Databricks." Você abre e encontra dezenas de catálogos, centenas de esquemas e três tabelas com nome parecido. O trabalho que vem antes de qualquer consulta é achar a certa e ter motivos para confiar nela. É para isso que existe o **Unity Catalog**, o catálogo central que organiza os dados, controla quem acessa e registra o caminho que eles percorrem.

## Três níveis: catálogo, esquema e tabela

Toda tabela tem um endereço de três partes:

```sql
SELECT booking_id, check_in, total_amount, status
FROM samples.wanderbricks.bookings
LIMIT 10;
```

| Nível | Aqui | Costuma separar |
|---|---|---|
| Catálogo | `samples` | Ambiente (desenvolvimento, produção) ou área da empresa |
| Esquema | `wanderbricks` | Um assunto ou uma camada, como prata e ouro |
| Tabela | `bookings` | Um tipo de registro |

No SQL Server você escrevia `Sales.Customer`; aqui há um nível a mais na frente. Dá para encurtar definindo o padrão com `USE CATALOG` e `USE SCHEMA`, mas em consultas salvas prefira o nome completo. Assim ela funciona para qualquer pessoa.

O catálogo `samples` traz dados de exemplo e está disponível em ambientes com Unity Catalog. O esquema `wanderbricks` simula uma plataforma de aluguel de temporada, com reservas, imóveis e avaliações. Vamos usá-lo no módulo inteiro.

## Procurar uma tabela

Clique em **Catálogo**, na barra lateral. A tela que abre é o **Explorador de Catálogos**. Você pode descer pela árvore ou usar a busca. Procure pelo assunto (`booking`, `reserva`), e não pelo nome exato.

Dá para fazer o mesmo por SQL:

```sql
SHOW SCHEMAS IN samples;
SHOW TABLES IN samples.wanderbricks;
```

Você só vê aquilo a que tem algum acesso. Se uma tabela que deveria existir não aparece, pode ser falta de permissão. A aula sobre acessos mostra como pedir.

## Entender o que cada coluna significa

Ao abrir uma tabela, procure quatro coisas:

1. **Descrição** da tabela e das colunas. É a primeira fonte do significado.
2. **Dono** (owner), a pessoa ou o grupo responsável. É a quem perguntar.
3. **Amostra de dados**, para ver os valores reais.
4. **Detalhes**, com a data de criação e a da última atualização.

Por SQL, `DESCRIBE` mostra colunas, tipos e comentários:

```sql
DESCRIBE TABLE samples.wanderbricks.bookings;
DESCRIBE TABLE EXTENDED samples.wanderbricks.bookings;   -- inclui dono e datas
```

Depois confira com os próprios dados o que a descrição não diz:

```sql
SELECT
    COUNT(*)                    AS linhas,
    COUNT(DISTINCT booking_id)  AS reservas,
    MIN(check_in)               AS primeira_entrada,
    MAX(check_in)               AS ultima_entrada
FROM samples.wanderbricks.bookings;
```

A pergunta que essa consulta responde é a mais importante de todas: **o que é uma linha desta tabela?** Se `linhas` e `reservas` são iguais, uma linha é uma reserva. Se `linhas` for maior, a mesma reserva aparece várias vezes, e um `COUNT(*)` contaria errado.

## Descrever para quem vem depois

Se você tem permissão sobre uma tabela, pode documentá-la:

```sql
COMMENT ON TABLE workspace.default.solicitacoes_treino
IS 'Uma linha por solicitação interna. Dados inventados, usados em treinamento.';

ALTER TABLE workspace.default.solicitacoes_treino
ALTER COLUMN status COMMENT 'Situação atual: Aberta, Em análise, Aprovada ou Recusada.';
```

O exemplo usa a tabela da aula anterior. O Databricks também sugere descrições geradas por inteligência artificial. São um bom rascunho, e precisam de alguém que conheça o dado para confirmar. Uma descrição errada é pior que nenhuma.

Uma boa descrição diz o que é uma linha, a unidade dos valores ("em reais, sem imposto") e as exceções ("nulo quando a reserva foi cancelada").

## Linhagem: de onde veio, para onde vai

**Linhagem** é o mapa do caminho do dado. O Unity Catalog o monta sozinho, observando as consultas que rodam, e chega até o nível de coluna. Na página da tabela, abra a aba **Linhagem**:

- **Para trás** (upstream): de quais tabelas e arquivos esta foi construída. Use quando um número parece errado.
- **Para a frente** (downstream): quais tabelas, notebooks e painéis dependem dela. Use antes de pedir uma mudança.

Há limites. A linhagem mostra só o que passou pelo Databricks e só os objetos que você pode ver. Um relatório do Power BI pode depender da tabela sem aparecer no mapa.

## Erros comuns

**Escolher pelo nome.** `vendas_final` pode estar parada há um ano. Veja a data de atualização e quem usa.

**Não saber o que é uma linha.** É a origem mais comum de totais dobrados.

**"TABLE_OR_VIEW_NOT_FOUND".** O nome está incompleto, tem erro de digitação ou você não tem acesso ao catálogo ou ao esquema. Confira o endereço no Catálogo antes de pedir permissão.

**Usar uma tabela do ambiente de desenvolvimento em um relatório.** O catálogo costuma indicar o ambiente. Confirme com o mentor quais nomes a empresa usa para produção.

## O que levar daqui

- O endereço completo é `catalogo.esquema.tabela`.
- Descrição, dono, amostra e data de atualização dizem se dá para confiar.
- Descubra o que é uma linha antes de contar ou somar.
- Linhagem para trás explica um número; para a frente, mostra quem será afetado.
- O que você não vê pode ser falta de acesso, e não ausência do dado.
