---
titulo: Responsividade e acessibilidade
resumo: Reconhecer o que impede alguém de usar um painel, da cor do texto ao teclado, e prever como ele se adapta a cada tela.
nivel: intermediario
tipo: aula
duracaoMin: 70
objetivos:
  - Interpretar uma proporção de contraste e decidir se a cor serve para texto
  - Reconhecer o que impede o uso só com o teclado
  - Escolher uma descrição em texto útil para um gráfico
  - Prever o efeito de uma media query em cada largura de tela
videos:
  - youtubeId: "qawlf-3tatc"
    titulo: "RESPONSIVIDADE COM CSS PELO MÉTODO MOBILE FIRST - CURSO CSS - AULA 12"
    canal: "Tempos Esquisitos"
    idioma: pt
    duracaoSeg: 524
    descricao: "Cria um layout adaptável começando pelo celular, a mesma ordem explicada nesta aula."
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
    descricao: Informe duas cores e veja a proporção entre elas, com a aprovação em cada nível. Em inglês, sem cadastro. Teste as cores da tabela desta aula.
    tipo: ferramenta
  - titulo: WAVE
    url: https://wave.webaim.org/
    descricao: Analisa um site público pelo endereço e marca na página os problemas de acessibilidade. Em inglês, sem cadastro. Use com sites conhecidos, e nunca com endereços internos da empresa.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Um texto cinza `#9ca3af` sobre fundo branco tem contraste de 2,54 para 1. O que fazer?"
    opcoes:
      - texto: "Manter, porque cinza claro é o padrão para textos secundários."
        explicacao: "Texto secundário também precisa ser lido. A norma tem um mínimo para texto comum, e 2,54 não chega lá."
      - texto: "Escurecer o cinza até chegar a pelo menos 4,5 para 1."
        correta: true
        explicacao: "Esse é o mínimo da WCAG, no nível AA, para texto comum. O `#4b5563` chega a 7,56 sobre o branco e continua parecendo secundário."
      - texto: "Manter a cor e deixar o texto em itálico para compensar."
        explicacao: "O itálico não muda o contraste e ainda dificulta a leitura para muita gente."
      - texto: "Clarear o cinza, para aumentar a proporção com o branco."
        explicacao: "A proporção mede a diferença entre as duas cores. Aproximar uma da outra faz o quê com ela?"
  - tipo: quiz
    enunciado: "Uma regra `outline: none` tirou o contorno dos botões em foco. Quem é prejudicado?"
    opcoes:
      - texto: "Quem usa mouse, porque o botão deixa de responder ao clique."
        explicacao: "O clique não depende do contorno. A mudança é só visual."
      - texto: "Quem usa leitor de tela, porque o texto do botão deixa de ser lido."
        explicacao: "O anúncio vem do HTML, e não do contorno."
      - texto: "Quem usa celular, porque a área de toque fica menor."
        explicacao: "O contorno é desenhado por fora e não faz parte da área de toque."
      - texto: "Quem navega por teclado, porque não vê onde está na página."
        correta: true
        explicacao: "O contorno é o cursor de quem usa Tab. A aparência pode mudar, com `:focus-visible`, mas ele precisa existir."
  - tipo: quiz
    enunciado: "Qual destes é o melhor `aria-label` para o gráfico de barras por área?"
    opcoes:
      - texto: "\"Solicitações por área. Financeiro: 2, Operações: 2, TI: 1.\""
        correta: true
        explicacao: "Traz o assunto e os valores, os mesmos que uma pessoa tira ao olhar o gráfico."
      - texto: "\"Gráfico\""
        explicacao: "Diz o tipo do elemento e nada do conteúdo."
      - texto: "\"Gráfico de barras horizontais azuis, com três barras e eixo de zero a dois\""
        explicacao: "Descreve o desenho. Quem não vê a tela precisa da informação, e não da cor das barras."
      - texto: "\"Veja a tabela abaixo para mais informações\""
        explicacao: "Não diz do que o gráfico trata. A tabela ajuda, mas a descrição precisa valer sozinha."
  - tipo: quiz
    enunciado: |
      Qual é o tamanho dos números em um celular de 360px e em um monitor de 1280px? Considere 1rem = 16px, ou seja, 48rem = 768px.

      ```css
      .numeros dd { font-size: 2rem; }

      @media (min-width: 48rem) {
        .numeros dd { font-size: 2.5rem; }
      }
      ```
    opcoes:
      - texto: "2rem nos dois, porque a primeira regra vem antes."
        explicacao: "Quando a condição é verdadeira, a segunda regra também vale. Com a mesma especificidade, a escrita por último vence."
      - texto: "2,5rem no celular e 2rem no monitor."
        explicacao: "`min-width` é a largura mínima para a regra valer. Compare 360 e 1280 com 768."
      - texto: "2rem no celular e 2,5rem no monitor."
        correta: true
        explicacao: "O celular tem menos de 768px e fica com o padrão. O monitor passa do mínimo, e a regra de dentro da media query vence."
      - texto: "2,5rem nos dois, porque a segunda regra vem depois."
        explicacao: "A ordem só decide entre regras que estão valendo. Falta conferir a condição em cada tela."
  - tipo: quiz
    enunciado: "Em uma tela estreita, a tabela rola para o lado com o dedo ou o mouse. Quem usa só o teclado não consegue ver as últimas colunas. O que falta?"
    opcoes:
      - texto: "Um `tabindex=\"5\"` em cada linha da tabela."
        explicacao: "Números positivos furam a ordem natural da página, e o foco passa a pular. E o que rola não é a linha."
      - texto: "Um `tabindex=\"0\"` no contêiner que rola."
        correta: true
        explicacao: "Com foco no contêiner, as setas laterais o movem. O zero o coloca na ordem natural do Tab."
      - texto: "Um `aria-label` em cada célula das últimas colunas."
        explicacao: "O texto das células já é lido. O problema é de quem enxerga a tela e não consegue rolar."
      - texto: "Um `outline` mais grosso em volta da tabela."
        explicacao: "O contorno mostra onde está o foco. Aqui o foco nem consegue chegar ao elemento."
  - tipo: quiz
    enunciado: "Uma ferramenta automática não encontrou problemas de acessibilidade no painel. O que dá para concluir?"
    opcoes:
      - texto: "Que o painel é acessível, porque a ferramenta segue a norma."
        explicacao: "Parte da norma depende de julgamento. A ferramenta não sabe se um texto faz sentido."
      - texto: "Que o resultado não serve para nada sem um especialista."
        explicacao: "Serve: contraste baixo e rótulo ausente são encontrados rápido assim. Só não é a história inteira."
      - texto: "Que faltam os testes manuais, como usar a página só com o teclado."
        correta: true
        explicacao: "A ferramenta acha o que é mensurável. Ordem de foco confusa e descrição sem sentido aparecem no uso."
---

Um painel funciona no monitor de quem o fez, com mouse e boa visão. Alguém vai abri-lo no celular, no sol. Outra pessoa usa só o teclado, ou ouve a página por um leitor de tela. **Acessibilidade** é fazer com que todas consigam a mesma informação. **Responsividade** é a página se adaptar ao tamanho da tela. As duas se cruzam mais do que parece: quem aumenta o zoom em 200% passa a ter, na prática, uma tela pequena.

Boa parte já vem pronta com o HTML semântico da primeira aula. Esta completa o que falta.

## Contraste: dá para ler?

**Contraste** é a diferença de luminosidade entre o texto e o fundo, escrita como proporção. Preto no branco é 21 para 1. Duas cores iguais são 1 para 1.

A norma internacional **WCAG** pede, no nível AA, pelo menos **4,5 para 1** em texto comum e 3 para 1 em texto grande.

| Cor no fundo branco | Proporção | Serve para texto comum? |
|---|---|---|
| `#9ca3af`, cinza claro | 2,54 | Não |
| `#4b5563`, cinza do painel | 7,56 | Sim |
| `#1d4ed8`, azul do painel | 6,70 | Sim |
| `#b45309`, laranja da rosca | 5,02 | Sim |

O cinza claro é o caso clássico: fica elegante no monitor de quem desenha e desaparece no celular sob o sol.

**Cor também não pode ser a única pista.** Uma bolinha verde ou vermelha não diz nada a quem não distingue as duas cores, nem a quem ouve a página. No painel, o status aparece escrito na tabela, e a rosca tem legenda. A cor reforça, e o texto informa.

## Teclado: dá para usar sem mouse?

Quem usa teclado anda pela página com a tecla Tab. Cada parada é um elemento com **foco**, e as setas, o Enter e o espaço fazem o resto. Três condições precisam valer:

1. Tudo o que se aciona recebe foco.
2. A ordem das paradas faz sentido, em geral a ordem do HTML.
3. Dá para ver onde o foco está.

A terceira costuma ser quebrada de propósito, por alguém que achou o contorno feio:

```css
button { outline: none; }  /* tira o contorno: quem usa Tab fica perdido */

/* Muda a aparência e mantém a pista */
:focus-visible { outline: 3px solid var(--destaque); outline-offset: 2px; }
```

O `:focus-visible` mostra o contorno para quem navega por teclado, sem marcar cada clique do mouse.

O atributo `tabindex` mexe na participação de um elemento nessa ordem:

| Valor | Efeito |
|---|---|
| Sem o atributo | Botões, links e campos já participam; textos e `div`, não |
| `0` | O elemento entra na ordem natural |
| `-1` | Pode receber foco por código ou por um link, mas o Tab não para nele |
| Positivo | Fura a fila e passa na frente dos outros. Quase sempre é um erro |

Um uso legítimo do `0` é a tabela que rola para o lado. Com o dedo ou o mouse, basta arrastar. Com o teclado, o contêiner precisa receber foco para as setas funcionarem:

```html
<div class="rolagem" tabindex="0" role="region" aria-label="Tabela de solicitações">
```

O `role="region"` e o `aria-label` dizem ao leitor de tela o que é aquele lugar.

## Gráficos para quem não vê a tela

Um `canvas` é uma imagem pintada. O leitor de tela não encontra nada dentro dele. Por isso ele é marcado como imagem e recebe uma descrição:

```html
<canvas role="img" aria-label="Solicitações por área. Financeiro: 2, Operações: 2, TI: 1."></canvas>
```

Uma boa descrição diz o assunto e os valores, o que uma pessoa tira ao olhar o gráfico. Cor, tipo e quantidade de barras são detalhes do desenho, e não a informação.

Como os valores mudam com o filtro, a descrição não pode ser escrita à mão. Ela sai dos mesmos dados:

```js
const resumo = labels.map((rotulo, i) => `${rotulo}: ${valores[i]}`).join(', ');
grafico.canvas.setAttribute('aria-label', `${titulo}. ${resumo}.`);
```

Com o filtro em `Aberta`, ela passa a ser "Solicitações por área. Financeiro: 2." A tabela, logo abaixo, serve de versão completa.

Outro cuidado é o movimento. Algumas pessoas passam mal com animações e avisam isso ao sistema operacional. A página consegue ler essa preferência, `prefers-reduced-motion`, e desligar as animações do gráfico.

## Da tela pequena para a grande

A grade dos cartões, vista na aula 2, já se ajusta sozinha. Para o resto existe a **media query**, uma regra que só vale em certas condições:

```css
header, main, footer { padding: 1rem; }
.numeros dd { font-size: 2rem; }

@media (min-width: 48rem) {
  header, main, footer { padding: 1.5rem 2rem; }
  .numeros dd { font-size: 2.5rem; }
}
```

Com 16 pixels por `rem`, 48rem são 768 pixels. O que está dentro só vale dessa largura para cima:

| Tela | Condição | Espaço interno | Números |
|---|---|---|---|
| Celular, 360px | Falsa | 1rem | 2rem |
| Tablet, 768px | Verdadeira | 1,5rem e 2rem | 2,5rem |
| Monitor, 1280px | Verdadeira | 1,5rem e 2rem | 2,5rem |

A direção importa. O padrão é o celular, e a regra **acrescenta** o que muda na tela maior. Essa ordem se chama **mobile first**. O caminho inverso, com `max-width`, obriga a desfazer estilos da tela grande, e sempre sobra algum.

O dedo também entra na conta. Um botão de 44 pixels de altura (2,75rem) é um alvo confortável; um de 20 faz a pessoa acertar o vizinho.

## O que a ferramenta acha e o que só o uso mostra

| Problema | Ferramenta automática | Teste manual |
|---|---|---|
| Contraste baixo | Acha | |
| Campo sem rótulo, imagem sem `alt` | Acha | |
| Ordem do foco confusa | Raramente | Percorrer a página com Tab |
| Descrição de gráfico sem sentido | Não | Ler em voz alta |
| Texto cortado com zoom de 200% | Raramente | Aumentar o zoom |

Uma nota alta quer dizer "sem os problemas que dá para medir". É um bom começo, e não uma conclusão.

## Confusões comuns

**`user-scalable=no` no `viewport`.** Serve para impedir o zoom, e pode impedir justamente quem precisa dele.

**`aria-label` em tudo.** Se o elemento já tem texto visível, ele basta. ARIA é um conjunto de atributos que complementa o HTML certo, e não conserta o errado. Uma `div` com `role="button"` ainda não responde ao Enter.

**Texto de ajuda só no `placeholder`.** Ele some quando a pessoa digita. O campo precisa de `label`.

**"Ninguém aqui usa leitor de tela."** Contraste, foco e texto grande ajudam também quem está com o braço engessado, com o monitor ruim ou com pressa. E ninguém costuma avisar que desistiu de usar um painel.

## O que levar daqui

- Contraste mínimo de 4,5 para 1 em texto comum, e nunca só a cor como pista.
- Foco visível e ordem natural: o painel inteiro funciona sem mouse.
- Cada gráfico tem uma descrição com o assunto e os valores, gerada dos dados.
- O CSS nasce para a tela pequena, e a media query acrescenta para a grande.
- A ferramenta automática acha uma parte dos problemas; o uso mostra o resto.
