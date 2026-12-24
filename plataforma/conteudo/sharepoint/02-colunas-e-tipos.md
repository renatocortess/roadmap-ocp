---
titulo: "Colunas e tipos: texto, escolha, pesquisa, pessoa e data"
resumo: Escolher o tipo certo para cada coluna, entender como duas listas se ligam e o que impede dados errados de entrar.
nivel: basico
tipo: aula
duracaoMin: 60
objetivos:
  - Escolher o tipo de coluna adequado para cada informação
  - Decidir entre uma coluna de escolha e uma de pesquisa
  - Prever o que uma validação aceita e o que ela recusa
  - Diferenciar o nome de exibição do nome interno de uma coluna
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
    descricao: Como duas listas se ligam e o que acontece ao excluir um item de origem.
    tipo: documentacao
  - titulo: Exemplos de fórmulas comuns em listas
    url: https://support.microsoft.com/pt-br/sharepoint/lists/data-and-lists/examples-of-common-formulas-in-lists
    descricao: Fórmulas que servem para colunas calculadas e validações.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "As áreas da empresa mudam de vez em quando, e três listas diferentes usam essa informação. Qual tipo de coluna serve melhor?"
    opcoes:
      - texto: "Texto, para cada pessoa digitar o nome da área"
        explicacao: "Logo haveria \"TI\", \"T.I.\" e \"Tecnologia\" para a mesma área, e nenhum filtro funcionaria direito."
      - texto: "Escolha, com as mesmas opções nas três listas"
        explicacao: "Funciona no começo, mas cada mudança precisa ser feita em três lugares. Um deles acaba esquecido."
      - texto: "Pesquisa, apontando para uma lista \"Áreas\""
        correta: true
        explicacao: "A área é cadastrada uma vez, e as três listas leem do mesmo lugar. Uma área nova aparece em todas."
      - texto: "Várias linhas de texto, com todas as áreas do pedido"
        explicacao: "É texto livre, com espaço de sobra para cada um escrever do seu jeito."
  - tipo: quiz
    enunciado: "Por que o solicitante fica em uma coluna do tipo Pessoa, e não em uma de texto com o nome?"
    opcoes:
      - texto: "Porque a coluna identifica a conta, com nome e e-mail, e permite filtrar pelo usuário atual."
        correta: true
        explicacao: "O SharePoint sabe quem é a pessoa. É isso que permite mostrar a cada um os próprios pedidos e enviar e-mails pelo Power Automate."
      - texto: "Porque uma coluna de texto não aceita nomes com acento ou com mais de duas palavras."
        explicacao: "Texto aceita as duas coisas. O problema está no que um nome digitado não consegue informar."
      - texto: "Porque só a coluna de pessoa pode ser obrigatória."
        explicacao: "Colunas de texto também podem ser obrigatórias."
  - tipo: quiz
    enunciado: "Em uma lista de funcionários, a matrícula `00417` aparece como `417`. Qual é a causa mais provável?"
    opcoes:
      - texto: "A coluna é de texto e cortou os primeiros caracteres."
        explicacao: "Uma coluna de texto guarda exatamente o que foi digitado, zeros inclusive."
      - texto: "A coluna é do tipo Número."
        correta: true
        explicacao: "Para um número, zeros à esquerda não significam nada. Matrícula, CEP e telefone são códigos: não entram em conta e ficam melhor como texto."
      - texto: "A coluna é do tipo Escolha, sem essa opção cadastrada."
        explicacao: "Uma escolha mostraria uma das opções existentes. Ela não altera o valor digitado."
      - texto: "A validação da coluna removeu os zeros."
        explicacao: "Uma validação aceita ou recusa o item. Ela não modifica o valor."
  - tipo: quiz
    enunciado: |
      A coluna Data tem esta validação:

      ```text
      =[Data]<=HOJE()
      ```

      Hoje é 10/03/2026. O que acontece com um item de data 11/03/2026?
    opcoes:
      - texto: "É gravado, e a data aparece destacada."
        explicacao: "Validação não destaca nada. Ela decide se o item pode ser salvo."
      - texto: "É gravado com a data trocada para 10/03/2026."
        explicacao: "A validação não corrige valores. Quem preenche a data de hoje sozinho é o valor padrão."
      - texto: "É gravado, porque a regra só vale para datas vazias."
        explicacao: "A regra compara a data digitada com a de hoje. Faça a comparação com os valores."
      - texto: "Não é gravado, e a mensagem da validação aparece."
        correta: true
        explicacao: "11/03 não é menor nem igual a 10/03. A fórmula dá falso, e o SharePoint recusa o item."
  - tipo: quiz
    enunciado: "Uma coluna foi criada como `Data do pedido` e depois renomeada para `Data`. Um fluxo que filtra pelo nome `Data` não a encontra. Por quê?"
    opcoes:
      - texto: "O nome interno continua sendo o da criação, `Data_x0020_do_x0020_pedido`."
        correta: true
        explicacao: "Renomear muda só o nome de exibição. O filtro usa o nome interno, que guarda os espaços como `_x0020_`."
      - texto: "A coluna perdeu os dados quando foi renomeada."
        explicacao: "Renomear não toca nos valores. O que falha é a forma de se referir à coluna."
      - texto: "Fluxos não conseguem filtrar colunas do tipo data."
        explicacao: "Eles conseguem. O problema aqui aparece depois da troca de nome."
      - texto: "O nome novo só vale depois que a lista tiver um item criado com ele."
        explicacao: "O nome de exibição muda na hora, para todos os itens. O filtro usa outro."
  - tipo: quiz
    enunciado: "A coluna Área de \"Solicitações\" é uma pesquisa em \"Áreas\", com **exclusão em cascata**. Alguém exclui a área TI, que tem 40 solicitações. O que acontece?"
    opcoes:
      - texto: "A exclusão é recusada, porque a área está em uso."
        explicacao: "Esse é o comportamento da outra opção de exclusão. Releia o que cada uma faz."
      - texto: "As 40 solicitações ficam com a área em branco."
        explicacao: "A cascata não limpa o campo. Ela vai além disso."
      - texto: "As 40 solicitações são excluídas junto."
        correta: true
        explicacao: "A cascata apaga os itens ligados ao que foi excluído. Para um cadastro como o de áreas, a exclusão restrita é a proteção adequada."
      - texto: "As 40 solicitações continuam mostrando TI, como texto."
        explicacao: "A pesquisa guarda uma referência, e não uma cópia do texto. Sem a origem, não há o que mostrar."
---

Uma coluna de texto aceita tudo: `aberto`, `Aberta`, `ABERTO`, `em aberto`. Um mês depois, ninguém consegue contar quantos pedidos estão abertos. O tipo da coluna é a regra que impede essa bagunça antes de ela começar.

## Os tipos que você mais vai encontrar

| Tipo | Guarda | Serve para |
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

Duas regras rápidas evitam a maior parte dos problemas:

- **Código não é número.** CEP, telefone e matrícula não entram em conta e podem começar com zero. Em uma coluna de número, `00417` vira `417`. O tipo certo é texto.
- **Data em coluna de data.** Guardadas como texto, as datas são ordenadas letra por letra, e `02/12/2025` vem antes de `10/01/2025`.

O tipo é definido antes de cadastrar os itens. Mudar depois é possível em alguns casos, mas pode estragar os dados que já estão lá.

## Escolha: poucas opções, sempre as mesmas

O **Status** das solicitações é uma escolha com quatro valores: `Aberta`, `Em análise`, `Aprovada` e `Recusada`. Duas configurações fazem diferença:

- **Valor padrão** `Aberta`. Todo pedido novo começa assim, e ninguém precisa lembrar de preencher.
- **Valores manuais** desligados. Ligada, essa opção permite digitar qualquer coisa, e o problema do texto livre volta.

## Pesquisa: uma lista que lê de outra

A coluna de **pesquisa** (lookup, em inglês) mostra valores que vêm de outra lista. É a versão do SharePoint para a chave estrangeira dos bancos de dados: o item guarda uma referência, e não uma cópia do texto.

Veja as duas listas. A de origem:

| ID | Título (Áreas) |
|---|---|
| 1 | Operações |
| 2 | Financeiro |
| 3 | TI |

E a que consulta a origem:

| Título (Solicitações) | O que a coluna Área guarda | O que aparece na tela |
|---|---|---|
| Comprar cadeira | Referência ao item 1 | Operações |
| Trocar monitor | Referência ao item 3 | TI |

Se a área TI passar a se chamar Tecnologia, a mudança é feita uma vez, em "Áreas". Todas as solicitações mostram o nome novo, porque nunca guardaram o antigo.

A origem precisa existir antes, porque a coluna aponta para ela. E nem toda coluna da origem serve: linha única de texto, número e data têm suporte. Escolha, pessoa, Sim/Não e moeda, não.

### O que acontece ao excluir na origem

A coluna de pesquisa pode ter uma regra para quando alguém exclui um item em uso:

| Regra | Excluir a área TI, em uso por 40 pedidos |
|---|---|
| Exclusão restrita | É impedida |
| Exclusão em cascata | Apaga a área **e os 40 pedidos** |

A cascata faz sentido quando o item ligado não tem vida própria, como as linhas de um pedido. Para um cadastro como o de áreas, a restrita é a segura.

### Escolha ou pesquisa?

| Pergunta | Se sim, tende a |
|---|---|
| As opções são poucas e quase não mudam? | Escolha |
| Só esta lista usa essas opções? | Escolha |
| Mais de uma lista precisa delas? | Pesquisa |
| Cada opção tem outras informações, como o gestor da área? | Pesquisa |

O Status é escolha, porque as quatro situações fazem parte do processo e só interessam a esta lista. A Área é pesquisa, porque é um cadastro da empresa.

## Pessoa e data guardam mais do que parece

A coluna **Solicitante**, do tipo Pessoa, guarda a **conta**, com nome e e-mail. Por isso a lista consegue responder "quais são os meus pedidos?" para quem estiver olhando. Um nome digitado não permite isso: há duas Anas, e uma delas pode ter escrito só "Aninha".

Na coluna **Data**, a decisão é se a hora importa. Para a data de um pedido, não importa, e guardar só a data deixa os filtros mais simples.

## O nome que você vê e o nome interno

Cada coluna tem dois nomes. O de **exibição** aparece na tela e pode mudar. O **interno** é definido na criação e não muda mais. Fórmulas de formatação e filtros do Power Automate usam o interno.

Espaços e acentos viram códigos no nome interno:

| Nome na criação | Renomeada para | Nome interno |
|---|---|---|
| `Data do pedido` | `Data` | `Data_x0020_do_x0020_pedido` |
| `Area` | `Área` | `Area` |

O segundo caso mostra o truque que os times usam: a coluna nasce com um nome simples, sem espaço nem acento, e depois é renomeada. A tela mostra o nome bonito, e o interno continua limpo. A coluna **Título** é um caso à parte: o nome interno dela é `Title`.

## Três níveis de proteção contra dados errados

1. **Tipo e padrão.** A coluna só aceita o que faz sentido e já vem preenchida.
2. **Obrigatória.** O item não é salvo sem aquele campo. Exigir demais faz as pessoas inventarem valores, então ela fica para o indispensável.
3. **Validação.** Uma fórmula que precisa dar verdadeiro para o item ser salvo.

Esta validação recusa datas futuras:

```text
Fórmula:  =[Data]<=HOJE()
Mensagem: A data do pedido não pode estar no futuro.
```

Supondo que hoje seja 10/03/2026:

| Data digitada | A fórmula dá | Resultado |
|---|---|---|
| 09/03/2026 | Verdadeiro | Salva |
| 10/03/2026 | Verdadeiro | Salva |
| 11/03/2026 | Falso | Recusa e mostra a mensagem |

A validação só responde sim ou não. Ela não corrige o valor. Por isso a mensagem precisa dizer como resolver: é a única ajuda que a pessoa vai receber.

O nome da função segue o idioma do site: `HOJE()` em português, `TODAY()` em inglês. E nem todos os tipos aceitam validação. Colunas de pessoa e de pesquisa, por exemplo, também não podem ser usadas nas fórmulas da lista.

## Confusões comuns

- **"Texto é mais flexível, então é mais seguro."** A flexibilidade é o problema. Cada pessoa escreve de um jeito, e nenhum filtro funciona.
- **"Permitir várias seleções não custa nada."** Colunas com vários valores não podem ser indexadas e dão mais trabalho no Power Apps.
- **"Renomeei a coluna, então o fluxo vai achar pelo nome novo."** O nome interno continua o da criação.
- **"Preciso de uma coluna para saber quem criou o item."** O SharePoint já guarda isso em colunas próprias.
- **"Padrão e validação são a mesma coisa."** O padrão preenche quando ninguém informou. A validação confere o que foi informado.

## O que levar daqui

- O tipo da coluna é a primeira proteção contra dados ruins.
- Escolha serve para opções fixas de uma lista. Pesquisa serve para um cadastro compartilhado.
- A pesquisa guarda uma referência. A regra de exclusão decide o que acontece com quem depende dela.
- Pessoa guarda a conta, e não só o nome.
- O nome interno nasce com a coluna e não muda.
