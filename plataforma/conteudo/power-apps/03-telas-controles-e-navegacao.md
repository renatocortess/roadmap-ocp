---
titulo: Telas, controles e navegação
resumo: Navegar entre telas com Navigate e Back e montar um layout com contêineres que se adapta ao celular e ao computador.
nivel: basico
tipo: aula
duracaoMin: 110
objetivos:
  - Navegar entre telas e voltar usando Navigate e Back
  - Montar uma tela com contêineres verticais e horizontais
  - Configurar o app para se adaptar ao tamanho da janela
  - Mudar o layout conforme a largura disponível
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
    descricao: "Em inglês. Constrói passo a passo uma tela responsiva com contêineres, assunto pouco coberto em português. É de 2021, então a posição de alguns menus mudou."
referencias:
  - titulo: Funções Navigate e Back
    url: https://learn.microsoft.com/pt-br/power-platform/power-fx/reference/function-navigate
    descricao: Sintaxe, transições e passagem de contexto entre telas.
    tipo: documentacao
  - titulo: Criar aplicativos de tela responsivos
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/build-responsive-apps
    descricao: Os contêineres de layout automático e as propriedades de cada um.
    tipo: documentacao
  - titulo: Criar um layout responsivo
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/create-responsive-layout
    descricao: Configurações de exibição, tamanhos de tela e fórmulas de posição.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Você quer que um botão feche a tela de detalhe e retorne à tela de onde a pessoa veio, que pode ser a lista ou o painel. Qual fórmula usar no `OnSelect`?"
    opcoes:
      - texto: "`Navigate(telaLista)`"
        explicacao: "Sempre abre a lista, mesmo que a pessoa tenha vindo do painel."
      - texto: "`Back()`"
        correta: true
        explicacao: "`Back` volta à tela exibida por último, qualquer que seja ela, e usa a transição inversa."
      - texto: "`Reset(telaDetalhe)`"
        explicacao: "`Reset` devolve um controle ao valor inicial. Não serve para trocar de tela."
      - texto: "`Exit()`"
        explicacao: "`Exit` encerra o aplicativo inteiro."
  - tipo: quiz
    enunciado: "Você arrastou um botão dentro de um contêiner vertical e ele voltou para o lugar. Por quê?"
    opcoes:
      - texto: "O contêiner calcula a posição dos filhos. A ordem muda na exibição de árvore, e o alinhamento, nas propriedades."
        correta: true
        explicacao: "Em um contêiner de layout automático, `X` e `Y` dos filhos deixam de ser seus. Você controla ordem, alinhamento, espaço e proporção."
      - texto: "O botão está bloqueado porque o app ainda não foi publicado."
        explicacao: "Publicar só afeta o que os usuários veem. A edição funciona antes disso."
      - texto: "A opção de escala para caber na tela está ligada."
        explicacao: "Essa opção muda como o app inteiro aparece na janela, e não a posição de controles dentro de um contêiner."
  - tipo: quiz
    enunciado: "No celular, o menu lateral deve sumir. Qual fórmula colocar na propriedade `Visible` do contêiner `conMenu`, filho direto da tela?"
    opcoes:
      - texto: "`Parent.Size = ScreenSize.Large`"
        explicacao: "Mostraria o menu só em um tamanho exato. Em um monitor muito largo, o tamanho é ExtraLarge e o menu sumiria."
      - texto: "`Self.Width > 0`"
        explicacao: "Pergunta pela largura do próprio menu, que não diz nada sobre o tamanho da janela."
      - texto: "`Parent.Size >= ScreenSize.Medium`"
        correta: true
        explicacao: "`Size` é o tamanho da tela, do Small ao ExtraLarge. A comparação esconde o menu só na faixa menor."
  - tipo: pratico
    enunciado: |
      Crie um app no formato **Responsivo** com duas telas, `telaLista` e `telaDetalhe`. Cada uma deve ter um cabeçalho de 64 de altura, um corpo que ocupa o resto e um rodapé de 56.

      - Na lista, um botão no rodapé abre o detalhe com a transição `Cover`.
      - No detalhe, um botão no cabeçalho volta.
      - Na visualização, mude a largura da janela de ponta a ponta.

      Está pronto quando nada ficar cortado, sobreposto ou fora da tela em nenhuma largura.
    solucao: |
      Em cada tela, a árvore fica assim:

      ```text
      telaLista
        conPagina        contêiner vertical, ocupa a tela
          conCabecalho   contêiner horizontal, altura 64
          conCorpo       contêiner vertical, altura flexível ligada
          conRodape      contêiner horizontal, altura 56
      ```

      Em `conPagina`, use `X` e `Y` iguais a 0, `Width` igual a `Parent.Width` e `Height` igual a `Parent.Height`. No cabeçalho e no rodapé, desligue **Altura flexível** e informe a altura. No corpo, deixe a altura flexível ligada: é ele que cresce e encolhe.

      `OnSelect` do botão da lista:

      ```powerfx
      Navigate(telaDetalhe; ScreenTransition.Cover)
      ```

      `OnSelect` do botão do detalhe:

      ```powerfx
      Back()
      ```

      Se algo foi cortado no celular, procure larguras fixas maiores que a tela. Troque por `Parent.Width` ou ligue a largura flexível.
---

O app ficou ótimo no seu monitor. No celular do colega, metade do botão está fora da tela e o texto tem o tamanho de uma formiga. Isso acontece quando cada controle tem posição fixa. A saída é descrever a relação entre os controles e deixar o app calcular as posições.

## Telas e a função Navigate

Um app de tela é um conjunto de **telas** (screens), e só uma aparece por vez. Para trocar, use `Navigate` em uma propriedade de comportamento:

```powerfx
Navigate(telaDetalhe; ScreenTransition.Fade)
```

O segundo argumento é opcional e define a animação: `None`, `Fade`, `Cover`, `CoverRight`, `UnCover` ou `UnCoverRight`. Um terceiro argumento envia valores para a tela de destino:

```powerfx
Navigate(telaDetalhe; ScreenTransition.None; {locOrigem: "lista"})
```

Na tela de destino, `locOrigem` passa a existir como **variável de contexto**, válida só ali.

`Back()` volta à tela anterior e aplica a transição inversa. Prefira `Back()` nos botões de voltar, porque ele funciona de onde quer que a pessoa tenha vindo.

Uma tela que saiu de cena continua viva: os controles mantêm os valores. Por isso, um formulário meio preenchido reaparece igual quando a pessoa retorna.

## Posição fixa ou contêineres

Cada controle tem `X`, `Y`, `Width` e `Height`. Dá para escrever fórmulas nessas propriedades, mas manter dezenas delas cansa. Os **contêineres de layout automático** fazem esse cálculo:

- **Contêiner vertical**: empilha os filhos, um abaixo do outro.
- **Contêiner horizontal**: põe os filhos lado a lado.

Dentro deles, você não escolhe `X` e `Y`. Escolhe as regras:

| Propriedade | O que decide |
|---|---|
| Justificar | Distribuição na direção do contêiner |
| Alinhar | Posição na outra direção; `Stretch` estica |
| Espaçamento | Distância entre os filhos |
| Altura ou largura flexível | Se o filho divide o espaço que sobra |
| Partes de preenchimento | Quanto cada filho flexível recebe |
| Estouro | Se aparece rolagem quando não cabe |
| Quebra | Se os filhos passam para a linha seguinte |

Se um filho flexível tem 1 parte e outro tem 3, o segundo fica com três quartos do espaço livre.

## Exemplo: cabeçalho, corpo e rodapé

Crie um app em branco e escolha o tamanho **Responsivo**. Se o app já existe, abra **Configurações > Exibição** e desligue **Ajustar para caber** e **Bloquear taxa de proporção**. Para aceitar celular em pé e deitado, desligue também **Bloquear orientação**. Sem isso, o app apenas encolhe como uma imagem, em vez de se reorganizar.

Agora monte a tela:

1. Renomeie a tela para `telaLista`.
2. Insira um contêiner vertical e chame de `conPagina`. Defina `X` e `Y` como `0`, `Width` como `Parent.Width` e `Height` como `Parent.Height`. Ele acompanha a tela.
3. Dentro dele, insira três contêineres: `conCabecalho` (horizontal), `conCorpo` (vertical) e `conRodape` (horizontal).
4. Em `conCabecalho`, desligue a altura flexível e use `64`. Em `conRodape`, faça o mesmo com `56`.
5. Em `conCorpo`, mantenha a altura flexível ligada e escolha rolagem no estouro vertical. Ele recebe o que sobrar.
6. No cabeçalho, insira um rótulo com `"Solicitações"`. No rodapé, um botão "Nova solicitação".

Aperte F5 e estreite a janela. O cabeçalho e o rodapé mantêm a altura, e o corpo absorve a diferença. Era essa a relação que você queria descrever.

## Mudar o layout conforme a largura

Às vezes esticar não basta, e o desenho precisa ser outro. A tela informa em `Size` a faixa de largura atual: `ScreenSize.Small`, `Medium`, `Large` ou `ExtraLarge`. Os limites ficam em `App.SizeBreakpoints`.

Para esconder um menu lateral no celular, use na propriedade `Visible` do contêiner do menu:

```powerfx
telaLista.Size >= ScreenSize.Medium
```

Para trocar a direção de um contêiner, de lado a lado para empilhado, use na propriedade `LayoutDirection`:

```powerfx
If(
    telaLista.Size = ScreenSize.Small;
    LayoutDirection.Vertical;
    LayoutDirection.Horizontal
)
```

Citar a tela pelo nome evita confusão. `Parent.Size` só funciona em filhos diretos da tela, porque para os demais `Parent` é o contêiner.

## Erros comuns

**O app só encolhe.** A opção de ajustar para caber está ligada. Desligue em **Configurações > Exibição**.

**Uma fórmula de posição virou número.** Fora dos contêineres, arrastar um controle com o mouse substitui a fórmula de `X` ou `Width` por um valor fixo. Desfaça com Ctrl+Z.

**Um controle ocupa espaço demais.** Quando vários filhos são flexíveis, eles dividem a sobra. Desligue a opção nos que têm tamanho definido.

**`Navigate` recusado pela barra de fórmulas.** Ele só vale em propriedades de comportamento, como `OnSelect`. Não funciona em `Visible` nem em `Text`.

**Testar só na janela grande.** Teste estreitando o navegador e, antes de entregar, publique e abra no aplicativo Power Apps do celular. O toque com o dedo revela botões pequenos demais.

## O que levar daqui

- `Navigate` abre uma tela, e `Back` volta para a anterior.
- Contêineres trocam posições fixas por regras de ordem, alinhamento e proporção.
- Um contêiner externo do tamanho da tela é a base de um layout responsivo.
- Desligue o ajuste automático de escala, senão nada se reorganiza.
- `Size` da tela decide mudanças de desenho, e não só de tamanho.
