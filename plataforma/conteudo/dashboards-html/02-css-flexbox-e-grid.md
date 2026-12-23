---
titulo: "CSS: Flexbox e Grid"
resumo: Organizar o painel em cartões e seções que se ajustam sozinhos da tela larga ao celular.
nivel: basico
tipo: aula
duracaoMin: 90
objetivos:
  - Explicar como margem, borda e preenchimento formam o tamanho de um elemento
  - Escolher entre Flexbox e Grid para cada parte da página
  - Criar uma grade de cartões que muda o número de colunas sozinha
  - Evitar que uma tabela larga estoure a página no celular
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
exercicios:
  - tipo: quiz
    enunciado: "O que faz `grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr))`?"
    opcoes:
      - texto: "Cria sempre dez colunas iguais, e o que sobrar vai para a linha de baixo."
        explicacao: "O `10rem` é a largura mínima de cada coluna, e não a quantidade."
      - texto: "Coloca quantas colunas couberem, com no mínimo 10rem, dividindo a sobra por igual."
        correta: true
        explicacao: "Em uma tela larga cabem várias; no celular, uma. Você não precisa escrever regra para cada tamanho."
      - texto: "Limita cada coluna a 10rem, deixando um espaço vazio no final da linha."
        explicacao: "O máximo é `1fr`, uma parte do espaço livre. As colunas crescem até preencher a linha."
  - tipo: quiz
    enunciado: "Um rótulo e um campo de seleção devem ficar lado a lado, centralizados na vertical. O que é mais direto?"
    opcoes:
      - texto: "Flexbox, com `align-items: center`."
        correta: true
        explicacao: "São itens em uma única direção, e o alinhamento no outro eixo é uma linha de CSS."
      - texto: "Uma tabela de uma linha e duas colunas, sem borda."
        explicacao: "Tabela é para dados. O leitor de tela anunciaria uma tabela que não existe."
      - texto: "Margens ajustadas em pixels até as duas partes parecerem alinhadas."
        explicacao: "Quebra assim que a fonte ou o texto muda."
      - texto: "`position: absolute` nos dois, com coordenadas fixas dentro da seção."
        explicacao: "Os elementos saem do fluxo e passam a cobrir outros. Não acompanham o tamanho da tela."
  - tipo: pratico
    enunciado: |
      Acrescente um quarto cartão ao resumo, `Em análise`, e destaque o cartão **Abertas** com uma faixa colorida na lateral esquerda.

      Está pronto quando, ao estreitar a janela aos poucos, os cartões passarem de uma linha para duas e depois para uma coluna, sem barra de rolagem horizontal na página.
    solucao: |
      No HTML, dê uma classe ao cartão de destaque e acrescente o novo:

      ```html
      <div class="destaque">
        <dt>Abertas</dt>
        <dd id="abertas">1</dd>
      </div>
      <div>
        <dt>Em análise</dt>
        <dd id="em-analise">1</dd>
      </div>
      ```

      No CSS:

      ```css
      .numeros > .destaque { border-left: 0.4rem solid var(--destaque); }
      ```

      Nenhuma regra da grade precisou mudar. O `auto-fit` refaz a conta com quatro cartões.

      Se o destaque não aparecer, veja no inspetor (F12) se a regra foi vencida por outra. O seletor precisa ser tão específico quanto `.numeros > div`, por isso o `.numeros >` na frente.
---

O painel tem uma boa estrutura e nenhuma aparência. A tentação é acertar cada bloco com medidas fixas até ficar bom no seu monitor. Aí alguém abre no celular. Dois recursos do CSS evitam esse retrabalho: **Flexbox** e **Grid** distribuem o espaço por regras, e não por medidas.

## Ligar o CSS e entender a caixa

Crie `estilos.css` na mesma pasta e ligue no `head` do `index.html`:

```html
<link rel="stylesheet" href="estilos.css" />
```

Uma regra tem um seletor e propriedades. `h1` seleciona pelo elemento, `.numeros` pela classe, `#total` pelo id.

Para o navegador, cada elemento é uma caixa. De dentro para fora: conteúdo, `padding` (espaço interno), `border` (borda) e `margin` (espaço externo). Por padrão, a largura que você define não inclui borda nem espaço interno, e a caixa sai maior do que o esperado. O `box-sizing: border-box` corrige isso, e por isso abre quase qualquer arquivo de estilos.

## Flexbox ou Grid?

| | Flexbox | Grid |
|---|---|---|
| Pensa em | Uma direção: linha ou coluna | Linhas e colunas ao mesmo tempo |
| Quem manda | O tamanho dos itens | A grade que você desenhou |
| Bom para | Menu, rótulo com campo, botões | Cartões, seções, página |

Os dois funcionam do mesmo jeito: você liga o recurso no elemento **pai**, e os filhos diretos se organizam.

## Os estilos do painel

```css
:root {
  --fundo: #f6f7f9;
  --cartao: #ffffff;
  --texto: #1f2937;
  --texto-suave: #4b5563;
  --borda: #d8dee6;
  --destaque: #1d4ed8;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: system-ui, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.5;
  color: var(--texto);
  background: var(--fundo);
}

header, main, footer {
  max-width: 70rem;
  margin: 0 auto;
  padding: 1rem;
}

h1, h2 { line-height: 1.2; margin: 0; }
h2 { font-size: 1.1rem; margin-bottom: 0.75rem; }

/* O main é uma grade de uma coluna, com espaço igual entre as seções. */
main { display: grid; gap: 1.5rem; }
main > section { min-width: 0; }

/* Quantas colunas couberem, cada uma com pelo menos 10rem. */
.numeros {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  gap: 1rem;
  margin: 0;
}

.numeros > div {
  background: var(--cartao);
  border: 1px solid var(--borda);
  border-radius: 8px;
  padding: 1rem;
}
.numeros dt { color: var(--texto-suave); }
.numeros dd { margin: 0; font-size: 2rem; font-weight: 700; }

/* Só a tabela rola para o lado quando não cabe. */
.rolagem { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; background: var(--cartao); }
caption { text-align: left; color: var(--texto-suave); padding-bottom: 0.5rem; }
th, td {
  text-align: left;
  padding: 0.5rem 0.75rem;
  border-bottom: 1px solid var(--borda);
  white-space: nowrap;
}
```

Salve e recarregue a página. Vamos às partes que fazem o trabalho.

## Cores com nome

Os nomes que começam com dois traços são **variáveis CSS**. Mudar `--destaque` uma vez muda em todos os lugares que a usam. Também evita que o painel acabe com cinco cinzas quase iguais.

## A grade que se ajusta sozinha

Leia `repeat(auto-fit, minmax(10rem, 1fr))` de dentro para fora:

- `1fr` é uma parte do espaço livre;
- `minmax(10rem, 1fr)` dá a cada coluna no mínimo 10rem, e no máximo uma parte igual da sobra;
- `auto-fit` coloca quantas colunas couberem.

A unidade `rem` é relativa ao tamanho da letra da página, normalmente 16 pixels. Se a pessoa aumentar a letra no navegador, os espaços acompanham.

O `gap` cria espaço só entre os itens. Com margens, você teria que tirar a sobra da última coluna.

## A tabela que rola sozinha

Cinco colunas não cabem em um celular. Sem cuidado, a página inteira passa a rolar para o lado, e o cabeçalho some. A `div` com a classe `rolagem` resolve: `overflow-x: auto` cria uma barra só na tabela, e só quando ela não cabe.

O `min-width: 0` nas seções completa a solução. Por padrão, um item de grade não encolhe abaixo do tamanho do conteúdo, e a tabela empurraria a página para fora.

## Testar no celular sem celular

Aperte F12 e clique no ícone de celular e tablet, ou use `Ctrl+Shift+M`. Escolha 360 pixels de largura. Confira se nada passa da borda e se o texto é legível sem zoom.

## Erros comuns

**O CSS não faz efeito.** Veja na aba Rede se o arquivo deu 404. O nome no `href` precisa ser igual ao do arquivo, inclusive maiúsculas.

**`display: grid` no elemento errado.** Ele vai no pai. Colocado no cartão, organiza o que está dentro do cartão.

**Altura fixa em cartão.** O texto cresce e vaza. Use `padding` e deixe a altura por conta do conteúdo.

**`!important` para vencer uma regra.** Resolve hoje e atrapalha amanhã. Abra o inspetor, ache a regra que está vencendo e ajuste o seletor.

## O que levar daqui

- `box-sizing: border-box` faz a largura significar o que você espera.
- Flexbox para uma direção, Grid para linhas e colunas.
- `repeat(auto-fit, minmax(…))` adapta os cartões sem regras por tamanho de tela.
- Tabela larga vai em um contêiner com `overflow-x: auto`.
- Teste em 360 pixels desde o começo.
