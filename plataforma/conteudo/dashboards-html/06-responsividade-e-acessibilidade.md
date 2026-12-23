---
titulo: Responsividade e acessibilidade
resumo: Deixar o painel legível em qualquer tela e utilizável por teclado e por leitor de tela, inclusive os gráficos.
nivel: intermediario
tipo: aula
duracaoMin: 90
objetivos:
  - Conferir e corrigir o contraste entre texto e fundo
  - Usar o painel inteiro só com o teclado
  - Oferecer uma alternativa em texto para cada gráfico
  - Ajustar o layout com media queries, a partir da tela pequena
videos:
  - youtubeId: "qawlf-3tatc"
    titulo: "RESPONSIVIDADE COM CSS PELO MÉTODO MOBILE FIRST - CURSO CSS - AULA 12"
    canal: "Tempos Esquisitos"
    idioma: pt
    duracaoSeg: 524
    descricao: "Cria um layout adaptável começando pelo celular, a mesma ordem usada nesta aula."
  - youtubeId: "9zQY08vSqgs"
    titulo: "Acessibilidade na Web: Muito Além do Código - Reinaldo Ferraz"
    canal: "Hand Talk"
    idioma: pt
    duracaoSeg: 1146
    descricao: "Palestra sobre acessibilidade digital no Brasil, para além da parte técnica. Ajuda a entender para quem é este trabalho."
referencias:
  - titulo: "HTML: boa base para a acessibilidade"
    url: https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/Accessibility/HTML
    descricao: Como os elementos certos resolvem teclado, rótulos e leitura.
    tipo: documentacao
  - titulo: Contraste de cores
    url: https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable/Color_contrast
    descricao: Os valores mínimos da norma WCAG e como medir. Em inglês.
    tipo: documentacao
  - titulo: Acessibilidade no Chart.js
    url: https://www.chartjs.org/docs/latest/general/accessibility.html
    descricao: O que falta ao canvas e como dar um nome acessível a ele. Em inglês.
    tipo: documentacao
  - titulo: Verificador de contraste
    url: https://webaim.org/resources/contrastchecker/
    descricao: Informe duas cores e veja a proporção entre elas. Em inglês.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Um texto cinza `#9ca3af` sobre fundo branco tem contraste de 2,54 para 1. O que fazer?"
    opcoes:
      - texto: "Manter, porque cinza claro é o padrão para textos secundários."
        explicacao: "Texto secundário também precisa ser lido. A proporção mínima para texto comum é 4,5 para 1."
      - texto: "Escurecer o cinza até chegar a pelo menos 4,5 para 1."
        correta: true
        explicacao: "O `#4b5563`, usado no painel, chega a 7,56 sobre o branco e continua parecendo secundário."
      - texto: "Manter a cor e deixar o texto em itálico para compensar."
        explicacao: "O itálico não muda o contraste e ainda dificulta a leitura para muita gente."
  - tipo: quiz
    enunciado: "Por que `outline: none` no foco dos botões é um problema?"
    opcoes:
      - texto: "Porque quem navega por teclado deixa de saber onde está na página."
        correta: true
        explicacao: "O contorno é o cursor de quem usa Tab. Você pode mudar a aparência com `:focus-visible`, mas não removê-lo."
      - texto: "Porque o botão deixa de funcionar com Enter e espaço."
        explicacao: "O botão continua funcionando. O que some é a indicação visual."
      - texto: "Porque o navegador ignora essa regra e gasta mais tempo para desenhar."
        explicacao: "A regra funciona, e é por isso que ela atrapalha."
      - texto: "Porque o leitor de tela para de anunciar o texto do botão."
        explicacao: "O anúncio vem do HTML, e não do contorno."
  - tipo: quiz
    enunciado: "Qual destes é o melhor `aria-label` para o gráfico de áreas?"
    opcoes:
      - texto: "\"Gráfico\""
        explicacao: "Diz o tipo do elemento e nada do conteúdo."
      - texto: "\"Gráfico de barras horizontais azuis com três barras e eixo de zero a três\""
        explicacao: "Descreve o desenho. Quem não vê a tela precisa da informação, e não da cor das barras."
      - texto: "\"Solicitações por área. Financeiro: 3, Operações: 3, TI: 2.\""
        correta: true
        explicacao: "Traz o assunto e os valores, os mesmos que uma pessoa tira ao olhar o gráfico."
  - tipo: pratico
    enunciado: |
      Faça uma auditoria do painel e corrija o que encontrar:

      1. Abra o F12, vá à aba **Lighthouse**, marque Acessibilidade e gere o relatório.
      2. Sem usar o mouse, mude o filtro e role a tabela para o lado em uma janela de 360 pixels.
      3. Aumente o zoom do navegador para 200%.

      Anote cada problema, a correção e quem era afetado por ele.
    solucao: |
      Com os ajustes desta aula, o esperado é:

      | Teste | Resultado |
      |---|---|
      | Lighthouse | Sem itens reprovados na acessibilidade |
      | Filtro | Tab chega ao campo, e as setas mudam a opção |
      | Tabela | Tab para na tabela, e as setas laterais a rolam |
      | Zoom de 200% | Os cartões viram uma coluna, sem corte |

      Se a tabela não recebe foco, falta o `tabindex="0"` na `div` com a classe `rolagem`.

      Nota alta na ferramenta não quer dizer painel acessível. Ela acha contraste ruim e rótulo ausente, mas não sabe se a mensagem faz sentido. Por isso os testes 2 e 3 são manuais.
---

O painel funciona no seu monitor, com o seu mouse e a sua visão. Alguém vai abri-lo no celular, no sol. Outra pessoa usa só o teclado, ou ouve a página por um leitor de tela. **Acessibilidade** é fazer com que todas consigam a mesma informação. A maior parte já veio pronta com o HTML semântico; esta aula fecha o que falta.

## Contraste

**Contraste** é a diferença de luminosidade entre o texto e o fundo, escrita como proporção. A norma internacional **WCAG** pede, no nível AA, pelo menos 4,5 para 1 em texto comum e 3 para 1 em texto grande.

| Cor no fundo branco | Proporção | Serve para texto? |
|---|---|---|
| `#9ca3af`, cinza claro | 2,54 | Não |
| `#4b5563`, cinza do painel | 7,56 | Sim |
| `#1d4ed8`, azul do painel | 6,70 | Sim |
| `#b45309`, laranja da rosca | 5,02 | Sim |

No Chrome, o seletor de cores do inspetor mostra a proporção do elemento.

Cor também não pode ser a única pista. No painel, o status aparece escrito na tabela, e a rosca tem legenda.

## Teclado

Percorra a página com Tab. Tudo o que se aciona precisa receber foco, em uma ordem que faça sentido, e o foco precisa ser visível. Acrescente ao `estilos.css`:

```css
:focus-visible { outline: 3px solid var(--destaque); outline-offset: 2px; }

.pular { position: absolute; left: -999rem; }
.pular:focus { left: 1rem; top: 1rem; padding: 0.5rem; background: var(--cartao); }

/* Alvos de toque com folga no celular. */
select, button { min-height: 2.75rem; }

/* A partir de 48rem há espaço para respirar. */
@media (min-width: 48rem) {
  header, main, footer { padding: 1.5rem 2rem; }
  .numeros dd { font-size: 2.5rem; }
}
```

O `:focus-visible` mostra o contorno para quem navega por teclado, sem marcar cada clique do mouse.

A regra `.pular` é para um **link de atalho**, que só aparece quando recebe foco. Ele poupa quem usa teclado de passar pelo cabeçalho sempre. Logo depois de abrir o `body`:

```html
<a class="pular" href="#conteudo-principal">Pular para o conteúdo</a>
```

E no `main`, o destino. O `tabindex="-1"` deixa o elemento receber foco pelo link, sem entrar na ordem do Tab:

```html
<main id="conteudo-principal" tabindex="-1">
```

A tabela que rola também precisa de cuidado. Com o mouse, basta arrastar; com o teclado, ela tem que receber foco para as setas funcionarem:

```html
<div class="rolagem" tabindex="0" role="region" aria-label="Tabela de solicitações">
```

## Gráficos para quem não vê a tela

Um `canvas` é uma imagem pintada. O leitor de tela não encontra nada dentro dele. Marque cada um como imagem:

```html
<canvas id="grafico-area" role="img"></canvas>
```

Falta a descrição, e ela muda com os dados. No `graficos.js`, complete a função `atualizar`:

```js
function atualizar(grafico, labels, valores) {
  grafico.data.labels = labels;
  grafico.data.datasets[0].data = valores;
  grafico.update();

  const titulo = grafico.canvas.closest('figure').querySelector('figcaption').textContent;
  const resumo = labels.map((rotulo, i) => `${rotulo}: ${valores[i]}`).join(', ');
  grafico.canvas.setAttribute('aria-label', `${titulo}. ${resumo}.`);
```

Feche a função com `}`. O texto sai do título do cartão e dos próprios valores: "Solicitações por área. Financeiro: 3, Operações: 3, TI: 2." Como nasce dos dados, acompanha o filtro. A tabela, logo abaixo, serve de versão completa.

Algumas pessoas passam mal com animações e avisam isso ao sistema operacional. Respeite no começo do mesmo arquivo:

```js
if (matchMedia('(prefers-reduced-motion: reduce)').matches) Chart.defaults.animation = false;
```

## Da tela pequena para a grande

A grade dos cartões já se ajusta sozinha. Para o resto, existe a **media query**, uma regra que só vale em certas condições. O trecho com `min-width: 48rem`, no CSS acima, aumenta os espaços e os números quando há lugar.

Repare na direção: o padrão é o celular, e a regra acrescenta o que muda na tela maior. O caminho inverso obriga a desfazer estilos, e sempre sobra algum.

O `min-height: 2.75rem` em campos e botões dá 44 pixels de altura, um alvo confortável para o dedo.

## Erros comuns

**`tabindex` com número positivo.** Ele fura a ordem natural da página, e o foco passa a pular. Use só `0` e `-1`.

**`user-scalable=no` no `viewport`.** Impede o zoom de quem precisa dele. Não use.

**`aria-label` em tudo.** Se o elemento já tem texto visível, ele basta. ARIA complementa o HTML certo, e não conserta o errado.

**Texto de ajuda só no `placeholder`.** Ele some quando a pessoa digita. Campo precisa de `label`.

**Testar só no simulador.** Ele não mostra sol, dedo nem conexão ruim. Abra o painel em um celular de verdade antes de entregar.

## O que levar daqui

- Contraste mínimo de 4,5 para 1 em texto comum, e nunca só a cor como pista.
- Foco visível e ordem natural: o painel inteiro funciona sem mouse.
- Cada gráfico tem uma descrição com os valores, gerada dos dados.
- Escreva o CSS para a tela pequena e acrescente para a grande.
- Ferramenta automática acha parte dos problemas; o resto se acha usando.
