---
titulo: "Colunas e tipos: texto, escolha, pesquisa, pessoa e data"
resumo: Escolher o tipo certo para cada coluna, ligar duas listas e impedir que dados errados entrem.
nivel: basico
tipo: aula
duracaoMin: 85
objetivos:
  - Escolher o tipo de coluna adequado para cada informação
  - Criar uma coluna de pesquisa que busca valores em outra lista
  - Definir valores padrão, colunas obrigatórias e uma validação
  - Decidir entre uma coluna de escolha e uma de pesquisa
videos:
  - youtubeId: "a_Gh9-vmRNc"
    titulo: "Entendendo de uma vez por todas as Listas do Sharepoint para Power Apps"
    canal: "Blink P&C"
    idioma: pt
    duracaoSeg: 964
    descricao: "Apresenta os principais tipos de coluna e para que servem, já pensando no uso em Power Apps. É de 2024 e combina com esta aula do começo ao fim."
referencias:
  - titulo: Opções e tipos de coluna de lista e biblioteca
    url: https://support.microsoft.com/pt-br/sharepoint/lists/data-and-lists/list-and-library-column-types-and-options
    descricao: Cada tipo de coluna, suas opções e limites.
    tipo: documentacao
  - titulo: Criar relações de lista com colunas de pesquisa
    url: https://support.microsoft.com/pt-br/sharepoint/lists/data-and-lists/create-list-relationships-by-using-lookup-columns
    descricao: Como ligar duas listas e o que acontece ao excluir um item de origem.
    tipo: documentacao
  - titulo: Criar uma coluna em uma lista ou biblioteca
    url: https://support.microsoft.com/pt-br/sharepoint/lists/data-and-lists/create-a-column-in-a-list-or-library
    descricao: Passo a passo, incluindo onde fica a validação de coluna.
    tipo: documentacao
  - titulo: Exemplos de fórmulas comuns em listas
    url: https://support.microsoft.com/pt-br/sharepoint/lists/data-and-lists/examples-of-common-formulas-in-lists
    descricao: Fórmulas que servem para colunas calculadas e validações.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "A lista de áreas da empresa muda de vez em quando, e três listas diferentes usam essa informação. Qual tipo de coluna usar?"
    opcoes:
      - texto: "Texto, para cada pessoa digitar o nome da área."
        explicacao: "Logo você teria \"TI\", \"T.I.\" e \"Tecnologia\" para a mesma área, e nenhum filtro funcionaria direito."
      - texto: "Escolha, com as mesmas opções repetidas nas três listas."
        explicacao: "Funciona no começo, mas cada mudança precisa ser feita em três lugares. Um deles acaba esquecido."
      - texto: "Pesquisa, apontando para uma lista \"Áreas\"."
        correta: true
        explicacao: "A área é cadastrada uma vez, e as três listas leem do mesmo lugar. Uma área nova aparece em todas."
  - tipo: quiz
    enunciado: "Por que guardar o solicitante em uma coluna do tipo Pessoa, e não em uma de texto com o nome?"
    opcoes:
      - texto: "Porque a coluna identifica a conta, com nome e e-mail, e permite filtrar pelo usuário atual."
        correta: true
        explicacao: "O SharePoint sabe quem é a pessoa. É isso que permite a exibição \"Minhas abertas\" e o envio de e-mails pelo Power Automate."
      - texto: "Porque uma coluna de texto não aceita nomes com acento."
        explicacao: "Texto aceita acentos. O problema é que um nome digitado não identifica a conta de ninguém."
      - texto: "Porque só a coluna de pessoa pode ser obrigatória."
        explicacao: "Colunas de texto também podem ser obrigatórias."
  - tipo: quiz
    enunciado: "Uma coluna de pesquisa vai buscar valores em outra lista. Qual coluna da lista de origem **não** pode ser usada?"
    opcoes:
      - texto: "Uma linha única de texto."
        explicacao: "É o caso mais comum, como o Título da lista \"Áreas\"."
      - texto: "Uma coluna de escolha."
        correta: true
        explicacao: "A documentação lista Opção (escolha) entre os tipos sem suporte, junto com Pessoa, Sim/Não e Moeda. Prefira apontar para uma linha única de texto."
      - texto: "Uma coluna de número."
        explicacao: "Número tem suporte, assim como Data e Hora."
  - tipo: pratico
    enunciado: |
      No site de testes, crie uma lista `Áreas de treino` com os itens Operações, Financeiro e TI. Depois, na lista `Treino de pedidos`, crie:

      1. **Status**, do tipo escolha, com `Aberta`, `Em análise`, `Aprovada` e `Recusada`, padrão `Aberta`;
      2. **Data**, só com a data, padrão hoje, com validação que recuse datas futuras;
      3. **Área**, do tipo pesquisa, lendo o título de `Áreas de treino`.

      Está pronto quando um item novo já vier com Status e Data preenchidos, a coluna Área oferecer as três áreas e a lista recusar a data de amanhã com uma mensagem sua.
    solucao: |
      **Áreas primeiro.** A lista de origem precisa existir antes da coluna de pesquisa. Crie `Áreas de treino` e cadastre os três itens na coluna Título.

      **Status:** Adicionar coluna > Escolha. Digite as quatro opções, escolha `Aberta` como padrão e deixe desligada a opção de adicionar valores manualmente.

      **Data:** Adicionar coluna > Data e hora. Não inclua a hora e escolha a data de hoje como padrão. Para validar, abra **Configurações > Configurações da lista**, clique na coluna Data e abra **Validação de Coluna**:

      ```text
      Fórmula:  =[Data]<=HOJE()
      Mensagem: A data do pedido não pode estar no futuro.
      ```

      Se o site estiver em inglês, use `=[Data]<=TODAY()`.

      **Área:** Adicionar coluna > Pesquisa. Escolha a lista `Áreas de treino` e a coluna Título.

      **Teste:** crie um item. Status e Data já aparecem preenchidos. Troque a data para amanhã e salve: a sua mensagem aparece, e o item não é gravado. Testar o caso que deve **falhar** é tão importante quanto testar o que funciona.
---

Uma coluna de texto aceita tudo: `aberto`, `Aberta`, `ABERTO`, `em aberto`. Um mês depois, ninguém consegue contar quantos pedidos estão abertos. O tipo da coluna é a regra que impede essa bagunça antes de ela começar.

## Os tipos que você mais vai usar

| Tipo | Guarda | Use para |
|---|---|---|
| Linha única de texto | Até 255 caracteres | Título, código, telefone |
| Várias linhas de texto | Textos longos | Descrição, observações |
| Escolha | Uma opção de uma lista fixa | Status, prioridade |
| Pesquisa (lookup) | Um item de outra lista | Área, fornecedor |
| Pessoa ou grupo | Uma conta da empresa | Solicitante, responsável |
| Data e hora | Uma data, com ou sem hora | Data do pedido, prazo |
| Número e Moeda | Valores para calcular | Quantidade, preço |
| Sim/Não | Verdadeiro ou falso | Urgente? |

Dependendo da tela, **Escolha** aparece como **Opção**. É o mesmo tipo.

Duas regras rápidas:

- **Código não é número.** CEP, telefone e matrícula não entram em conta e podem começar com zero. Use texto.
- **Data em coluna de data.** Datas guardadas como texto não são ordenadas direito.

Defina o tipo antes de cadastrar os itens. Mudar depois é possível em alguns casos, mas pode estragar os dados que já estão lá.

## Escolha: opções fixas

Para o **Status** das solicitações, use escolha com quatro valores: `Aberta`, `Em análise`, `Aprovada` e `Recusada`.

1. Na lista, selecione **Adicionar coluna** e escolha o tipo **Escolha**.
2. Digite `Status` no nome e uma opção por linha.
3. Em **Valor padrão**, selecione `Aberta`. Todo pedido novo começa assim, e ninguém precisa lembrar de preencher.
4. Deixe desligada a opção de adicionar valores manualmente. Ligada, ela permite digitar qualquer coisa, e o problema do texto volta.

## Pesquisa: ligar duas listas

A coluna de **pesquisa** (lookup, em inglês) mostra valores que vêm de outra lista. É a versão do SharePoint para a chave estrangeira dos bancos de dados: o item guarda uma referência, e não uma cópia do texto.

Crie primeiro a lista de origem, "Áreas", com um item para cada área. Depois, na lista "Solicitações":

1. **Adicionar coluna > Pesquisa**.
2. Digite `Area` no nome, sem acento. O motivo está na próxima seção.
3. Em lista de origem, escolha "Áreas". Em coluna, escolha **Título**.
4. Salve.

Se a área TI passar a se chamar Tecnologia, basta mudar em "Áreas". Todas as solicitações mostram o nome novo.

Nas opções da coluna, você também decide o que acontece quando alguém exclui uma área em uso. A **exclusão restrita** impede a exclusão. A **exclusão em cascata** apaga junto os itens ligados, ou seja, apagar uma área apagaria as solicitações dela. Para cadastros como este, prefira a restrita.

### Escolha ou pesquisa?

- Use **escolha** quando as opções são poucas, mudam raramente e só essa lista precisa delas.
- Use **pesquisa** quando as opções mudam, são usadas em mais de uma lista ou têm outras informações, como o gestor da área.

## O nome que você vê e o nome interno

Cada coluna tem dois nomes. O de **exibição** aparece na tela e pode mudar. O **interno** é definido na criação e não muda mais. Fórmulas de formatação e filtros do Power Automate usam o interno.

Espaços e acentos viram códigos no nome interno. Um espaço vira `_x0020_`, e `Data do pedido` passa a ser `Data_x0020_do_x0020_pedido`. Isso atrapalha quem for escrever um filtro.

O truque é criar a coluna com um nome simples, como `Area`, salvar e depois renomear para `Área`. A tela mostra o nome bonito, e o interno continua `Area`. Para conferir, abra **Configurações da lista**, clique na coluna e olhe o fim do endereço da página, depois de `Field=`.

A coluna **Título** é um caso à parte: o nome interno dela é `Title`.

## Pessoa e data

Na coluna **Solicitante**, do tipo Pessoa, digite parte do nome e o SharePoint sugere as contas da empresa. Ele guarda a conta, com nome e e-mail. Por isso você consegue filtrar "os meus pedidos", o que um nome digitado não permite.

Na coluna **Data**, decida se a hora importa. Para a data de um pedido, não importa, então deixe só a data. Como padrão, escolha a data de hoje.

## Impedir a entrada de dados errados

Há três níveis de proteção, do mais simples ao mais completo:

1. **Tipo e padrão.** A coluna só aceita o que faz sentido e já vem preenchida.
2. **Obrigatória.** O item não é salvo sem aquele campo. Marque só o que é indispensável. Exigir demais faz as pessoas inventarem valores.
3. **Validação.** Uma fórmula que precisa dar verdadeiro para salvar.

Para recusar datas futuras, abra **Configurações > Configurações da lista**, clique em **Data** e preencha **Validação de Coluna**:

```text
Fórmula:  =[Data]<=HOJE()
Mensagem: A data do pedido não pode estar no futuro.
```

O nome da função segue o idioma do site: `HOJE()` em português, `TODAY()` em inglês. Escreva uma mensagem que diga como corrigir, porque é a única ajuda que a pessoa vai receber.

Nem todos os tipos aceitam validação. Colunas de pessoa e de pesquisa, por exemplo, também não podem ser usadas nas fórmulas da lista.

## Erros comuns

- **Usar texto para tudo.** Cada pessoa escreve de um jeito, e nenhum filtro funciona.
- **Criar a coluna de pesquisa antes da lista de origem.** Não haverá o que selecionar. Comece pela origem.
- **Permitir várias seleções sem necessidade.** Colunas com vários valores não podem ser indexadas e dão mais trabalho no Power Apps.
- **Renomear achando que o nome interno muda.** Ele continua o da criação.
- **Criar colunas para quem criou e quando.** O SharePoint já guarda isso em colunas próprias.

## O que levar daqui

- O tipo da coluna é a primeira proteção contra dados ruins.
- Escolha serve para opções fixas. Pesquisa serve para um cadastro compartilhado.
- Pessoa guarda a conta, e não só o nome.
- Crie com um nome simples e renomeie depois, para manter o nome interno limpo.
- Teste a validação com um valor que deve ser recusado.
