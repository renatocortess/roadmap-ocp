---
titulo: Variáveis, coleções e fórmulas nomeadas
resumo: Guardar estado com Set, UpdateContext e ClearCollect, e reconhecer quando uma fórmula nomeada resolve melhor.
nivel: intermediario
tipo: aula
duracaoMin: 105
objetivos:
  - Escolher entre variável global, variável de contexto, coleção e fórmula nomeada
  - Usar UpdateContext para controlar elementos de uma tela
  - Montar uma lista temporária com Collect e gravá-la depois
  - Trocar variáveis do OnStart por fórmulas nomeadas
videos:
  - youtubeId: "sG77vErN_Yw"
    titulo: "Variáveis e Coleções no Microsoft PowerApps (Set, Collect, ClearCollect, Clear, UpdateContext)"
    canal: "Allisson Scalco"
    idioma: pt
    duracaoSeg: 2275
    descricao: "Percorre os três tipos de estado com exemplos em tela. É de 2019 e o estúdio tem outra aparência, mas as funções são as mesmas."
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
exercicios:
  - tipo: quiz
    enunciado: "Uma caixa de confirmação aparece só na `telaDetalhe`, e sua visibilidade depende de um valor verdadeiro ou falso. O que usar?"
    opcoes:
      - texto: "`Set(gblMostrarConfirmacao; true)`"
        explicacao: "Funciona, mas espalha pelo app inteiro um estado que só interessa a uma tela."
      - texto: "`UpdateContext({locMostrarConfirmacao: true})`"
        correta: true
        explicacao: "A variável de contexto vale só na tela em que foi criada, que é exatamente o alcance necessário."
      - texto: "`Collect(colConfirmacao; {Mostrar: true})`"
        explicacao: "Coleção guarda várias linhas. Para um único valor verdadeiro ou falso, é complicação sem ganho."
      - texto: "Uma fórmula nomeada `nfMostrarConfirmacao = true;;`"
        explicacao: "Fórmulas nomeadas não podem ser alteradas por um botão. O valor ficaria sempre verdadeiro."
  - tipo: quiz
    enunciado: "O `OnStart` faz `Set(gblTotal; galSolicitacoes.AllItemsCount)`. Depois de criar uma solicitação, o rótulo com `gblTotal` mostra o número antigo. Por quê?"
    opcoes:
      - texto: "A variável guardou o valor do momento em que `Set` rodou, e nada a recalcula."
        correta: true
        explicacao: "Uma variável é uma fotografia. Se o valor pode ser calculado, coloque a fórmula direto no rótulo ou em uma fórmula nomeada."
      - texto: "Variáveis globais não podem ser usadas em rótulos."
        explicacao: "Podem ser usadas em qualquer propriedade. O problema é o momento em que o valor foi calculado."
      - texto: "Faltou chamar `Refresh(gblTotal)`."
        explicacao: "`Refresh` atualiza fontes de dados, e não variáveis."
  - tipo: quiz
    enunciado: "`ClearCollect(colTudo; Solicitações)` roda sobre uma lista com 8.000 itens, com o limite de linhas no padrão. Quantos itens a coleção recebe?"
    opcoes:
      - texto: "8.000, porque coleções não têm limite."
        explicacao: "A coleção pode ter mais linhas, mas a leitura que a alimenta respeita o limite."
      - texto: "Nenhum, porque a operação dá erro."
        explicacao: "Não há erro nem aviso de delegação. Por isso o problema costuma passar despercebido."
      - texto: "500, sem nenhum aviso."
        correta: true
        explicacao: "`ClearCollect` não é delegável. Ele traz os primeiros registros até o limite e encerra em silêncio."
  - tipo: pratico
    enunciado: |
      Na `telaDetalhe`, crie uma confirmação antes de cancelar uma solicitação:

      - O botão **Recusar** abre um painel com a pergunta "Confirma a recusa?" e os botões **Sim** e **Não**.
      - **Não** fecha o painel. **Sim** fecha o painel e mostra uma mensagem. Ainda não grave nada.
      - Ao sair e voltar para a tela, o painel sempre começa fechado.

      Está pronto quando o painel nunca aparecer aberto na chegada, mesmo que a pessoa tenha usado o botão de voltar com ele aberto.
    solucao: |
      `OnVisible` da tela:

      ```powerfx
      UpdateContext({locConfirmar: false})
      ```

      `OnSelect` do botão Recusar:

      ```powerfx
      UpdateContext({locConfirmar: true})
      ```

      `Visible` do contêiner do painel:

      ```powerfx
      locConfirmar
      ```

      `OnSelect` do botão Sim:

      ```powerfx
      UpdateContext({locConfirmar: false});;
      Notify("Recusa confirmada"; NotificationType.Information)
      ```

      O `OnVisible` é o que resolve o último requisito. A tela continua viva em segundo plano, então o valor `true` sobreviveria à navegação. Na próxima aula, o botão Sim passa a gravar.
---

O usuário toca em "Recusar", e um painel precisa aparecer. Esse "painel aberto" não está em nenhuma lista nem em nenhum campo. Alguém precisa lembrar dele. É para isso que servem as variáveis, e quase só para isso.

A própria documentação recomenda evitar variáveis quando possível. No Power Fx, um valor calculado se atualiza sozinho. Uma variável só muda quando alguma ação a altera, e é aí que nascem as telas desatualizadas.

## Três formas de guardar estado

| Tipo | Como cria | Alcance | Guarda |
|---|---|---|---|
| Global | `Set(gblNome; valor)` | App inteiro | Um valor ou registro |
| Contexto | `UpdateContext({locNome: valor})` | Uma tela | Um valor ou registro |
| Coleção | `Collect`, `ClearCollect` | App inteiro | Uma tabela |

Você não declara nada antes. A variável passa a existir quando aparece em uma dessas funções, com o tipo do valor. Usar o mesmo nome com um número em um lugar e um texto em outro dá erro.

Todas começam em branco e **somem quando o app fecha**. Nada vai para o SharePoint por estar em uma variável.

Os prefixos `gbl`, `loc` e `col` não são obrigatórios, mas mostram o tipo na leitura e evitam conflito com nomes de colunas.

## Fórmulas nomeadas: valor que se mantém certo

Muitos apps começam com um `OnStart` cheio de `Set`: o e-mail do usuário, a lista de status, as cores. Há dois problemas. O `OnStart` pode não ter terminado quando a primeira tela aparece, e os valores envelhecem.

A propriedade `Formulas` do objeto **App** resolve isso com **fórmulas nomeadas**. Selecione **App** na exibição de árvore, escolha `Formulas` e escreva:

```powerfx
nfEmailUsuario = User().Email;;
nfStatus = ["Aberta"; "Em análise"; "Aprovada"; "Recusada"];;
nfCorPrincipal = ColorValue("#0F6CBD");;
```

Cada nome vale no app inteiro, está sempre disponível e é recalculado quando algo de que depende muda. O app só calcula quando alguém usa. Em troca, a fórmula nomeada não pode ser alterada por um botão e não aceita funções com efeito, como `Set` ou `Notify`.

A escolha se resume a uma pergunta: **o valor pode ser calculado a partir de outra coisa?** Se sim, use uma fórmula. Se ele registra uma decisão da pessoa, use uma variável.

A primeira fórmula já ajuda na delegação. Com ela, o filtro "minhas solicitações" compara a coluna com um valor pronto:

```powerfx
Filter(Solicitações; Solicitante.Email = nfEmailUsuario)
```

`User().Email` devolve o nome de entrada da conta, que em algumas empresas é diferente do endereço de e-mail. Se o filtro vier vazio, compare os dois.

## Exemplo: lista temporária antes de gravar

A pessoa quer registrar três solicitações de uma vez e revisar antes de enviar. Uma **coleção** guarda as linhas enquanto isso.

Em uma tela nova, insira um campo de texto `txtNovoTitulo`, um botão "Adicionar" e uma galeria `galRascunho`. No `OnVisible` da tela, comece com a lista vazia:

```powerfx
Clear(colRascunho)
```

No `OnSelect` do botão, acrescente uma linha e limpe o campo:

```powerfx
Collect(
    colRascunho;
    {Codigo: GUID(); Titulo: Trim(txtNovoTitulo.Text)}
);;
Reset(txtNovoTitulo)
```

`Items` da galeria é `colRascunho`. Dentro dela, um ícone de lixeira remove a linha:

```powerfx
Remove(colRascunho; ThisItem)
```

O campo `Codigo` torna cada linha única, para que dois títulos iguais não sejam confundidos na hora de remover.

Para mostrar o total, não crie outra variável. Escreva no `Text` de um rótulo:

```powerfx
$"{CountRows(colRascunho)} solicitações no rascunho"
```

Ele acompanha a coleção sozinho. A gravação dessas linhas no SharePoint usa `Patch`, tema da próxima aula.

`ClearCollect` junta as duas primeiras operações: apaga a coleção e a preenche de novo. É útil para copiar uma tabela pequena que muitas telas consultam, como a lista "Áreas".

## Erros comuns

**Copiar a lista inteira para uma coleção.** `ClearCollect(colTudo; Solicitações)` para no limite de linhas, sem aviso. Use a fonte direto na galeria, com filtro delegável.

**Variável que repete um controle.** `Set(gblBusca; txtBusca.Text)` cria duas verdades. Leia `txtBusca.Text`.

**Depender do `OnStart` na primeira tela.** Ele pode rodar em paralelo com a abertura. Mova os cálculos para fórmulas nomeadas e, para escolher a tela inicial, use `StartScreen`.

**Mesmo nome para global e contexto.** Na tela, a variável de contexto vence, e o valor global parece ignorado. Os prefixos evitam isso.

**Testar o `OnStart` e não ver efeito.** No estúdio, ele não roda a cada visualização. Abra os três pontos de **App** e escolha **Executar OnStart**.

## O que levar daqui

- Se dá para calcular, não guarde: use a fórmula no controle ou uma fórmula nomeada.
- `UpdateContext` para o estado de uma tela, `Set` para o que o app inteiro precisa lembrar.
- Coleção é uma tabela temporária na memória do aparelho.
- Coleções carregadas de uma fonte respeitam o limite de linhas, sem aviso.
- Tudo isso some ao fechar o app. Para guardar, grave na fonte.
