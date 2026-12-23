---
titulo: Galerias e formulários
resumo: Listar registros em uma galeria e usar formulários para ver, criar e editar itens da lista Solicitações.
nivel: basico
tipo: aula
duracaoMin: 120
objetivos:
  - Mostrar registros de uma lista em uma galeria
  - Ligar a galeria a um formulário por meio da propriedade Selected
  - Criar e editar registros com NewForm, EditForm e SubmitForm
  - Mostrar ao usuário se a gravação deu certo ou falhou
videos:
  - youtubeId: "0mJ4EaIo0As"
    titulo: "[Power Apps] Aprenda a Editar Dados com Formulários e Galerias"
    canal: "Karine Lago"
    idioma: pt
    duracaoSeg: 1854
    descricao: "Liga galeria e formulário com Selected, ViewForm, EditForm, NewForm e SubmitForm, exatamente o caminho desta aula. É de 2022; o estúdio mudou de aparência, as funções não."
  - youtubeId: "V3pUyGXCelw"
    titulo: "Power Apps - Como Criar um App de Cadastro do Zero"
    canal: "Bruno Rogatto"
    idioma: pt
    duracaoSeg: 1073
    descricao: "Monta um app de cadastro completo. Bom para rever a sequência inteira depois de fazer o exemplo da aula."
referencias:
  - titulo: Compreender formulários em aplicativos de tela
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/working-with-forms
    descricao: Guia completo das telas de lista, detalhe e edição, com solução de problemas.
    tipo: documentacao
  - titulo: Funções EditForm, NewForm, SubmitForm, ResetForm e ViewForm
    url: https://learn.microsoft.com/pt-br/power-platform/power-fx/reference/function-form
    descricao: O que cada função faz com o modo do formulário.
    tipo: documentacao
  - titulo: Controle Galeria
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/controls/control-gallery
    descricao: Propriedades e limitações da galeria.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "A pessoa toca em **Nova solicitação** e o formulário abre com os dados do último item visto. Ao salvar, esse item é alterado. O que faltou?"
    opcoes:
      - texto: "Chamar `ResetForm(frmSolicitacao)` antes de abrir a tela."
        explicacao: "`ResetForm` descarta alterações e deixa o formulário no modo de edição. Ele continuaria apontando para o item selecionado."
      - texto: "Chamar `NewForm(frmSolicitacao)` antes de abrir a tela."
        correta: true
        explicacao: "`NewForm` põe o formulário no modo de criação. Nesse modo, a propriedade `Item` é ignorada e `SubmitForm` cria um registro."
      - texto: "Chamar `Refresh(Solicitações)` antes de abrir a tela."
        explicacao: "`Refresh` busca dados atualizados na lista. O modo do formulário não muda."
  - tipo: quiz
    enunciado: "Onde colocar `Back()` para que a tela só feche se a gravação der certo?"
    opcoes:
      - texto: "No `OnSelect` do botão, depois de `SubmitForm(frmSolicitacao);;`."
        explicacao: "A segunda ação roda mesmo que a primeira falhe. A tela fecharia e a pessoa perderia a mensagem de erro."
      - texto: "Na propriedade `OnVisible` da tela do formulário."
        explicacao: "`OnVisible` roda ao entrar na tela. A pessoa seria mandada de volta sem preencher nada."
      - texto: "Na propriedade `OnSuccess` do formulário."
        correta: true
        explicacao: "`OnSuccess` só roda depois que a fonte de dados confirma a gravação. Em caso de falha, roda `OnFailure`."
  - tipo: quiz
    enunciado: "Dentro da galeria, um rótulo tem `Text` igual a `ThisItem.Status` e aparece com erro. Como corrigir, se Status é uma coluna de escolha?"
    opcoes:
      - texto: "Usar `ThisItem.Status.Value`."
        correta: true
        explicacao: "Uma coluna de escolha chega como um registro. O texto da opção está no campo `Value`."
      - texto: "Usar `Text(ThisItem.Status)`."
        explicacao: "`Text` converte números e datas. Ele não sabe qual campo do registro você quer mostrar."
      - texto: "Usar `galSolicitacoes.Selected.Status`."
        explicacao: "Isso apontaria para o item selecionado em todas as linhas, e ainda faltaria o campo `Value`."
  - tipo: pratico
    enunciado: |
      Sobre o exemplo da aula, acrescente a edição:

      - Na tela de detalhe, um botão **Editar** abre `telaFormulario` com os dados do item.
      - Na tela do formulário, um botão **Cancelar** descarta as mudanças e volta.
      - O título da tela mostra "Nova solicitação" ou "Editar solicitação", conforme o caso.

      Está pronto quando você editar um título, cancelar e ver o valor antigo; editar de novo, salvar e encontrar o valor novo na lista do SharePoint, sem item duplicado.
    solucao: |
      `OnSelect` do botão Editar:

      ```powerfx
      EditForm(frmSolicitacao);;
      Navigate(telaFormulario)
      ```

      `OnSelect` do botão Cancelar:

      ```powerfx
      ResetForm(frmSolicitacao);;
      Back()
      ```

      `Text` do rótulo de título:

      ```powerfx
      If(
          frmSolicitacao.Mode = FormMode.New;
          "Nova solicitação";
          "Editar solicitação"
      )
      ```

      O mesmo formulário serve aos dois casos, porque o modo decide se `SubmitForm` cria ou altera. Se apareceu um item duplicado, o formulário estava no modo de criação: confira se o botão Editar chama `EditForm` antes de navegar.
---

A maioria dos aplicativos de negócio repete quatro movimentos: ver a lista, abrir um item, criar e corrigir. No Power Apps, dois controles dão conta disso. A **galeria** mostra muitos registros, e o **formulário** trabalha com um só.

## Conectar a lista e mostrar na galeria

Use o app da aula anterior. À esquerda, abra **Dados > Adicionar dados**, procure **SharePoint**, escolha o site e marque a lista "Solicitações". A partir daí, `Solicitações` é uma tabela que você pode citar nas fórmulas.

Em `telaLista`, insira uma galeria vertical em branco, chame de `galSolicitacoes` e defina `Items`:

```powerfx
Sort(Solicitações; Data; SortOrder.Descending)
```

Selecione a primeira linha da galeria, que é o **modelo**. O que você desenha nela se repete em todas. Insira três rótulos, com estas propriedades `Text`:

```powerfx
ThisItem.Título
```

```powerfx
ThisItem.Status.Value
```

```powerfx
ThisItem.Solicitante.DisplayName
```

`ThisItem` é o registro da linha. Status é uma coluna de escolha e Solicitante é uma coluna de pessoa, então cada uma chega como um **registro**, um pacote de campos. Você precisa dizer qual campo quer: `Value` para escolha e pesquisa, `DisplayName` ou `Email` para pessoa.

O nome da primeira coluna depende do idioma do site: pode aparecer como `Título` ou `Title`. Use o que o preenchimento automático mostrar.

## Selected liga a galeria ao detalhe

Quando alguém toca em uma linha, a galeria guarda o registro em `galSolicitacoes.Selected`. É essa propriedade que conecta as telas.

No `OnSelect` da galeria:

```powerfx
Navigate(telaDetalhe; ScreenTransition.Cover)
```

Em `telaDetalhe`, insira um **Formulário de exibição** e defina `DataSource` como `Solicitações` e `Item` como:

```powerfx
galSolicitacoes.Selected
```

O formulário cria um **cartão** (card) para cada campo. Em **Editar campos**, escolha quais aparecem e em que ordem.

## Criar um registro com o formulário de edição

Crie `telaFormulario`, insira um **Formulário de edição** e chame de `frmSolicitacao`. O `DataSource` é `Solicitações`, e o `Item` é `galSolicitacoes.Selected`. Deixe os campos Título, Solicitante, Data e Área. O Status fica de fora, porque a lista já usa `Aberta` como valor padrão.

O formulário tem três **modos**:

| Função | Modo | Efeito de `SubmitForm` |
|---|---|---|
| `NewForm` | Criação, com valores padrão | Cria um registro |
| `EditForm` | Edição do registro em `Item` | Altera o registro |
| `ViewForm` | Somente leitura | Nenhum |

No botão "Nova solicitação" da lista, prepare o modo antes de abrir a tela:

```powerfx
NewForm(frmSolicitacao);;
Navigate(telaFormulario)
```

No botão Salvar, o `OnSelect` só pede a gravação:

```powerfx
SubmitForm(frmSolicitacao)
```

O que vem depois depende do resultado, e por isso mora em duas propriedades do próprio formulário. Em `OnSuccess`:

```powerfx
Notify("Solicitação salva"; NotificationType.Success);;
Back()
```

Em `OnFailure`:

```powerfx
Notify(frmSolicitacao.Error; NotificationType.Error)
```

`SubmitForm` valida os campos obrigatórios antes de gravar. Se algo falta, nada vai para o SharePoint, `OnFailure` roda e a pessoa continua na tela com o que digitou.

Teste: aperte F5, crie uma solicitação e abra a lista no SharePoint. O item precisa estar lá com Status `Aberta`. A mensagem na tela não substitui essa conferência.

Se quiser evitar dois toques seguidos em Salvar, desative o botão enquanto não há nada para enviar. Na propriedade `DisplayMode`:

```powerfx
If(frmSolicitacao.Unsaved; DisplayMode.Edit; DisplayMode.Disabled)
```

## Erros comuns

**O formulário aparece vazio com "Nenhum item a exibir".** Ele está no modo de edição sem um registro em `Item`. Chame `NewForm` para criar, ou selecione uma linha.

**Navegar no botão Salvar.** Em `SubmitForm(frm);; Back()`, a tela fecha mesmo com erro. Deixe a navegação em `OnSuccess`.

**Esquecer de trocar o modo.** Depois de uma gravação bem-sucedida, o formulário volta sozinho para o modo de edição. Chame `NewForm` toda vez que for criar.

**Cartão bloqueado.** Para mudar certas propriedades de um cartão, selecione-o e use **Desbloquear para alterar propriedades** na guia **Avançado**. Faça isso só quando precisar: desbloqueado, ele deixa de acompanhar ajustes automáticos.

**Coluna nova não aparece.** O app guarda uma cópia da estrutura da lista. Em **Dados**, abra os três pontos da fonte e escolha **Atualizar**.

**Usar formulário dentro de uma galeria.** Não é suportado. O formulário fica na tela ou em um contêiner.

## O que levar daqui

- A galeria mostra vários registros, e o formulário trabalha com um.
- `galeria.Selected` é o elo entre a lista e o detalhe.
- Escolha e pesquisa usam `.Value`. Pessoa usa `.DisplayName` ou `.Email`.
- Defina o modo com `NewForm` ou `EditForm` antes de abrir o formulário.
- O que acontece depois de salvar fica em `OnSuccess` e `OnFailure`.
