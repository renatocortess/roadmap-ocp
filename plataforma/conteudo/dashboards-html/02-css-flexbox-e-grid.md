---
titulo: "CSS: Flexbox e Grid"
resumo: Prever como o navegador distribui caixas na página e escolher entre Flexbox e Grid para cada parte do painel.
nivel: basico
tipo: aula
duracaoMin: 75
objetivos:
  - Calcular o tamanho de um elemento a partir de largura, borda e preenchimento
  - Escolher entre Flexbox e Grid para cada parte da página
  - Prever quantas colunas uma grade mostra em cada largura
  - Diagnosticar uma página que rola para o lado no celular
videos:
  - youtubeId: "0OWlr3D3wFA"
    titulo: "Aprenda CSS Flexbox Em 30 Minutos"
    canal: "Felipe Rocha • Full Stack Club"
    idioma: pt
    duracaoSeg: 1978
    descricao: "Percorre as propriedades do Flexbox com exemplos. Comece por ele se você nunca alinhou elementos com CSS."
  - youtubeId: "p8q2_VIk-2Y"
    titulo: "O que é Grid Layout? - @CursoemVideo HTML5 + CSS3"
    canal: "Curso em Vídeo"
    idioma: pt
    duracaoSeg: 851
    descricao: "Apresenta o Grid, compara com o Flexbox e usa um site de notícias conhecido para mostrar linhas e colunas."
  - youtubeId: "x-4z_u8LcGc"
    titulo: "CSS Grid Layout e Flexbox - Quando Utilizar"
    canal: "Origamid"
    idioma: pt
    duracaoSeg: 2348
    descricao: "Posiciona elementos com os dois recursos e discute a escolha. É de 2019 e continua válido. Assista por último, para consolidar."
referencias:
  - titulo: Conceitos básicos de Grid Layout
    url: https://developer.mozilla.org/pt-BR/docs/Web/CSS/Guides/Grid_layout/Basic_concepts
    descricao: Colunas, linhas, unidade fr, minmax e espaçamento.
    tipo: documentacao
  - titulo: Conceitos básicos de Flexbox
    url: https://developer.mozilla.org/pt-BR/docs/Web/CSS/Guides/Flexible_box_layout/Basic_concepts
    descricao: Os dois eixos, alinhamento e quebra de linha.
    tipo: documentacao
  - titulo: Flexbox Froggy
    url: https://flexboxfroggy.com/#pt-br
    descricao: Jogo em português em que cada propriedade do Flexbox leva os sapos até a vitória-régia. Sem cadastro, com resposta na hora.
    tipo: ferramenta
  - titulo: Grid Garden
    url: https://cssgridgarden.com/#pt-br
    descricao: A mesma ideia, em português, para o CSS Grid. Os primeiros níveis já treinam linhas, colunas e a unidade fr.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "O que faz `grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr))`?"
    opcoes:
      - texto: "Cria dez colunas iguais, e o que sobrar vai para a linha de baixo."
        explicacao: "O `10rem` é uma medida de largura, e não a quantidade de colunas."
      - texto: "Limita cada coluna a 10rem, deixando vazio o resto da linha."
        explicacao: "O segundo valor do `minmax` é o máximo. Veja o que `1fr` permite."
      - texto: "Divide a linha em partes iguais, com uma coluna para cada item, sem quebrar."
        explicacao: "Com muitos itens em uma tela estreita, as colunas ficariam menores que o mínimo pedido."
      - texto: "Coloca quantas colunas couberem, cada uma com 10rem ou mais, dividindo a sobra."
        correta: true
        explicacao: "Em uma tela larga cabem várias; no celular, uma. Não é preciso escrever regra para cada tamanho."
  - tipo: quiz
    enunciado: |
      Os cartões usam a grade da aula, com `minmax(10rem, 1fr)` e `gap: 1rem`. São três cartões em um espaço de 22rem. Como eles ficam?
    opcoes:
      - texto: "Os três na mesma linha, um pouco mais estreitos."
        explicacao: "Três colunas de 10rem com dois espaços de 1rem somam 32rem. Não cabem em 22, e a coluna não pode ficar menor que o mínimo."
      - texto: "Dois na primeira linha e um na segunda."
        correta: true
        explicacao: "Duas colunas de 10rem com um espaço de 1rem somam 21rem e cabem. A terceira não cabe, e o cartão desce."
      - texto: "Um embaixo do outro, em três linhas."
        explicacao: "Isso acontece quando não cabem nem duas colunas. Some duas colunas e um espaço, e compare com 22."
      - texto: "Os três na mesma linha, com uma barra de rolagem."
        explicacao: "A grade com `auto-fit` reduz o número de colunas em vez de passar da borda."
  - tipo: quiz
    enunciado: "Um rótulo e um campo de seleção devem ficar lado a lado, centralizados na vertical. O que é mais direto?"
    opcoes:
      - texto: "Flexbox, com `align-items: center`."
        correta: true
        explicacao: "São itens em uma única direção, e o alinhamento no outro eixo é uma linha de CSS."
      - texto: "Uma tabela de uma linha e duas colunas, sem borda."
        explicacao: "Tabela é para dados. O leitor de tela anunciaria uma tabela que não existe."
      - texto: "Margens ajustadas em pixels até parecerem alinhados."
        explicacao: "O alinhamento quebra assim que a fonte ou o texto muda."
      - texto: "`position: absolute` nos dois, com coordenadas fixas."
        explicacao: "Os elementos saem do fluxo e passam a cobrir outros. Não acompanham o tamanho da tela."
  - tipo: quiz
    enunciado: |
      Sem `box-sizing: border-box`, qual é a largura total deste cartão na tela, da borda esquerda à borda direita?

      ```css
      .cartao {
        width: 200px;
        padding: 20px;
        border: 2px solid #d8dee6;
      }
      ```
    opcoes:
      - texto: "200px"
        explicacao: "Essa seria a largura com `border-box`. No padrão do CSS, `width` mede só uma das partes da caixa."
      - texto: "222px"
        explicacao: "Você somou o preenchimento e a borda de um lado só."
      - texto: "244px"
        correta: true
        explicacao: "No padrão, `width` é só o conteúdo. Somam-se 20 de preenchimento e 2 de borda de cada lado: 200 + 40 + 4."
      - texto: "240px"
        explicacao: "Faltou uma das partes que ficam em volta do conteúdo."
  - tipo: quiz
    enunciado: "No celular, a página inteira rola para o lado, e o cabeçalho sai da tela. A causa é uma tabela de cinco colunas. Qual é a correção?"
    opcoes:
      - texto: "Dar à tabela uma largura fixa de 360px."
        explicacao: "O conteúdo não caberia nas colunas, e cada celular tem uma largura."
      - texto: "Esconder o que passa da tela com `overflow: hidden` na página."
        explicacao: "A barra some, e as colunas da direita ficam inacessíveis."
      - texto: "Pôr a tabela em uma `div` com `overflow-x: auto`."
        correta: true
        explicacao: "A rolagem passa a ser só da tabela, e só quando ela não cabe. O resto da página fica parado."
      - texto: "Trocar a tabela por Flexbox, que se ajusta sozinho."
        explicacao: "O conteúdo continuaria largo, e os dados perderiam a estrutura de linhas e colunas."
  - tipo: quiz
    enunciado: |
      Os três cartões continuam empilhados, um por linha, em uma tela larga. O HTML e o CSS são estes:

      ```html
      <dl class="numeros">
        <div class="cartao">…</div>
        <div class="cartao">…</div>
        <div class="cartao">…</div>
      </dl>
      ```

      ```css
      .cartao {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
      }
      ```
    opcoes:
      - texto: "A grade está nos cartões, e deveria estar em `.numeros`."
        correta: true
        explicacao: "Grid e Flexbox organizam os filhos diretos do elemento em que são ligados. Aqui cada cartão está dividindo o próprio conteúdo em três colunas."
      - texto: "O Grid não funciona dentro de uma lista `dl`."
        explicacao: "Ele funciona em qualquer elemento. O tipo do elemento não interfere."
      - texto: "Falta o `gap`, sem o qual as colunas não se separam."
        explicacao: "Sem `gap`, as colunas ficam coladas, mas continuam lado a lado."
      - texto: "O `1fr` deixa cada cartão com a largura da tela inteira."
        explicacao: "`1fr` é uma parte do espaço livre. Três delas dividem a linha em três."
---

O painel tem uma boa estrutura e nenhuma aparência. A tentação é acertar cada bloco com medidas fixas até ficar bom em um monitor. Aí alguém abre no celular. Dois recursos do CSS evitam esse retrabalho: **Flexbox** e **Grid** distribuem o espaço por regras, e não por medidas.

## Uma regra de CSS e a caixa

Uma regra tem um seletor, que diz a quem ela se aplica, e propriedades:

```css
h1 { line-height: 1.2; }            /* pelo elemento */
.numeros { margin: 0; }             /* pela classe */
#total { font-weight: 700; }        /* pelo id */
```

Para o navegador, cada elemento é uma caixa. De dentro para fora: conteúdo, `padding` (espaço interno), `border` (borda) e `margin` (espaço externo).

A surpresa é o que `width` mede. No padrão do CSS, só o conteúdo. Veja um cartão com `width: 200px`, `padding: 20px` e `border: 2px`:

| | Conta | Largura na tela |
|---|---|---|
| Padrão | 200 + 20 + 20 + 2 + 2 | 244px |
| Com `box-sizing: border-box` | borda e espaço interno já incluídos | 200px |

Dois cartões de "metade da tela" não cabem lado a lado no primeiro caso. Por isso quase todo arquivo de estilos começa com `* { box-sizing: border-box; }`.

## Flexbox ou Grid?

| | Flexbox | Grid |
|---|---|---|
| Pensa em | Uma direção: linha ou coluna | Linhas e colunas ao mesmo tempo |
| Quem manda | O tamanho dos itens | A grade que você desenhou |
| Bom para | Menu, rótulo com campo, botões | Cartões, seções, página |

Os dois funcionam do mesmo jeito: o recurso é ligado no elemento **pai**, e os filhos diretos se organizam. Ligar no filho é o engano mais comum. O cartão com `display: grid` arruma o que está dentro dele, e os cartões continuam empilhados.

Um exemplo de Flexbox, o rótulo ao lado do campo:

```css
.filtros { display: flex; align-items: center; gap: 0.5rem; }
```

```text
sem a regra                 com a regra
Status                      Status  [Todas ▾]
[Todas ▾]
```

O `align-items: center` centraliza no eixo que cruza a linha, a vertical. O `gap` cria espaço só entre os itens.

## A grade que se ajusta sozinha

Os cartões do resumo usam uma linha de CSS que substitui várias regras:

```css
.numeros {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  gap: 1rem;
}
```

Lendo de dentro para fora:

- `1fr` é uma parte do espaço livre;
- `minmax(10rem, 1fr)` dá a cada coluna no mínimo 10rem, e no máximo uma parte igual da sobra;
- `auto-fit` coloca quantas colunas couberem.

Para saber quantas cabem, a conta é: colunas de 10rem mais os espaços entre elas. Com três cartões:

| Espaço disponível | Cabem | Resultado |
|---|---|---|
| 50rem | 3 colunas (10 + 1 + 10 + 1 + 10 = 32) | Três lado a lado, cada um com 16rem |
| 22rem | 2 colunas (10 + 1 + 10 = 21) | Dois em cima e um embaixo |
| 20rem | 1 coluna (duas precisariam de 21) | Um embaixo do outro |

```text
50rem                    22rem              20rem
[ 5 ] [ 2 ] [ 1 ]        [ 5 ] [ 2 ]        [ 5 ]
                         [ 1 ]              [ 2 ]
                                            [ 1 ]
```

A unidade `rem` é relativa ao tamanho da letra da página, normalmente 16 pixels. Se a pessoa aumenta a letra no navegador, os espaços acompanham.

Acrescentar um quarto cartão não exige mudar nada: a conta é refeita.

## A tabela que rola sozinha

Cinco colunas não cabem em um celular. Sem cuidado, a página inteira passa a rolar para o lado, e o cabeçalho some da tela. A solução é dar à tabela um contêiner que role no lugar da página:

```css
.rolagem { overflow-x: auto; }
main > section { min-width: 0; }
```

O `overflow-x: auto` cria uma barra só na tabela, e só quando ela não cabe. O `min-width: 0` completa a solução quando a seção está dentro de uma grade. Por padrão, um item de grade não encolhe abaixo do tamanho do conteúdo, e a tabela empurraria a página para fora.

## Cores com nome

```css
:root {
  --fundo: #f6f7f9;
  --cartao: #ffffff;
  --texto: #1f2937;
  --destaque: #1d4ed8;
}

.numeros > div { background: var(--cartao); }
```

Os nomes que começam com dois traços são **variáveis CSS**. Mudar `--destaque` uma vez muda em todos os lugares que a usam. Também evita que o painel acabe com cinco cinzas quase iguais.

## Quando duas regras disputam o mesmo elemento

Se duas regras definem a mesma propriedade, vence a mais **específica**: `id` ganha de classe, e classe ganha de elemento. Em caso de empate, vence a que foi escrita por último.

```css
.numeros > div { border-color: gray; }   /* uma classe e um elemento: vence */
.destaque { border-color: blue; }        /* só uma classe */
```

Em um cartão com a classe `destaque` dentro de `.numeros`, a borda fica cinza, mesmo com a segunda regra escrita depois. Escrever `.numeros > .destaque` deixa o seletor forte o bastante. O `!important` também venceria, e obrigaria a próxima pessoa a usar outro `!important`.

## Confusões comuns

**Altura fixa em cartão.** O texto cresce e vaza por baixo. O espaço interno vai no `padding`, e a altura fica por conta do conteúdo.

**Esconder o que sobra com `overflow: hidden`.** A barra de rolagem some, e o conteúdo também. No celular, as últimas colunas ficam inacessíveis.

**"O CSS não faz efeito."** Ou o arquivo não carregou, porque o nome no `href` está diferente, ou outra regra mais específica venceu. São causas diferentes, com correções diferentes.

**Uma regra para cada aparelho.** Há larguras demais para listar. Uma grade que se ajusta cobre inclusive as que ainda não existem.

## O que levar daqui

- `box-sizing: border-box` faz a largura incluir borda e espaço interno.
- Flexbox para uma direção, Grid para linhas e colunas. Os dois são ligados no pai.
- `repeat(auto-fit, minmax(…))` calcula quantas colunas cabem.
- Tabela larga vai em um contêiner com `overflow-x: auto`.
- Entre duas regras, vence a mais específica.
