---
titulo: "Projeto: relatório de vendas do AdventureWorks"
resumo: Entregar um relatório completo de vendas, com modelo estrela, medidas conferidas no banco e páginas executiva e de detalhe.
nivel: avancado
tipo: projeto
duracaoMin: 600
objetivos:
  - Construir um modelo estrela com calendário a partir de um banco relacional
  - Criar medidas de vendas, margem e crescimento e conferir os valores no banco
  - Desenhar uma página executiva e uma de detalhe com filtros
  - Documentar decisões e limitações para quem vai manter o relatório
videos:
  - youtubeId: "8tgzEtQMMXo"
    titulo: "Power BI do ZERO: Crie seu Primeiro Dashboard (com Arquivos para Praticar) Curso Básico 2026"
    canal: "Leticia Smirelli"
    idioma: pt
    duracaoSeg: 1470
    descricao: "Mostra a construção de um dashboard da tela em branco ao resultado final, com cuidado de design. Use como referência visual para as suas páginas, com os dados do AdventureWorks."
referencias:
  - titulo: Entender o esquema em estrela
    url: https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema
    descricao: Para revisar o modelo antes de começar as medidas.
    tipo: documentacao
  - titulo: Criar relatórios acessíveis
    url: https://learn.microsoft.com/pt-br/power-bi/create-reports/desktop-accessibility-creating-reports
    descricao: A lista de verificação do fim da página serve para a revisão final.
    tipo: documentacao
  - titulo: Arquivos de projeto do Power BI Desktop
    url: https://learn.microsoft.com/pt-br/power-bi/developer/projects/projects-overview
    descricao: Como salvar em formato de pasta, que mostra as mudanças do modelo no pull request.
    tipo: documentacao
exercicios: []
---

A diretoria comercial do AdventureWorks recebe uma planilha por mês, montada à mão, e as reuniões começam com a discussão de qual número está certo. Você vai entregar um relatório em que o número é um só, tem origem conhecida e responde a três perguntas: quanto vendemos, com que margem e se estamos crescendo.

## O que entregar

- **Modelo estrela** com `Vendas` no centro e as dimensões `Produto`, `Territorio`, `Cliente` e `Calendario`.
- **Medidas** em uma tabela própria: `[Total vendas]`, `[Total custo]`, `[Margem]`, `[Margem %]`, `[Pedidos]`, `[Ticket médio]`, `[Vendas mês anterior]`, `[Crescimento % mês]` e `[Vendas acumuladas no ano]`.
- **Página Executivo**: indicadores, evolução mensal e o que explica o resultado, com no máximo seis visuais.
- **Página Detalhe**: matriz por categoria, subcategoria e produto, com filtros de período, território e tipo de cliente.
- **Arquivo do relatório** e **`README.md`** no repositório.

## Caminho sugerido

### Etapa 1: escrever as perguntas

Anote quem vai ler, que decisão toma e que perguntas faz. Rabisque as duas páginas no papel e mostre ao mentor. Mudar um rascunho leva um minuto.

### Etapa 2: carregar e modelar

Use as consultas das aulas 2 e 3 e o calendário da aula 7. Coloque o servidor e o banco em **parâmetros** do Power Query, para que outra pessoa abra o arquivo sem editar cada consulta. Confira as relações uma a uma, marque o calendário e oculte as chaves.

### Etapa 3: medir e conferir

Crie as medidas nesta ordem: vendas, custo, margem, pedidos e tempo. Antes de desenhar, compare com o banco:

```sql
SELECT
    COUNT(DISTINCT d.SalesOrderID)       AS Pedidos,
    SUM(d.LineTotal)                     AS TotalVendas,
    SUM(d.OrderQty * p.StandardCost)     AS TotalCusto
FROM Sales.SalesOrderDetail AS d
INNER JOIN Production.Product AS p ON p.ProductID = d.ProductID;
```

| Medida, sem filtro | Valor esperado |
|---|---|
| `[Pedidos]` | 31.465 |
| `[Total vendas]` | 109.846.381,40 |
| `[Total custo]` | 100.474.477,77 |
| `[Margem %]` | 8,53% |

Confira também **três recortes**: uma categoria, um território e um mês. Um total certo pode esconder um relacionamento errado.

### Etapa 4: desenhar

Monte primeiro a página Executivo, do resumo para a explicação. Mostre a data do último pedido e destaque o último mês **fechado**, porque o mês final da base está incompleto. Na página Detalhe, use formatação condicional com moderação e mantenha os filtros no mesmo lugar.

### Etapa 5: revisar com outra pessoa

Peça a alguém que não participou para responder às três perguntas usando só o relatório. Anote onde a pessoa hesitou e corrija. Depois passe a lista de acessibilidade: títulos, texto alternativo, contraste e ordem de tabulação.

## Critérios de avaliação

| Critério | Insuficiente | Bom | Excelente |
|---|---|---|---|
| Números | Algum total difere do banco | Totais e recortes conferem | O README traz as consultas usadas na conferência |
| Modelo | Tabela única ou relações erradas | Estrela, direção única, calendário marcado | Também sem colunas sobrando e com chaves ocultas |
| Medidas | Somas automáticas nos visuais | Medidas nomeadas, formatadas e reaproveitadas | Trata mês incompleto e contexto com vários meses |
| Página Executivo | Não responde às perguntas | Responde em até um minuto | Também aponta o que explica a variação |
| Página Detalhe | Filtros não funcionam juntos | Filtros coerentes e matriz legível | Leva a uma investigação sem ajuda |
| Acessibilidade | Informação só por cor | Títulos, contraste e texto alternativo | Navegação completa por teclado testada |
| Documentação | Falta README | Decisões e limitações escritas | Outra pessoa consegue atualizar sozinha |

Para concluir, todos os critérios precisam estar pelo menos em **Bom**.

## O que o README precisa dizer

- O que o relatório responde e para quem.
- A versão do AdventureWorks e como trocar os parâmetros de servidor e banco.
- A definição de cada medida em uma frase, em linguagem de negócio.
- As limitações. Uma delas é obrigatória: a margem usa o **custo atual** do produto, e não o custo da época da venda.
- Uma decisão da qual você ficou em dúvida, com o motivo da escolha.

## Como entregar

1. No repositório `estudos-da-stack`, crie a branch `projeto-power-bi`.
2. Adicione a pasta `power-bi/` com o relatório, o `README.md` e uma captura de cada página.
3. Pergunte ao mentor sobre o formato. O `.pbix` é um arquivo binário, com os dados dentro, e o Git não mostra o que mudou nele. O formato de projeto (`.pbip`) grava pastas de texto e permite revisar as medidas linha a linha.
4. Se usar o `.pbip`, confira se o arquivo de cache dos dados está no `.gitignore`.
5. Faça commits por etapa, como `Adiciona modelo estrela` e `Cria medidas de crescimento`.
6. Abra um **pull request** para o mentor com a tabela de conferência preenchida e a pergunta que você gostaria de discutir.

Aqui os dados são de exemplo e podem ir para o repositório. Com dados da empresa, um `.pbix` versionado seria um vazamento.

## Se sobrar tempo

- Publique em um workspace de teste e crie a função de RLS por território da aula 10.
- Compare a margem com o custo histórico de `Production.ProductCostHistory` e explique a diferença. Atenção: alguns itens não têm custo registrado para a data da venda.
- Acrescente o mesmo mês do ano anterior e discuta qual comparação ajuda mais.
