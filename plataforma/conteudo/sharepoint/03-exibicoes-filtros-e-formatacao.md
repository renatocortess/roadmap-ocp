---
titulo: Exibições, filtros e formatação de colunas
resumo: Mostrar a mesma lista de formas diferentes para cada público e destacar o Status com cores.
nivel: intermediario
tipo: aula
duracaoMin: 80
objetivos:
  - Criar uma exibição pública com filtro, ordenação e agrupamento
  - Filtrar pelo usuário atual com [Eu] e por data com [Hoje]
  - Aplicar cores a uma coluna de escolha usando JSON
  - Explicar por que uma exibição filtrada não protege os dados
videos:
  - youtubeId: "PK3VMUmCk1I"
    titulo: "Criar, alterar ou excluir um modo de exibição de lista ou biblioteca"
    canal: "Colaborativismo"
    idioma: pt
    duracaoSeg: 146
    descricao: "Em pouco mais de dois minutos, mostra como criar, alterar e excluir uma exibição. É de 2023. Use como aquecimento antes do passo a passo."
  - youtubeId: "Wt99oS9MyfI"
    titulo: "Format SharePoint Column with JSON - Status Indicator Colors"
    canal: "sme"
    idioma: en
    duracaoSeg: 409
    descricao: "Em inglês, porque não encontramos um equivalente em português. Colore uma coluna de status com JSON, o mesmo caso desta aula. É de 2019 e a tela mudou."
referencias:
  - titulo: Usar a formatação de colunas para personalizar o SharePoint
    url: https://learn.microsoft.com/pt-br/sharepoint/dev/declarative-customization/column-formatting
    descricao: Guia oficial do JSON de formatação, com exemplos prontos para adaptar.
    tipo: documentacao
  - titulo: Criar, alterar ou excluir uma exibição
    url: https://support.microsoft.com/pt-br/sharepoint/lists/data-and-lists/create-change-or-delete-a-view-of-a-list-or-library
    descricao: Exibições pessoais e públicas, e como definir a padrão.
    tipo: documentacao
  - titulo: Usar filtragem para modificar uma exibição
    url: https://support.microsoft.com/pt-br/sharepoint/data-and-lists/use-filtering-to-modify-a-sharepoint-view
    descricao: Filtros, E e OU, e as palavras-chave [Eu] e [Hoje].
    tipo: documentacao
  - titulo: Usar agrupamento para modificar uma exibição
    url: https://support.microsoft.com/pt-br/sharepoint/lists/use-grouping-to-modify-a-list-or-library-view
    descricao: Agrupamento rápido e agrupamento gravado na exibição.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Você criou a exibição \"Somente Financeiro\" para que as outras áreas não vejam esses itens. Funciona como proteção?"
    opcoes:
      - texto: "Sim, desde que a exibição seja a padrão da lista."
        explicacao: "A exibição padrão é só a que abre primeiro. As pessoas podem trocar de exibição ou criar a própria."
      - texto: "Não. Quem tem acesso à lista pode ver os itens por outra exibição, pela pesquisa ou por um aplicativo."
        correta: true
        explicacao: "Exibição organiza, e permissão protege. Para restringir de verdade, use permissões, assunto da próxima aula."
      - texto: "Sim, se a exibição for pública."
        explicacao: "Pública quer dizer que todos os usuários da lista podem usá-la. Não tem relação com esconder itens."
  - tipo: quiz
    enunciado: "Qual filtro mostra, para cada pessoa que abre a lista, apenas os pedidos dela que estão abertos?"
    opcoes:
      - texto: "Solicitante é igual a `[Eu]` **E** Status é igual a `Aberta`"
        correta: true
        explicacao: "`[Eu]` vira o usuário que está olhando, e o E exige as duas condições ao mesmo tempo."
      - texto: "Solicitante é igual a `[Eu]` **OU** Status é igual a `Aberta`"
        explicacao: "Com OU, entram também os pedidos abertos de outras pessoas e os seus que já foram encerrados."
      - texto: "Solicitante é igual a `Ana` **E** Status é igual a `Aberta`"
        explicacao: "Só serve para a Ana. Seria preciso criar uma exibição por pessoa."
  - tipo: quiz
    enunciado: "Depois de aplicar um JSON que mostra `Recusada` em vermelho, o que mudou nos dados?"
    opcoes:
      - texto: "O valor passou a guardar também a cor."
        explicacao: "A cor não é gravada no item. Ela é calculada na hora de mostrar."
      - texto: "Os itens recusados ficaram bloqueados para edição."
        explicacao: "Formatação não controla edição. Isso é papel das permissões."
      - texto: "Nada. Só mudou a forma de mostrar a coluna."
        correta: true
        explicacao: "A documentação diz isso com todas as letras: a formatação altera a aparência, e não o conteúdo do item."
  - tipo: pratico
    enunciado: |
      Na lista `Treino de pedidos`, com pelo menos seis itens de situações variadas:

      1. crie a exibição pública **Por status**, agrupada por Status e com os itens mais recentes primeiro em cada grupo;
      2. aplique o JSON desta aula à coluna Status;
      3. altere o JSON para que `Aberta` mostre o ícone `Mail`.

      Está pronto quando os grupos aparecerem com a contagem de itens, cada situação tiver a sua cor e o ícone de `Aberta` for um envelope.
    solucao: |
      **Exibição.** Salve a exibição atual com o nome `Por status`, marcando que ela é pública. Depois escolha **Editar exibição atual**:

      - em **Classificar**, primeiro por Data, em ordem decrescente;
      - em **Agrupar por**, a coluna Status.

      Não é preciso classificar por Status, porque o agrupamento já ordena os grupos.

      **Formatação.** No cabeçalho da coluna Status, abra **Configurações da coluna > Formatar esta coluna > Modo avançado** e cole o JSON da aula.

      **Ícone.** Troque só o nome do ícone de `Aberta`, na linha de `iconName`:

      ```json
      "iconName": "=if(@currentField == 'Aberta', 'Mail', if(@currentField == 'Em análise', 'Clock', if(@currentField == 'Aprovada', 'CheckMark', 'Cancel')))"
      ```

      Se nada mudar na tela, confira se o texto entre aspas simples é idêntico ao da opção, com acento e maiúscula. `'Em analise'` não é igual a `'Em análise'`.
---

A Ana quer ver só os pedidos dela. O gestor quer ver todos, separados por situação. O Financeiro quer os deste mês. São três visões da mesma lista, e ninguém deveria filtrar à mão todos os dias. Uma **exibição** grava essa visão com um nome.

## O que uma exibição guarda

Uma exibição (também chamada de modo de exibição) guarda quais colunas aparecem, em que ordem, com qual filtro, classificação e agrupamento. Os itens são os mesmos. Se alguém muda um pedido em uma exibição, ele muda em todas.

Há dois tipos:

- **Pessoal**: só você vê.
- **Pública**: aparece para todos que usam a lista. Exige permissão para criar.

Uma das públicas é a **padrão**, a que abre quando alguém entra. Escolha para ela a visão mais útil para a maioria.

## Criar uma exibição para cada público

Vamos criar "Abertas do mês", com os pedidos abertos nos últimos 30 dias.

1. Na barra da lista, abra o menu de exibições. Ele mostra o nome da atual, em geral **Todos os Itens**.
2. Selecione **Criar nova exibição**, dê o nome e deixe marcada a opção de exibição pública.
3. Abra o menu de novo e escolha **Editar exibição atual**.
4. Marque as colunas que interessam e desmarque as outras.
5. Em **Classificar**, escolha Data, em ordem decrescente.
6. Em **Filtrar**, defina as condições:

```text
Status   é igual a             Aberta
E
Data     é maior ou igual a    [Hoje]-30
```

7. Selecione **OK**.

Para um filtro rápido, dá para clicar no cabeçalho da coluna, escolher **Filtrar por** e depois salvar a exibição. Já `[Hoje]` e `[Eu]` só funcionam na página de edição.

### [Eu] e [Hoje]

São palavras-chave que mudam de valor sozinhas:

- `[Eu]` é a pessoa que está olhando. Funciona em colunas de pessoa, como Solicitante e Criado por.
- `[Hoje]` é a data atual e aceita contas simples, como `[Hoje]-7`.

Com `Solicitante é igual a [Eu]`, uma única exibição serve para o time inteiro. Em um site em inglês, as palavras são `[Me]` e `[Today]`.

### E ou OU

Com **E**, o item precisa atender às duas condições. Com **OU**, basta uma. Quando o filtro mistura os dois, leia em voz alta o que ele diz e teste com itens que **não** deveriam aparecer.

## Agrupar para comparar

Agrupar junta os itens com o mesmo valor e mostra quantos há em cada grupo. Em **Editar exibição atual**, abra **Agrupar por** e escolha até duas colunas, por exemplo Status e depois Área.

Não é possível agrupar por colunas de várias linhas de texto nem por escolha com várias seleções.

## Colorir o Status com JSON

O **JSON** é um formato de texto para descrever dados, com chaves e valores entre aspas. O SharePoint usa esse formato para receber instruções de como desenhar uma coluna.

Selecione o cabeçalho de **Status**, depois **Configurações da coluna > Formatar esta coluna > Modo avançado**. Apague o conteúdo e cole:

```json
{
  "$schema": "https://developer.microsoft.com/json-schemas/sp/v2/column-formatting.schema.json",
  "elmType": "div",
  "style": {
    "padding": "0 8px"
  },
  "attributes": {
    "class": "=if(@currentField == 'Aberta', 'sp-field-severity--low', if(@currentField == 'Em análise', 'sp-field-severity--warning', if(@currentField == 'Aprovada', 'sp-field-severity--good', if(@currentField == 'Recusada', 'sp-field-severity--blocked', ''))))"
  },
  "children": [
    {
      "elmType": "span",
      "style": {
        "padding": "0 6px 0 0"
      },
      "attributes": {
        "iconName": "=if(@currentField == 'Aberta', 'Forward', if(@currentField == 'Em análise', 'Clock', if(@currentField == 'Aprovada', 'CheckMark', if(@currentField == 'Recusada', 'Cancel', ''))))"
      }
    },
    {
      "elmType": "span",
      "txtContent": "@currentField"
    }
  ]
}
```

Selecione **Visualizar** para testar e **Salvar** para aplicar a todos que usam a lista.

Como ler esse JSON:

- `$schema` diz qual versão das regras está em uso.
- `elmType` é o tipo de elemento desenhado. `div` é uma caixa, e `span` é um trecho de texto.
- `@currentField` é o valor da coluna naquele item.
- `class` aplica um estilo pronto do SharePoint. As classes `sp-field-severity--…` já trazem cores que combinam com o tema.
- O `if` funciona como o SE do Excel: condição, valor se verdadeiro, valor se falso. Aqui, um dentro do outro.
- `children` lista o que vai dentro da caixa: primeiro o ícone, depois o texto.

O ícone tem uma função além da estética. Quem não distingue vermelho de verde também precisa entender a situação.

Se você só quer cores simples, o mesmo painel oferece **Formatação condicional**, com regras montadas por cliques. O JSON é útil quando você quer ícones ou quer copiar o visual para outra lista.

Para colunas de pessoa e de pesquisa, o valor é um objeto, e não um texto. Use `@currentField.title` para o nome da pessoa e `@currentField.lookupValue` para o texto da pesquisa.

## Exibição não é segurança

Um filtro esconde itens da tela, e não das pessoas. Quem tem acesso à lista pode trocar de exibição, criar outra ou ler os dados por um aplicativo. Para impedir o acesso, use permissões.

## Erros comuns

- **Alterar a exibição de todos sem querer.** Ao salvar por cima de uma exibição pública, ela muda para o time inteiro. Salve com outro nome.
- **Mostrar todas as colunas em todas as exibições.** Cada público precisa de cinco ou seis.
- **Texto do JSON diferente da opção.** A comparação exige o mesmo acento e a mesma maiúscula.
- **Renomear uma opção do Status e esquecer o JSON.** A cor some, porque o valor antigo não existe mais.

## O que levar daqui

- Uma exibição grava colunas, filtro, ordem e agrupamento com um nome.
- `[Eu]` e `[Hoje]` fazem uma única exibição servir para várias pessoas e para qualquer dia.
- A formatação com JSON muda a aparência, e nunca o dado.
- Use cor com ícone ou texto, e não apenas cor.
- Exibição organiza. Permissão protege.
