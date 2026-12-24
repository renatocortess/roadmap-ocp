---
titulo: HTML semântico
resumo: Ler a estrutura de um painel pelos elementos que dizem o que cada parte é, do cabeçalho à tabela.
nivel: basico
tipo: aula
duracaoMin: 55
objetivos:
  - Escolher elementos HTML pelo significado, e não pela aparência
  - Reconhecer uma hierarquia de títulos bem feita e uma quebrada
  - Explicar como as partes de uma tabela ajudam quem usa leitor de tela
  - Decidir quando um painel em HTML compensa em relação ao Power BI
videos:
  - youtubeId: "HaSgt1hK2Fs"
    titulo: "Semântica na HTML5 é importante - @Curso em Vídeo HTML5 e CSS3"
    canal: "Curso em Vídeo"
    idioma: pt
    duracaoSeg: 923
    descricao: "Explica o que é semântica, com exemplos de elementos antigos que não se usam mais. Comece por ele."
  - youtubeId: "ZK3kCXyxThY"
    titulo: "Como Criar Tabelas Semânticas com (thead, tbody e tfoot) no HTML5!"
    canal: "Prof Roberto Oliveira"
    idioma: pt
    duracaoSeg: 713
    descricao: "Mostra como dividir uma tabela em cabeçalho, corpo e rodapé. Combina com a tabela de solicitações desta aula."
referencias:
  - titulo: Semântica
    url: https://developer.mozilla.org/pt-BR/docs/Glossary/Semantics
    descricao: Definição curta de semântica em HTML, CSS e JavaScript.
    tipo: documentacao
  - titulo: Referência de elementos HTML
    url: https://developer.mozilla.org/pt-BR/docs/Web/HTML/Reference/Elements
    descricao: Lista de elementos por função. Útil para descobrir qual combina com cada conteúdo.
    tipo: documentacao
  - titulo: Elemento table
    url: https://developer.mozilla.org/pt-BR/docs/Web/HTML/Reference/Elements/table
    descricao: Partes de uma tabela, atributos e cuidados de acessibilidade.
    tipo: documentacao
  - titulo: Playground da MDN
    url: https://developer.mozilla.org/pt-BR/play
    descricao: Editor no navegador, sem cadastro, com HTML, CSS e o resultado ao lado. Cole os trechos desta aula e veja como a página muda quando um elemento é trocado por outro.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "O painel precisa de algo clicável que recarrega os dados, sem sair da página. Qual elemento usar?"
    opcoes:
      - texto: "Uma `div` com o cursor em forma de mão e uma função de clique."
        explicacao: "Funciona só com o mouse. A `div` não recebe foco pelo teclado nem é anunciada como algo clicável."
      - texto: "Um link `a` com `href=\"#\"`, porque também dá para clicar nele."
        explicacao: "Link leva a outro endereço. Este ainda faria a página pular para o topo."
      - texto: "Um `button` com `type=\"button\"`."
        correta: true
        explicacao: "O botão já vem com foco, Enter, espaço e o anúncio correto. Regra curta: ação é botão, endereço é link."
      - texto: "Um `h2` com uma função de clique, para ficar em destaque."
        explicacao: "O título entraria no sumário da página, e o teclado não conseguiria acioná-lo."
  - tipo: quiz
    enunciado: "Para que serve `scope=\"col\"` em uma célula `th`?"
    opcoes:
      - texto: "Dizer que aquele título vale para a coluna inteira."
        correta: true
        explicacao: "Com isso, o leitor de tela anuncia o título da coluna junto com o valor de cada célula."
      - texto: "Fazer a coluna ocupar toda a largura disponível."
        explicacao: "Largura é assunto do CSS. O `scope` não muda nada na aparência."
      - texto: "Permitir que a pessoa ordene a tabela pelo título."
        explicacao: "Ordenar exige JavaScript. O `scope` só descreve uma relação."
      - texto: "Impedir que o texto do título quebre em duas linhas."
        explicacao: "Quebra de linha também se controla com CSS, e não com este atributo."
  - tipo: quiz
    enunciado: |
      Um colega usou estes títulos porque gostou do tamanho das letras:

      ```html
      <h1>Painel de solicitações</h1>
      <h4>Resumo</h4>
      <h2>Lista</h2>
      <h4>Regras</h4>
      ```

      Resumo, Lista e Regras são as três seções da página. Qual é o problema?
    opcoes:
      - texto: "Há um só `h1`, e cada seção deveria ter o seu."
        explicacao: "Um `h1` com o nome da página é o esperado. O problema está nos outros três."
      - texto: "Faltam elementos `section`, e sem eles os títulos não funcionam."
        explicacao: "Títulos funcionam sem `section`. Olhe para os níveis escolhidos."
      - texto: "Seções do mesmo nível têm títulos de níveis diferentes, e o sumário fica errado."
        correta: true
        explicacao: "As três são divisões da página e pedem `h2`. Do jeito que está, \"Regras\" parece uma parte pequena de \"Lista\". O tamanho da letra se muda com CSS."
      - texto: "O `h4` é um elemento antigo, que os navegadores deixaram de aceitar."
        explicacao: "Os títulos vão de `h1` a `h6`, e todos continuam em uso."
  - tipo: quiz
    enunciado: "O resumo do painel mostra \"Total 5\", \"Abertas 2\" e \"Aprovadas 1\". Que elemento descreve melhor esse conteúdo?"
    opcoes:
      - texto: "Três títulos `h3`, para os números ficarem grandes."
        explicacao: "Os números entrariam no sumário da página como se fossem seções. Tamanho é assunto do CSS."
      - texto: "Uma lista de descrição, com `dl`, `dt` e `dd`."
        correta: true
        explicacao: "São pares de nome e valor, e é isso que a `dl` significa. O leitor de tela liga cada número ao nome dele."
      - texto: "Uma tabela de três colunas, sem cabeçalho."
        explicacao: "Não há linhas e colunas que se cruzam. O leitor de tela anunciaria uma tabela de três células sem explicar nenhuma."
      - texto: "Três `div`, com os nomes e os números dentro."
        explicacao: "Funciona na aparência, mas a `div` não diz nada sobre a relação entre o nome e o número."
  - tipo: quiz
    enunciado: "A página tem dois elementos com `id=\"total\"`. O JavaScript procura `#total` e troca o texto para 5. O que acontece?"
    opcoes:
      - texto: "Os dois passam a mostrar 5."
        explicacao: "Para atingir vários elementos existe a classe. O `id` foi feito para identificar um só."
      - texto: "O navegador se recusa a mostrar a página."
        explicacao: "O navegador não reclama de `id` repetido. Por isso o engano passa despercebido."
      - texto: "Nenhum dos dois muda, porque o `id` ficou inválido."
        explicacao: "A busca ainda encontra um deles."
      - texto: "Só o primeiro muda, e o outro fica com o valor antigo."
        correta: true
        explicacao: "A busca pelo `id` para no primeiro que encontra. Cada `id` deve existir uma vez por página."
  - tipo: quiz
    enunciado: "O time precisa cruzar vendas por região, produto e mês, trocando de visão a cada pergunta nova. Painel em HTML ou relatório no Power BI?"
    opcoes:
      - texto: "Power BI, porque explorar e cruzar dados já vem pronto nele."
        correta: true
        explicacao: "Em HTML, cada cruzamento novo seria programado. A página própria compensa com poucos números, visual sob medida ou dentro de outro site."
      - texto: "HTML, porque a página carrega mais rápido com qualquer volume de dados."
        explicacao: "A velocidade depende de quanto a página baixa. Com muitos dados para cruzar, ela sofreria também."
      - texto: "HTML, porque só ele permite tabelas acessíveis."
        explicacao: "Acessibilidade depende do cuidado em cada ferramenta. O pedido aqui é explorar dados."
---

Dá para montar uma página inteira só com `div` e deixar tudo bonito com CSS. O problema aparece para quem não vê a tela: o leitor de tela, programa que lê a página em voz alta, anuncia um bloco de texto sem título, sem tabela, sem botão. Aparece também para quem abre o código um mês depois, procurando onde começa a lista no meio de quarenta `div`.

**HTML semântico** é usar cada elemento pelo que ele significa. O exemplo deste módulo é um painel de solicitações, e ele começa por uma estrutura bem feita.

## Quando um painel em HTML compensa

Para explorar dados, cruzar tabelas e trocar de visão, o Power BI costuma ser a melhor escolha: isso já vem pronto nele. Uma página em HTML compensa em outros casos: são poucos números, o visual precisa ser sob medida, ou o painel vai dentro de outro site. O custo é que cada interação nova precisa ser programada.

## O esqueleto da página

Um arquivo HTML tem duas partes. O `head` guarda informações sobre a página, e o `body`, o que aparece nela.

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Painel de solicitações</title>
  </head>
  <body>
    <header>
      <h1>Painel de solicitações</h1>
      <p>Pedidos do time, com dados de exemplo.</p>
    </header>
    <main>
      <!-- resumo e lista ficam aqui -->
    </main>
    <footer>
      <p>Fonte: API de solicitações.</p>
    </footer>
  </body>
</html>
```

Quatro linhas do começo fazem mais diferença do que parece:

- `lang="pt-BR"` define a pronúncia do leitor de tela e evita que o navegador ofereça tradução.
- `charset="utf-8"` faz os acentos aparecerem certos.
- `viewport` faz o celular usar a largura real da tela, em vez de encolher a página.
- `title` é o texto da aba e do favorito.

## O que cada elemento diz

| Elemento | Significado |
|---|---|
| `header` | Abertura da página ou de uma seção |
| `main` | Conteúdo principal, um só por página |
| `section` | Parte do conteúdo com título próprio |
| `footer` | Fechamento: fonte, contato, data |
| `button` | Algo que executa uma ação |
| `a` | Algo que leva a outro endereço |
| `dl`, `dt`, `dd` | Pares de nome e valor |
| `ul`, `ol` | Lista sem ordem e lista em que a ordem importa |
| `div` | Nenhum. Serve só para agrupar |

Compare duas versões do mesmo resumo:

```html
<!-- Só aparência -->
<div class="grande">Resumo</div>
<div>Total <b>3</b></div>
<div>Abertas <b>1</b></div>
```

```html
<!-- Com significado -->
<section aria-labelledby="titulo-numeros">
  <h2 id="titulo-numeros">Resumo</h2>
  <dl>
    <div><dt>Total</dt><dd id="total">3</dd></div>
    <div><dt>Abertas</dt><dd id="abertas">1</dd></div>
  </dl>
</section>
```

Com CSS, as duas ficam idênticas na tela. A diferença é o que um leitor de tela consegue informar:

| | Primeira versão | Segunda versão |
|---|---|---|
| Ao chegar | "Resumo", como texto solto | Região "Resumo", título de nível 2 |
| Nos números | "Total 3 Abertas 1", em sequência | Uma lista de pares: "Total, 3" e "Abertas, 1" |
| Pular direto para o resumo | Não dá | Dá, pela lista de títulos |

O `aria-labelledby` liga a seção ao título dela, e é por isso que a região tem nome.

## Títulos formam um sumário

Quem usa leitor de tela costuma pular de título em título, como quem corre os olhos por um sumário. O do painel é este:

```text
h1  Painel de solicitações
    h2  Resumo
    h2  Lista
```

A regra: um `h1` para o nome da página, `h2` para as seções e `h3` para divisões dentro delas, sem pular nível. Seções irmãs têm títulos do mesmo nível.

O nível nunca é escolhido pelo tamanho da letra. O tamanho se muda com CSS; o nível conta a estrutura.

## Tabela é para dados

Uma tabela serve quando há linhas e colunas que se cruzam:

```html
<table>
  <caption>Solicitações, da mais nova para a mais antiga</caption>
  <thead>
    <tr>
      <th scope="col">Título</th>
      <th scope="col">Status</th>
      <th scope="col">Criada em</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Troca de notebook</td>
      <td>Em análise</td>
      <td><time datetime="2026-11-05">05/11/2026</time></td>
    </tr>
  </tbody>
</table>
```

O resultado na tela:

| Título | Status | Criada em |
|---|---|---|
| Troca de notebook | Em análise | 05/11/2026 |

- `caption` é o nome da tabela.
- `thead` guarda os títulos, e `tbody`, os dados.
- `th` com `scope="col"` diz que aquele título vale para a coluna. Ao entrar na célula "Em análise", o leitor de tela pode anunciar também "Status". Com vinte linhas, isso evita que a pessoa se perca.
- `time` mostra a data do jeito brasileiro e guarda, em `datetime`, a versão que um programa entende.

Usar tabela para posicionar coisas lado a lado engana quem ouve a página: é anunciada uma tabela que não existe. Posição é trabalho do CSS.

## Botão ou link?

Os dois são clicáveis, e a troca é um dos enganos mais comuns. A pergunta é o que acontece depois do clique:

- A pessoa vai para outro endereço: `a`.
- Algo acontece nesta página, como atualizar ou filtrar: `button`.

Uma `div` com função de clique não é nenhum dos dois. O mouse funciona, mas ela não recebe foco com a tecla Tab, não responde ao Enter e não é anunciada como algo que se aciona. O `button` traz tudo isso pronto.

## Confusões comuns

**Repetir um `id`.** Cada `id` existe uma vez por página. Com dois iguais, o JavaScript encontra só o primeiro, e o outro fica com o valor antigo, sem nenhum aviso. Para marcar vários elementos, existe a classe.

**`section` para tudo.** Se o bloco não merece um título, é uma `div`. A `div` não é errada: ela é o elemento certo para agrupar sem significado.

**Acentos trocados por símbolos.** Falta o `charset`, ou o arquivo foi salvo em outra codificação, a forma de transformar letras em números.

**Imagem sem `alt`.** O leitor de tela pode ler o nome do arquivo. O `alt` descreve a imagem, ou fica vazio (`alt=""`) quando ela é só decoração.

## O que levar daqui

- O elemento é escolhido pelo significado; a aparência vem depois, com CSS.
- Um `h1`, seções com `h2`, sem pular nível.
- Ação é `button`, endereço é `a`.
- Dados em linhas e colunas pedem `table`, com `caption` e `th`.
- `div` só quando nenhum outro elemento descreve o conteúdo.
