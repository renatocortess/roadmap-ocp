---
titulo: "Power Query: limpar e transformar antes de modelar"
resumo: Usar etapas aplicadas para limpar dados, ler o código M gerado e manter o trabalho pesado no banco com query folding.
nivel: basico
tipo: aula
duracaoMin: 110
objetivos:
  - Criar uma consulta com etapas aplicadas nomeadas e na ordem certa
  - Ler um script M simples e dizer o que cada etapa faz
  - Verificar a qualidade das colunas antes de carregar os dados
  - Explicar o que é query folding e reconhecer quando ele se perde
videos:
  - youtubeId: "9JAZ9S_DNGA"
    titulo: "Curso Básico de Power BI - Aula 2 - Editando a Base de Dados com Power Query"
    canal: "Hashtag Treinamentos"
    idioma: pt
    duracaoSeg: 1898
    descricao: "Percorre as transformações mais usadas no editor: juntar e extrair colunas, coluna de exemplos e coluna condicional. A base é uma planilha, mas as etapas são as mesmas."
referencias:
  - titulo: Usando a lista de etapas aplicadas
    url: https://learn.microsoft.com/pt-br/power-query/applied-steps
    descricao: Como renomear, reordenar, inserir e excluir etapas de uma consulta.
    tipo: documentacao
  - titulo: Avaliação de consulta e query folding
    url: https://learn.microsoft.com/pt-br/power-query/query-folding-basics
    descricao: O que acontece quando o Power Query traduz as etapas para a linguagem da fonte.
    tipo: documentacao
  - titulo: Ferramentas de criação de perfil de dados
    url: https://learn.microsoft.com/pt-br/power-query/data-profiling-tools
    descricao: Qualidade, distribuição e perfil da coluna, e como analisar mais que as primeiras 1.000 linhas.
    tipo: documentacao
  - titulo: Melhores práticas ao trabalhar com o Power Query
    url: https://learn.microsoft.com/pt-br/power-query/best-practices
    descricao: Recomendações oficiais, como filtrar cedo e deixar operações caras para o fim.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Você removeu uma coluna em uma etapa do Power Query. O que aconteceu com ela na tabela do SQL Server?"
    opcoes:
      - texto: "Nada. As etapas mudam só o que a consulta entrega ao modelo."
        correta: true
        explicacao: "O Power Query lê a fonte e transforma o resultado. A tabela original continua igual, e apagar a etapa traz a coluna de volta."
      - texto: "Foi apagada, e só um backup recupera."
        explicacao: "O Power Query não executa alterações na tabela de origem. Você pode experimentar sem esse medo."
      - texto: "Foi ocultada para todos os usuários do banco até alguém reverter a etapa."
        explicacao: "Ocultar é uma configuração do modelo do Power BI. O banco não fica sabendo dela."
  - tipo: quiz
    enunciado: "Uma consulta ao SQL Server tem três etapas: (1) capitalizar os nomes, (2) filtrar só os pedidos deste ano e (3) remover colunas. Capitalizar não é traduzido para SQL. O que melhora a carga?"
    opcoes:
      - texto: "Dividir as três etapas em três consultas separadas, uma para cada tarefa, e juntar no fim."
        explicacao: "Separar em consultas não muda o que o banco consegue fazer. A tabela inteira ainda seria lida antes do filtro."
      - texto: "Mover o filtro e a remoção de colunas para antes da capitalização."
        correta: true
        explicacao: "Depois que uma etapa deixa de ser traduzida, as seguintes também rodam no Power Query. Com o filtro primeiro, o banco devolve só as linhas necessárias."
      - texto: "Trocar o filtro por uma medida em DAX."
        explicacao: "A medida é calculada depois da carga. Todas as linhas já teriam entrado no modelo."
      - texto: "Ordenar a tabela no começo, para facilitar o filtro."
        explicacao: "Ordenar é uma operação cara e não ajuda o filtro. O ideal é deixá-la por último, ou não fazer."
  - tipo: quiz
    enunciado: "A **Qualidade da coluna** mostra 0% de vazios em uma tabela de 120 mil linhas. Por que isso ainda não garante que não existam vazios?"
    opcoes:
      - texto: "Porque a ferramenta só analisa colunas de texto."
        explicacao: "Ela funciona para os vários tipos de coluna."
      - texto: "Porque vazios só aparecem depois de fechar e aplicar."
        explicacao: "O perfil é calculado no próprio editor, antes de carregar."
      - texto: "Porque, por padrão, o perfil usa só as primeiras 1.000 linhas."
        correta: true
        explicacao: "A mensagem no canto inferior esquerdo do editor avisa. Clique nela e escolha o perfil com base no conjunto inteiro de dados."
  - tipo: pratico
    enunciado: |
      Crie a consulta `Produto` a partir de `Production.Product` com as colunas `ProdutoID`, `Produto`, `Cor`, `CustoPadrao`, `PrecoLista` e `SubcategoriaID`. Troque cor vazia por `Sem cor` e dê nome claro a cada etapa.

      Está pronto quando a consulta tiver 504 linhas, a coluna `Cor` tiver 0% de vazios no perfil do conjunto inteiro e nenhuma etapa se chamar "Personalizado1" ou parecido.
    solucao: |
      No **Editor Avançado**, o resultado fica assim:

      ```m
      let
          Fonte = Sql.Database("localhost", "AdventureWorks2025"),
          TabelaProduto = Fonte{[Schema = "Production", Item = "Product"]}[Data],
          ColunasUsadas = Table.SelectColumns(
              TabelaProduto,
              {"ProductID", "Name", "Color", "StandardCost", "ListPrice", "ProductSubcategoryID"}
          ),
          NomesEmPortugues = Table.RenameColumns(
              ColunasUsadas,
              {
                  {"ProductID", "ProdutoID"},
                  {"Name", "Produto"},
                  {"Color", "Cor"},
                  {"StandardCost", "CustoPadrao"},
                  {"ListPrice", "PrecoLista"},
                  {"ProductSubcategoryID", "SubcategoriaID"}
              }
          ),
          CorPreenchida = Table.ReplaceValue(NomesEmPortugues, null, "Sem cor", Replacer.ReplaceValue, {"Cor"})
      in
          CorPreenchida
      ```

      São 504 produtos, e 248 deles não têm cor no banco. Confira com `SELECT COUNT(*) FROM Production.Product WHERE Color IS NULL;`.

      A maior parte dos produtos sem cor são peças internas. Preencher com `Sem cor` evita um item em branco nos filtros do relatório, sem esconder que o dado falta.
---

Você carregou uma tabela e ela veio com nomes em inglês, vinte colunas que ninguém usa e valores vazios. Dá para corrigir na mão uma vez. Mas na semana que vem os dados mudam, e o trabalho recomeça. O **Power Query** grava a limpeza como uma receita e repete tudo sozinho a cada atualização.

## Cada clique vira uma etapa

Em **Página Inicial > Transformar dados**, abre o editor do Power Query. À direita fica o painel **Configurações de Consulta**, com a lista **Etapas Aplicadas**. Remover coluna, filtrar, trocar tipo: cada ação acrescenta uma etapa.

Três coisas decorrem disso:

- **A fonte não muda.** Você transforma o resultado da leitura, e não a tabela do banco.
- **Dá para voltar.** Clique em uma etapa para ver como os dados estavam ali. Apague a etapa para desfazer.
- **A ordem importa.** Cada etapa recebe o resultado da anterior.

Quando terminar, **Fechar e Aplicar** executa a receita e carrega o resultado no modelo.

O Desktop tem também uma nova experiência do Power Query em versão prévia, com outra aparência. Os conceitos são os mesmos, e aqui usamos a tradicional.

## Montar a consulta de produtos

Conecte ao AdventureWorks, marque `Production.Product` e escolha **Transformar Dados**. Depois:

1. **Escolha as colunas.** Em **Escolher Colunas**, deixe `ProductID`, `Name`, `Color`, `StandardCost`, `ListPrice` e `ProductSubcategoryID`. Fazer isso primeiro reduz o que trafega. É melhor escolher as que ficam do que remover as que saem: se alguém criar uma coluna nova no banco, ela não entra sem você perceber.
2. **Renomeie** com um duplo clique no cabeçalho. Quem lê o relatório verá esses nomes.
3. **Confira os tipos.** O ícone à esquerda do nome mostra se é texto, número ou data. Um número lido como texto não soma.
4. **Olhe a qualidade.** Na guia **Exibir**, ligue **Qualidade da coluna** e **Distribuição de colunas**. Por padrão a análise cobre as primeiras 1.000 linhas. Clique na mensagem no canto inferior esquerdo para usar o conjunto inteiro.
5. **Dê nome às etapas.** Botão direito, **Renomear**. "ColunasUsadas" conta uma história, "Outras Colunas Removidas1" não.

## O código por trás: linguagem M

Cada clique gera código em **M**, a linguagem do Power Query. Veja em **Exibição > Editor Avançado**:

```m
let
    Fonte = Sql.Database("localhost", "AdventureWorks2025"),
    TabelaProduto = Fonte{[Schema = "Production", Item = "Product"]}[Data],
    ColunasUsadas = Table.SelectColumns(TabelaProduto, {"ProductID", "Name", "Color", "ListPrice"}),
    ComPreco = Table.SelectRows(ColunasUsadas, each [ListPrice] > 0)
in
    ComPreco
```

Leia de cima para baixo. O bloco `let` lista as etapas, e cada uma cita a anterior pelo nome. O `in` diz qual delas é o resultado. A palavra `each` significa "para cada linha", e `[ListPrice]` é a coluna daquela linha.

Você não precisa decorar M. Precisa saber ler, para revisar o trabalho de alguém e corrigir uma etapa sem refazer tudo. Um detalhe que pega quem vem do SQL: M diferencia maiúsculas de minúsculas. `table.selectrows` não existe.

## Query folding: deixe o banco trabalhar

Imagine filtrar um ano em uma tabela de milhões de linhas. Há dois jeitos: trazer tudo e filtrar no seu computador, ou pedir ao banco só o ano. O segundo é muito mais rápido.

**Query folding** (dobramento de consulta) é o Power Query traduzir as suas etapas para a linguagem da fonte. As etapas acima viram uma única consulta, parecida com esta:

```sql
SELECT ProductID, Name, Color, ListPrice
FROM Production.Product
WHERE ListPrice > 0;
```

Bancos como o SQL Server aceitam folding. Arquivos CSV e Excel não têm um motor de consulta, então ali tudo roda no Power Query.

Nem toda etapa tem tradução. O exemplo da própria documentação é **Colocar Cada Palavra em Maiúscula** (`Text.Proper`): o SQL Server não tem função equivalente. A partir dela, as etapas seguintes também passam a rodar no Power Query.

Para conferir, clique com o botão direito na etapa e procure **Exibir Consulta Nativa**. Se estiver disponível, você vê o SQL gerado. Desabilitada, a opção é um indício, e não uma prova, de que o folding parou ali ou antes: suba etapa por etapa até encontrar onde.

A regra prática: **filtre linhas e escolha colunas primeiro**, deixe as transformações sem tradução para o fim.

## Erros comuns

**"A coluna 'X' da tabela não foi encontrada."** Alguém renomeou ou removeu a coluna na fonte, ou você apagou uma etapa da qual outra dependia. Clique nas etapas de cima para baixo até a primeira com erro. É ela que precisa de conserto.

**Colar um SELECT pronto na conexão e continuar transformando.** Funciona, mas por padrão as etapas depois de uma consulta nativa não são traduzidas. Prefira começar pela tabela, ou por uma view criada no banco.

**Trocar o tipo sem olhar os erros.** Texto como "N/D" em uma coluna numérica vira erro. A Qualidade da coluna mostra a porcentagem. Decida se o certo é virar nulo, zero ou voltar para quem gera o dado.

**Carregar consultas de apoio.** Uma consulta usada só para alimentar outra não precisa ir para o modelo. Botão direito nela e desmarque **Habilitar carga**.

**Corrigir no relatório o que é problema de dado.** Limpeza feita no Power Query vale para todos os visuais. Feita em um visual, vale só para ele.

## O que levar daqui

- O Power Query grava a limpeza como etapas e repete a receita a cada atualização. A fonte não é alterada.
- Escolha colunas e filtre linhas logo no começo.
- M é a linguagem por trás dos cliques. Saber ler já resolve a maior parte dos casos.
- Query folding faz o banco executar as etapas. Uma etapa sem tradução interrompe isso para as seguintes.
- Analise a qualidade no conjunto inteiro, e não só nas primeiras 1.000 linhas.
