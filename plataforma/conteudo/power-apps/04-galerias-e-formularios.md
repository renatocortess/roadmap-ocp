---
titulo: Galerias e formulários
resumo: Entender como a galeria lista registros, como ela se liga ao formulário e o que acontece quando alguém cria, edita ou falha ao salvar.
nivel: basico
tipo: aula
duracaoMin: 65
objetivos:
  - Prever o que uma galeria mostra a partir das propriedades Items e ThisItem
  - Explicar o papel da propriedade Selected
  - Diferenciar os modos de um formulário e o efeito de SubmitForm em cada um
  - Escolher onde colocar o que acontece depois de salvar
videos:
  - youtubeId: "0mJ4EaIo0As"
    titulo: "[Power Apps] Aprenda a Editar Dados com Formulários e Galerias"
    canal: "Karine Lago"
    idioma: pt
    duracaoSeg: 1854
    descricao: "Liga galeria e formulário com Selected, ViewForm, EditForm, NewForm e SubmitForm, exatamente o caminho desta aula. É de 2022; o editor mudou de aparência, as funções não."
  - youtubeId: "V3pUyGXCelw"
    titulo: "Power Apps - Como Criar um App de Cadastro do Zero"
    canal: "Bruno Rogatto"
    idioma: pt
    duracaoSeg: 1073
    descricao: "Mostra um app de cadastro completo, do começo ao fim. Bom para ver a sequência inteira funcionando depois de ler a aula."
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
  - titulo: Microsoft Learn - Fórmulas com tabelas e registros
    url: https://learn.microsoft.com/pt-br/training/modules/author-basic-formula-tables-records-powerapps/
    descricao: Módulo em português, no navegador, sobre a diferença entre tabela e registro. Leia "Registros e tabelas" e "Filtrar sua tabela", pule o exercício prático e responda à "Avaliação do módulo". Entrar com uma conta gratuita só é preciso para registrar o resultado.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: |
      A lista Solicitações tem estes itens:

      | ID | Título | Data |
      |---|---|---|
      | 1 | Trocar monitor | 02/03/2026 |
      | 2 | Comprar cadeiras | 03/03/2026 |
      | 3 | Nota fiscal em atraso | 05/03/2026 |
      | 4 | Trocar teclado | 09/03/2026 |

      A propriedade `Items` da galeria é `Sort(Solicitações; Data; SortOrder.Descending)`. A pessoa toca na **segunda** linha. O que devolve `galSolicitacoes.Selected.Título`?
    opcoes:
      - texto: "`Comprar cadeiras`"
        explicacao: "Esse é o segundo item na ordem da lista. A galeria mostra os registros na ordem que `Items` define."
      - texto: "`Trocar teclado`"
        explicacao: "Esse item é o mais recente. Confira em que linha ele aparece."
      - texto: "`Nota fiscal em atraso`"
        correta: true
        explicacao: "Da data mais recente para a mais antiga, a ordem é teclado, nota fiscal, cadeiras e monitor. `Selected` guarda o registro da linha tocada."
      - texto: "Os quatro títulos, porque `Selected` aponta para a galeria inteira."
        explicacao: "`Selected` é um registro só. A tabela com todos fica em `Items`."
  - tipo: quiz
    enunciado: "A pessoa toca em **Nova solicitação**, e o formulário abre com os dados do último item visto. Ao salvar, esse item é alterado. O que faltou no botão?"
    opcoes:
      - texto: "Chamar `NewForm(frmSolicitacao)` antes de abrir a tela."
        correta: true
        explicacao: "`NewForm` põe o formulário no modo de criação. Nesse modo, a propriedade `Item` é ignorada, e `SubmitForm` cria um registro."
      - texto: "Chamar `ResetForm(frmSolicitacao)` antes de abrir a tela."
        explicacao: "`ResetForm` descarta alterações, mas o formulário continua apontando para o item selecionado."
      - texto: "Chamar `EditForm(frmSolicitacao)` antes de abrir a tela."
        explicacao: "Esse é o modo em que o formulário já está, e é por isso que ele altera o item existente."
      - texto: "Chamar `SubmitForm(frmSolicitacao)` antes de abrir a tela."
        explicacao: "`SubmitForm` pede a gravação. Chamado antes, ele gravaria o que já estava no formulário."
  - tipo: quiz
    enunciado: "Onde colocar `Back()` para que a tela só feche se a gravação der certo?"
    opcoes:
      - texto: "No `OnSelect` do botão, logo depois de `SubmitForm(frmSolicitacao);;`."
        explicacao: "A segunda ação roda mesmo que a primeira falhe. A tela fecharia, e a pessoa perderia a mensagem de erro."
      - texto: "Na propriedade `OnVisible` da tela do formulário."
        explicacao: "`OnVisible` roda ao entrar na tela. A pessoa seria mandada de volta sem preencher nada."
      - texto: "Na propriedade `OnFailure` do formulário."
        explicacao: "Essa propriedade roda no caso contrário ao que se quer."
      - texto: "Na propriedade `OnSuccess` do formulário."
        correta: true
        explicacao: "`OnSuccess` só roda depois que a fonte de dados confirma a gravação."
  - tipo: quiz
    enunciado: "Status é uma coluna de escolha. Dentro da galeria, um rótulo com `Text` igual a `ThisItem.Status` dá erro. Como corrigir?"
    opcoes:
      - texto: "Usar `Text(ThisItem.Status)`."
        explicacao: "`Text` converte números e datas. Ele não sabe qual campo do registro mostrar."
      - texto: "Usar `ThisItem.Status.Value`."
        correta: true
        explicacao: "Uma coluna de escolha chega como um registro. O texto da opção está no campo `Value`."
      - texto: "Usar `ThisItem.Status.DisplayName`."
        explicacao: "Esse campo existe em outro tipo de coluna. Reveja qual campo cada tipo oferece."
      - texto: "Usar `galSolicitacoes.Selected.Status`."
        explicacao: "Todas as linhas mostrariam o item selecionado, e o valor continuaria sendo um registro."
  - tipo: quiz
    enunciado: "Área é obrigatória e ficou vazia. A pessoa toca em Salvar, que executa `SubmitForm(frmSolicitacao)`. O que acontece?"
    opcoes:
      - texto: "O item é criado sem a área, e a lista mostra o campo em branco."
        explicacao: "`SubmitForm` confere os campos obrigatórios antes de enviar qualquer coisa."
      - texto: "O formulário é limpo, para a pessoa começar de novo."
        explicacao: "Uma falha não apaga o que foi digitado. O modo do formulário também não muda."
      - texto: "Nada é gravado, `OnFailure` roda, e os campos continuam preenchidos."
        correta: true
        explicacao: "A validação barra o envio. A pessoa vê o erro, completa o campo e tenta de novo."
      - texto: "O item é criado, e `OnFailure` avisa que falta a área."
        explicacao: "`OnFailure` indica que a gravação não aconteceu. As duas coisas não ocorrem juntas."
  - tipo: quiz
    enunciado: "Logo depois de criar uma solicitação com sucesso, um menu abre a tela do formulário só com `Navigate(telaFormulario)`. Em que modo o formulário aparece?"
    opcoes:
      - texto: "Criação, porque foi o último modo usado."
        explicacao: "Foi o último modo pedido, mas uma gravação com sucesso muda o modo do formulário."
      - texto: "Somente leitura, porque o registro já foi salvo."
        explicacao: "Esse modo só entra em cena quando alguém chama `ViewForm`."
      - texto: "Edição, porque ele volta a esse modo depois de gravar."
        correta: true
        explicacao: "Depois do sucesso em modo de criação, o formulário passa para edição. Por isso `NewForm` precisa ser chamado toda vez que alguém for criar."
      - texto: "Nenhum, porque navegar reinicia o formulário."
        explicacao: "Navegar não reinicia nada. Os controles de uma tela mantêm o estado."
---

A maioria dos aplicativos de negócio repete quatro movimentos: ver a lista, abrir um item, criar e corrigir. No Power Apps, dois controles dão conta disso. A **galeria** mostra muitos registros, e o **formulário** trabalha com um só. Os defeitos mais comuns nascem no caminho entre os dois.

## Tabela, registro e campo

Três palavras aparecem em toda fórmula de dados:

- **Tabela**: o conjunto. `Solicitações` é a lista inteira do SharePoint.
- **Registro**: uma linha, com todos os seus campos.
- **Campo**: um valor dentro da linha, como o Título.

A galeria recebe uma tabela. O formulário recebe um registro. Trocar um pelo outro é um erro de tipo, e o editor recusa.

## A galeria repete um modelo

A propriedade `Items` diz qual tabela a galeria mostra e em que ordem:

```powerfx
Sort(Solicitações; Data; SortOrder.Descending)
```

Com estes três itens na lista:

| ID | Título | Solicitante | Status | Data |
|---|---|---|---|---|
| 1 | Trocar monitor | Ana | Aberta | 02/03/2026 |
| 2 | Comprar cadeiras | Bruno | Em análise | 03/03/2026 |
| 3 | Nota fiscal em atraso | Carla | Aberta | 05/03/2026 |

a galeria mostra o 3, depois o 2, depois o 1. A lista no SharePoint não muda de ordem: `Sort` devolve uma tabela nova.

A primeira linha da galeria é o **modelo**. O que se desenha nela se repete em todas. Dentro do modelo, `ThisItem` é o registro da linha:

| Fórmula no rótulo | Na linha do item 2 |
|---|---|
| `ThisItem.Título` | Comprar cadeiras |
| `ThisItem.Status.Value` | Em análise |
| `ThisItem.Solicitante.DisplayName` | Bruno |

Por que `.Value` e `.DisplayName`? Status é uma coluna de escolha, e Solicitante é uma coluna de pessoa. Cada uma chega como um registro, um pacote de campos, e é preciso dizer qual deles mostrar. Escolha e pesquisa usam `Value`. Pessoa usa `DisplayName` ou `Email`. Texto, número e data são valores simples e não precisam disso.

## Selected liga a lista ao detalhe

Quando alguém toca em uma linha, a galeria guarda aquele registro em `galSolicitacoes.Selected`. As outras telas leem dali.

A tela de detalhe tem um formulário de exibição com duas propriedades:

- `DataSource`, a fonte: `Solicitações`.
- `Item`, o registro a mostrar: `galSolicitacoes.Selected`.

Ninguém copia dados de uma tela para a outra. O formulário aponta para a seleção, e quando ela muda, ele muda junto.

## O modo decide o que o formulário faz

O **formulário de edição** serve para criar e para alterar. O que muda é o **modo**:

| Função | Modo | O que aparece | Efeito de `SubmitForm` |
|---|---|---|---|
| `NewForm` | Criação | Valores padrão; `Item` é ignorado | Cria um registro |
| `EditForm` | Edição | O registro de `Item` | Altera o registro |
| `ViewForm` | Somente leitura | O registro de `Item` | Nenhum |

O botão "Nova solicitação" prepara o modo e só depois abre a tela:

```powerfx
NewForm(frmSolicitacao);;
Navigate(telaFormulario)
```

O botão "Editar" faz o mesmo com `EditForm`. O formulário é um só, e o título da tela pode ler o modo:

```powerfx
If(frmSolicitacao.Mode = FormMode.New; "Nova solicitação"; "Editar solicitação")
```

Um detalhe causa muita confusão: depois de criar com sucesso, o formulário volta sozinho para o modo de edição. Quem confia no "último modo usado" acaba alterando um item no lugar de criar outro.

`ResetForm` descarta o que a pessoa digitou. É o que faz o botão Cancelar, seguido de `Back()`. Se o formulário estava em criação, ele também volta para edição.

## Salvar é um pedido, e a resposta vem depois

O botão Salvar só pede a gravação:

```powerfx
SubmitForm(frmSolicitacao)
```

Primeiro, `SubmitForm` confere os campos obrigatórios. Se estiver tudo certo, envia os dados à fonte. O que vem depois depende do resultado, e por isso mora em duas propriedades do formulário:

| Propriedade | Quando roda | Fórmula do exemplo |
|---|---|---|
| `OnSuccess` | A fonte confirmou | `Notify("Solicitação salva"; NotificationType.Success);; Back()` |
| `OnFailure` | A validação ou a gravação falhou | `Notify(frmSolicitacao.Error; NotificationType.Error)` |

Acompanhe uma tentativa que falha e depois dá certo:

| Passo | O que acontece | Modo |
|---|---|---|
| Toque em Nova solicitação | Campos vazios | Criação |
| Salvar sem a Área | `OnFailure` mostra o erro, e o texto digitado fica | Criação |
| Preencher a Área e salvar | O item é criado, `OnSuccess` avisa e volta | Edição |

## Confusões comuns

**Navegar no botão Salvar.** Em `SubmitForm(frmSolicitacao);; Back()`, a segunda ação não espera nem pergunta se a primeira deu certo. A tela fecha com erro e tudo.

**Confiar na mensagem, e não na lista.** "Solicitação salva" escrito no `OnSelect` do botão aparece até quando nada foi gravado. A mensagem de sucesso só diz a verdade em `OnSuccess`.

**O formulário vazio com "Nenhum item a exibir".** Ele está em modo de edição, sem registro em `Item`. Falta uma seleção na galeria ou a chamada a `NewForm`.

**Usar `ThisItem` fora da galeria.** Ele só existe dentro de cada linha. Nas outras telas, quem guarda o registro é `Selected`.

**Colocar um formulário dentro da galeria.** Não é suportado. A galeria repete o modelo, e o formulário trabalha com um registro só.

## O que levar daqui

- A galeria recebe uma tabela, e o formulário recebe um registro.
- `galeria.Selected` é o elo entre a lista e o detalhe.
- Escolha e pesquisa usam `.Value`. Pessoa usa `.DisplayName` ou `.Email`.
- O modo decide se `SubmitForm` cria ou altera, e ele volta para edição depois de criar.
- O que depende do resultado fica em `OnSuccess` e `OnFailure`.
