---
titulo: "Power Fx: ler uma fórmula"
resumo: Ler fórmulas do Power Fx, prever o que devolvem e separar as que calculam um valor das que executam uma ação.
nivel: basico
tipo: aula
duracaoMin: 65
objetivos:
  - Diferenciar uma propriedade de valor de uma propriedade de comportamento
  - Prever o resultado de fórmulas com If, Len e Trim
  - Converter uma fórmula escrita com separadores do inglês para o português
  - Reconhecer a que ThisItem, Self e Parent se referem
videos:
  - youtubeId: "2YRrZBRfbRU"
    titulo: "[ POWER APPS CURSO COMPLETO ] 3 - O que é a linguagem Microsoft Power Fx?"
    canal: "Pedro Paulo | Automação & Inteligência Artificial"
    idioma: pt
    duracaoSeg: 177
    descricao: "Em três minutos, situa o Power Fx e a semelhança com o Excel. Assista antes de ler, como aquecimento."
  - youtubeId: "dKJTJbTrVOE"
    titulo: "Como Sair do Zero no Power Apps em Apenas Uma Aula"
    canal: "Hashtag Treinamentos"
    idioma: pt
    duracaoSeg: 3086
    descricao: "Mostra um app sendo montado e as fórmulas entrando nas propriedades dos controles. Assista para ver onde cada fórmula mora, sem precisar repetir. É de 2022, e alguns menus mudaram."
referencias:
  - titulo: Visão geral do Microsoft Power Fx
    url: https://learn.microsoft.com/pt-br/power-platform/power-fx/overview
    descricao: Os princípios da linguagem e a comparação com uma planilha.
    tipo: documentacao
  - titulo: Operadores e identificadores no Power Fx
    url: https://learn.microsoft.com/pt-br/power-platform/power-fx/reference/operators
    descricao: Lista de operadores, inclusive ThisItem, Self, Parent e a interpolação de texto.
    tipo: documentacao
  - titulo: Funções If e Switch
    url: https://learn.microsoft.com/pt-br/power-platform/power-fx/reference/function-if
    descricao: Sintaxe e uma tabela de exemplos com o resultado de cada fórmula. Boa para conferir a sua leitura.
    tipo: documentacao
  - titulo: Microsoft Learn - Criar fórmulas para alterar as propriedades
    url: https://learn.microsoft.com/pt-br/training/modules/author-basic-formula-change-properties-powerapps/
    descricao: Módulo em português, no navegador. Leia as unidades sobre cálculos e formatação condicional e termine na "Avaliação do módulo". Entrar com uma conta gratuita só é preciso para registrar o resultado.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "A documentação traz `Set( taxa, 0.5 ); Navigate( Resumo, ScreenTransition.Fade )`. Como fica com os separadores do português?"
    opcoes:
      - texto: "`Definir(taxa; 0,5);; Navegar(Resumo; TransicaoTela.Esmaecer)`"
        explicacao: "Os separadores estão certos. O problema está nos nomes: eles não são traduzidos em nenhum idioma."
      - texto: "`Set(taxa; 0.5); Navigate(Resumo; ScreenTransition.Fade)`"
        explicacao: "Os argumentos foram convertidos, mas ficaram duas marcas do inglês: a casa decimal e a separação entre as ações."
      - texto: "`Set(taxa, 0,5); Navigate(Resumo, ScreenTransition.Fade)`"
        explicacao: "Com a vírgula fazendo dois papéis, não dá para saber onde termina o número. Em português, outra marca separa os argumentos."
      - texto: "`Set(taxa; 0,5);; Navigate(Resumo; ScreenTransition.Fade)`"
        correta: true
        explicacao: "Os argumentos passam a ser separados por `;`, as ações por `;;`, e o decimal vira vírgula."
  - tipo: quiz
    enunciado: |
      `diasParada` vale 10. Que texto esta fórmula devolve?

      ```powerfx
      If(
          diasParada > 3; "Atenção";
          diasParada > 7; "Atrasada";
          "No prazo"
      )
      ```
    opcoes:
      - texto: "`Atenção`"
        correta: true
        explicacao: "10 é maior que 3, e o `If` para na primeira condição verdadeira. A segunda também seria verdadeira, mas nem é avaliada. Para funcionar, o teste mais exigente precisa vir antes."
      - texto: "`Atrasada`"
        explicacao: "Era a intenção de quem escreveu. Confira em que ordem as condições são testadas e quando o `If` para."
      - texto: "`No prazo`"
        explicacao: "O último valor só é usado quando nenhuma condição é verdadeira."
      - texto: "Um erro, porque `If` aceita uma condição só."
        explicacao: "No Power Fx, um único `If` aceita vários pares de condição e resultado."
  - tipo: quiz
    enunciado: "O rótulo `lblSaudacao` deve mostrar o nome digitado em `txtNome`, atualizado a cada tecla. Qual solução funciona?"
    opcoes:
      - texto: "Colocar `lblSaudacao.Text = txtNome.Text` no `OnChange` da caixa de texto."
        explicacao: "No Power Fx, `=` compara dois valores e devolve verdadeiro ou falso. Ele não atribui nada."
      - texto: "Colocar `$\"Olá, {txtNome.Text}\"` na propriedade `Text` do rótulo."
        correta: true
        explicacao: "O rótulo descreve o próprio valor. Como a fórmula cita `txtNome.Text`, ela é recalculada sempre que o texto muda."
      - texto: "Colocar `Set(lblSaudacao.Text; txtNome.Text)` em um botão."
        explicacao: "`Set` só altera variáveis. A propriedade de um controle é definida pela fórmula dele, e não por fora."
      - texto: "Colocar `Notify(txtNome.Text)` na propriedade `Text` do rótulo."
        explicacao: "`Notify` mostra uma mensagem, ou seja, executa uma ação. Veja que tipo de propriedade é `Text`."
  - tipo: quiz
    enunciado: "A fórmula `Notify(\"Oi\")` é recusada na propriedade `Fill`, que define a cor de fundo de um botão. Por quê?"
    opcoes:
      - texto: "Porque `Notify` só pode ser usada quando o app abre."
        explicacao: "Ela pode ser usada em qualquer evento, como o toque em um botão."
      - texto: "Porque o texto deveria estar entre aspas simples."
        explicacao: "Texto usa aspas duplas. As simples servem para nomes com espaço, como `'Data de abertura'`."
      - texto: "Porque `Fill` calcula um valor, e `Notify` executa uma ação."
        correta: true
        explicacao: "Uma propriedade de valor pode ser recalculada a qualquer momento. Por isso, funções que causam efeito só são aceitas nas propriedades de comportamento."
      - texto: "Porque falta um segundo argumento com o tipo da mensagem."
        explicacao: "Esse argumento é opcional. A mesma fórmula seria aceita em outra propriedade."
  - tipo: quiz
    enunciado: |
      A propriedade `DisplayMode` de um botão tem esta fórmula:

      ```powerfx
      If(Len(Trim(txtTitulo.Text)) >= 5; DisplayMode.Edit; DisplayMode.Disabled)
      ```

      A pessoa digitou três espaços e depois `Nota`. Como está o botão?
    opcoes:
      - texto: "Ativo, porque foram digitados sete caracteres."
        explicacao: "São sete caracteres no campo, mas repare qual função é aplicada antes de `Len`."
      - texto: "Desativado, porque sobram quatro caracteres depois do `Trim`."
        correta: true
        explicacao: "Lendo de dentro para fora: `Trim` tira os espaços das pontas, `Len` conta 4, e 4 não chega a 5."
      - texto: "Ativo, porque o campo não está vazio."
        explicacao: "A fórmula não pergunta se o campo está vazio. Ela compara um tamanho."
      - texto: "Desativado até a pessoa tocar nele pela primeira vez."
        explicacao: "`DisplayMode` é recalculada a cada mudança no texto, e não por um toque."
  - tipo: quiz
    enunciado: "O contêiner `conCartao` tem 400 de largura e está em uma tela de 1.200. Dentro dele há um botão com `Width` igual a `Parent.Width / 2`. Qual é a largura do botão?"
    opcoes:
      - texto: "600, metade da largura da tela."
        explicacao: "A tela só seria a referência se o botão estivesse direto nela. Veja quem contém o botão."
      - texto: "Metade da largura que o botão tinha antes."
        explicacao: "Quem aponta para o próprio controle é `Self`. A fórmula usa outra palavra."
      - texto: "400, porque o controle ocupa todo o contêiner."
        explicacao: "A largura não é automática aqui. A fórmula ainda faz uma divisão."
      - texto: "200, metade da largura do contêiner."
        correta: true
        explicacao: "`Parent` é quem contém o controle. O botão está dentro de `conCartao`, e 400 dividido por 2 é 200."
---

Você copia uma fórmula da documentação e o editor marca tudo de vermelho. A fórmula está certa, só que foi escrita com a pontuação do inglês. Outra fórmula não dá erro nenhum e mesmo assim mostra o texto errado. Os dois casos se resolvem com a mesma habilidade: saber ler uma fórmula.

O **Power Fx** é a linguagem de fórmulas do Power Apps. Ela lembra o Excel de propósito: você diz qual é o valor de algo, e o app recalcula quando os dados de origem mudam.

## Ler de dentro para fora

Uma fórmula é uma função com argumentos entre parênteses, e um argumento pode ser outra função. A leitura começa pela parte mais interna:

```powerfx
Len(Trim(txtTitulo.Text))
```

1. `txtTitulo.Text` é o texto digitado no campo `txtTitulo`.
2. `Trim` tira os espaços das pontas.
3. `Len` conta os caracteres do que sobrou.

| Texto digitado | Depois do `Trim` | Resultado |
|---|---|---|
| `Monitor` | `Monitor` | 7 |
| `Monitor` com dois espaços antes | `Monitor` | 7 |
| só espaços | vazio | 0 |

## If: a primeira condição verdadeira vence

`If` recebe pares de condição e resultado, e um valor final para quando nada serviu:

```powerfx
If(
    Len(txtTitulo.Text) = 0; "Informe um título";
    Len(txtTitulo.Text) < 5; "Título muito curto";
    $"O título tem {Len(txtTitulo.Text)} caracteres"
)
```

| Texto digitado | O que a fórmula devolve |
|---|---|
| vazio | Informe um título |
| `Nota` | Título muito curto |
| `Trocar monitor` | O título tem 14 caracteres |

As condições são testadas em ordem, e o `If` para na primeira verdadeira. Um campo vazio também tem menos de 5 caracteres, mas a segunda condição nem é avaliada. Por isso a ordem importa: se as duas trocassem de lugar, "Informe um título" nunca apareceria.

Se nenhuma condição servir e não houver valor final, o resultado é **blank**, que significa "sem valor". Na tela, isso aparece como um rótulo vazio.

O trecho `$"... {fórmula} ..."` é a **interpolação**: um texto com partes calculadas entre chaves.

## Propriedades de valor e de comportamento

Cada controle da tela, como um botão ou um rótulo, tem dezenas de propriedades, e cada uma recebe uma fórmula. Elas são de dois tipos.

**Propriedades de valor** descrevem como algo é: `Text`, `Fill`, `Visible`, `Width`, `DisplayMode`. O app recalcula quando algo citado na fórmula muda, como uma célula do Excel.

**Propriedades de comportamento** dizem o que acontece em um evento: `OnSelect` (ao tocar), `OnVisible` (ao entrar na tela), `OnChange` (ao mudar). Os nomes começam com `On`. Só elas aceitam funções que causam efeito, como navegar, gravar ou mostrar uma mensagem, e só elas aceitam ações em sequência:

```powerfx
Notify("Solicitação enviada"; NotificationType.Success);;
Back()
```

Aqui o app mostra uma mensagem e depois volta à tela anterior.

A diferença muda o jeito de pensar. Em muitas linguagens, o botão mandaria um painel se esconder. No Power Fx, o painel tem uma fórmula que diz quando ele está visível. Ninguém manda: cada controle descreve a si mesmo.

## Um exemplo com três controles

Uma tela tem o campo `txtTitulo`, o rótulo `lblContador` e o botão `btnEnviar`. O título pode ter até 120 caracteres.

| Controle e propriedade | Fórmula | Tipo |
|---|---|---|
| `lblContador`, `Text` | `$"Restam {120 - Len(txtTitulo.Text)}"` | Valor |
| `lblContador`, `Color` | `If(120 - Len(txtTitulo.Text) < 10; Color.Red; Color.Black)` | Valor |
| `btnEnviar`, `OnSelect` | `Notify("Título recebido"; NotificationType.Success)` | Comportamento |

Enquanto a pessoa digita, as duas primeiras são recalculadas sozinhas:

| Caracteres digitados | Texto do rótulo | Cor |
|---|---|---|
| 0 | Restam 120 | Preta |
| 110 | Restam 10 | Preta |
| 111 | Restam 9 | Vermelha |

Com 110 caracteres a cor ainda é preta, porque 10 não é menor que 10. Esse tipo de limite é onde mais se erra na leitura. A mensagem do botão só aparece com um toque.

## De quem a fórmula está falando

A mesma palavra pode apontar para coisas diferentes, conforme o lugar em que a fórmula está:

- **Nome do controle**: `txtTitulo.Text` lê o texto daquele campo, de qualquer lugar.
- **`Self`**: o próprio controle.
- **`Parent`**: quem contém o controle. Pode ser a tela ou um contêiner, uma caixa que agrupa controles.
- **`ThisItem`**: em uma lista de registros, é o registro da linha atual.
- **`ThisRecord`**: dentro de `Filter` e funções parecidas, é o registro sendo avaliado.

Nomes com espaço vão entre aspas simples: `ThisItem.'Data de abertura'`. Texto comum usa aspas duplas.

## A pontuação muda com o idioma

O editor usa o idioma do navegador para decidir a pontuação. Em português, a vírgula já é o separador decimal, então as outras marcas mudam:

| Uso | Inglês | Português |
|---|---|---|
| Casa decimal | `1.5` | `1,5` |
| Entre argumentos e campos | `,` | `;` |
| Entre uma ação e a próxima | `;` | `;;` |

Os exemplos deste módulo usam a forma do português. A documentação oficial mostra a inglesa, até nas páginas traduzidas. Para converter sem se confundir: primeiro `;` vira `;;`, depois `,` vira `;`, e por fim o ponto decimal vira vírgula. O que está entre aspas fica como está.

Nomes de funções, propriedades e opções são sempre em inglês.

## Confusões comuns

**Usar `=` para mudar um valor.** `lblAviso.Text = "Oi"` é uma pergunta: os dois são iguais? A resposta é verdadeiro ou falso, e o rótulo continua como estava. A função `Set` também não serve: ela guarda valores em variáveis, assunto da aula 7, e não altera propriedades de outros controles.

**Um `;` onde deveria haver `;;`.** Em português, `;` separa argumentos. Entre duas ações, use `;;`.

**Colocar o teste mais amplo primeiro.** Em `If(dias > 3; ...; dias > 7; ...)`, a segunda condição nunca é alcançada.

**Misturar tipos.** O Power Fx diferencia número de texto. `Value` converte texto em número, e `Text` faz o caminho contrário.

## O que levar daqui

- Leia de dentro para fora, e o `If` de cima para baixo, até a primeira condição verdadeira.
- Propriedade de valor descreve e se recalcula. Propriedade de comportamento age, e só em resposta a um evento.
- `Parent` é quem contém, `Self` é o próprio controle e `ThisItem` é a linha atual.
- Em português: `;` entre argumentos, `;;` entre ações, vírgula no decimal.
