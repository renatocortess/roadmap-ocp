---
titulo: "Do Databricks ao Power BI: como o dado chega"
resumo: Entender a ligação entre o Power BI e o Databricks e escolher entre Import e DirectQuery sabendo o que cada um liga e cobra.
nivel: intermediario
tipo: aula
duracaoMin: 60
objetivos:
  - Explicar o papel do endereço do warehouse e da autenticação na conexão
  - Escolher entre Import e DirectQuery de acordo com volume, atualidade e custo
  - Prever o que acontece no warehouse quando alguém usa o relatório
  - Reconhecer por que se leva a soma e a contagem, e não a média pronta
  - Diagnosticar uma falha que só aparece depois da publicação
videos:
  - youtubeId: "io3YyOK17Jo"
    titulo: "🚀 CURSO DATABRICKS EM PORTUGUÊS: COMO CRIAR BASE DE DADOS E CONECTAR AO POWER BI [PASSO A PASSO]"
    canal: "CNS Analytical"
    idioma: pt
    duracaoSeg: 846
    descricao: "Mostra o caminho do Databricks até o Power BI, do começo ao fim. É de julho de 2025 e dura 14 minutos. Serve para ver onde aparecem o endereço, o login e a escolha do modo."
  - youtubeId: "Bf4eYxhOpJU"
    titulo: "Conectando o Power BI ao Databricks (Serverless) - [Parte 2]"
    canal: "Aprender Dados | Bernardo Cambruzzi"
    idioma: pt
    duracaoSeg: 779
    descricao: "Liga o Power BI a um warehouse serverless do Azure Databricks. É de 2023, então os menus mudaram de lugar; o fluxo é o mesmo."
  - youtubeId: "CG-7xTptxlM"
    titulo: "Databricks to Power BI: A Quick Guide to Get Up and Running Fast"
    canal: "Drop Materialized View"
    idioma: en
    duracaoSeg: 390
    descricao: "Opcional: mostra a conexão pelo arquivo baixado do Databricks e o uso de uma consulta SQL própria. Em inglês, de janeiro de 2026, com telas recentes."
referencias:
  - titulo: Conectar o Power BI Desktop ao Azure Databricks
    url: https://learn.microsoft.com/pt-br/azure/databricks/partners/bi/power-bi/desktop
    descricao: Requisitos, formas de autenticação e consultas nativas. Boa para consultar quando a conexão for feita de verdade.
    tipo: documentacao
  - titulo: Usar o DirectQuery no Power BI Desktop
    url: https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-use-directquery
    descricao: Diferença entre os dois modos, benefícios e limitações do DirectQuery.
    tipo: documentacao
  - titulo: Escolher uma estrutura de modelo do Power BI
    url: https://learn.microsoft.com/pt-br/training/modules/choose-power-bi-model-framework/
    descricao: Módulo do Microsoft Learn em português, só de leitura, sobre quando usar importação, DirectQuery ou os dois juntos. Termina com uma avaliação. Para registrar o resultado, é preciso entrar com uma conta.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Um relatório é visto por 40 pessoas todas as manhãs. Os dados mudam uma vez por dia, de madrugada, e cabem com folga em um modelo do Power BI. Qual modo escolher?"
    opcoes:
      - texto: "DirectQuery, porque mostra sempre o dado mais atual."
        explicacao: "Pense em quando o dado muda e no que cada clique das 40 pessoas provocaria."
      - texto: "DirectQuery, porque são muitas pessoas ao mesmo tempo."
        explicacao: "Mais gente usando significa mais consultas enviadas. Veja se isso é vantagem para o warehouse."
      - texto: "Import, com atualização agendada depois da carga."
        correta: true
        explicacao: "O warehouse trabalha uma vez, durante a cópia. O relatório responde rápido, e o dado está tão atual quanto a origem permite."
      - texto: "Import, com atualização agendada antes da carga."
        explicacao: "O modo combina com o caso. O horário faria o relatório mostrar sempre os dados da véspera."
  - tipo: quiz
    enunciado: "Com DirectQuery, o que acontece quando alguém muda um filtro no relatório?"
    opcoes:
      - texto: "O Power BI filtra a cópia que tem dos dados."
        explicacao: "Pense se existe uma cópia neste modo."
      - texto: "O Power BI envia novas consultas ao warehouse."
        correta: true
        explicacao: "Cada visual afetado pede os dados de novo. A velocidade depende do warehouse, que precisa estar ligado."
      - texto: "O Power BI traz a tabela inteira outra vez."
        explicacao: "Ele não guarda a tabela. Pede só o resultado de que cada visual precisa."
      - texto: "Nada muda até a próxima atualização agendada."
        explicacao: "O agendamento serve ao outro modo. Aqui a resposta vem no momento da interação."
  - tipo: quiz
    enunciado: |
      Uma view já traz o valor médio por mês:

      | mes | reservas | valor_medio |
      |---|---|---|
      | janeiro | 10 | 100 |
      | fevereiro | 30 | 200 |

      Um cartão no relatório mostra a média das duas linhas, 150, como valor médio por reserva. Qual é o valor correto?
    opcoes:
      - texto: "150, porque é a média das duas médias."
        explicacao: "Os dois meses entraram com o mesmo peso. Compare quantas reservas cada um tem."
      - texto: "300, porque as médias dos meses devem ser somadas."
        explicacao: "Somar médias não responde a nenhuma pergunta. Volte ao total em dinheiro e ao total de reservas."
      - texto: "200, porque fevereiro tem mais reservas."
        explicacao: "Fevereiro pesa mais, mas janeiro também conta. O valor fica entre os dois."
      - texto: "175, dividindo o total em dinheiro pelo total de reservas."
        correta: true
        explicacao: "São 1.000 em janeiro e 6.000 em fevereiro: 7.000 dividido por 40. Por isso a view deve levar a soma e a contagem."
  - tipo: quiz
    enunciado: "O relatório funciona no Power BI Desktop. Depois de publicado, a atualização no serviço falha com um erro de credencial. Qual é a causa mais provável?"
    opcoes:
      - texto: "O endereço do warehouse muda quando o relatório é publicado."
        explicacao: "O endereço vai junto com o relatório e continua o mesmo. O erro fala de outra coisa."
      - texto: "A tabela foi apagada no Databricks durante a publicação."
        explicacao: "Publicar não altera a origem, e a mensagem seria sobre a tabela."
      - texto: "O login usado no Desktop não acompanha o relatório."
        correta: true
        explicacao: "A autenticação feita no computador fica nele. No serviço, a credencial precisa ser configurada no modelo semântico."
      - texto: "O serviço do Power BI não se conecta ao Databricks."
        explicacao: "Ele se conecta, e é assim que atualizações agendadas funcionam. Falta algo que prove quem está pedindo."
  - tipo: quiz
    enunciado: "Um gráfico mostra 12 meses de vendas. A tabela de origem tem 300 milhões de linhas. Qual caminho reduz o trabalho e deixa a regra visível para outras pessoas?"
    opcoes:
      - texto: "Uma view no Databricks que já resume por mês."
        correta: true
        explicacao: "O resumo é feito onde os dados estão, e poucas linhas viajam. A regra fica no catálogo, com nome e descrição."
      - texto: "Importar a tabela e resumir com uma medida no Power BI."
        explicacao: "O gráfico sairia certo, mas os 300 milhões de linhas teriam que ser copiados antes."
      - texto: "Uma consulta colada nas opções avançadas da conexão."
        explicacao: "Ela reduz os dados. Pense em quem conseguiria encontrar essa regra depois."
      - texto: "Baixar um arquivo com o resumo todo mês."
        explicacao: "O volume é pequeno, mas alguém precisa repetir a tarefa, e a regra fica com essa pessoa."
  - tipo: quiz
    enunciado: "Em qual destes casos o DirectQuery tem uma justificativa que se sustenta?"
    opcoes:
      - texto: "A diretoria pediu \"tempo real\", e a carga roda uma vez por semana."
        explicacao: "Compare a frequência do pedido com a frequência com que o dado muda na origem."
      - texto: "O relatório tem muitos visuais e precisa abrir rápido."
        explicacao: "Cada visual geraria consultas à origem. Isso joga contra a rapidez."
      - texto: "O time quer manter o warehouse desligado o maior tempo possível."
        explicacao: "Pense em qual dos modos precisa do warehouse a cada uso do relatório."
      - texto: "O dado muda a cada minuto, e quem está no plantão decide com base nele."
        correta: true
        explicacao: "A origem muda o tempo todo e a decisão depende do momento. É um motivo que dá para dizer em uma frase."
---

A consulta está certa no editor SQL, e agora o gestor quer ver o gráfico toda segunda-feira. Baixar um arquivo e colar resolve uma vez. Para virar rotina, o Power BI precisa buscar o dado direto do Databricks, e há um conector pronto para isso. A parte que pede atenção não é conectar, e sim decidir **como** os dados vão chegar.

## O que acontece em uma conexão

Quatro peças participam:

```text
Power BI  ──(endereço + login)──>  SQL warehouse  ──(permissão)──>  tabela
```

- **O endereço** diz a que warehouse se conectar. Ele tem duas partes, o nome do host do servidor e o caminho HTTP. Não é segredo: sozinho, não abre nada.
- **O login** prova quem está pedindo. No Azure, é a conta da empresa, pelo Microsoft Entra ID.
- **O warehouse** processa. Se está parado, liga sozinho, e a primeira conexão demora.
- **A permissão** decide o que aquela pessoa pode ler, pelas regras do Unity Catalog.

Essa divisão ajuda no diagnóstico. Se a tabela não aparece na lista, o endereço e o login funcionaram, e o que falta é permissão. Se a mesma consulta falha também no editor SQL, o problema não é do Power BI.

A tela oferece também a opção de token pessoal. A próxima aula explica por que o login é preferível.

## Import ou DirectQuery

É a decisão principal, tomada no momento da conexão:

| | Import | DirectQuery |
|---|---|---|
| Onde ficam os dados | Cópia dentro do modelo do Power BI | Só no Databricks |
| Velocidade ao clicar | Alta, usa a cópia | Depende do warehouse |
| Atualidade | A da última atualização | A do momento |
| Warehouse ligado | Só durante a atualização | Sempre que alguém usa o relatório |
| Quando usar | Quase sempre | Dados grandes demais para copiar ou que precisam ser do momento |

Veja a diferença em um caso. Um relatório tem 5 visuais, e 40 pessoas mudam o filtro duas vezes cada uma, pela manhã:

| Modo | O que o warehouse recebe |
|---|---|
| Import, com uma atualização por dia | As consultas de uma atualização |
| DirectQuery | Até 5 × 40 × 2 = 400 consultas, só pela manhã |

Se os dados só mudam de madrugada, as 400 consultas devolvem os mesmos números que a cópia mostraria.

**Import** é o ponto de partida. O DirectQuery precisa de um motivo que caiba em uma frase, como "são 2 bilhões de linhas" ou "o dado muda a cada minuto e a decisão depende disso".

"Tempo real" costuma ser um pedido automático. A pergunta que esclarece é: com que frequência o dado muda na origem? Se a carga é diária, o DirectQuery só traz lentidão e custo.

A documentação do Power BI recomenda que, no DirectQuery, os visuais respondam em 5 segundos ou menos. Também há um limite de 1 milhão de linhas por consulta a fontes na nuvem.

## Leve o resumo, e não a tabela inteira

O erro mais caro é importar uma tabela gigante para mostrar 12 colunas de um gráfico. O resumo é feito na origem, e uma **view** guarda a regra em um lugar só:

```sql
CREATE OR REPLACE VIEW workspace.default.reservas_por_tipo AS
SELECT
    date_trunc('MONTH', b.check_in) AS mes,
    p.property_type                 AS tipo_de_imovel,
    COUNT(*)                        AS reservas,
    SUM(b.total_amount)             AS valor_total
FROM samples.wanderbricks.bookings AS b
LEFT JOIN samples.wanderbricks.properties AS p
    ON p.property_id = b.property_id
GROUP BY date_trunc('MONTH', b.check_in), p.property_type;
```

O Power BI enxerga a view como se fosse uma tabela. Existe a alternativa de colar uma **consulta nativa** nas opções da conexão. Ela funciona, mas a regra fica escondida dentro do arquivo do relatório, onde ninguém mais a encontra.

## Médias não se somam

Repare que a view leva `reservas` e `valor_total`, e não o valor médio. Veja por quê, com números inventados:

| mes | reservas | valor_total | valor médio do mês |
|---|---|---|---|
| março | 20 | 1.000 | 50 |
| abril | 80 | 8.000 | 100 |

A média das duas médias é 75. O valor médio real por reserva é 9.000 dividido por 100, que dá **90**. Abril tem quatro vezes mais reservas e precisa pesar mais.

Com a soma e a contagem, uma medida no Power BI divide uma pela outra e acerta em qualquer recorte: por mês, por ano ou por tipo de imóvel. Com a média pronta, o acerto só vale para a linha original.

## O que muda depois de publicar

No computador de quem montou, tudo funciona. No serviço do Power BI, a atualização roda sem ninguém na frente. Duas consequências:

- **A credencial não vai junto.** O login feito no Desktop fica no computador. No serviço, ela é configurada no modelo semântico, que é o conjunto de dados do relatório.
- **O horário importa.** Uma atualização agendada para antes da carga copia os dados da véspera, todos os dias, sem erro nenhum.

Por estar na nuvem, o Databricks em geral dispensa o gateway, que é o programa usado para o Power BI alcançar fontes dentro da rede da empresa. Se a empresa restringe a rede, o mentor confirma qual é o caminho.

## Confusões comuns

**"DirectQuery é mais moderno, então é melhor."** São escolhas para situações diferentes. A maioria dos relatórios fica melhor com Import.

**"Import deixa o relatório desatualizado."** Ele é tão atual quanto o agendamento. Se a origem muda uma vez por dia, uma atualização por dia basta.

**"Os totais não batem, o conector tem erro."** O mais comum é um relacionamento que multiplica linhas ou um filtro diferente nos dois lados. Comparar um total simples no editor SQL e no relatório mostra onde a diferença nasce.

**"Quem tem o endereço tem acesso."** O endereço só aponta o caminho. Quem libera é o login, com as permissões dele.

## O que levar daqui

- Endereço, login, warehouse e permissão são peças separadas, e cada uma falha de um jeito.
- Import é o padrão. DirectQuery precisa de um motivo.
- No DirectQuery, cada interação vira consulta no warehouse.
- Resuma em uma view, levando soma e contagem em vez da média.
- Depois de publicar, a credencial e o horário precisam de atenção.
