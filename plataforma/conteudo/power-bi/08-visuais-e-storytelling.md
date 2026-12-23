---
titulo: "Visuais e storytelling: menos gráficos, mais clareza"
resumo: Escolher o visual pela pergunta, montar uma página que se lê sozinha e deixá-la acessível para mais pessoas.
nivel: intermediario
tipo: aula
duracaoMin: 95
objetivos:
  - Escolher o visual adequado a partir da pergunta de negócio
  - Organizar uma página do resumo para o detalhe
  - Escrever títulos que dizem o que o gráfico mostra
  - Aplicar texto alternativo, contraste e ordem de tabulação
videos:
  - youtubeId: "SGWgHlLEcWo"
    titulo: "Os MELHORES gráficos do Power BI (e quando usar cada um em seu DASHBOARD)"
    canal: "Disruptivos na Prática"
    idioma: pt
    duracaoSeg: 1130
    descricao: "Percorre os principais visuais do Power BI e diz quando cada um funciona. Gravado em 2025, com a tela próxima da atual."
referencias:
  - titulo: Visão geral das visualizações no Power BI
    url: https://learn.microsoft.com/pt-br/power-bi/visuals/power-bi-visualizations-overview
    descricao: Os visuais agrupados por finalidade, com link para o guia de cada um.
    tipo: documentacao
  - titulo: Criar relatórios do Power BI para acessibilidade
    url: https://learn.microsoft.com/pt-br/power-bi/create-reports/desktop-accessibility-creating-reports
    descricao: Texto alternativo, contraste, ordem de tabulação e uma lista de verificação completa.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O gerente quer comparar as vendas de **dez territórios**, cujos nomes são longos, em um único período. Qual visual usar?"
    opcoes:
      - texto: "Pizza, com uma fatia por território e o percentual ao lado de cada nome."
        explicacao: "Dez fatias são difíceis de comparar, ainda mais com tamanhos parecidos. A documentação sugere pizza para um número pequeno de categorias."
      - texto: "Linhas, ligando um território ao outro."
        explicacao: "A linha sugere continuidade entre os pontos. Não existe sequência entre Canadá e França."
      - texto: "Barras horizontais, da maior para a menor."
        correta: true
        explicacao: "O comprimento é fácil de comparar, o nome longo cabe ao lado da barra, e a ordenação mostra o ranking."
  - tipo: quiz
    enunciado: "Qual título ajuda mais quem abre a página pela primeira vez?"
    opcoes:
      - texto: "Soma de ValorVenda por AnoMes e Categoria"
        explicacao: "É o título automático, com nome de campo. Descreve a configuração, e não o assunto."
      - texto: "Vendas mensais por categoria, em milhões"
        correta: true
        explicacao: "Diz a medida, o recorte e a unidade, em linguagem de negócio. Continua verdadeiro depois da próxima atualização."
      - texto: "Bicicletas puxaram a alta de junho"
        explicacao: "Uma conclusão fixa fica errada assim que os dados ou os filtros mudam. Só use com texto dinâmico, vindo de uma medida."
      - texto: "Dashboard de performance comercial"
        explicacao: "Serve de nome para o relatório, mas não diz o que este gráfico mostra."
  - tipo: quiz
    enunciado: "Um gráfico usa verde para meta atingida e vermelho para meta não atingida, sem outra indicação. Qual é o problema principal?"
    opcoes:
      - texto: "Quem não distingue as duas cores perde a informação."
        correta: true
        explicacao: "Verde e vermelho estão na lista de combinações a evitar. Acrescente um ícone, um texto ou uma posição que diga o mesmo."
      - texto: "O Power BI não permite usar cores diferentes em um mesmo gráfico sem uma legenda."
        explicacao: "Permite. O problema é de leitura, e não da ferramenta."
      - texto: "Verde e vermelho deixam o relatório mais lento."
        explicacao: "Cor não afeta o desempenho. O que pesa é a quantidade de visuais e a complexidade das medidas."
  - tipo: pratico
    enunciado: |
      Monte uma página com no máximo **seis** visuais que responda, nesta ordem: quanto vendemos e com que margem, como as vendas evoluíram, e quais categorias e territórios mais contribuíram.

      Está pronto quando uma pessoa que não participou conseguir responder às três perguntas em até um minuto, sem a sua ajuda, e todos os visuais tiverem título próprio e texto alternativo.
    solucao: |
      Uma solução possível:

      | Posição | Visual | Campos |
      |---|---|---|
      | Topo, esquerda | Cartão | `[Total vendas]` |
      | Topo, centro | Cartão | `[Margem %]` |
      | Topo, direita | Segmentação de ano | `Calendario[Ano]` |
      | Meio, largura inteira | Linhas | `Calendario[AnoMes]` e `[Total vendas]` |
      | Embaixo, esquerda | Barras | `Produto[Categoria]` e `[Total vendas]` |
      | Embaixo, direita | Barras | `Territorio[Territorio]` e `[Total vendas]` |

      O texto alternativo do gráfico de linhas pode ser: "Vendas mensais do período selecionado, com filtro de ano." Ele descreve o que o visual mostra, sem citar um valor que mudará na próxima atualização.

      No teste com a pessoa, fique em silêncio e anote onde ela hesitou. Esse ponto é o que precisa mudar. Se ela perguntar "o que é margem aqui?", falta uma explicação na página.
---

O relatório está pronto: catorze gráficos, oito cores, três medidores. Você apresenta, e a primeira pergunta é "tá, mas estamos bem ou mal?". Quando a página não responde sozinha, mais gráficos não ajudam. Este é o momento de tirar coisas.

## Comece pela pergunta, e não pelo gráfico

Antes de arrastar um campo, escreva a pergunta que a pessoa faria em voz alta. Ela aponta o visual:

| Pergunta | Visual |
|---|---|
| Quanto é? | Cartão |
| Como mudou ao longo do tempo? | Linhas |
| Quem é maior? | Barras ordenadas |
| Como se divide, com poucas partes? | Rosca ou barras |
| O que fez o total subir ou descer? | Cascata |
| Dois números andam juntos? | Dispersão |
| Qual é o valor exato? | Tabela ou matriz |

Pizza e rosca só funcionam com poucas categorias e diferenças grandes. Em dúvida entre rosca e barras, use barras: o olho compara comprimentos muito melhor do que ângulos.

Se você não consegue dizer que pergunta um visual responde, ele sai da página.

## Do resumo para o detalhe

As pessoas leem do canto superior esquerdo para baixo. Aproveite:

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

Um número sozinho não diz se está bom. Coloque uma referência perto dele: o mês anterior, o mesmo mês do ano passado ou a meta. É para isso que servem as medidas da aula 7.

## Um exemplo, do automático ao legível

Crie um gráfico de colunas com `Produto[Categoria]` e `[Total vendas]`. O que sai pronto dá para melhorar em cinco passos:

1. **Troque por barras** e ordene da maior para a menor, nas reticências do visual, em **Classificar eixo**.
2. **Reescreva o título** em **Formatar > Geral > Título**: "Vendas por categoria, em milhões".
3. **Ligue os rótulos de dados** e desligue o eixo de valores e as linhas de grade. Com o número na barra, o eixo só repete a informação.
4. **Use uma cor só.** Quatro cores para quatro categorias não acrescentam nada, porque o nome já está ao lado. Guarde a cor para destacar algo.
5. **Preencha o texto alternativo** em **Formatar > Geral > Texto Alt**.

Compare o antes e o depois. Nenhum dado mudou, e a leitura ficou bem mais rápida.

## Storytelling é dizer o que importa

**Storytelling** com dados não é enfeitar. É conduzir a leitura: qual é a situação, o que mudou e o que merece atenção. No Power BI, isso aparece em escolhas pequenas:

- uma frase curta no topo dizendo o que a página responde;
- uma cor de destaque para o que precisa ser visto, e cinza para o resto;
- a mesma cor para a mesma coisa em todas as páginas;
- a data dos dados e a definição das medidas em um rodapé discreto.

Cuidado com conclusões escritas à mão. "Junho foi recorde" fica errado quando alguém troca o ano. Ou o texto vem de uma medida, ou o título descreve o conteúdo e deixa a conclusão para quem apresenta.

## Acessível desde o começo

Relatório acessível é relatório que mais gente consegue usar, inclusive quem está com o projetor ruim. Faça isto em toda página:

- **Texto alternativo** em cada visual que traz informação, com até 250 caracteres. O leitor de tela já anuncia o título e o tipo, então descreva o conteúdo.
- **Contraste** de pelo menos 4,5:1 entre o texto e o fundo. Cinza-claro sobre branco reprova.
- **Cor nunca sozinha.** Acrescente ícone, rótulo ou marcador diferente por série. Verde com vermelho é a combinação mais arriscada.
- **Ordem de tabulação** na sequência de leitura: **Exibir > Seleção > Ordem de tabulação**. Tire as formas decorativas da lista.
- **Nada essencial só na dica de ferramenta.** Quem não usa mouse tem dificuldade para chegar nela.

## Erros comuns

**Começar o eixo de barras em um valor alto.** A diferença entre 98 e 100 parece enorme. Em barras, o eixo começa em zero.

**Dois eixos com escalas diferentes.** É possível fazer quaisquer duas linhas parecerem relacionadas. Prefira dois gráficos, um embaixo do outro.

**Casas decimais demais.** `109.846.381,40` em um cartão executivo é ruído. Use `109,8 mi` e deixe o valor exato para a página de detalhe.

**Filtro escondido.** Um filtro no painel lateral muda os números, e ninguém percebe. Mostre na página o que está aplicado.

**Página cheia e lenta.** Cada visual envia pelo menos uma consulta ao modelo. Menos visuais também significa abrir mais rápido.

## O que levar daqui

- Cada visual responde a uma pergunta. Sem pergunta, sem visual.
- Resumo no topo, evolução no meio, explicação embaixo, detalhe em outra página.
- Título em linguagem de negócio, com medida, recorte e unidade.
- Uma cor de destaque vale mais que oito cores.
- Texto alternativo, contraste e ordem de tabulação fazem parte do pronto.
