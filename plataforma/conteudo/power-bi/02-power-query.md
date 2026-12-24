---
titulo: "Power Query: limpar e transformar antes de modelar"
resumo: Entender como as etapas aplicadas limpam os dados, ler o código M por trás delas e manter o trabalho pesado no banco com query folding.
nivel: basico
tipo: aula
duracaoMin: 65
objetivos:
  - Prever o resultado de uma sequência de etapas aplicadas
  - Ler um script M simples e dizer o que cada etapa faz
  - Reconhecer um problema de qualidade de dados antes da carga
  - Explicar o que é query folding e por que a ordem das etapas pesa na velocidade
videos:
  - youtubeId: "9JAZ9S_DNGA"
    titulo: "Curso Básico de Power BI - Aula 2 - Editando a Base de Dados com Power Query"
    canal: "Hashtag Treinamentos"
    idioma: pt
    duracaoSeg: 1898
    descricao: "Percorre as transformações mais usadas no editor: juntar e extrair colunas, coluna de exemplos e coluna condicional. A base é uma planilha, mas as etapas são as mesmas. Repare na lista de etapas crescendo a cada ação."
referencias:
  - titulo: Usando a lista de etapas aplicadas
    url: https://learn.microsoft.com/pt-br/power-query/applied-steps
    descricao: O que é uma etapa e o que acontece ao renomear, reordenar ou excluir uma delas.
    tipo: documentacao
  - titulo: Avaliação de consulta e query folding
    url: https://learn.microsoft.com/pt-br/power-query/query-folding-basics
    descricao: O que acontece quando o Power Query traduz as etapas para a linguagem da fonte.
    tipo: documentacao
  - titulo: Ferramentas de criação de perfil de dados
    url: https://learn.microsoft.com/pt-br/power-query/data-profiling-tools
    descricao: Qualidade, distribuição e perfil da coluna, e o limite das primeiras 1.000 linhas.
    tipo: documentacao
  - titulo: Limpar, transformar e carregar dados no Power BI (Microsoft Learn)
    url: https://learn.microsoft.com/pt-br/training/modules/clean-data-power-bi/
    descricao: Módulo em português, no navegador. Leia as unidades sobre perfil de dados e Editor Avançado e responda ao "Teste seus conhecimentos". Pule a unidade "Exercício", que pede o Desktop. O login gratuito só registra o resultado.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Uma etapa do Power Query removeu a coluna `Observacao` de uma tabela do SQL Server. O que aconteceu com a coluna no banco?"
    opcoes:
      - texto: "Nada: a etapa muda só o que a consulta entrega ao modelo."
        correta: true
        explicacao: "O Power Query lê a fonte e transforma o resultado da leitura. Sem a etapa, a coluna volta a aparecer na consulta."
      - texto: "Foi apagada, e só um backup do banco recupera."
        explicacao: "O Power Query não executa alterações na tabela de origem."
      - texto: "Ficou oculta para quem consulta a tabela por outros programas."
        explicacao: "Os outros programas leem o banco diretamente e não sabem que essa consulta existe."
  - tipo: quiz
    enunciado: |
      A tabela `Produtos` tem estas linhas:

      | Produto | Cor | Preco |
      |---|---|---|
      | Capacete | Vermelha | 50 |
      | Parafuso | nulo | 0 |
      | Garrafa | nulo | 15 |
      | Camiseta | Preta | 50 |

      O que esta consulta devolve?

      ```m
      let
          Fonte = Produtos,
          ComPreco = Table.SelectRows(Fonte, each [Preco] > 0),
          CorPreenchida = Table.ReplaceValue(ComPreco, null, "Sem cor", Replacer.ReplaceValue, {"Cor"})
      in
          CorPreenchida
      ```
    opcoes:
      - texto: "4 linhas, com `Sem cor` no Parafuso e na Garrafa."
        explicacao: "Isso seria o resultado sem a etapa `ComPreco`. Veja o que ela faz com o preço zero."
      - texto: "2 linhas: Capacete e Camiseta."
        explicacao: "A troca de nulo por texto não elimina linhas. Só uma das etapas filtra, e por preço."
      - texto: "3 linhas, com `Sem cor` só na Garrafa."
        correta: true
        explicacao: "O filtro retira o Parafuso, que tem preço zero. Sobram três linhas, e a única cor nula entre elas é a da Garrafa."
      - texto: "3 linhas, e a Garrafa continua com a cor nula."
        explicacao: "O `in` aponta para `CorPreenchida`, a última etapa. A troca já aconteceu nesse ponto."
  - tipo: quiz
    enunciado: "Uma consulta ao SQL Server tem três etapas, nesta ordem: capitalizar os nomes, filtrar os pedidos deste ano e remover colunas. Capitalizar não tem tradução para SQL. O que deixa a carga mais rápida?"
    opcoes:
      - texto: "Dividir as etapas em três consultas e juntar os resultados."
        explicacao: "Separar em consultas não muda o que o banco consegue fazer. A tabela inteira ainda seria lida antes do filtro."
      - texto: "Filtrar e remover colunas antes de capitalizar."
        correta: true
        explicacao: "Depois que uma etapa deixa de ser traduzida, as seguintes também rodam no Power Query. Com o filtro primeiro, o banco devolve só as linhas necessárias."
      - texto: "Ordenar a tabela por data logo no começo."
        explicacao: "Ordenar é uma operação cara e não reduz as linhas lidas."
      - texto: "Trocar o filtro por um filtro no visual do relatório."
        explicacao: "O filtro do visual age depois da carga. Todas as linhas já teriam entrado no modelo."
  - tipo: quiz
    enunciado: "A **Qualidade da coluna** mostra 0% de vazios em uma tabela de 120 mil linhas, com as opções padrão. Por que isso ainda não garante que não existam vazios?"
    opcoes:
      - texto: "Porque o perfil trata o vazio como um valor válido em colunas de texto."
        explicacao: "O perfil conta os vazios em separado, também em texto. O limite está em quantas linhas ele olhou."
      - texto: "Porque os vazios só aparecem depois que a consulta é carregada."
        explicacao: "O perfil é calculado no próprio editor, antes da carga."
      - texto: "Porque o perfil padrão olha só as primeiras 1.000 linhas."
        correta: true
        explicacao: "As outras 119 mil não foram analisadas. O editor permite trocar para o conjunto inteiro de dados."
  - tipo: quiz
    enunciado: "A atualização parou com a mensagem \"A coluna 'Color' da tabela não foi encontrada\". A consulta não foi alterada por ninguém. Qual é a causa mais provável?"
    opcoes:
      - texto: "A coluna foi renomeada ou removida na fonte."
        correta: true
        explicacao: "As etapas procuram a coluna pelo nome. Quando a fonte muda, a receita continua igual e deixa de encontrar o que precisa."
      - texto: "A coluna passou a ter valores vazios."
        explicacao: "Valores vazios são aceitos em uma coluna. A mensagem fala da coluna inteira."
      - texto: "O banco está fora do ar."
        explicacao: "Nesse caso a mensagem falaria da conexão. Aqui a tabela foi lida, e algo dentro dela faltou."
      - texto: "O query folding deixou de acontecer."
        explicacao: "Perder o folding deixa a carga lenta, e não produz erro de coluna."
  - tipo: quiz
    enunciado: "Uma coluna de quantidade chegou com os valores `10`, `25` e `N/D`. Alguém mudou o tipo para número inteiro. O que a Qualidade da coluna passa a mostrar?"
    opcoes:
      - texto: "Três valores válidos, com `N/D` convertido em zero."
        explicacao: "O Power Query não escolhe um número no lugar do texto. Essa decisão é de quem faz a limpeza."
      - texto: "Dois valores válidos e um vazio."
        explicacao: "Vazio é a ausência de valor. Aqui existe um valor, e ele não pôde ser convertido."
      - texto: "Dois valores válidos e um erro."
        correta: true
        explicacao: "`N/D` não é um número, então a conversão dessa linha falha. Falta decidir se o certo é nulo, zero ou corrigir na origem."
---

A tabela chega com nomes em inglês, vinte colunas que ninguém usa e valores vazios. Dá para corrigir na mão uma vez. Na semana seguinte os dados mudam, e o trabalho recomeça. O **Power Query** grava a limpeza como uma receita e repete tudo sozinho a cada atualização.

## Cada ação vira uma etapa

O Power Query é o editor de limpeza que faz parte do Power BI. Remover coluna, filtrar, trocar tipo: cada ação acrescenta um item à lista de **etapas aplicadas**. Veja uma tabela de produtos passando por quatro delas.

A fonte:

| ProductID | Name | Color | ListPrice | ModifiedDate |
|---|---|---|---|---|
| 1 | Parafuso | nulo | 0 | 08/02/2024 |
| 2 | Capacete | Red | 50 | 08/02/2024 |
| 3 | Garrafa | nulo | 15 | 09/02/2024 |

| Etapa | O que muda |
|---|---|
| `ColunasUsadas` | `ModifiedDate` sai |
| `ComPreco` | A linha do Parafuso sai, porque o preço é zero |
| `NomesEmPortugues` | `Name` vira `Produto`, `Color` vira `Cor`, `ListPrice` vira `Preco` |
| `CorPreenchida` | O nulo da Garrafa vira `Sem cor` |

O resultado, que é carregado no modelo:

| ProductID | Produto | Cor | Preco |
|---|---|---|---|
| 2 | Capacete | Red | 50 |
| 3 | Garrafa | Sem cor | 15 |

Três coisas decorrem desse funcionamento:

- **A fonte não muda.** O que se transforma é o resultado da leitura, e não a tabela do banco.
- **Dá para voltar.** Selecionar uma etapa mostra como os dados estavam ali. Excluir a etapa desfaz o que ela fez.
- **A ordem importa.** Cada etapa recebe o resultado da anterior. Se uma etapa usa o nome `Cor`, ela precisa vir depois da que renomeou `Color`.

Repare nos nomes. O editor sugere coisas como "Outras Colunas Removidas1". Trocar por `ColunasUsadas` custa dois segundos e faz a lista contar uma história para quem vier depois.

## O código por trás: linguagem M

Cada ação gera código em **M**, a linguagem do Power Query. As quatro etapas acima são este texto:

```m
let
    Fonte = Sql.Database("servidor", "AdventureWorks2025"),
    TabelaProduto = Fonte{[Schema = "Production", Item = "Product"]}[Data],
    ColunasUsadas = Table.SelectColumns(TabelaProduto, {"ProductID", "Name", "Color", "ListPrice"}),
    ComPreco = Table.SelectRows(ColunasUsadas, each [ListPrice] > 0),
    NomesEmPortugues = Table.RenameColumns(
        ComPreco,
        {{"Name", "Produto"}, {"Color", "Cor"}, {"ListPrice", "Preco"}}
    ),
    CorPreenchida = Table.ReplaceValue(NomesEmPortugues, null, "Sem cor", Replacer.ReplaceValue, {"Cor"})
in
    CorPreenchida
```

Leia de cima para baixo:

- O bloco `let` lista as etapas, e cada uma cita a anterior pelo nome.
- O `in` diz qual delas é o resultado. Se ali estivesse `ComPreco`, as duas últimas etapas não teriam efeito.
- `each` significa "para cada linha", e `[ListPrice]` é a coluna daquela linha.

Não é preciso decorar M. É preciso saber ler, para revisar o trabalho de alguém e achar a etapa errada. Um detalhe pega quem vem do SQL: M diferencia maiúsculas de minúsculas. `table.selectrows` não existe.

## Olhar a qualidade antes de carregar

O editor tem um perfil de dados que mostra, por coluna, quantos valores são **válidos**, quantos têm **erro** e quantos estão **vazios**. São situações diferentes:

| Valor na fonte | Tipo escolhido | Resultado |
|---|---|---|
| `25` | Número | Válido |
| nulo | Número | Vazio |
| `N/D` | Número | Erro, porque o texto não vira número |

Por padrão, essa análise cobre só as **primeiras 1.000 linhas**. Uma tabela de 120 mil pode mostrar 0% de vazios e ter centenas deles mais abaixo. O próprio editor avisa e permite usar o conjunto inteiro.

O tipo da coluna também merece atenção. Um número lido como texto não soma, e uma data lida como texto não se liga ao calendário, assunto das próximas aulas.

## Query folding: o banco trabalha no seu lugar

Há dois jeitos de filtrar um ano em uma tabela de milhões de linhas: trazer tudo e descartar depois, ou pedir ao banco só o ano. O segundo é muito mais rápido.

**Query folding** (dobramento de consulta) é o Power Query traduzir as etapas para a linguagem da fonte. As três primeiras transformações do exemplo viram uma única consulta, parecida com esta:

```sql
SELECT ProductID, Name AS Produto, Color AS Cor, ListPrice AS Preco
FROM Production.Product
WHERE ListPrice > 0;
```

Bancos como o SQL Server aceitam folding. Arquivos CSV e Excel não têm um motor de consulta, então ali tudo roda no Power Query.

Nem toda etapa tem tradução. O exemplo da documentação é colocar cada palavra em maiúscula (`Text.Proper`), que não tem função equivalente no SQL Server. A partir dela, **as etapas seguintes também** passam a rodar no Power Query. Compare as duas ordens:

| Ordem | O que o banco devolve |
|---|---|
| Capitalizar, depois filtrar o ano | A tabela inteira |
| Filtrar o ano, depois capitalizar | Só as linhas do ano |

O resultado final é igual. O tempo, não. Daí a regra prática: escolher colunas e filtrar linhas primeiro, e deixar para o fim o que não tem tradução.

## Confusões comuns

**"Vou remover as colunas que não quero."** Escolher as que ficam é mais seguro do que remover as que saem. Se alguém acrescentar uma coluna no banco, ela não entra sem ninguém perceber.

**"Deu erro na última etapa, então o problema é nela."** O erro se propaga. Percorra as etapas de cima para baixo até a primeira que falha: é ela que precisa de conserto.

**"Escrevo um SELECT pronto na conexão, que é mais rápido."** Por padrão, as etapas depois de uma consulta escrita à mão não são traduzidas. Costuma ser melhor partir da tabela, ou de uma view do banco.

**"Corrijo no gráfico."** Uma limpeza feita no Power Query vale para todos os visuais. Feita em um visual, vale só para ele, e o próximo gráfico repete o erro.

## O que levar daqui

- O Power Query grava a limpeza como etapas e repete a receita a cada atualização. A fonte não é alterada.
- Cada etapa parte do resultado da anterior, e o `in` define o que é entregue.
- Vazio e erro são problemas diferentes, e o perfil padrão só olha as primeiras 1.000 linhas.
- Query folding faz o banco executar as etapas. Uma etapa sem tradução interrompe isso para as seguintes.
