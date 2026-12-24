---
titulo: Patch, validação e tratamento de erro
resumo: Ler um Patch e prever o que ele grava, reconhecer o formato das colunas do SharePoint e entender como IfError separa sucesso de falha.
nivel: intermediario
tipo: aula
duracaoMin: 75
objetivos:
  - Escolher entre SubmitForm e Patch
  - Prever o registro que resulta de um Patch
  - Reconhecer o formato de colunas de escolha, pesquisa e pessoa do SharePoint
  - Explicar o que acontece quando uma gravação falha, com e sem IfError
videos:
  - youtubeId: "ikLYbFJY5Ew"
    titulo: "COMO DAR PATCH EM UMA COLUNA DE PESSOA OU MULTIPLAS PESSOAS SHAREPOINT LIST E POWER APPS CANVAS"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 867
    descricao: "Mostra o registro que o SharePoint espera em uma coluna de pessoa, o formato mais difícil desta aula."
  - youtubeId: "N1WA86JlAe0"
    titulo: "Verificando por erros aos enviar dados com a função Patch no Power Apps."
    canal: "Rudimar | Microsoft MVP"
    idioma: pt
    duracaoSeg: 551
    descricao: "Mostra como saber se a gravação deu certo e avisar a pessoa. Compare com a versão que usa IfError, no texto da aula."
referencias:
  - titulo: Função Patch
    url: https://learn.microsoft.com/pt-br/power-platform/power-fx/reference/function-patch
    descricao: Sintaxe para criar, alterar e gravar vários registros, com exemplos e resultados.
    tipo: documentacao
  - titulo: Funções Error, IfError, IsError e IsBlankOrError
    url: https://learn.microsoft.com/pt-br/power-platform/power-fx/reference/function-iferror
    descricao: Como detectar uma falha, ler FirstError e parar a sequência de ações.
    tipo: documentacao
  - titulo: Valores padrão para tipos complexos do SharePoint
    url: https://www.microsoft.com/en-us/power-platform/blog/power-apps/default-values-for-complex-sharepoint-types/
    descricao: Em inglês, no blog oficial. Mostra o formato das colunas de escolha, pesquisa e pessoa. É de 2018, mas o formato continua o mesmo.
    tipo: artigo
  - titulo: Microsoft Learn - Executar atualizações personalizadas
    url: https://learn.microsoft.com/pt-br/training/modules/perform-custom-updates-powerapps-canvas-app/
    descricao: Módulo em português, no navegador, sobre Patch, Defaults e Remove. Leia as três primeiras unidades, pule o exercício com a galeria e responda à "Avaliação do módulo". Entrar com uma conta gratuita só é preciso para registrar o resultado.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "A tela de detalhe terá um botão **Recusar**, que muda só o Status da solicitação aberta, sem mostrar campos para preencher. O que combina melhor com esse caso?"
    opcoes:
      - texto: "Um formulário de edição, porque toda gravação precisa de um."
        explicacao: "O formulário é um dos caminhos. Aqui não há nada para a pessoa preencher."
      - texto: "`NewForm` seguido de `SubmitForm`, para gravar o novo status."
        explicacao: "`NewForm` prepara a criação de um registro. O resultado seria um item a mais na lista."
      - texto: "`Patch`, com o registro aberto como base e só o campo Status."
        correta: true
        explicacao: "Mudar poucos campos sem formulário é o caso típico do `Patch`. Os outros campos ficam como estavam."
      - texto: "`Collect`, com uma linha que tenha o ID e o novo status."
        explicacao: "`Collect` acrescenta linhas. Ele não altera um registro que já existe."
  - tipo: quiz
    enunciado: |
      Este é o item 2 da lista:

      | ID | Título | Status | Área |
      |---|---|---|---|
      | 2 | Comprar cadeiras | Em análise | Operações |

      O app executa:

      ```powerfx
      Patch(
          Solicitações;
          LookUp(Solicitações; ID = 2);
          {Status: {Value: "Aprovada"}}
      )
      ```

      Como fica a lista?
    opcoes:
      - texto: "O item 2 fica com Status Aprovada, e Título e Área continuam iguais."
        correta: true
        explicacao: "A base veio da fonte, então o `Patch` altera aquele registro. Só os campos citados mudam."
      - texto: "O item 2 fica com Status Aprovada, e Título e Área ficam em branco."
        explicacao: "Isso aconteceria se o registro inteiro fosse substituído. Veja o que o `Patch` faz com os campos que não foram citados."
      - texto: "Surge um item 3 com Status Aprovada, e o item 2 não muda."
        explicacao: "Para criar, a base teria que ser outra. `LookUp` devolve um registro que já existe."
      - texto: "Todos os itens da lista ficam com Status Aprovada."
        explicacao: "O segundo argumento aponta para um único registro."
  - tipo: quiz
    enunciado: "Qual valor grava corretamente a opção \"Aprovada\" na coluna Status, do tipo escolha, no SharePoint?"
    opcoes:
      - texto: "`{Status: \"Aprovada\"}`"
        explicacao: "A coluna de escolha espera um registro. Um texto solto dá erro de tipo."
      - texto: "`{Status.Value: \"Aprovada\"}`"
        explicacao: "`.Value` serve para ler. Na gravação, o nome do campo é o da coluna, sem ponto."
      - texto: "`{Status: {DisplayName: \"Aprovada\"}}`"
        explicacao: "O valor precisa ser um registro, mas esse campo pertence a colunas de pessoa."
      - texto: "`{Status: {Value: \"Aprovada\"}}`"
        correta: true
        explicacao: "A coluna recebe um registro com o campo `Value`, no mesmo formato em que ela é lida."
  - tipo: quiz
    enunciado: "O que faz `Patch(Solicitações; Defaults(Solicitações); {Título: \"Monitor\"})`?"
    opcoes:
      - texto: "Volta o primeiro registro da lista aos valores padrão."
        explicacao: "A base não aponta para nenhum registro existente. Pense no que `Defaults` devolve."
      - texto: "Cria um registro com o título informado e os valores padrão da lista."
        correta: true
        explicacao: "`Defaults` devolve um registro com os padrões da fonte. Usá-lo como base diz ao `Patch` para criar."
      - texto: "Muda para Monitor o título de todos os registros."
        explicacao: "`Patch` age sobre a base que recebeu, e não sobre a lista inteira."
      - texto: "Define Monitor como título padrão dos próximos registros."
        explicacao: "Os padrões são definidos na lista. `Defaults` só lê esses valores."
  - tipo: quiz
    enunciado: "Um botão tem `Patch(Solicitações; …);; Patch(Históricos; …)`, sem `IfError`. A primeira gravação falha. O que acontece com a segunda?"
    opcoes:
      - texto: "Não roda, porque o app interrompe a sequência no primeiro erro."
        explicacao: "É o que se espera de muitas linguagens, mas aqui cada ação encadeada responde só por si."
      - texto: "Roda, e no final as duas são desfeitas."
        explicacao: "Não há transação entre listas do SharePoint. O que foi gravado permanece."
      - texto: "Roda normalmente, e o histórico fica sem a solicitação."
        correta: true
        explicacao: "Encadear com `;;` não cria dependência. Para só continuar em caso de sucesso, as gravações precisam estar dentro de `IfError`."
      - texto: "Espera até que a primeira consiga gravar."
        explicacao: "Não há nova tentativa automática. A sequência segue adiante."
  - tipo: quiz
    enunciado: |
      A sessão da pessoa expirou, e o `Patch` falha. O que ela vê ao tocar em Salvar?

      ```powerfx
      IfError(
          Patch(Solicitações; Defaults(Solicitações); {Título: txtTitulo.Text});
          Notify("Não foi possível salvar"; NotificationType.Error);
          Reset(txtTitulo);;
          Notify("Solicitação registrada"; NotificationType.Success)
      )
      ```
    opcoes:
      - texto: "A mensagem de erro, com o título ainda preenchido."
        correta: true
        explicacao: "Com a falha, só o segundo argumento roda. O `Reset` e a mensagem de sucesso estão no terceiro, que exige gravação sem erro."
      - texto: "A mensagem de erro, com o título apagado."
        explicacao: "Veja em qual argumento está o `Reset` e quando esse argumento é executado."
      - texto: "As duas mensagens, uma depois da outra."
        explicacao: "Seria assim se tudo estivesse encadeado com `;;`. O `IfError` escolhe um caminho."
      - texto: "Só a mensagem de sucesso, porque o erro foi tratado."
        explicacao: "Tratar o erro é decidir o que fazer com ele. A gravação continua sem ter acontecido."
---

O formulário resolve boa parte dos cadastros. Mas e o botão "Recusar", que muda um único campo? E a tela que grava três solicitações de uma vez? Para esses casos existe o `Patch`, que grava exatamente o que recebeu. O controle vem com uma responsabilidade: validar e tratar o erro passa a ser trabalho de quem escreve a fórmula.

## Formulário ou Patch

| | `SubmitForm` | `Patch` |
|---|---|---|
| Campos obrigatórios | Conferidos antes de enviar | A fórmula precisa conferir |
| Resultado | `OnSuccess` e `OnFailure` | `IfError` |
| Colunas especiais | Prontas nos campos do formulário | O registro é montado na fórmula |
| Melhor para | Cadastro comum | Mudar poucos campos, gravar várias linhas, telas fora do padrão |

O formulário é o ponto de partida. O `Patch` entra quando ele atrapalha.

## A base decide se cria ou altera

`Patch` recebe três coisas: a fonte, o **registro base** e as mudanças. Para alterar, a base é um registro que veio da fonte:

```powerfx
Patch(
    Solicitações;
    LookUp(Solicitações; ID = 1);
    {Título: "Trocar monitor da recepção"}
)
```

`LookUp` devolve o primeiro registro que atende à condição. Veja o item 1 antes e depois:

| | ID | Título | Status | Área |
|---|---|---|---|---|
| Antes | 1 | Trocar monitor | Aberta | TI |
| Depois | 1 | Trocar monitor da recepção | Aberta | TI |

Só o campo citado mudou. Essa é a característica central do `Patch`: o que não aparece nas mudanças fica como estava.

Para criar, a base é `Defaults`, que devolve um registro com os valores padrão da fonte:

```powerfx
Patch(
    Solicitações;
    Defaults(Solicitações);
    {Título: "Comprar mesa"}
)
```

O resultado é um item novo, com o título informado e o Status `Aberta`, que é o padrão definido na lista. Nos dois casos, a função devolve o registro gravado, já com o `ID` que o SharePoint gerou.

## Colunas que são registros

Escolha, pesquisa e pessoa não são textos. Cada uma chega como um registro e precisa ser gravada no mesmo formato:

| Tipo de coluna | Para ler | Para gravar |
|---|---|---|
| Texto | `Título` | `{Título: "Mesa"}` |
| Escolha | `Status.Value` | `{Status: {Value: "Aberta"}}` |
| Pesquisa | `Área.Value` | `{Área: {Id: 3; Value: "TI"}}` |
| Pessoa | `Solicitante.DisplayName` | um registro com `Claims` e outros campos |

Na pesquisa, só o texto não basta, porque duas áreas poderiam ter o mesmo nome. O `Id` diz qual delas é.

Na coluna de pessoa, o campo que identifica o usuário é `Claims`, um texto com um prefixo fixo seguido da conta:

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

Não é preciso decorar esse registro. O que importa é reconhecer que uma pessoa é gravada como registro e que `Claims` precisa apontar para uma conta real.

O texto da escolha tem que ser idêntico ao da lista. `Em analise` e `Em análise` são valores diferentes.

## O que acontece quando a gravação falha

A rede cai, a sessão expira, falta permissão. Compare duas versões do mesmo botão:

```powerfx
// Versão A: ações encadeadas
Patch(Solicitações; Defaults(Solicitações); {Título: txtTitulo.Text});;
Reset(txtTitulo);;
Notify("Solicitação registrada"; NotificationType.Success)
```

```powerfx
// Versão B: com IfError
IfError(
    Patch(Solicitações; Defaults(Solicitações); {Título: txtTitulo.Text});
    Notify($"Não foi possível salvar: {FirstError.Message}"; NotificationType.Error);
    Reset(txtTitulo);;
    Notify("Solicitação registrada"; NotificationType.Success)
)
```

| Quando a gravação falha | Versão A | Versão B |
|---|---|---|
| O item foi gravado? | Não | Não |
| Mensagem que aparece no final | "Solicitação registrada" | "Não foi possível salvar" |
| O texto digitado | É apagado | Continua no campo |

No Power Fx, um erro não interrompe a sequência de ações. Cada uma, separada por `;;`, responde só por si. A versão A comemora uma falha e ainda apaga o trabalho da pessoa.

Leia o `IfError` em três partes, separadas por `;`:

1. **O que tentar**: o `Patch`.
2. **O que fazer se falhar**: avisar. `FirstError.Message` traz o texto do erro.
3. **O que fazer se der certo**: limpar e comemorar. Aqui há duas ações, unidas por `;;`.

## Validar antes e evitar o toque duplo

O `Patch` não confere os campos para mostrar à pessoa o que falta. Quem impede o envio incompleto é a fórmula do botão, na propriedade `DisplayMode`:

```powerfx
If(
    Len(Trim(txtTitulo.Text)) >= 5 && !IsBlank(cmbArea.Selected.Id) && !locSalvando;
    DisplayMode.Edit;
    DisplayMode.Disabled
)
```

O `!` significa "não". O botão fica ativo quando o título tem pelo menos 5 caracteres, há uma área escolhida e nenhuma gravação está em andamento.

| Título | Área | `locSalvando` | Botão |
|---|---|---|---|
| `Mesa` | TI | `false` | Desativado |
| `Comprar mesa` | vazia | `false` | Desativado |
| `Comprar mesa` | TI | `false` | Ativo |
| `Comprar mesa` | TI | `true` | Desativado |

`locSalvando` é uma variável que vira `true` antes do `Patch` e volta a `false` depois. Sem ela, dois toques rápidos criam duas solicitações iguais.

## Confusões comuns

**"Validei na tela, então o dado está protegido."** Quem abre a lista direto não passa pela sua fórmula. Regras que não podem falhar ficam também na lista.

**"O Patch apagou os outros campos."** Ele não mexe no que não foi citado. Se um campo mudou, ele estava nas mudanças.

**"Existem conflitos com alterações no servidor."** Outra pessoa mudou o item depois que o app o leu. É preciso buscar a versão atual, com `Refresh(Solicitações)`, e tentar de novo.

**"Deu erro de tipo no Status."** Quase sempre é um texto solto onde a coluna espera `{Value: ...}`.

## O que levar daqui

- Formulário para cadastros comuns, `Patch` para gravações específicas.
- `Defaults` como base cria. Um registro da fonte como base altera, e só nos campos citados.
- Escolha usa `{Value}`, pesquisa usa `{Id; Value}`, e pessoa usa um registro com `Claims`.
- Com `;;`, a sequência continua depois de um erro. `IfError` separa os dois caminhos.
- Mensagem de sucesso só no ramo de sucesso.
