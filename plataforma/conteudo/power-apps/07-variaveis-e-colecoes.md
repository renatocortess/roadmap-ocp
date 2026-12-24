---
titulo: Variáveis, coleções e fórmulas nomeadas
resumo: Entender o que cada forma de guardar valores faz, prever o conteúdo depois de uma sequência de ações e reconhecer quando uma fórmula resolve melhor.
nivel: intermediario
tipo: aula
duracaoMin: 75
objetivos:
  - Escolher entre variável global, variável de contexto, coleção e fórmula nomeada
  - Prever o valor de uma variável ou coleção depois de uma sequência de ações
  - Explicar por que uma variável fica desatualizada e uma fórmula não
  - Reconhecer o que uma coleção perde ao copiar uma lista grande
videos:
  - youtubeId: "sG77vErN_Yw"
    titulo: "Variáveis e Coleções no Microsoft PowerApps (Set, Collect, ClearCollect, Clear, UpdateContext)"
    canal: "Allisson Scalco"
    idioma: pt
    duracaoSeg: 2275
    descricao: "Percorre os três tipos de estado com exemplos em tela. É de 2019 e o editor tem outra aparência, mas as funções são as mesmas."
  - youtubeId: "mKZJXKi0zQ8"
    titulo: "O QUE SÃO AS NAMED FORMULAS NO POWER APPS O FIM DO ONSTART E O FUTURO DO POWER FX"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 816
    descricao: "Explica as fórmulas nomeadas e por que elas substituem boa parte do OnStart. É de 2022, quando o recurso era novidade; hoje ele faz parte do produto."
referencias:
  - titulo: Compreender variáveis em aplicativos de tela
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/working-with-variables
    descricao: Os três tipos de variável, com exemplos e recomendação de uso.
    tipo: documentacao
  - titulo: O objeto App, com Formulas, OnStart e StartScreen
    url: https://learn.microsoft.com/pt-br/power-platform/power-fx/reference/object-app
    descricao: Fórmulas nomeadas, funções definidas pelo usuário e o comportamento do OnStart.
    tipo: documentacao
  - titulo: Funções Collect, Clear e ClearCollect
    url: https://learn.microsoft.com/pt-br/power-platform/power-fx/reference/function-clear-collect-clearcollect
    descricao: Sintaxe e exemplos das funções de coleção.
    tipo: documentacao
  - titulo: Microsoft Learn - Técnicas de desenvolvimento imperativo
    url: https://learn.microsoft.com/pt-br/training/modules/use-imperative-dev-techniques-powerapps-canvas-app/
    descricao: Módulo em português, no navegador, sobre os três tipos de variável. Leia as unidades de conceito, pule o exercício prático e responda à "Avaliação do módulo". Entrar com uma conta gratuita só é preciso para registrar o resultado.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Uma caixa de confirmação aparece só na `telaDetalhe`, e um botão decide se ela está aberta ou fechada. Qual opção guarda esse estado sem espalhá-lo pelo resto do app?"
    opcoes:
      - texto: "`Set(gblMostrarConfirmacao; true)`"
        explicacao: "Funciona, mas espalha pelo app inteiro um estado que só interessa a uma tela. Procure o alcance mais justo."
      - texto: "`Collect(colConfirmacao; {Mostrar: true})`"
        explicacao: "Coleção guarda várias linhas. Para um único valor verdadeiro ou falso, é complicação sem ganho."
      - texto: "A fórmula nomeada `nfMostrarConfirmacao = true;;`"
        explicacao: "Um botão não consegue alterar uma fórmula nomeada. O valor ficaria preso."
      - texto: "`UpdateContext({locMostrarConfirmacao: true})`"
        correta: true
        explicacao: "A variável de contexto vale só na tela em que foi criada, que é exatamente o alcance necessário."
  - tipo: quiz
    enunciado: |
      Estas ações rodam em sequência. Quantas linhas tem `colRascunho` no final?

      ```powerfx
      ClearCollect(colRascunho; {Titulo: "Monitor"}; {Titulo: "Teclado"});;
      Collect(colRascunho; {Titulo: "Mouse"});;
      ClearCollect(colRascunho; {Titulo: "Cadeira"})
      ```
    opcoes:
      - texto: "4"
        explicacao: "Seria a soma de tudo o que foi citado. Uma das funções faz mais do que acrescentar."
      - texto: "3"
        explicacao: "Era a quantidade antes da última linha. Veja o que ela faz com o que já existia."
      - texto: "1"
        correta: true
        explicacao: "As duas primeiras ações deixam três linhas. O último `ClearCollect` apaga tudo e grava só a Cadeira."
      - texto: "2"
        explicacao: "Isso aconteceria se a Cadeira tivesse sido somada ao Mouse. O `Clear` do nome vale para a coleção inteira."
  - tipo: quiz
    enunciado: "Quando o app abre, ele executa `Set(gblTotal; CountRows(colRascunho))`. Depois, a pessoa acrescenta itens ao rascunho, e o rótulo com `gblTotal` continua no número antigo. Por quê?"
    opcoes:
      - texto: "A variável guardou o valor daquele momento, e nada a recalcula."
        correta: true
        explicacao: "Uma variável é uma fotografia. Como o total pode ser calculado, a fórmula `CountRows(colRascunho)` direto no rótulo ficaria certa sozinha."
      - texto: "Rótulos não acompanham variáveis globais, só as de contexto."
        explicacao: "Um rótulo mostra qualquer variável e muda junto com ela. O ponto é que ela não mudou."
      - texto: "`CountRows` não funciona com coleções."
        explicacao: "Funciona. O número inicial apareceu, então a contagem foi feita."
      - texto: "Variáveis globais só podem ser alteradas quando o app abre."
        explicacao: "`Set` pode rodar em qualquer evento. Neste app, ele só foi colocado em um."
  - tipo: quiz
    enunciado: "`ClearCollect(colTudo; Solicitações)` roda sobre uma lista com 8.000 itens, com o limite de linhas no padrão de 500. O que a pessoa que usa o app percebe?"
    opcoes:
      - texto: "Uma demora maior, até os 8.000 itens chegarem."
        explicacao: "A coleção poderia guardar mais linhas, mas a leitura que a alimenta tem um teto."
      - texto: "Uma mensagem de erro, e a coleção fica vazia."
        explicacao: "A operação termina sem erro. É por isso que o problema demora a ser notado."
      - texto: "Um aviso amarelo sobre a coleção."
        explicacao: "Avisos de delegação aparecem para quem edita o app, e não para quem usa."
      - texto: "Nada, embora a coleção tenha recebido só 500 itens."
        correta: true
        explicacao: "`ClearCollect` não é delegável. Ele traz os primeiros registros até o limite e encerra em silêncio."
  - tipo: quiz
    enunciado: "Qual destes valores **não** pode ser uma fórmula nomeada?"
    opcoes:
      - texto: "O e-mail da pessoa conectada."
        explicacao: "Ele é calculado com `User().Email`, sem depender de nenhuma ação. É um caso típico de fórmula nomeada."
      - texto: "Se a pessoa já tocou em \"Li e concordo\"."
        correta: true
        explicacao: "Isso registra uma decisão, e não um cálculo. Só uma ação pode mudar o valor, então ele precisa de uma variável."
      - texto: "A lista de status possíveis."
        explicacao: "É uma tabela fixa, sem nenhuma ação envolvida. Cabe bem em uma fórmula nomeada."
      - texto: "A cor principal do app."
        explicacao: "É um valor constante, usado em várias telas. Não há por que alterá-lo com um botão."
  - tipo: quiz
    enunciado: "Na `telaDetalhe`, a pessoa abre o painel de confirmação (`locConfirmar` vira `true`) e sai da tela pelo botão de voltar. Quando retorna, o painel está aberto. O que explica e resolve isso?"
    opcoes:
      - texto: "A tela foi recriada; é preciso trocar a variável por uma global."
        explicacao: "Se a tela fosse recriada, a variável voltaria ao início. Uma global também manteria o valor."
      - texto: "A variável sobrevive à navegação; o `OnVisible` da tela deve voltá-la para `false`."
        correta: true
        explicacao: "A tela continua viva em segundo plano, com o último valor. `OnVisible` roda a cada chegada e garante o painel fechado."
      - texto: "`UpdateContext` gravou o valor no SharePoint; é preciso apagar o item."
        explicacao: "Variáveis ficam só na memória do app. Nada vai para a lista por causa delas."
      - texto: "A propriedade `Visible` do painel não é recalculada; falta um botão que a atualize."
        explicacao: "Ela é recalculada. Está mostrando o painel justamente porque a variável vale `true`."
---

A pessoa toca em "Recusar", e um painel de confirmação precisa aparecer. Esse "painel aberto" não está em nenhuma lista nem em nenhum campo. Alguém precisa lembrar dele. É para isso que servem as variáveis, e quase só para isso.

A própria documentação recomenda evitar variáveis quando possível. No Power Fx, um valor calculado se atualiza sozinho. Uma variável só muda quando alguma ação a altera, e é aí que nascem as telas desatualizadas.

## Três formas de guardar um valor

| Tipo | Como se cria | Alcance | Guarda |
|---|---|---|---|
| Global | `Set(gblNome; valor)` | App inteiro | Em geral, um valor ou registro |
| Contexto | `UpdateContext({locNome: valor})` | Uma tela | Em geral, um valor ou registro |
| Coleção | `Collect`, `ClearCollect` | App inteiro | Uma tabela |

Ninguém declara nada antes. A variável passa a existir quando aparece em uma dessas funções. Todas começam em branco e **somem quando o app fecha**. Nada vai para o SharePoint por estar em uma variável.

Os prefixos `gbl`, `loc` e `col` não são obrigatórios. Eles mostram o tipo na leitura e evitam conflito com nomes de colunas.

## Uma variável é uma fotografia

Compare duas formas de mostrar quantos caracteres a pessoa digitou:

- **Fórmula** no `Text` do rótulo: `Len(txtTitulo.Text)`
- **Variável**: um botão executa `Set(gblTamanho; Len(txtTitulo.Text))`, e o rótulo mostra `gblTamanho`

| Momento | Rótulo com fórmula | Rótulo com variável |
|---|---|---|
| Digitou `Mesa` | 4 | em branco |
| Tocou no botão | 4 | 4 |
| Completou para `Mesa nova` | 9 | 4 |

A fórmula acompanha o campo. A variável guardou o valor daquele toque, e nada a recalcula. O rótulo não está quebrado: ele mostra fielmente uma fotografia velha.

Daí sai a pergunta que resolve quase toda dúvida: **o valor pode ser calculado a partir de outra coisa?** Se sim, use uma fórmula. Se ele registra uma decisão da pessoa, use uma variável.

## Contexto: o estado de uma tela

O painel de confirmação é uma decisão da pessoa e só interessa a uma tela. Uma variável de contexto basta:

| Onde | Fórmula |
|---|---|
| `Visible` do painel | `locConfirmar` |
| `OnSelect` do botão Recusar | `UpdateContext({locConfirmar: true})` |
| `OnSelect` do botão Não | `UpdateContext({locConfirmar: false})` |
| `OnVisible` da tela | `UpdateContext({locConfirmar: false})` |

A última linha parece sobrar, mas é a que evita um defeito. Uma tela que sai de cena continua viva, com o valor das variáveis. Se a pessoa sair com o painel aberto, ele estará aberto na volta. `OnVisible` roda toda vez que a tela aparece e coloca o valor no ponto de partida.

## Coleção: uma tabela temporária

A pessoa quer registrar várias solicitações de uma vez e revisar antes de enviar. Uma coleção guarda as linhas enquanto isso. Acompanhe o conteúdo depois de cada ação:

| Ação | Linhas em `colRascunho` |
|---|---|
| `Clear(colRascunho)` | nenhuma |
| `Collect(colRascunho; {Titulo: "Monitor"})` | Monitor |
| `Collect(colRascunho; {Titulo: "Teclado"})` | Monitor, Teclado |
| `Remove(colRascunho; ThisItem)`, na linha do Monitor | Teclado |
| `ClearCollect(colRascunho; {Titulo: "Mouse"}; {Titulo: "Mesa"})` | Mouse, Mesa |

`Collect` acrescenta. `ClearCollect` apaga tudo e preenche de novo: o Teclado sumiu na última linha. Trocar um pelo outro é um erro frequente, e o sintoma é uma lista que cresce sem parar ou que só guarda o último item.

Para mostrar o total, não é preciso outra variável. Esta fórmula em um rótulo acompanha a coleção:

```powerfx
$"{CountRows(colRascunho)} solicitações no rascunho"
```

## Fórmulas nomeadas: um nome para um cálculo

Muitos apps começam com um `OnStart`, o evento de abertura, cheio de `Set`: o e-mail do usuário, a lista de status, as cores. Há dois problemas. O `OnStart` pode não ter terminado quando a primeira tela aparece, e os valores envelhecem.

As **fórmulas nomeadas** resolvem isso. Elas ficam na propriedade `Formulas` do objeto App:

```powerfx
nfEmailUsuario = User().Email;;
nfStatus = ["Aberta"; "Em análise"; "Aprovada"; "Recusada"];;
nfCorPrincipal = ColorValue("#0F6CBD");;
```

Cada nome vale no app inteiro, está sempre disponível e é recalculado quando algo de que depende muda. Em troca, um botão não consegue alterá-la, e ela não aceita funções com efeito, como `Set` ou `Notify`.

| Situação | Escolha |
|---|---|
| O painel desta tela está aberto? | Contexto |
| Qual área a pessoa escolheu para usar em todas as telas? | Global |
| As linhas digitadas antes de enviar | Coleção |
| O e-mail de quem está conectado | Fórmula nomeada |

## Coleção não é cópia fiel da lista

`ClearCollect(colTudo; Solicitações)` parece uma boa ideia para deixar o app rápido. Só que essa leitura não é delegada: ela para no limite de linhas de dados, 500 por padrão. De uma lista com 3.000 itens, a coleção recebe 500, e quem usa o app não vê erro nem aviso.

Copiar uma tabela pequena que muitas telas consultam, como "Áreas", é um bom uso. Para listas que crescem, a galeria deve ler a fonte direto, com um filtro delegável.

## Confusões comuns

**Variável que repete um controle.** `Set(gblBusca; txtBusca.Text)` cria duas versões do mesmo dado, e uma hora elas discordam. Leia `txtBusca.Text`.

**Mesmo nome para global e contexto.** Na tela, a variável de contexto vence, e o valor global parece ignorado. Os prefixos evitam isso.

**"Está na coleção, então está salvo."** Fechar o app apaga tudo. Salvar é gravar na fonte, assunto da próxima aula.

**Mesma variável com tipos diferentes.** Usar um nome com número em um lugar e com texto em outro dá erro.

## O que levar daqui

- Se dá para calcular, não guarde: use uma fórmula no controle ou uma fórmula nomeada.
- `UpdateContext` para o estado de uma tela, `Set` para o que o app inteiro precisa lembrar.
- `Collect` acrescenta, e `ClearCollect` substitui.
- Coleções carregadas de uma lista grande ficam incompletas em silêncio.
- Tudo isso some ao fechar o app.
