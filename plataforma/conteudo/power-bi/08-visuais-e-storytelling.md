---
titulo: "Visuais e storytelling: menos gráficos, mais clareza"
resumo: Escolher o visual pela pergunta, reconhecer uma página que se lê sozinha e saber o que a torna acessível para mais pessoas.
nivel: intermediario
tipo: aula
duracaoMin: 55
objetivos:
  - Escolher o visual adequado a partir da pergunta de negócio
  - Avaliar se uma página vai do resumo para o detalhe
  - Diferenciar um título que informa de um título automático ou frágil
  - Reconhecer problemas de contraste, cor e leitura que excluem pessoas
videos:
  - youtubeId: "SGWgHlLEcWo"
    titulo: "Os MELHORES gráficos do Power BI (e quando usar cada um em seu DASHBOARD)"
    canal: "Disruptivos na Prática"
    idioma: pt
    duracaoSeg: 1130
    descricao: "Percorre os principais visuais do Power BI e diz quando cada um funciona. Gravado em 2025, com a tela próxima da atual. Antes de cada explicação, tente dizer que pergunta aquele gráfico responde."
referencias:
  - titulo: Visão geral das visualizações no Power BI
    url: https://learn.microsoft.com/pt-br/power-bi/visuals/power-bi-visualizations-overview
    descricao: Os visuais agrupados por finalidade, com link para o guia de cada um.
    tipo: documentacao
  - titulo: Criar relatórios do Power BI para acessibilidade
    url: https://learn.microsoft.com/pt-br/power-bi/create-reports/desktop-accessibility-creating-reports
    descricao: Texto alternativo, contraste, ordem de tabulação e uma lista de verificação completa.
    tipo: documentacao
  - titulo: Projetar relatórios do Power BI (Microsoft Learn)
    url: https://learn.microsoft.com/pt-br/training/modules/power-bi-effective-reports/
    descricao: Leitura em português sobre layout, escolha de visuais e filtros, com um estudo de caso e o "Teste seus conhecimentos". Pule a unidade de exercício, que pede o Desktop.
    tipo: ferramenta
  - titulo: Verificador de contraste da WebAIM
    url: https://webaim.org/resources/contrastchecker/
    descricao: Informe a cor do texto e a do fundo e veja a proporção na hora. Em inglês e sem cadastro. Compare cinza-claro e cinza-escuro sobre branco para sentir o limite de 4,5:1.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "O gerente quer comparar as vendas de **dez territórios**, de nomes longos, em um único período. Qual visual usar?"
    opcoes:
      - texto: "Pizza, com uma fatia por território e o percentual ao lado."
        explicacao: "Dez fatias são difíceis de comparar, ainda mais com tamanhos parecidos. Pizza funciona com poucas partes."
      - texto: "Linhas, ligando um território ao outro."
        explicacao: "A linha sugere continuidade entre os pontos. Não existe sequência entre Curitiba e Recife."
      - texto: "Barras horizontais, da maior para a menor."
        correta: true
        explicacao: "O comprimento é fácil de comparar, o nome longo cabe ao lado da barra, e a ordenação mostra o ranking."
      - texto: "Dez cartões, um para cada território."
        explicacao: "Cartão responde \"quanto é?\". Com dez números soltos, a comparação fica por conta de quem lê."
  - tipo: quiz
    enunciado: "O relatório permite filtrar por ano. Qual título serve para o gráfico de linhas?"
    opcoes:
      - texto: "Soma de ValorVenda por AnoMes e Categoria"
        explicacao: "É o título automático, com nome de campo. Descreve a configuração, e não o assunto."
      - texto: "Vendas mensais por categoria, em milhares de reais"
        correta: true
        explicacao: "Diz a medida, o recorte e a unidade, em linguagem de negócio. Continua verdadeiro com qualquer ano escolhido."
      - texto: "Bicicletas puxaram a alta de fevereiro"
        explicacao: "A frase vale para um ano e fica errada assim que alguém troca o filtro."
      - texto: "Desempenho comercial"
        explicacao: "Serve de nome para o relatório, mas não diz o que este gráfico mostra."
  - tipo: quiz
    enunciado: "Um gráfico usa verde para meta atingida e vermelho para meta não atingida, sem outra indicação. Qual é o problema principal?"
    opcoes:
      - texto: "Quem não distingue as duas cores perde a informação."
        correta: true
        explicacao: "A cor está sozinha com a mensagem. Um ícone, um texto ou uma posição que diga o mesmo resolve."
      - texto: "Duas cores no mesmo gráfico exigem uma legenda."
        explicacao: "Uma legenda explicaria as cores, mas quem não as distingue continuaria sem saber qual é qual."
      - texto: "Verde e vermelho têm pouco contraste com o fundo branco."
        explicacao: "Isso depende do tom escolhido. O problema existe mesmo com tons bem escuros."
  - tipo: quiz
    enunciado: "Em um gráfico de barras, o eixo começa em 95. A loja A vendeu 98 e a loja B, 100. O que quem lê tende a concluir?"
    opcoes:
      - texto: "Que a diferença entre as lojas é pequena, de 2%."
        explicacao: "Essa é a verdade dos números. O desenho, com o eixo cortado, sugere outra coisa."
      - texto: "Que a loja B vendeu muito mais do que a A."
        correta: true
        explicacao: "A barra de A fica com 3 de altura, e a de B, com 5. O olho compara comprimentos, e por isso o eixo de barras começa em zero."
      - texto: "Que falta uma terceira loja no gráfico."
        explicacao: "Nada no desenho sugere isso. Compare a altura das duas barras acima de 95."
  - tipo: quiz
    enunciado: "A primeira página de um relatório executivo abre com uma tabela de 200 linhas, e os indicadores ficam no rodapé. Qual mudança ajuda mais?"
    opcoes:
      - texto: "Acrescentar um gráfico para cada coluna da tabela."
        explicacao: "Isso enche ainda mais a página. O problema é a ordem em que as informações aparecem."
      - texto: "Trocar a tabela por uma pizza com as 200 linhas."
        explicacao: "O visual pioraria, e o indicador continuaria no rodapé."
      - texto: "Aplicar uma cor diferente a cada linha."
        explicacao: "Duzentas cores não criam uma ordem de leitura."
      - texto: "Levar os indicadores ao topo e a tabela a uma página de detalhe."
        correta: true
        explicacao: "Quem tem dez segundos lê o topo. O detalhe fica disponível para quem precisa investigar."
  - tipo: quiz
    enunciado: "Qual texto alternativo é melhor para o gráfico \"Vendas mensais\", em um relatório que é atualizado toda semana?"
    opcoes:
      - texto: "\"Vendas por mês no período filtrado, para comparar a evolução ao longo do ano.\""
        correta: true
        explicacao: "Descreve o conteúdo e a finalidade, sem um valor que mudará na próxima carga."
      - texto: "\"Gráfico de linhas intitulado Vendas mensais.\""
        explicacao: "O leitor de tela já anuncia o tipo e o título. Falta dizer o que o visual mostra."
      - texto: "\"Vendas de fevereiro: 1.800, com alta de 50% sobre janeiro.\""
        explicacao: "Os valores ficam errados na atualização seguinte, e ninguém lembra de corrigir esse texto."
---

O relatório tem catorze gráficos, oito cores e três medidores. Na apresentação, a primeira pergunta é "tá, mas estamos bem ou mal?". Quando a página não responde sozinha, mais gráficos não ajudam. O trabalho passa a ser tirar coisas.

## Comece pela pergunta, e não pelo gráfico

Um visual existe para responder a uma pergunta que alguém faria em voz alta. Ela aponta o formato:

| Pergunta | Visual |
|---|---|
| Quanto é? | Cartão |
| Como mudou ao longo do tempo? | Linhas |
| Quem é maior? | Barras ordenadas |
| Como se divide, com poucas partes? | Rosca ou barras |
| O que fez o total subir ou descer? | Cascata |
| Dois números andam juntos? | Dispersão |
| Qual é o valor exato? | Tabela ou matriz |

Pizza e rosca só funcionam com poucas categorias e diferenças grandes. Em dúvida entre rosca e barras, barras: o olho compara comprimentos muito melhor do que ângulos.

O teste para cada visual da página é dizer que pergunta ele responde. Se não dá para dizer, ele sai.

## Do resumo para o detalhe

As pessoas leem do canto superior esquerdo para baixo. Uma página bem montada aproveita isso:

```text
+-----------------------------------------------+
| Vendas      Margem %      Pedidos      [Ano]  |   quanto
+-----------------------------------------------+
|  Vendas mensais (linhas)                      |   como evoluiu
+----------------------+------------------------+
|  Por categoria       |  Por território        |   quem explica
+----------------------+------------------------+
```

Quem tem dez segundos lê o topo. Quem tem um minuto desce. Quem precisa investigar vai para uma segunda página, de detalhe, com tabela e mais filtros.

Um número sozinho não diz se está bom. Ele precisa de uma referência por perto: o mês anterior, o mesmo mês do ano passado ou a meta. "Vendas: 1.800" informa. "Vendas: 1.800, 50% acima de janeiro" responde.

## O mesmo gráfico, antes e depois

Compare duas versões do gráfico de vendas por categoria, com os mesmos dados:

| Elemento | Antes | Depois | Por quê |
|---|---|---|---|
| Tipo | Colunas, na ordem do cadastro | Barras, da maior para a menor | O ranking aparece sem esforço |
| Título | "Soma de ValorVenda por Categoria" | "Vendas por categoria, em reais" | Diz medida, recorte e unidade |
| Valores | Eixo com linhas de grade | Rótulo em cada barra, sem eixo | O número não precisa ser estimado |
| Cor | Uma por categoria | Uma só | O nome já identifica a barra |

```text
Vendas por categoria, em reais

Bicicletas  ████████████████████████████████████  3.600
Acessórios  ███  300
Roupas      █  100
```

Nenhum dado mudou. O que saiu foi o trabalho de decifrar.

## Storytelling é dizer o que importa

**Storytelling** com dados não é enfeitar. É conduzir a leitura: qual é a situação, o que mudou e o que merece atenção. Em um relatório, isso aparece em escolhas pequenas:

- uma frase curta no topo, dizendo o que a página responde;
- uma cor de destaque para o que precisa ser visto, e cinza para o resto;
- a mesma cor para a mesma coisa em todas as páginas;
- a data dos dados e a definição das medidas em um rodapé discreto.

Cuidado com conclusões escritas à mão. "Fevereiro foi recorde" fica errado quando alguém troca o ano no filtro. Há duas saídas: o texto vem de uma medida, que se recalcula, ou o título descreve o conteúdo e deixa a conclusão para quem apresenta.

## Acessível desde o começo

Relatório acessível é relatório que mais gente consegue usar, inclusive quem está diante de um projetor ruim. O que se confere em toda página:

- **Texto alternativo** em cada visual que traz informação. O leitor de tela já anuncia o título e o tipo, então o texto descreve o conteúdo, sem números que mudam a cada carga.
- **Contraste** de pelo menos 4,5:1 entre o texto e o fundo. Cinza-claro sobre branco reprova.
- **Cor nunca sozinha.** Verde com vermelho é a combinação mais arriscada, porque muita gente não distingue as duas. Um ícone ou um rótulo diz a mesma coisa sem depender dela.
- **Ordem de tabulação** igual à ordem de leitura, para quem navega pelo teclado.
- **Nada essencial só na dica que aparece ao passar o mouse.** Quem não usa mouse tem dificuldade para chegar nela.

## Confusões comuns

**Eixo de barras que não começa em zero.** Com o eixo a partir de 95, uma barra de 98 tem 3 de altura e uma de 100 tem 5. Uma diferença de 2% parece enorme.

**Dois eixos com escalas diferentes no mesmo gráfico.** Escolhendo as escalas, é possível fazer quaisquer duas linhas parecerem relacionadas. Dois gráficos, um embaixo do outro, são mais honestos.

**Casas decimais demais.** `109.846.381,40` em um cartão executivo é ruído. `109,8 mi` basta, e o valor exato fica na página de detalhe.

**Filtro escondido.** Um filtro no painel lateral muda os números, e ninguém percebe. A página precisa mostrar o que está aplicado.

**"Quanto mais gráficos, mais completo."** Cada visual envia pelo menos uma consulta ao modelo. Uma página cheia é mais difícil de ler e também mais lenta para abrir.

## O que levar daqui

- Cada visual responde a uma pergunta. Sem pergunta, sem visual.
- Resumo no topo, evolução no meio, explicação embaixo, detalhe em outra página.
- Título em linguagem de negócio, com medida, recorte e unidade, que continue verdadeiro quando o filtro muda.
- Uma cor de destaque vale mais que oito cores, e a cor nunca carrega a mensagem sozinha.
