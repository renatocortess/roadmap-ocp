---
titulo: Patch, validação e tratamento de erro
resumo: Gravar com Patch, validar antes, tratar falhas com IfError e preencher colunas de escolha, pesquisa e pessoa do SharePoint.
nivel: intermediario
tipo: aula
duracaoMin: 120
objetivos:
  - Decidir entre SubmitForm e Patch
  - Criar e alterar registros com Patch
  - Montar o valor de colunas de escolha, pesquisa e pessoa do SharePoint
  - Tratar uma falha de gravação sem perder o que a pessoa digitou
videos:
  - youtubeId: "ikLYbFJY5Ew"
    titulo: "COMO DAR PATCH EM UMA COLUNA DE PESSOA OU MULTIPLAS PESSOAS SHAREPOINT LIST E POWER APPS CANVAS"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 867
    descricao: "Mostra o registro que o SharePoint espera em uma coluna de pessoa, o ponto que mais gera erro nesta aula."
  - youtubeId: "N1WA86JlAe0"
    titulo: "Verificando por erros aos enviar dados com a função Patch no Power Apps."
    canal: "Rudimar | Microsoft MVP"
    idioma: pt
    duracaoSeg: 551
    descricao: "Verifica se a gravação deu certo e avisa a pessoa. Assista depois de fazer o exemplo e compare com a versão que usa IfError."
referencias:
  - titulo: Função Patch
    url: https://learn.microsoft.com/pt-br/power-platform/power-fx/reference/function-patch
    descricao: Sintaxe para criar, alterar e gravar vários registros, com os erros mais comuns.
    tipo: documentacao
  - titulo: Funções Error, IfError, IsError e IsBlankOrError
    url: https://learn.microsoft.com/pt-br/power-platform/power-fx/reference/function-iferror
    descricao: Como detectar uma falha, ler FirstError e parar a sequência de ações.
    tipo: documentacao
  - titulo: Valores padrão para tipos complexos do SharePoint
    url: https://www.microsoft.com/en-us/power-platform/blog/power-apps/default-values-for-complex-sharepoint-types/
    descricao: Em inglês, no blog oficial. Mostra o formato das colunas de escolha, pesquisa e pessoa. É de 2018, mas o formato continua o mesmo.
    tipo: artigo
exercicios:
  - tipo: quiz
    enunciado: "Qual valor grava corretamente a opção \"Aprovada\" na coluna Status, do tipo escolha, no SharePoint?"
    opcoes:
      - texto: "`{Status: \"Aprovada\"}`"
        explicacao: "A coluna de escolha espera um registro. Um texto solto dá erro de tipo."
      - texto: "`{Status.Value: \"Aprovada\"}`"
        explicacao: "`.Value` serve para ler. Na gravação, o nome do campo é `Status`, e o registro vai como valor."
      - texto: "`{Status: {Value: \"Aprovada\"}}`"
        correta: true
        explicacao: "A coluna recebe um registro com o campo `Value`, no mesmo formato em que ela é lida."
  - tipo: quiz
    enunciado: "O que faz `Patch(Solicitações; Defaults(Solicitações); {Título: \"Monitor\"})`?"
    opcoes:
      - texto: "Cria um registro novo, com os valores padrão da lista e o título informado."
        correta: true
        explicacao: "`Defaults` devolve um registro em branco com os padrões da fonte. Usá-lo como base diz ao `Patch` para criar."
      - texto: "Altera o título de todos os registros que estão com valores padrão."
        explicacao: "`Patch` age sobre o registro que você passa como base, e `Defaults` não aponta para nenhum existente."
      - texto: "Volta o primeiro registro da lista aos valores padrão."
        explicacao: "Para alterar um registro, a base precisa vir da fonte, como `galSolicitacoes.Selected` ou `LookUp`."
  - tipo: quiz
    enunciado: "Um botão tem `Patch(Solicitações; …);; Patch(Históricos; …)`, e a primeira gravação falha. O que acontece com a segunda?"
    opcoes:
      - texto: "Não roda, porque o app interrompe a sequência no primeiro erro."
        explicacao: "É o que se espera de outras linguagens, mas no Power Fx o erro fica restrito a cada ação encadeada."
      - texto: "Roda, e as duas são desfeitas no final."
        explicacao: "Não há transação entre listas do SharePoint. O que foi gravado permanece."
      - texto: "Roda normalmente, e o histórico fica sem a solicitação correspondente."
        correta: true
        explicacao: "Encadear com `;;` não cria dependência. Para só continuar em caso de sucesso, coloque as duas gravações dentro de `IfError`."
  - tipo: pratico
    enunciado: |
      Complete o painel de confirmação da aula anterior: o botão **Sim** deve mudar o Status da solicitação selecionada para `Recusada`.

      - Se der certo, mostre uma mensagem de sucesso e volte para a lista.
      - Se falhar, mostre a mensagem do erro e continue na tela, com o painel aberto.
      - Só é possível recusar uma solicitação com Status `Aberta` ou `Em análise`.

      Está pronto quando a lista no SharePoint mostrar o novo Status, com os outros campos intactos. Teste também a falha: peça ao mentor para tirar sua permissão de edição em uma lista de teste.
    solucao: |
      `DisplayMode` do botão Recusar:

      ```powerfx
      If(
          galSolicitacoes.Selected.Status.Value = "Aberta" ||
          galSolicitacoes.Selected.Status.Value = "Em análise";
          DisplayMode.Edit;
          DisplayMode.Disabled
      )
      ```

      `OnSelect` do botão Sim:

      ```powerfx
      IfError(
          Patch(
              Solicitações;
              LookUp(Solicitações; ID = galSolicitacoes.Selected.ID);
              {Status: {Value: "Recusada"}}
          );
          Notify($"Não foi possível recusar: {FirstError.Message}"; NotificationType.Error);
          UpdateContext({locConfirmar: false});;
          Notify("Solicitação recusada"; NotificationType.Success);;
          Back()
      )
      ```

      O terceiro argumento do `IfError` só roda quando não houve erro. Por isso o painel fecha apenas no sucesso. O `LookUp` busca o registro atual pelo `ID`, comparação que o SharePoint delega. Como o `Patch` só recebe `Status`, os outros campos ficam como estavam.

      Desativar o botão não substitui a regra na fonte. Quem tem acesso à lista ainda pode mudar o status por lá.
---

O formulário resolve boa parte dos cadastros. Mas e o botão "Recusar", que muda um único campo? E a tela que grava três solicitações de uma vez? Para esses casos existe o `Patch`, que grava exatamente o que você mandar. Com o controle vem a responsabilidade: validar e tratar o erro agora é com você.

## Formulário ou Patch

| | `SubmitForm` | `Patch` |
|---|---|---|
| Validação de obrigatórios | Automática | Você escreve |
| Resultado | `OnSuccess` e `OnFailure` | `IfError` |
| Colunas especiais | Prontas nos cartões | Você monta o registro |
| Melhor para | Cadastro comum | Mudar poucos campos, gravar várias linhas, telas fora do padrão |

Comece pelo formulário. Passe para o `Patch` quando ele atrapalhar.

## Criar e alterar

`Patch` recebe a fonte, o **registro base** e as mudanças. O registro base decide se é criação ou alteração.

Para alterar, a base vem da fonte:

```powerfx
Patch(
    Solicitações;
    galSolicitacoes.Selected;
    {Título: "Monitor 27 polegadas"}
)
```

Para criar, a base é `Defaults`:

```powerfx
Patch(
    Solicitações;
    Defaults(Solicitações);
    {Título: "Monitor 27 polegadas"}
)
```

Só os campos citados mudam. A função devolve o registro gravado, já com o `ID` que o SharePoint gerou.

## Colunas de escolha, pesquisa e pessoa

Essas colunas são registros, e cada tipo tem o seu formato.

**Escolha** pede o campo `Value`, com o texto idêntico ao da lista:

```powerfx
{Status: {Value: "Aberta"}}
```

**Pesquisa** pede `Id` e `Value`. Só o texto não basta, porque duas áreas poderiam ter o mesmo nome. Em vez de montar à mão, ofereça as opções com `Choices` em uma caixa de combinação `cmbArea`, com seleção única. A propriedade `Items` fica assim:

```powerfx
Choices(Solicitações.Área)
```

O item escolhido já traz os dois campos:

```powerfx
{Área: {Id: cmbArea.Selected.Id; Value: cmbArea.Selected.Value}}
```

**Pessoa** pede um registro que identifique o usuário no Microsoft 365. O campo que faz isso é `Claims`, um texto com um prefixo fixo seguido do e-mail:

```powerfx
{
    Solicitante: {
        Claims: "i:0#.f|membership|" & Lower(User().Email);
        DisplayName: User().FullName;
        Email: User().Email;
        Department: "";
        JobTitle: "";
        Picture: ""
    }
}
```

Os três últimos campos vão vazios, porque o SharePoint os preenche a partir do diretório. Se a gravação falhar, coloque em um rótulo o `Claims` de um item já existente, como `galSolicitacoes.Selected.Solicitante.Claims`, e compare com o que você montou. O formato pode variar para grupos e contas externas.

## Exemplo: gravar uma solicitação com validação

A tela tem `txtTitulo`, `cmbArea` e o botão `btnSalvar`. Primeiro, impeça o envio incompleto. `DisplayMode` do botão:

```powerfx
If(
    Len(Trim(txtTitulo.Text)) >= 5 &&
    !IsBlank(cmbArea.Selected.Id) &&
    !locSalvando;
    DisplayMode.Edit;
    DisplayMode.Disabled
)
```

Mostre ao lado do campo o que falta. Um botão apagado sem explicação só irrita. Agora o `OnSelect`:

```powerfx
UpdateContext({locSalvando: true});;
IfError(
    Patch(
        Solicitações;
        Defaults(Solicitações);
        {
            Título: Trim(txtTitulo.Text);
            Data: Today();
            Status: {Value: "Aberta"};
            Área: {Id: cmbArea.Selected.Id; Value: cmbArea.Selected.Value};
            Solicitante: {
                Claims: "i:0#.f|membership|" & Lower(User().Email);
                DisplayName: User().FullName;
                Email: User().Email;
                Department: "";
                JobTitle: "";
                Picture: ""
            }
        }
    );
    Notify($"Não foi possível salvar: {FirstError.Message}"; NotificationType.Error);
    Reset(txtTitulo);;
    Reset(cmbArea);;
    Notify("Solicitação registrada"; NotificationType.Success);;
    Back()
);;
UpdateContext({locSalvando: false})
```

Leia o `IfError` em três partes: o que tentar, o que fazer se falhar e o que fazer se der certo. No caso de falha, os campos continuam preenchidos, e a pessoa pode tentar de novo.

`locSalvando` desativa o botão enquanto a gravação acontece. Sem isso, dois toques rápidos criam duas solicitações.

Para gravar o rascunho da aula anterior, repita um `Patch` por linha com `ForAll`:

```powerfx
ForAll(
    colRascunho As linha;
    Patch(
        Solicitações;
        Defaults(Solicitações);
        {Título: linha.Titulo; Data: Today(); Status: {Value: "Aberta"}}
    )
)
```

`As linha` dá um nome ao registro da vez e evita confusão com as colunas da lista.

## Erros comuns

**Gravar sem `IfError`.** Se a sessão expirou ou falta permissão, a sequência continua e a tela mostra "Salvo". Mensagem de sucesso só no ramo de sucesso.

**Conflito de edição.** "Existem conflitos com alterações no servidor" indica que outra pessoa mudou o item depois que o app o leu. Chame `Refresh(Solicitações)` e tente de novo.

**Pessoa que não existe no diretório.** O `Claims` precisa apontar para uma conta real. Em empresas onde o nome de entrada difere do e-mail, confirme com o mentor qual dos dois usar.

**Texto de escolha com acento diferente.** `Em analise` e `Em análise` são valores distintos. Guarde os textos em uma fórmula nomeada.

**Validar só na tela.** Marque também a coluna como obrigatória na lista. O app não é a única porta de entrada.

## O que levar daqui

- Formulário para cadastros comuns, `Patch` para gravações específicas.
- `Defaults` como base cria. Um registro da fonte como base altera.
- Escolha usa `{Value}`, pesquisa usa `{Id; Value}` e pessoa usa um registro com `Claims`.
- `IfError` separa o caminho da falha do caminho do sucesso.
- Bloqueie o botão durante a gravação para não duplicar registros.
