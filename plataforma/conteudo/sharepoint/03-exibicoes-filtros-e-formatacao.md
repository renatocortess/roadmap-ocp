---
titulo: Exibições, filtros e formatação de colunas
resumo: Entender como a mesma lista aparece de formas diferentes para cada público e o que a formatação com JSON muda, e o que não muda.
nivel: intermediario
tipo: aula
duracaoMin: 60
objetivos:
  - Prever quais itens uma exibição filtrada mostra
  - Explicar o que [Eu] e [Hoje] resolvem em um filtro
  - Ler um JSON simples de formatação e reconhecer por que uma cor não aparece
  - Explicar por que uma exibição filtrada não protege os dados
videos:
  - youtubeId: "PK3VMUmCk1I"
    titulo: "Criar, alterar ou excluir um modo de exibição de lista ou biblioteca"
    canal: "Colaborativismo"
    idioma: pt
    duracaoSeg: 146
    descricao: "Em pouco mais de dois minutos, mostra na tela o que é uma exibição e onde ela fica. É de 2023. Bom como aquecimento antes do texto."
  - youtubeId: "Wt99oS9MyfI"
    titulo: "Format SharePoint Column with JSON - Status Indicator Colors"
    canal: "sme"
    idioma: en
    duracaoSeg: 409
    descricao: "Em inglês, porque não encontramos um equivalente em português. Mostra uma coluna de status ganhando cores com JSON, o mesmo caso desta aula. É de 2019 e a tela mudou."
referencias:
  - titulo: Usar a formatação de colunas para personalizar o SharePoint
    url: https://learn.microsoft.com/pt-br/sharepoint/dev/declarative-customization/column-formatting
    descricao: Guia oficial do JSON de formatação, com exemplos e o resultado de cada um.
    tipo: documentacao
  - titulo: Usar filtragem para modificar uma exibição
    url: https://support.microsoft.com/pt-br/sharepoint/data-and-lists/use-filtering-to-modify-a-sharepoint-view
    descricao: Filtros, E e OU, e as palavras-chave [Eu] e [Hoje].
    tipo: documentacao
  - titulo: Usar agrupamento para modificar uma exibição
    url: https://support.microsoft.com/pt-br/sharepoint/lists/use-grouping-to-modify-a-list-or-library-view
    descricao: Como o agrupamento funciona e quais colunas não aceitam.
    tipo: documentacao
  - titulo: Galeria de formatações da comunidade
    url: https://pnp.github.io/List-Formatting/
    descricao: Centenas de exemplos em inglês, com imagem e JSON, sem cadastro. Filtre por "Status / Progress", abra um exemplo e tente ligar cada parte do código ao que aparece na imagem.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Ana montou a exibição \"Somente Financeiro\" para que as outras áreas não vejam esses itens. Funciona como proteção?"
    opcoes:
      - texto: "Sim, desde que a exibição seja a padrão da lista."
        explicacao: "A exibição padrão é só a que abre primeiro. As pessoas podem trocar para outra."
      - texto: "Não. Quem tem acesso à lista chega aos itens por outra exibição ou por um aplicativo."
        correta: true
        explicacao: "Exibição organiza, e permissão protege. O filtro muda a tela, e não o direito de ler."
      - texto: "Sim, se a exibição for pública."
        explicacao: "Pública quer dizer que todos os usuários da lista podem usá-la. Não tem relação com esconder itens."
      - texto: "Não, porque filtros só funcionam para quem os criou."
        explicacao: "O filtro de uma exibição pública funciona para todos. O problema é outro."
  - tipo: quiz
    enunciado: "Qual filtro mostra, para cada pessoa que abre a lista, só os pedidos dela que estão abertos?"
    opcoes:
      - texto: "Solicitante é igual a `[Eu]` **E** Status é igual a `Aberta`"
        correta: true
        explicacao: "`[Eu]` vira o usuário que está olhando, e o E exige as duas condições ao mesmo tempo."
      - texto: "Solicitante é igual a `[Eu]` **OU** Status é igual a `Aberta`"
        explicacao: "Teste com um pedido aberto de outra pessoa: ele atende a uma das condições."
      - texto: "Solicitante é igual a `Ana` **E** Status é igual a `Aberta`"
        explicacao: "O valor está fixo. Pense no que Bruno veria ao abrir a mesma exibição."
      - texto: "Criado por é igual a `[Hoje]` **E** Status é igual a `Aberta`"
        explicacao: "`[Hoje]` é uma data, e Criado por é uma pessoa. A comparação não faz sentido."
  - tipo: quiz
    enunciado: |
      Hoje é 10/03/2026. A exibição filtra `Status é igual a Aberta` **E** `Data é maior ou igual a [Hoje]-30`.

      | Título | Status | Data |
      |---|---|---|
      | Comprar cadeira | Aberta | 02/03/2026 |
      | Trocar monitor | Em análise | 05/03/2026 |
      | Renovar licença | Aberta | 20/01/2026 |
      | Liberar acesso | Aberta | 15/02/2026 |

      Quais itens aparecem?
    opcoes:
      - texto: "Comprar cadeira, Renovar licença e Liberar acesso"
        explicacao: "Os três estão abertos, mas falta conferir a segunda condição para cada um."
      - texto: "Comprar cadeira, Trocar monitor e Liberar acesso"
        explicacao: "Os três são recentes, mas falta conferir a primeira condição para cada um."
      - texto: "Comprar cadeira e Liberar acesso"
        correta: true
        explicacao: "`[Hoje]-30` é 08/02/2026. Esses dois estão abertos e são posteriores a essa data."
      - texto: "Só Comprar cadeira"
        explicacao: "O filtro não se limita ao mês atual. Conte 30 dias para trás a partir de hoje."
  - tipo: quiz
    enunciado: |
      A coluna Status usa esta regra de cor:

      ```text
      =if(@currentField == 'Em analise', 'sp-field-severity--warning', '')
      ```

      Os itens com `Em análise` continuam sem cor. Qual é a causa?
    opcoes:
      - texto: "A formatação só vale para itens criados depois dela."
        explicacao: "A cor é calculada na hora de mostrar, para qualquer item, novo ou antigo."
      - texto: "O `if` não pode ser usado em colunas de escolha."
        explicacao: "Pode, e é o uso mais comum. Compare com cuidado os dois textos do enunciado."
      - texto: "Falta gravar a cor em cada item da lista."
        explicacao: "A cor não faz parte do item. Ela vem da regra."
      - texto: "O texto da regra está sem acento, diferente da opção cadastrada."
        correta: true
        explicacao: "`'Em analise'` não é igual a `'Em análise'`. A comparação falha, e a regra devolve vazio."
  - tipo: quiz
    enunciado: "Depois que a formatação passou a mostrar `Recusada` em vermelho, o que mudou nos dados da lista?"
    opcoes:
      - texto: "O valor passou a guardar também a cor."
        explicacao: "A cor não é gravada no item. Pense em quando ela é calculada."
      - texto: "Nada. Só mudou a forma de mostrar a coluna."
        correta: true
        explicacao: "A formatação altera a aparência, e não o conteúdo. Um aplicativo que leia a lista recebe o mesmo texto de antes."
      - texto: "Os itens recusados ficaram bloqueados para edição."
        explicacao: "Controlar edição é papel das permissões, e não da aparência."
  - tipo: quiz
    enunciado: "Bruno abriu a exibição pública que o time usa, tirou três colunas e salvou por cima. No dia seguinte, o time reclamou. O que ele deveria ter feito?"
    opcoes:
      - texto: "Salvar com outro nome, como uma exibição pessoal."
        correta: true
        explicacao: "Uma exibição pública é compartilhada, e a alteração vale para todos. Com outro nome, o time continua com a dele."
      - texto: "Excluir as três colunas da lista, em vez de escondê-las."
        explicacao: "Isso apagaria os dados das colunas para todo mundo, um efeito bem pior."
      - texto: "Pedir a cada colega que atualizasse a página."
        explicacao: "Atualizar mostraria justamente a versão alterada. O problema está em qual exibição foi mudada."
      - texto: "Fazer a mudança fora do horário de trabalho."
        explicacao: "O horário não muda o alcance da alteração. Ela continuaria valendo para o time."
---

A Ana quer ver só os pedidos dela. O gestor quer ver todos, separados por situação. O Financeiro quer os deste mês. São três visões da mesma lista, e ninguém deveria filtrar à mão todos os dias. Uma **exibição** grava essa visão com um nome.

## O que uma exibição guarda

Uma exibição (também chamada de modo de exibição) guarda quais colunas aparecem, em que ordem, com qual filtro, classificação e agrupamento. Ela não guarda itens. Se alguém muda um pedido em uma exibição, ele muda em todas, porque só existe um.

Há dois tipos:

- **Pessoal**: só quem criou vê.
- **Pública**: aparece para todos que usam a lista. Exige permissão para criar, e qualquer alteração nela vale para o time inteiro.

Uma das públicas é a **padrão**, a que abre quando alguém entra. Faz sentido que ela seja a visão mais útil para a maioria.

## O filtro, condição por condição

Uma exibição chamada "Abertas do mês" poderia ter este filtro:

```text
Status   é igual a             Aberta
E
Data     é maior ou igual a    [Hoje]-30
```

Supondo que hoje seja 10/03/2026, `[Hoje]-30` é 08/02/2026. Aplicando as duas condições:

| Título | Status | Data | Status serve? | Data serve? | Aparece? |
|---|---|---|---|---|---|
| Comprar cadeira | Aberta | 09/03/2026 | Sim | Sim | Sim |
| Trocar monitor | Aprovada | 01/03/2026 | Não | Sim | Não |
| Renovar licença | Aberta | 10/01/2026 | Sim | Não | Não |

Com **E**, o item precisa atender às duas condições. Com **OU**, basta uma: os três apareceriam. Quando um filtro mistura os dois, o jeito de conferir é ler em voz alta o que ele diz e testar com itens que **não** deveriam aparecer.

### [Eu] e [Hoje]: filtros que se atualizam sozinhos

São palavras-chave que mudam de valor conforme quem olha e quando:

- `[Eu]` é a pessoa que está com a lista aberta. Funciona em colunas de pessoa, como Solicitante e Criado por.
- `[Hoje]` é a data atual e aceita contas simples, como `[Hoje]-7`.

A mesma exibição, com o filtro `Solicitante é igual a [Eu]`, mostra coisas diferentes:

| Quem abre | O que o filtro vira | O que aparece |
|---|---|---|
| Ana | Solicitante é igual a Ana | Os pedidos da Ana |
| Bruno | Solicitante é igual a Bruno | Os pedidos do Bruno |

Sem essas palavras, seria preciso uma exibição por pessoa e uma edição por dia. Em um site em inglês, elas são `[Me]` e `[Today]`.

## Agrupar mostra a quantidade por situação

Agrupar junta os itens com o mesmo valor e mostra quantos há em cada grupo:

```text
Status: Aberta (2)
    Comprar cadeira       Operações
    Revisar contrato      Financeiro
Status: Em análise (1)
    Trocar monitor        TI
```

É a visão natural para quem atende os pedidos. Dá para agrupar em até dois níveis, por exemplo Status e depois Área. Colunas de várias linhas de texto e de escolha com várias seleções não aceitam agrupamento.

## Colorir o Status com JSON

O **JSON** é um formato de texto para descrever dados, com chaves e valores entre aspas. O SharePoint usa esse formato para receber instruções de como desenhar uma coluna. Este exemplo dá um destaque a cada situação. O de `Aberta` é neutro, com fundo branco, e os outros têm cor:

```json
{
  "$schema": "https://developer.microsoft.com/json-schemas/sp/v2/column-formatting.schema.json",
  "elmType": "div",
  "txtContent": "@currentField",
  "attributes": {
    "class": "=if(@currentField == 'Aberta', 'sp-field-severity--low', if(@currentField == 'Em análise', 'sp-field-severity--warning', if(@currentField == 'Aprovada', 'sp-field-severity--good', if(@currentField == 'Recusada', 'sp-field-severity--blocked', ''))))"
  }
}
```

Parte por parte:

| Trecho | O que faz |
|---|---|
| `$schema` | Diz qual versão das regras está em uso |
| `elmType` | O tipo de elemento desenhado. `div` é uma caixa |
| `txtContent` | O texto dentro da caixa |
| `@currentField` | O valor da coluna naquele item |
| `class` | Aplica um estilo pronto do SharePoint, já com cores do tema |

O `if` funciona como o SE do Excel: condição, valor se verdadeiro, valor se falso. Aqui há um dentro do outro. Para um item com `Em análise`, a leitura é: não é `Aberta`, então vai para o segundo `if`; é `Em análise`, então a classe é `sp-field-severity--warning`, em tom de alerta. Se nenhum servir, a classe fica vazia e a coluna aparece sem cor.

A comparação exige o texto **idêntico** ao da opção, com o mesmo acento e a mesma maiúscula. `'Em analise'` não é igual a `'Em análise'`, e o SharePoint não avisa: a cor simplesmente não aparece. O mesmo acontece quando alguém renomeia uma opção do Status e esquece a regra.

Duas observações:

- Cor sozinha não basta. Quem não distingue vermelho de verde também precisa entender a situação, e por isso o texto fica, muitas vezes com um ícone ao lado.
- Em colunas de pessoa e de pesquisa, o valor é um objeto, e não um texto. A regra usa `@currentField.title` para o nome da pessoa e `@currentField.lookupValue` para o texto da pesquisa.

Para cores simples, o SharePoint também oferece a **formatação condicional**, com regras montadas na tela, sem escrever JSON.

## Aparência, visão e acesso são coisas diferentes

| | O que muda | O que não muda |
|---|---|---|
| Formatação | A aparência de uma coluna | O valor guardado |
| Exibição | Quais itens e colunas aparecem na tela | Quem pode ler cada item |
| Permissão | Quem pode ler e alterar | A aparência |

Um filtro esconde itens da tela, e não das pessoas. Quem tem acesso à lista pode trocar de exibição, criar outra ou ler os dados por um aplicativo. Para impedir o acesso, só a permissão serve. É o assunto da próxima aula.

## Confusões comuns

- **"Tirei da exibição, então apaguei da lista."** A coluna escondida continua lá, com os dados.
- **"Salvei só para mim."** Depende do tipo. Salvar por cima de uma exibição pública muda a tela do time inteiro.
- **"Quanto mais colunas, melhor."** Cada público precisa de cinco ou seis. O resto atrapalha a leitura.
- **"A cor vermelha impede a edição."** A formatação não controla nada além da aparência.

## O que levar daqui

- Uma exibição grava colunas, filtro, ordem e agrupamento com um nome. Os itens são os mesmos.
- Com E, o item atende a todas as condições. Com OU, basta uma.
- `[Eu]` e `[Hoje]` fazem uma única exibição servir para várias pessoas e para qualquer dia.
- A formatação com JSON muda a aparência, compara textos idênticos e não altera o dado.
- Exibição organiza. Permissão protege.
