---
titulo: Conectar o Databricks ao Power BI
resumo: Usar o conector nativo do Power BI Desktop, escolher entre Import e DirectQuery e entender o que cada escolha liga e cobra.
nivel: intermediario
tipo: aula
duracaoMin: 80
objetivos:
  - Localizar o nome do host e o caminho HTTP de um SQL warehouse
  - Conectar o Power BI Desktop a uma tabela do Databricks
  - Escolher entre Import e DirectQuery de acordo com volume, atualidade e custo
  - Reduzir os dados antes de levá-los ao Power BI
videos:
  - youtubeId: "io3YyOK17Jo"
    titulo: "🚀 CURSO DATABRICKS EM PORTUGUÊS: COMO CRIAR BASE DE DADOS E CONECTAR AO POWER BI [PASSO A PASSO]"
    canal: "CNS Analytical"
    idioma: pt
    duracaoSeg: 846
    descricao: "Cria uma base no Databricks e a conecta ao Power BI, do começo ao fim. É de julho de 2025 e dura 14 minutos."
  - youtubeId: "Bf4eYxhOpJU"
    titulo: "Conectando o Power BI ao Databricks (Serverless) - [Parte 2]"
    canal: "Aprender Dados | Bernardo Cambruzzi"
    idioma: pt
    duracaoSeg: 779
    descricao: "Conecta o Power BI a um warehouse serverless do Azure Databricks. É de 2023, então os menus mudaram de lugar; o fluxo é o mesmo."
  - youtubeId: "CG-7xTptxlM"
    titulo: "Databricks to Power BI: A Quick Guide to Get Up and Running Fast"
    canal: "Drop Materialized View"
    idioma: en
    duracaoSeg: 390
    descricao: "Mostra a conexão pelo arquivo baixado do Databricks e o uso de uma consulta SQL própria. Em inglês, de janeiro de 2026, com telas recentes."
referencias:
  - titulo: Conectar o Power BI Desktop ao Azure Databricks
    url: https://learn.microsoft.com/pt-br/azure/databricks/partners/bi/power-bi-desktop
    descricao: Requisitos, conexão pelo Partner Connect, conexão manual e consultas nativas.
    tipo: documentacao
  - titulo: Obter detalhes de conexão da computação
    url: https://learn.microsoft.com/pt-br/azure/databricks/integrations/compute-details
    descricao: Onde copiar o nome do host e o caminho HTTP do warehouse.
    tipo: documentacao
  - titulo: Usar o DirectQuery no Power BI Desktop
    url: https://learn.microsoft.com/pt-br/power-bi/connect-data/desktop-use-directquery
    descricao: Diferença entre os dois modos, benefícios e limitações do DirectQuery.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Um relatório é visto por 40 pessoas todas as manhãs. Os dados mudam uma vez por dia, de madrugada, e cabem com folga em um modelo do Power BI. Qual modo escolher?"
    opcoes:
      - texto: "DirectQuery, porque sempre mostra o dado mais atual."
        explicacao: "O dado só muda de madrugada, então a atualidade extra não serve para nada. Cada clique das 40 pessoas viraria consulta no warehouse."
      - texto: "Tanto faz, porque o custo é o mesmo."
        explicacao: "O custo é bem diferente. Um modo consulta uma vez por dia, e o outro, a cada interação."
      - texto: "Import, com atualização agendada depois da carga."
        correta: true
        explicacao: "O warehouse liga uma vez, copia os dados e para. O relatório responde rápido, porque usa a cópia."
  - tipo: quiz
    enunciado: "Com DirectQuery, o que acontece quando alguém muda um filtro no relatório?"
    opcoes:
      - texto: "O Power BI filtra a cópia local dos dados."
        explicacao: "Isso é o Import. No DirectQuery não há cópia."
      - texto: "O Power BI envia novas consultas ao warehouse."
        correta: true
        explicacao: "Cada visual afetado pede os dados de novo. A velocidade depende do warehouse, que precisa estar ligado."
      - texto: "O Power BI importa a tabela inteira outra vez."
        explicacao: "Ele não importa nada. Pede só o resultado de que cada visual precisa."
      - texto: "Nada, até a próxima atualização agendada."
        explicacao: "O DirectQuery não espera agendamento. Ele consulta no momento da interação."
  - tipo: pratico
    enunciado: |
      Conecte o Power BI Desktop ao Databricks no modo **Import** e traga reservas por mês e status, já resumidas. Monte um gráfico de colunas.

      Está pronto quando a soma das reservas no Power BI for igual ao `COUNT(*)` de `samples.wanderbricks.bookings` no editor SQL.

      Sem Windows ou sem conexão? Rode a consulta no editor SQL, baixe o resultado e leve o arquivo para o Power BI de uma máquina com Windows.
    solucao: |
      Crie primeiro uma view no seu catálogo, para que o Power BI leia o resumo pronto:

      ```sql
      CREATE OR REPLACE VIEW workspace.default.reservas_por_mes AS
      SELECT
          date_trunc('MONTH', check_in) AS mes,
          status,
          COUNT(*)                      AS reservas,
          SUM(total_amount)             AS valor_total
      FROM samples.wanderbricks.bookings
      GROUP BY date_trunc('MONTH', check_in), status;
      ```

      No Power BI, conecte ao warehouse, escolha **Importar** e, no Navegador, marque a view `reservas_por_mes`. Coloque `mes` no eixo X, `reservas` nos valores (soma) e `status` na legenda.

      Para conferir, coloque um cartão com a soma de `reservas` e compare com:

      ```sql
      SELECT COUNT(*) AS reservas FROM samples.wanderbricks.bookings;
      ```

      Resumir antes de importar troca todas as reservas por poucas linhas. O relatório fica leve, e a regra fica guardada na view.
---

A consulta está certa no editor SQL, e agora o gestor quer ver o gráfico toda segunda-feira. Baixar um arquivo e colar resolve uma vez. Para virar rotina, o Power BI precisa buscar o dado direto do Databricks, e há um conector pronto para isso. A parte que pede atenção não é conectar, e sim decidir **como** os dados vão chegar.

## O que você precisa ter em mãos

- **Power BI Desktop** atualizado, que só existe para Windows.
- **Permissão** para usar um SQL warehouse e para ler a tabela.
- **Nome do host do servidor** e **caminho HTTP**, que são o endereço do warehouse.

Para copiar o endereço, abra **SQL Warehouses** na barra lateral, clique no nome do warehouse e vá à aba **Detalhes da conexão**.

O endereço não é segredo. O que protege os dados é a autenticação.

## Conectar, passo a passo

1. No Power BI Desktop, clique em **Obter dados** e pesquise por **Databricks**.
2. Escolha **Azure Databricks** se o ambiente da empresa é no Azure. Para a Free Edition, use o conector **Databricks**.
3. Cole o nome do host e o caminho HTTP.
4. Escolha o **modo de conectividade**: Importar ou DirectQuery.
5. Autentique. No Azure, use **Microsoft Entra ID**, que é o login da empresa. No outro conector, use **OAuth**, que abre o navegador para você entrar.
6. No **Navegador**, abra catálogo, esquema e tabela, e marque o que precisa.
7. Clique em **Transformar dados** para revisar no Power Query, ou em **Carregar**.

Existe um atalho: no Databricks, em **Marketplace**, procure o bloco do Power BI nas integrações do Partner Connect e baixe o arquivo de conexão. Ele abre o Power BI com o endereço preenchido.

A opção de token pessoal também aparece na tela. Prefira o login; a próxima aula explica o motivo.

## Import ou DirectQuery

| | Import | DirectQuery |
|---|---|---|
| Onde ficam os dados | Cópia dentro do modelo do Power BI | Só no Databricks |
| Velocidade ao clicar | Alta, usa a cópia | Depende do warehouse |
| Atualidade | A da última atualização | A do momento |
| Warehouse ligado | Só durante a atualização | Sempre que alguém usa o relatório |
| Quando usar | Quase sempre | Dados grandes demais para copiar ou que precisam ser do momento |

Comece pelo **Import**. Mude para DirectQuery quando tiver um motivo que consiga dizer em uma frase: "são 2 bilhões de linhas" ou "o dado muda a cada minuto e a decisão depende disso".

"Tempo real" costuma ser um pedido automático. Pergunte com que frequência o dado muda na origem. Se a carga é diária, DirectQuery só traz lentidão e custo.

A documentação do Power BI recomenda que os visuais respondam em 5 segundos ou menos no DirectQuery. Também há um limite de 1 milhão de linhas por consulta a fontes na nuvem.

## Leve o resumo, e não a tabela inteira

O erro mais caro é importar uma tabela gigante para mostrar 12 colunas de um gráfico. Reduza na origem. Uma **view** no Databricks faz isso e guarda a regra em um lugar só:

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

No Power BI, a view aparece no Navegador como se fosse uma tabela. Se você não tem onde criar views, o conector aceita uma **consulta nativa**, colada nas opções avançadas. Funciona, mas a regra fica escondida dentro do arquivo do relatório.

Cuidado ao resumir: médias não se somam. Leve a soma e a contagem, e calcule a média no Power BI com uma medida.

## Depois de publicar

Ao publicar no serviço do Power BI, a credencial precisa ser configurada lá, nas configurações do modelo semântico. A do seu computador não vai junto. Por estar na nuvem, o Databricks em geral dispensa o gateway. Se a empresa restringe a rede, confirme com o mentor qual é o caminho.

Agende a atualização para depois da carga da tabela, e não antes.

## Erros comuns

**A primeira conexão demora ou expira.** O warehouse está ligando. Inicie-o no Databricks e tente de novo.

**A tabela não aparece no Navegador.** Falta permissão no catálogo, no esquema ou na tabela. Teste a mesma consulta no editor SQL, com o seu usuário: se falhar lá, o problema não é o Power BI.

**Os totais não batem.** Confira se um relacionamento está multiplicando linhas e se os filtros são os mesmos nos dois lados.

**Funciona no Desktop e falha no serviço.** Quase sempre é a credencial, que não foi configurada depois da publicação.

## O que levar daqui

- O endereço do warehouse está em **Detalhes da conexão**.
- Entre com o login da empresa, e não com token pessoal.
- Import é o padrão; DirectQuery precisa de um motivo.
- Resuma em uma view antes de levar para o Power BI.
- Confira um total nos dois lados antes de publicar.
