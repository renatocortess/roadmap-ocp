---
titulo: "Unity Catalog: encontrar e entender um dado"
resumo: Entender o endereço de uma tabela, avaliar se ela serve para uma pergunta e usar a linhagem para saber de onde um dado veio.
nivel: basico
tipo: aula
duracaoMin: 75
objetivos:
  - Reconhecer catálogo, esquema e tabela em um nome completo
  - Avaliar qual de várias tabelas parecidas merece confiança
  - Interpretar uma contagem que revela o que é uma linha da tabela
  - Diferenciar uma boa descrição de coluna de uma descrição vazia
  - Escolher o sentido da linhagem de acordo com a pergunta
videos:
  - youtubeId: "5iv9VPOumes"
    titulo: "Governança de Dados na prática com Databricks Unity Catalog"
    canal: "Databricks Brazil"
    idioma: pt
    duracaoSeg: 3401
    descricao: "Sessão do canal da Databricks no Brasil sobre governança com Unity Catalog, com busca, documentação e linhagem. Tem quase uma hora e é de 2024, e a tela mudou desde então. Dá para assistir em partes, depois da leitura, para ver os recursos em ação."
referencias:
  - titulo: O que é o Unity Catalog?
    url: https://learn.microsoft.com/pt-br/azure/databricks/data-governance/unity-catalog/
    descricao: Modelo de objetos e funções do catálogo. Na tradução da página aparece como Catálogo do Unity.
    tipo: documentacao
  - titulo: Linhagem de dados no Unity Catalog
    url: https://learn.microsoft.com/pt-br/azure/databricks/data-governance/unity-catalog/data-lineage
    descricao: O que a linhagem registra, o que é preciso para vê-la e suas limitações.
    tipo: documentacao
  - titulo: Conjunto de dados Wanderbricks
    url: https://learn.microsoft.com/pt-br/azure/databricks/discover/wanderbricks-dataset
    descricao: Tabelas e relações do conjunto de exemplo usado neste módulo, com um diagrama.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Em `samples.wanderbricks.bookings`, o que é `wanderbricks`?"
    opcoes:
      - texto: "O esquema."
        correta: true
        explicacao: "A ordem é catálogo, esquema e tabela. O esquema agrupa tabelas de um mesmo assunto dentro do catálogo `samples`."
      - texto: "O catálogo."
        explicacao: "O catálogo é o nível mais amplo. Veja em que posição ele aparece."
      - texto: "O servidor."
        explicacao: "O nome não inclui servidor. A computação que vai executar a consulta é escolhida à parte."
      - texto: "A tabela."
        explicacao: "A tabela é o nível mais específico, e fica em outra posição."
  - tipo: quiz
    enunciado: "O time quer mudar o tipo de uma coluna em uma tabela usada por outras áreas. Onde ver quem será afetado?"
    opcoes:
      - texto: "Na amostra de dados da tabela."
        explicacao: "A amostra mostra valores, e não quem os consome."
      - texto: "Na linhagem para trás, que mostra as origens."
        explicacao: "As origens explicam de onde o dado veio. A mudança afeta quem está do outro lado."
      - texto: "Na linhagem para a frente, que mostra os dependentes."
        correta: true
        explicacao: "Ela lista tabelas, notebooks e painéis que leem a tabela. Pode faltar algo que você não tem permissão para ver, então vale confirmar com o dono."
      - texto: "No histórico de versões da tabela."
        explicacao: "O histórico mostra gravações passadas, e não os consumidores."
  - tipo: quiz
    enunciado: |
      A busca por "vendas" trouxe três tabelas:

      | Tabela | Última atualização | Descrição | Dependentes |
      |---|---|---|---|
      | `vendas_final` | há 11 meses | vazia | nenhum |
      | `vendas_v2` | hoje | "Uma linha por pedido, em reais" | 6 painéis |
      | `vendas_teste` | hoje | "Cópia para testes do Bruno" | nenhum |

      Qual é a melhor candidata, a confirmar com o dono?
    opcoes:
      - texto: "`vendas_final`, porque o nome indica a versão definitiva."
        explicacao: "O nome foi escolhido por alguém em um dia. Compare a data e o uso com os das outras."
      - texto: "`vendas_teste`, porque foi atualizada hoje."
        explicacao: "A data é um bom sinal, mas a descrição diz para que ela existe."
      - texto: "As três juntas, para não perder nenhum registro."
        explicacao: "As mesmas vendas apareceriam mais de uma vez, e qualquer total ficaria inflado."
      - texto: "`vendas_v2`, pela data, pela descrição e pelo uso."
        correta: true
        explicacao: "Ela está viva, diz o que é uma linha e sustenta painéis. O dono dá a palavra final."
  - tipo: quiz
    enunciado: |
      Esta consulta foi feita em uma tabela de reservas, em que `booking_id` está preenchido em todas as linhas:

      ```sql
      SELECT COUNT(*) AS linhas, COUNT(DISTINCT booking_id) AS reservas
      FROM reservas_eventos;
      ```

      | linhas | reservas |
      |---|---|
      | 1000 | 400 |

      O que concluir?
    opcoes:
      - texto: "Faltam 600 reservas na tabela."
        explicacao: "Nada sumiu. Compare o que cada uma das duas contagens está contando."
      - texto: "Uma mesma reserva aparece em várias linhas."
        correta: true
        explicacao: "São 400 reservas espalhadas em 1.000 linhas, talvez uma por mudança de status. Um `COUNT(*)` como total de reservas contaria errado."
      - texto: "São 400 linhas válidas e 600 vazias."
        explicacao: "O enunciado diz que o identificador está preenchido em todas as linhas. A diferença entre as contagens tem outra origem."
      - texto: "Há 600 reservas canceladas."
        explicacao: "A consulta não olha para status. As contagens não separam reservas por situação."
  - tipo: quiz
    enunciado: "Qual descrição ajuda mais quem vai usar a coluna `valor_total`?"
    opcoes:
      - texto: "\"Valor total da reserva.\""
        explicacao: "Ela repete o nome da coluna. Quem lê continua sem saber se pode somar ou comparar."
      - texto: "\"Coluna importante, usada pelo financeiro. Não alterar.\""
        explicacao: "Diz quem usa, mas não diz o que o número representa."
      - texto: "\"Em reais, com taxas. Nulo quando a reserva foi cancelada.\""
        correta: true
        explicacao: "Traz a unidade, o que está incluído e a exceção. É o que evita uma soma errada."
      - texto: "\"DECIMAL(10,2), preenchida pelo sistema de origem.\""
        explicacao: "O tipo já aparece na estrutura da tabela. O significado continua faltando."
  - tipo: quiz
    enunciado: "Ana envia a Bruno a consulta `SELECT * FROM bookings LIMIT 10`. Para ela funciona. Para ele, dá `TABLE_OR_VIEW_NOT_FOUND`, embora ele tenha acesso à tabela. Qual é a causa mais provável?"
    opcoes:
      - texto: "A tabela foi apagada logo depois da consulta da Ana."
        explicacao: "Nesse caso, a Ana também receberia o erro ao repetir a consulta. O enunciado aponta uma diferença entre os dois."
      - texto: "O `LIMIT` só funciona para o dono da tabela."
        explicacao: "Qualquer pessoa que lê a tabela pode usar `LIMIT`. Ele não tem relação com este erro."
      - texto: "O nome está incompleto e depende do padrão da sessão de cada um."
        correta: true
        explicacao: "A sessão da Ana já apontava para o catálogo e o esquema certos. Com `samples.wanderbricks.bookings`, funcionaria para os dois."
      - texto: "O Databricks só mostra uma tabela a uma pessoa por vez."
        explicacao: "Muitas pessoas podem ler a mesma tabela ao mesmo tempo."
---

"A tabela de clientes está no Databricks." Você vai procurar e encontra dezenas de catálogos, centenas de esquemas e três tabelas com nome parecido. O trabalho que vem antes de qualquer consulta é achar a certa e ter motivos para confiar nela. É para isso que existe o **Unity Catalog**, o catálogo central que organiza os dados, controla quem acessa e registra o caminho que eles percorrem.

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

No SQL Server, o nome do dia a dia tem duas partes, como `Sales.Customer`. Aqui há um nível a mais na frente.

Dá para encurtar o nome definindo um padrão para a sessão, com `USE CATALOG` e `USE SCHEMA`. O atalho tem um custo: a consulta passa a depender de uma configuração que não aparece nela. O colega que a recebe pode ver um erro ou, pior, ler outra tabela com o mesmo nome. Em consultas que vão ser guardadas ou enviadas, o nome completo é a escolha segura.

O catálogo `samples` traz dados de exemplo da própria Databricks. O esquema `wanderbricks` simula uma plataforma de aluguel de temporada, com reservas, imóveis e avaliações. Ele aparece no módulo inteiro.

## Dá para confiar nesta tabela?

A tela do catálogo permite procurar por assunto e abrir a página de cada tabela. Quatro informações dali dizem se vale a pena seguir:

| Informação | Responde | Sinal ruim |
|---|---|---|
| **Descrição** da tabela e das colunas | O que é isto? | Vazia, ou só repete o nome |
| **Dono** (owner), pessoa ou grupo | A quem perguntar? | Alguém que já saiu da empresa |
| **Última atualização** | Está viva? | Parada há meses |
| **Amostra de dados** | O conteúdo combina com o nome? | Valores de teste, colunas vazias |

O nome vem por último. `vendas_final` pode estar abandonada há um ano, enquanto `vendas_v2` alimenta seis painéis. "Final" foi a opinião de alguém em um certo dia.

Você só vê aquilo a que tem algum acesso. Se uma tabela que deveria existir não aparece na busca, pode ser falta de permissão, e não ausência do dado. A aula sobre acessos trata disso.

## O que é uma linha desta tabela?

É a pergunta mais importante de todas, e muitas vezes a descrição não responde. Os próprios dados respondem:

```sql
SELECT
    COUNT(*)                    AS linhas,
    COUNT(DISTINCT booking_id)  AS reservas
FROM alguma_tabela;
```

Veja dois resultados possíveis, com números inventados:

| Tabela | linhas | reservas | O que é uma linha |
|---|---|---|---|
| `reservas` | 400 | 400 | Uma reserva |
| `reservas_eventos` | 1000 | 400 | Um acontecimento da reserva, como uma mudança de status |

As duas têm a coluna `booking_id` e servem a perguntas diferentes. Para "quantas reservas houve?", um `COUNT(*)` na segunda responderia 1.000, duas vezes e meia o valor real. No Wanderbricks acontece algo parecido: `bookings` tem as reservas, e `booking_updates` registra as mudanças de cada uma.

## Uma descrição que ajuda

Quem tem permissão sobre uma tabela pode documentá-la, e o texto fica junto do dado:

```sql
COMMENT ON TABLE workspace.default.solicitacoes_treino
IS 'Uma linha por solicitação interna. Dados inventados, usados em treinamento.';

ALTER TABLE workspace.default.solicitacoes_treino
ALTER COLUMN status COMMENT 'Situação atual: Aberta, Em análise, Aprovada ou Recusada.';
```

Compare duas descrições da mesma coluna de valor:

- "Valor total." Repete o nome e não ajuda.
- "Em reais, com taxas. Nulo quando a reserva foi cancelada." Diz a unidade, o que está incluído e a exceção.

Uma boa descrição responde: o que é uma linha, em que unidade está o valor e quando ele falta. O Databricks também sugere textos gerados por inteligência artificial. São um rascunho, e precisam de alguém que conheça o dado para confirmar. Uma descrição errada é pior que nenhuma, porque passa confiança.

## Linhagem: de onde veio, para onde vai

**Linhagem** é o mapa do caminho do dado. O Unity Catalog o monta sozinho, observando as consultas que rodam, e chega até o nível de coluna.

```text
bronze.pedidos_brutos → prata.pedidos → ouro.vendas_por_mes → painel "Vendas"
                                        (você está aqui)
```

- **Para trás** (upstream): as origens. É o sentido certo quando um número parece errado e você quer saber de onde ele saiu.
- **Para a frente** (downstream): os dependentes. É o sentido certo antes de uma mudança, para saber quem será afetado.

Há limites. A linhagem mostra só o que passou pelo Databricks e só os objetos que você pode ver. Um relatório de fora pode depender da tabela sem aparecer no mapa. Por isso ela orienta a conversa com o dono, e não a substitui.

## Confusões comuns

**Escolher pelo nome.** Data de atualização e uso dizem mais.

**Somar sem saber o que é uma linha.** É a origem mais comum de totais dobrados.

**"TABLE_OR_VIEW_NOT_FOUND" significa que a tabela não existe.** Nem sempre. O nome pode estar incompleto, ter erro de digitação ou estar em um lugar a que você não tem acesso. A mensagem é a mesma.

**Usar uma tabela de desenvolvimento em um relatório.** O catálogo costuma indicar o ambiente. O mentor confirma quais nomes a empresa usa para produção.

## O que levar daqui

- O endereço completo é `catalogo.esquema.tabela`.
- Descrição, dono, amostra e data de atualização dizem se dá para confiar.
- Descubra o que é uma linha antes de contar ou somar.
- Linhagem para trás explica um número. Para a frente, mostra quem será afetado.
- O que você não vê pode ser falta de acesso, e não ausência do dado.
