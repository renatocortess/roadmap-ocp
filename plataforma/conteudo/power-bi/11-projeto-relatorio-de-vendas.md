---
titulo: "Estudo de caso: relatório de vendas do AdventureWorks"
resumo: Analisar um relatório de vendas pronto, do pedido da diretoria ao acesso por região, com as decisões tomadas e os erros encontrados no caminho.
nivel: avancado
tipo: projeto
duracaoMin: 80
objetivos:
  - Justificar as escolhas de modelo, medida e página de um relatório real
  - Prever o efeito de mudar uma parte da solução
  - Diagnosticar um número errado a partir do que o relatório mostra
  - Relacionar cada decisão do caso com o conceito do módulo que a explica
videos:
  - youtubeId: "8tgzEtQMMXo"
    titulo: "Power BI do ZERO: Crie seu Primeiro Dashboard (com Arquivos para Praticar) Curso Básico 2026"
    canal: "Leticia Smirelli"
    idioma: pt
    duracaoSeg: 1470
    descricao: "Opcional: mostra um dashboard nascer da tela em branco, com cuidado de design. Assista para ver as etapas deste caso acontecendo em sequência, com outros dados. Não é preciso acompanhar com os arquivos."
referencias:
  - titulo: Entender o esquema em estrela
    url: https://learn.microsoft.com/pt-br/power-bi/guidance/star-schema
    descricao: Para revisar as decisões de modelo deste caso.
    tipo: documentacao
  - titulo: Criar relatórios acessíveis
    url: https://learn.microsoft.com/pt-br/power-bi/create-reports/desktop-accessibility-creating-reports
    descricao: A lista de verificação do fim da página cobre o que foi revisado antes da entrega.
    tipo: documentacao
  - titulo: Avaliações de prática das certificações da Microsoft
    url: https://learn.microsoft.com/pt-br/credentials/certifications/practice-assessments-for-microsoft-certifications
    descricao: Procure a avaliação do exame PL-300, de Power BI. As perguntas são gratuitas, trazem a explicação da resposta e pedem login; podem estar em inglês. Vão além deste módulo, então use para descobrir o que estudar a seguir.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Alguém propõe acrescentar o frete do pedido como coluna de `Vendas`, para somar no relatório. O que aconteceria?"
    opcoes:
      - texto: "O total do frete ficaria certo, porque a coluna é numérica."
        explicacao: "Ser número não basta. Compare o que uma linha de `Vendas` representa com a quem o frete pertence."
      - texto: "O frete entraria uma vez por item, e o total ficaria inflado."
        correta: true
        explicacao: "O grão é o item, e o frete é do pedido. É o mesmo defeito que levou o `SubTotal` a 2,6 bilhões."
      - texto: "O modelo deixaria de ser uma estrela."
        explicacao: "Uma coluna a mais não muda o desenho das tabelas. O problema aparece na soma."
      - texto: "O frete seria ignorado nos pedidos com mais de um item."
        explicacao: "A soma não ignora nada: ela percorre todas as linhas."
  - tipo: quiz
    enunciado: "A margem do cartão é 8,53%, e a média das margens das quatro categorias é cerca de 19,3%. Por que a diferença é tão grande?"
    opcoes:
      - texto: "A média pesa igual uma categoria que vende 94 milhões e outra que vende 1 milhão."
        correta: true
        explicacao: "Bicicletas são 86% da receita e têm 8,39% de margem. A medida soma tudo e só depois divide, então cada categoria pesa pelo dinheiro que move."
      - texto: "O cartão usa o custo atual, e a média usa o custo da época da venda."
        explicacao: "As duas contas usam a mesma medida de custo. A limitação do custo atual vale para ambas."
      - texto: "O cartão deixa de fora os produtos sem categoria."
        explicacao: "Os produtos sem classificação continuam no modelo. E nenhuma linha a menos explicaria mais que o dobro de diferença."
  - tipo: quiz
    enunciado: "O relacionamento entre `Territorio` e `Vendas` foi apagado por engano. O que a página Executivo mostra?"
    opcoes:
      - texto: "O cartão de vendas fica em branco."
        explicacao: "O cartão soma `Vendas` direto. Sem filtro de território, ele não depende dessa ligação."
      - texto: "As barras por território somem, e uma mensagem avisa da falta."
        explicacao: "Não há mensagem. O visual continua calculando com os filtros que conseguem chegar ao fato."
      - texto: "As barras por categoria passam a mostrar o mesmo valor."
        explicacao: "A categoria chega por outro relacionamento, que continua lá."
      - texto: "Todas as barras por território mostram 109,8 milhões."
        correta: true
        explicacao: "O filtro do território não chega ao fato, e cada barra soma a tabela inteira. O resto da página continua certo."
  - tipo: quiz
    enunciado: "A medida `% do total` do caso usa `REMOVEFILTERS(Produto[Categoria])`. Alguém troca por `REMOVEFILTERS()`. Com o filtro de ano em 2024, o que muda no gráfico por categoria?"
    opcoes:
      - texto: "Nada, porque as duas formas limpam a categoria."
        explicacao: "As duas limpam a categoria, e uma delas limpa mais do que isso. Pense no filtro de ano."
      - texto: "Todas as categorias passam a mostrar 100%."
        explicacao: "Isso aconteceria se o denominador mantivesse o filtro da categoria. Aqui ele perde filtros."
      - texto: "As participações somam menos de 100%."
        correta: true
        explicacao: "O denominador passa a ser a venda de todos os anos, enquanto o numerador continua só com 2024."
      - texto: "A medida ignora o ano no numerador e no denominador."
        explicacao: "A remoção vale só dentro daquele `CALCULATE`. O numerador é `[Total vendas]`, com todos os filtros da célula."
  - tipo: quiz
    enunciado: "Na primeira versão, o cartão de crescimento abria em −97,51%. Por que a equipe **não** mexeu na fórmula?"
    opcoes:
      - texto: "Porque a fórmula estava certa, e o mês comparado não era confiável."
        correta: true
        explicacao: "A base termina em junho, com 47 mil em vendas, contra milhões nos meses anteriores. O conserto foi destacar o último mês confiável e mostrar a data dos dados."
      - texto: "Porque quedas desse tamanho são comuns no varejo."
        explicacao: "Uma queda de 97% em um mês pede investigação. A equipe olhou os dados antes de aceitar o número."
      - texto: "Porque o erro estava no relacionamento com a data de envio."
        explicacao: "Essa ligação está inativa e não participa do crescimento, que usa a data do pedido."
  - tipo: quiz
    enunciado: "O gerente do Canadá deve ver só a própria região: 16,4 milhões. Ele abriu o relatório e viu 109,8 milhões. A regra e a tabela de acesso estão certas. Qual é a causa mais provável?"
    opcoes:
      - texto: "O modelo não foi atualizado depois que a regra foi publicada."
        explicacao: "A regra age na consulta e não espera uma nova carga."
      - texto: "Ele entrou no workspace como Colaborador."
        correta: true
        explicacao: "A RLS só restringe quem lê. No caso, os gerentes passaram a usar o aplicativo, sem função de edição."
      - texto: "A medida `[Total vendas]` usa `SUM`, que ignora a segurança."
        explicacao: "Nenhuma medida ignora a RLS. O filtro é aplicado antes do cálculo."
      - texto: "O e-mail dele não está na tabela de acesso."
        explicacao: "Quem não está na tabela não vê nada. Ele viu demais, e o enunciado diz que a tabela está certa."
  - tipo: quiz
    enunciado: "A diretoria se reúne uma vez por mês. Por que o modelo usa Importar, com uma atualização por dia, em vez de DirectQuery?"
    opcoes:
      - texto: "Porque o DirectQuery não funciona com SQL Server."
        explicacao: "Funciona. A escolha foi pela necessidade, e não por falta de suporte."
      - texto: "Porque o modo Importar dispensa o gateway."
        explicacao: "Para chegar a um banco na rede interna, o service precisa do gateway nos dois modos."
      - texto: "Porque só o modo Importar aceita medidas em DAX."
        explicacao: "As medidas existem nos dois modos. O que muda é onde os dados estão na hora da consulta."
      - texto: "Porque a decisão é mensal, e a consulta rápida vale mais que o dado do minuto."
        correta: true
        explicacao: "Uma carga por dia sobra para uma reunião por mês, e a página abre rápido porque não depende do banco."
  - tipo: quiz
    enunciado: "Um colega quer aplicar `Text.Proper` a uma coluna de texto dos pedidos como **primeira** etapa da consulta, e só depois filtrar por data. Qual é o efeito mais provável?"
    opcoes:
      - texto: "A atualização fica mais lenta, com o mesmo resultado."
        correta: true
        explicacao: "Sem tradução para SQL, essa etapa interrompe o query folding, e o filtro passa a rodar no Power Query, depois de trazer a tabela inteira."
      - texto: "O filtro por data deixa de funcionar."
        explicacao: "Ele funciona e devolve as mesmas linhas. O que muda é quem faz o trabalho."
      - texto: "Os textos são alterados também no SQL Server."
        explicacao: "O Power Query não altera a fonte."
  - tipo: quiz
    enunciado: "Qual destas mudanças **quebraria** a pergunta \"quais produtos não venderam nada?\"?"
    opcoes:
      - texto: "Trocar as barras por categoria por uma tabela."
        explicacao: "Mudar o visual não tira nenhum produto do modelo."
      - texto: "Guardar em `Produto` só os itens que aparecem em `Vendas`."
        correta: true
        explicacao: "Dos 504 produtos, 238 nunca venderam. Fora da dimensão, eles deixam de existir para o relatório."
      - texto: "Desligar a relação inativa com a data de envio."
        explicacao: "Ela só é usada pela medida de vendas por envio. A lista de produtos não depende dela."
      - texto: "Juntar subcategoria e categoria na dimensão `Produto`."
        explicacao: "Essa é a forma recomendada, desde que a junção mantenha os produtos sem subcategoria."
  - tipo: quiz
    enunciado: "A atualização agendada falhou na madrugada, e a diretoria abriu o relatório de manhã. Que decisão do caso evita uma conclusão errada?"
    opcoes:
      - texto: "O limite de seis visuais na página Executivo."
        explicacao: "Isso ajuda na leitura, mas não diz nada sobre a idade dos dados."
      - texto: "A regra de acesso por território."
        explicacao: "Ela decide quais linhas cada pessoa vê, e não de quando elas são."
      - texto: "A data do último pedido, visível na página."
        correta: true
        explicacao: "Quando a carga falha, o relatório continua abrindo com números antigos. A data na página é o que denuncia isso a quem lê."
---

A diretoria comercial do AdventureWorks recebia uma planilha por mês, montada à mão, e as reuniões começavam com a discussão de qual número estava certo. O pedido foi um relatório em que o número seja um só, tenha origem conhecida e responda a três perguntas: **quanto vendemos, com que margem e se estamos crescendo**.

O relatório ficou pronto. Esta aula percorre a solução, as escolhas e os tropeços.

## A solução em uma página

```text
SQL Server --gateway, 1x por dia--> Modelo semântico --> Relatório --> Aplicativo
(rede da empresa)                    (modo Importar)      2 páginas    (diretoria e gerentes)
```

O modelo é uma estrela, no grão "uma linha por item de pedido":

```text
              Calendario
                  |
  Produto ---- Vendas ---- Territorio
                  |
               Cliente
```

| Tabela | Linhas | De onde vem |
|---|---|---|
| `Vendas` | 121.317 | Itens de pedido, com data, cliente e território do cabeçalho |
| `Produto` | 504 | Produto, subcategoria e categoria, com junção à esquerda |
| `Territorio` | 10 | Territórios de venda |

As medidas principais:

```dax
Total vendas = SUM(Vendas[ValorVenda])
Total custo  = SUMX(Vendas, Vendas[Quantidade] * RELATED(Produto[CustoPadrao]))
Margem       = [Total vendas] - [Total custo]
Margem %     = DIVIDE([Margem], [Total vendas])
Pedidos      = DISTINCTCOUNT(Vendas[PedidoID])
```

E o que elas mostram, por categoria:

| Categoria | Total vendas | Margem % | Pedidos | % do total |
|---|---|---|---|---|
| Bikes | 94.651.172,70 | 8,39% | 18.368 | 86,17% |
| Components | 11.802.593,29 | 4,15% | 2.650 | 10,74% |
| Clothing | 2.120.542,52 | 14,57% | 9.877 | 1,93% |
| Accessories | 1.272.072,88 | 50,03% | 19.524 | 1,16% |
| **Total** | **109.846.381,40** | **8,53%** | **31.465** | **100%** |

Duas leituras que vêm das aulas de medidas: os pedidos por categoria somam 50.419, mais que os 31.465 do total, porque um pedido pode ter itens de várias categorias. E a margem do total fica perto da de bicicletas, que dominam a receita. A diferença de um centavo entre a soma das vendas e o total vem do arredondamento.

A página **Executivo** segue a ordem das perguntas: cartões de vendas e margem no topo, linhas com a evolução mensal no meio, barras por categoria e por território embaixo. A página **Detalhe** tem uma matriz por categoria, subcategoria e produto. As duas mostram a data do último pedido.

## As decisões e o que foi descartado

| Decisão | Alternativa descartada | Motivo |
|---|---|---|
| Estrela, com `Vendas` no centro | Uma tabela única com tudo | A tabela única inflava os totais e escondia os produtos que não venderam |
| Importar, uma vez por dia | DirectQuery | A decisão é mensal. Rapidez para abrir vale mais que o dado do último minuto |
| `Produto` com junção à esquerda | Junção interna | 209 produtos não têm subcategoria e sumiriam do cadastro |
| Data do pedido como relação ativa | Data de envio | A diretoria pensa em quando a venda foi feita. A de envio ficou inativa, para uma medida à parte |
| Margem como medida | Coluna com a margem de cada item | A média de percentuais não é a margem da empresa |
| Aplicativo para quem lê | Dar acesso ao workspace | Quem lê não precisa editar, e a RLS só vale para leitores |
| RLS dinâmica, com tabela de acesso | Uma função por território | São dez territórios, e os gerentes mudam |

Uma concessão ficou registrada: a margem usa o **custo atual** do produto, e não o custo da época da venda. O banco tem o histórico, mas alguns itens não têm custo registrado para a data. O relatório declara isso no rodapé, porque um número sem definição volta a virar discussão.

## O que deu errado no caminho

**O faturamento de 2,6 bilhões.** A primeira versão somava `SubTotal`, uma coluna do pedido, em uma tabela no grão do item. O erro foi percebido porque alguém comparou o total com o banco **antes** de desenhar qualquer gráfico:

```sql
SELECT COUNT(DISTINCT SalesOrderID) AS Pedidos, SUM(LineTotal) AS TotalVendas
FROM Sales.SalesOrderDetail;
```

| Pedidos | TotalVendas |
|---|---|
| 31465 | 109846381.40 |

Desde então, a equipe confere o total e mais três recortes: uma categoria, um território e um mês. Um total certo pode esconder um relacionamento errado, porque o total não depende dele.

**A queda de 97%.** O cartão de crescimento abria assim:

| AnoMes | Total vendas | Crescimento |
|---|---|---|
| 2025-04 | 5.222.758,74 | 4,71% |
| 2025-05 | 1.908.059,49 | −63,47% |
| 2025-06 | 47.491,55 | −97,51% |

A conta está certa. A base de exemplo termina em 29/06/2025, e o volume dos dois últimos meses é muito menor que o dos outros. Em vez de mudar a fórmula, a equipe destacou o último mês confiável, abril, e deixou maio e junho sinalizados até que a carga fosse confirmada com quem cuida do banco.

**O gerente que via tudo.** A RLS funcionava nos testes. No primeiro dia, o gerente do Canadá viu os 109,8 milhões da empresa em vez dos 16,4 milhões da região dele. Alguém o tinha incluído no workspace como Colaborador, "para facilitar". A correção foi retirar a função e entregar o aplicativo. Nenhuma linha da regra mudou.

**A leitura de um minuto.** Uma pessoa de fora foi convidada a responder às três perguntas usando só a página. Ela travou em "Soma de ValorVenda por Categoria". O título virou "Vendas por categoria, em milhões", e as quatro cores viraram uma.

## Os conceitos do módulo dentro do caso

| Aula | Onde aparece |
|---|---|
| Desktop e service | O modelo é criado em um e distribuído pelo outro. Importar mostra a última carga |
| Power Query | Filtros e escolha de colunas no começo, para o banco fazer o trabalho |
| Modelo estrela | O grão do item, e por que o `SubTotal` não cabe nele |
| Relacionamentos | O filtro desce das dimensões. A data de envio fica inativa |
| Medidas | Somar antes de dividir. Totais recalculados, e não somados |
| `CALCULATE` | A participação de cada categoria, limpando só o filtro da categoria |
| Inteligência de tempo | O crescimento protegido contra meses incompletos |
| Visuais | Três perguntas, uma página, títulos que se leem |
| Publicação | Gateway, uma carga por dia, data dos dados à vista |
| RLS | Uma função, uma tabela de acesso, leitores sem edição |

Repare no que os quatro tropeços têm em comum: nenhum gerou mensagem de erro. O Power BI calculou, desenhou e publicou normalmente. Quem percebeu foi uma pessoa comparando com outra fonte, desconfiando de um número grande demais ou olhando o relatório com outra conta.

## O que levar daqui

- Confira o total e alguns recortes no banco antes de desenhar.
- Cada decisão tem uma alternativa descartada e um motivo. Sem isso, a mesma discussão volta em seis meses.
- Um número certo pode levar a uma conclusão errada, se o período ou o recorte não for o que parece.
- Declare as limitações na própria página.
- Acesso se testa com a conta de quem vai ler, e não com a de quem construiu.
