---
titulo: Telas, controles e navegação
resumo: Entender como o app troca de tela com Navigate e Back e como contêineres fazem o layout se adaptar ao celular e ao computador.
nivel: basico
tipo: aula
duracaoMin: 65
objetivos:
  - Prever a tela exibida depois de uma sequência de Navigate e Back
  - Explicar por que contêineres substituem posições fixas
  - Prever quanto espaço cada controle recebe em um contêiner
  - Escolher a fórmula que muda o layout conforme a largura
videos:
  - youtubeId: "AuqD5HCd8Ys"
    titulo: "[ POWER APPS CURSO COMPLETO ] 18 - Funções de Navegação"
    canal: "Pedro Paulo | Automação & Inteligência Artificial"
    idioma: pt
    duracaoSeg: 310
    descricao: "Mostra Navigate, Back e as transições entre telas em cinco minutos. É de 2021, mas as funções continuam iguais."
  - youtubeId: "1o2L0DADzKQ"
    titulo: "How to build Responsive Power Apps | Responsive Layouts, Tabs, Galleries & Forms"
    canal: "Reza Dorrani"
    idioma: en
    duracaoSeg: 2448
    descricao: "Em inglês. Mostra uma tela responsiva tomando forma com contêineres, assunto pouco coberto em português. Bom para ver o layout se reorganizando. É de 2021, então alguns menus mudaram."
referencias:
  - titulo: Funções Navigate e Back
    url: https://learn.microsoft.com/pt-br/power-platform/power-fx/reference/function-navigate
    descricao: Sintaxe, transições, passagem de contexto entre telas e exemplos com o resultado.
    tipo: documentacao
  - titulo: Criar aplicativos de tela responsivos
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/build-responsive-apps
    descricao: Os contêineres de layout automático e as propriedades de cada um.
    tipo: documentacao
  - titulo: Criar um layout responsivo
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/create-responsive-layout
    descricao: Tamanhos de tela, ajuste de escala e fórmulas de posição.
    tipo: documentacao
  - titulo: Microsoft Learn - Navegação em um aplicativo de tela
    url: https://learn.microsoft.com/pt-br/training/modules/navigation-canvas-app/
    descricao: Módulo em português, no navegador. Leia as três unidades sobre Navigate e Back, pule o exercício prático e responda à "Avaliação do módulo". Entrar com uma conta gratuita só é preciso para registrar o resultado.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "A tela de detalhe pode ser aberta a partir da lista ou de um painel. O botão de voltar deve levar a pessoa para o lugar de onde ela veio. Qual fórmula usar no `OnSelect`?"
    opcoes:
      - texto: "`Navigate(telaLista)`"
        explicacao: "Funciona para quem veio da lista. Pense em quem veio do painel."
      - texto: "`Back()`"
        correta: true
        explicacao: "`Back` volta à tela exibida por último, qualquer que seja ela, e usa a transição inversa."
      - texto: "`Reset(telaDetalhe)`"
        explicacao: "`Reset` devolve um controle ao valor inicial. Não serve para trocar de tela."
      - texto: "`Navigate(telaDetalhe; ScreenTransition.UnCover)`"
        explicacao: "A animação lembra uma volta, mas o destino é a própria tela em que a pessoa já está."
  - tipo: quiz
    enunciado: |
      O app abre em `telaLista`. A pessoa toca em botões que executam, nesta ordem:

      ```powerfx
      Navigate(telaDetalhe)
      Navigate(telaFormulario)
      Back()
      Back()
      ```

      Em que tela ela está?
    opcoes:
      - texto: "`telaDetalhe`"
        explicacao: "Essa é a tela depois do primeiro `Back`. Ainda falta um."
      - texto: "`telaFormulario`"
        explicacao: "Seria o caso se os dois `Back` se anulassem. Cada um deles desfaz um `Navigate`."
      - texto: "`telaLista`"
        correta: true
        explicacao: "O app guarda o caminho percorrido. O primeiro `Back` volta ao detalhe, e o segundo volta à lista."
      - texto: "Em nenhuma, porque o segundo `Back` fecha o app."
        explicacao: "`Back` não encerra o aplicativo. Sem tela anterior, ele só não faz nada."
  - tipo: quiz
    enunciado: "Alguém arrastou um botão dentro de um contêiner vertical, e ele voltou para o lugar. O que explica isso?"
    opcoes:
      - texto: "O contêiner calcula a posição dos filhos, e o arraste não vale ali."
        correta: true
        explicacao: "Em um contêiner de layout automático, `X` e `Y` dos filhos deixam de ser escolha de quem edita. O que se controla é ordem, alinhamento, espaço e proporção."
      - texto: "O botão tem uma fórmula em `X` que precisa ser apagada antes."
        explicacao: "Isso acontece com controles soltos na tela, e ali o arraste apaga a fórmula. Dentro do contêiner a regra é outra."
      - texto: "O app está publicado, e telas publicadas ficam bloqueadas."
        explicacao: "Publicar só afeta o que os usuários veem. A edição continua livre."
      - texto: "O ajuste de escala está ligado e devolve cada controle ao lugar."
        explicacao: "Esse ajuste muda como o app inteiro aparece na janela. Ele não mexe em um controle isolado."
  - tipo: quiz
    enunciado: "Um contêiner horizontal tem 1.000 de largura, sem espaço entre os filhos. O menu tem largura fixa de 200. Os outros dois filhos são flexíveis: a lista, com 1 parte, e o detalhe, com 3 partes. Que largura cada um recebe?"
    opcoes:
      - texto: "Lista 250 e detalhe 750."
        explicacao: "Essa conta divide a largura inteira. Antes de repartir, desconte quem tem tamanho fixo."
      - texto: "Lista 400 e detalhe 400."
        explicacao: "Seria assim se os dois tivessem o mesmo número de partes."
      - texto: "Lista 267 e detalhe 533."
        explicacao: "Essa divisão considera três partes no total. Some de novo as partes dos dois filhos."
      - texto: "Lista 200 e detalhe 600."
        correta: true
        explicacao: "Sobram 800 depois do menu. São 4 partes de 200: uma para a lista e três para o detalhe."
  - tipo: quiz
    enunciado: "Um menu lateral deve sumir no celular e aparecer em qualquer janela maior. Qual fórmula colocar na propriedade `Visible` do menu?"
    opcoes:
      - texto: "`telaLista.Size = ScreenSize.Large`"
        explicacao: "Mostraria o menu em uma única faixa. Pense no que acontece em um monitor muito largo."
      - texto: "`telaLista.Size >= ScreenSize.Medium`"
        correta: true
        explicacao: "As faixas vão de `Small` a `ExtraLarge`. A comparação esconde o menu só na menor."
      - texto: "`Self.Width > 0`"
        explicacao: "Pergunta pela largura do próprio menu, que não diz nada sobre o tamanho da janela."
      - texto: "`If(telaLista.Size = ScreenSize.Small; Navigate(telaMenu))`"
        explicacao: "`Visible` é uma propriedade de valor e não aceita `Navigate`. Ela precisa resultar em verdadeiro ou falso."
  - tipo: quiz
    enunciado: "Um app usa contêineres flexíveis em todas as telas. No celular, tudo aparece minúsculo e na mesma disposição do computador. Qual é a causa mais provável?"
    opcoes:
      - texto: "Faltou usar `Back` no lugar de `Navigate`."
        explicacao: "A navegação escolhe qual tela aparece. Ela não muda o tamanho do conteúdo."
      - texto: "Os filhos flexíveis estão com partes diferentes."
        explicacao: "Partes diferentes mudam a proporção entre os filhos. Elas não encolhem o app como um todo."
      - texto: "O ajuste de escala está ligado, e o app encolhe como uma imagem."
        correta: true
        explicacao: "Com esse ajuste, o app é desenhado em um tamanho só e depois reduzido. Os contêineres nunca ficam sabendo que a janela é estreita."
      - texto: "O celular não aceita aplicativos com contêineres."
        explicacao: "Os contêineres existem justamente para adaptar o app a telas diferentes."
---

O app ficou ótimo no monitor de quem fez. No celular do colega, metade do botão está fora da tela, e o texto tem o tamanho de uma formiga. Isso acontece quando cada controle tem uma posição fixa. A saída é descrever a relação entre os controles e deixar o app calcular o resto.

## Uma tela por vez

Um app de tela é um conjunto de **telas** (screens), e só uma aparece por vez. Quem troca é a função `Navigate`, sempre em uma propriedade de comportamento, como o `OnSelect` de um botão:

```powerfx
Navigate(telaDetalhe; ScreenTransition.Fade)
```

O segundo argumento é opcional e define a animação. Um terceiro argumento envia valores para a tela de destino:

```powerfx
Navigate(telaDetalhe; ScreenTransition.None; {locOrigem: "lista"})
```

Na tela de destino, `locOrigem` passa a existir como **variável de contexto**, um valor guardado que só aquela tela enxerga.

`Back()` faz o caminho inverso. O app anota cada `Navigate`, e cada `Back` desfaz um:

| Ação | Tela exibida | Caminho guardado |
|---|---|---|
| O app abre | `telaLista` | nenhum |
| `Navigate(telaDetalhe)` | `telaDetalhe` | lista |
| `Navigate(telaFormulario)` | `telaFormulario` | lista, detalhe |
| `Back()` | `telaDetalhe` | lista |
| `Back()` | `telaLista` | nenhum |

Por isso `Back()` é a escolha para botões de voltar: ele acerta de onde quer que a pessoa tenha vindo. `Navigate(telaLista)` manda sempre para o mesmo lugar.

Uma tela que saiu de cena continua viva. Os controles guardam os valores, e um formulário meio preenchido reaparece igual quando a pessoa retorna.

## Posição fixa ou contêineres

Cada controle tem `X`, `Y`, `Width` e `Height`. Com números fixos, um botão em `X` igual a 900 fica fora da tela de um celular. Dá para escrever fórmulas nessas propriedades, mas manter dezenas delas cansa.

Os **contêineres de layout automático** fazem essa conta. O **vertical** empilha os filhos, um abaixo do outro. O **horizontal** põe os filhos lado a lado. Dentro deles, ninguém escolhe `X` e `Y`. Escolhem-se as regras:

| Propriedade | O que decide |
|---|---|
| Justificar | Distribuição na direção do contêiner |
| Alinhar | Posição na outra direção; `Stretch` estica |
| Espaçamento | Distância entre os filhos |
| Altura ou largura flexível | Se o filho divide o espaço que sobra |
| Partes de preenchimento | Quanto cada filho flexível recebe |
| Estouro | Se aparece rolagem quando não cabe |
| Quebra | Se os filhos passam para a linha seguinte |

A conta do espaço tem dois passos. Primeiro, desconte quem tem tamanho fixo. Depois, reparta a sobra pelas partes dos filhos flexíveis.

Em um contêiner horizontal de 1.200, sem espaçamento, com um filho de 1 parte e outro de 3, são 4 partes de 300. O primeiro fica com 300, e o segundo com 900.

## Exemplo: cabeçalho, corpo e rodapé

Este é o esqueleto das telas do app de Solicitações:

```text
telaLista
  conPagina        contêiner vertical, do tamanho da tela
    conCabecalho   altura fixa de 64
    conCorpo       altura flexível, com rolagem
    conRodape      altura fixa de 56
```

O contêiner externo usa `Width` igual a `Parent.Width` e `Height` igual a `Parent.Height`. Como o `Parent` dele é a tela, ele acompanha qualquer janela. Veja o que o corpo recebe:

| Altura da tela | Cabeçalho | Rodapé | Corpo |
|---|---|---|---|
| 900 | 64 | 56 | 780 |
| 640 | 64 | 56 | 520 |

O cabeçalho e o rodapé mantêm a altura, e o corpo absorve a diferença. Essa relação vale em qualquer aparelho, e nenhuma posição precisou ser escrita.

## Mudar o desenho, e não só o tamanho

Às vezes esticar não basta. Duas colunas que ficam bem no monitor viram duas tiras no celular. A tela informa em `Size` a faixa de largura atual, da menor para a maior: `ScreenSize.Small`, `Medium`, `Large` e `ExtraLarge`.

Esta fórmula, na propriedade `LayoutDirection` de um contêiner, empilha os filhos no celular e os deixa lado a lado no resto:

```powerfx
If(
    telaLista.Size = ScreenSize.Small;
    LayoutDirection.Vertical;
    LayoutDirection.Horizontal
)
```

Para esconder algo só no celular, a propriedade `Visible` compara as faixas:

```powerfx
telaLista.Size >= ScreenSize.Medium
```

O resultado é falso em `Small` e verdadeiro nas outras três. Usar `=` com uma faixa só esconderia o controle também nas telas maiores.

## Confusões comuns

**"Usei contêineres e o app continua só encolhendo."** Existe um ajuste de escala, ligado por padrão, que trata o app como uma imagem: desenha em um tamanho e depois reduz ou amplia. Enquanto ele está ligado, a tela nunca informa que ficou estreita, e nada se reorganiza. Um layout responsivo exige que ele esteja desligado.

**"Arrastei o controle e a fórmula sumiu."** Fora dos contêineres, arrastar com o mouse troca a fórmula de `X` ou `Width` por um número. O layout deixa de acompanhar a tela sem nenhum aviso.

**"`Parent` é sempre a tela."** É quem contém o controle. Em um botão dentro de três contêineres, `Parent` é o mais interno. Para falar da tela, use o nome dela.

**"`Navigate` pode ir em `Visible`."** Navegar é uma ação, e ações só cabem em propriedades de comportamento.

**"Funcionou no navegador, então está pronto."** O dedo é menos preciso que o mouse. Botões pequenos demais só aparecem como problema no celular.

## O que levar daqui

- `Navigate` abre uma tela escolhida. `Back` desfaz o último passo do caminho.
- Contêineres trocam posições fixas por regras de ordem, alinhamento e proporção.
- Desconte o tamanho fixo e reparta a sobra pelas partes.
- `Size` serve para mudar o desenho conforme a largura.
- Com o ajuste de escala ligado, nada se reorganiza.
