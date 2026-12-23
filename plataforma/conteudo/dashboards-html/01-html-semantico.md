---
titulo: HTML semântico
resumo: Montar a estrutura do painel com elementos que dizem o que cada parte é, do cabeçalho à tabela.
nivel: basico
tipo: aula
duracaoMin: 75
objetivos:
  - Escolher elementos HTML pelo significado, e não pela aparência
  - Organizar títulos e seções em uma hierarquia clara
  - Montar uma tabela que leitores de tela conseguem interpretar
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
    descricao: Lista de elementos por função. Use quando não souber qual escolher.
    tipo: documentacao
  - titulo: Elemento table
    url: https://developer.mozilla.org/pt-BR/docs/Web/HTML/Reference/Elements/table
    descricao: Partes de uma tabela, atributos e cuidados de acessibilidade.
    tipo: documentacao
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
  - tipo: quiz
    enunciado: "Para que serve `scope=\"col\"` em uma célula `th`?"
    opcoes:
      - texto: "Dizer que aquele título vale para a coluna inteira."
        correta: true
        explicacao: "Com isso, o leitor de tela anuncia o título da coluna junto com o valor de cada célula."
      - texto: "Fazer a coluna ocupar toda a largura disponível na tabela."
        explicacao: "Largura é assunto do CSS. O `scope` não muda nada na aparência."
      - texto: "Permitir que a pessoa ordene a tabela ao clicar no título."
        explicacao: "Ordenar exige JavaScript. O `scope` só descreve a relação entre título e células."
      - texto: "Impedir que o texto do título quebre em duas linhas."
        explicacao: "Quebra de linha se controla com a propriedade `white-space` do CSS."
  - tipo: pratico
    enunciado: |
      Acrescente à página uma seção **Regras**, depois da lista, com três frases sobre como o time trata as solicitações. Escolha os elementos pelo significado.

      Depois confira a estrutura de duas formas:

      1. Desligue o mouse por um minuto e percorra a página com Tab e as setas.
      2. Cole o código no validador em `https://validator.w3.org/#validate_by_input`.

      Está pronto quando a seção tiver um título `h2` e o validador não mostrar erros.
    solucao: |
      ```html
      <section aria-labelledby="titulo-regras">
        <h2 id="titulo-regras">Regras</h2>
        <ul>
          <li>Toda solicitação começa como Aberta.</li>
          <li>Quem pede não aprova o próprio pedido.</li>
          <li>Uma recusa sempre vem com o motivo.</li>
        </ul>
      </section>
      ```

      A lista é `ul` porque a ordem das regras não importa. Se fossem passos, seria `ol`.

      A página ainda não tem link nem botão, então o Tab não para em lugar nenhum. Está certo: texto se lê com as setas, e o Tab serve para o que se aciona.
---

Dá para montar uma página inteira só com `div` e deixar tudo bonito com CSS. O problema aparece para quem não vê a tela: o leitor de tela anuncia um bloco de texto sem título, sem tabela, sem botão. Aparece também para você, daqui a um mês, procurando onde começa a lista no meio de quarenta `div`.

**HTML semântico** é usar cada elemento pelo que ele significa. Neste módulo você vai construir um painel de solicitações, e ele começa por uma estrutura bem feita.

## Preparar a pasta

Um painel simples não precisa de instalação nem de ferramenta de build. Crie a pasta `painel-solicitacoes` e, dentro dela, o arquivo `index.html`. Os próximos arquivos ficam na mesma pasta.

Por que não fazer em Power BI? Para explorar dados e cruzar tabelas, ele costuma ser a melhor escolha. A página em HTML compensa quando são poucos números, o visual precisa ser sob medida ou o painel vai dentro de outro site.

## A página inteira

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
      <section aria-labelledby="titulo-numeros">
        <h2 id="titulo-numeros">Resumo</h2>
        <dl class="numeros">
          <div>
            <dt>Total</dt>
            <dd id="total">3</dd>
          </div>
          <div>
            <dt>Abertas</dt>
            <dd id="abertas">1</dd>
          </div>
          <div>
            <dt>Aprovadas</dt>
            <dd id="aprovadas">1</dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="titulo-lista">
        <h2 id="titulo-lista">Lista</h2>
        <div class="rolagem">
          <table>
            <caption>Solicitações, da mais nova para a mais antiga</caption>
            <thead>
              <tr>
                <th scope="col">Título</th>
                <th scope="col">Solicitante</th>
                <th scope="col">Área</th>
                <th scope="col">Status</th>
                <th scope="col">Criada em</th>
              </tr>
            </thead>
            <tbody id="linhas">
              <tr>
                <td>Novo cadastro de fornecedor</td>
                <td>Carla</td>
                <td>Operações</td>
                <td>Aprovada</td>
                <td><time datetime="2026-11-10">10/11/2026</time></td>
              </tr>
              <tr>
                <td>Troca de notebook</td>
                <td>Bruno</td>
                <td>TI</td>
                <td>Em análise</td>
                <td><time datetime="2026-11-05">05/11/2026</time></td>
              </tr>
              <tr>
                <td>Acesso ao relatório de vendas</td>
                <td>Ana</td>
                <td>Financeiro</td>
                <td>Aberta</td>
                <td><time datetime="2026-11-03">03/11/2026</time></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>

    <footer>
      <p>Fonte: API de solicitações.</p>
    </footer>
  </body>
</html>
```

Abra o arquivo no navegador com dois cliques. A página está feia, e tudo bem: a aparência é o assunto da próxima aula. Repare que ela já é legível. Títulos são maiores, a tabela está alinhada, os números têm nome.

## O que cada parte diz

As quatro linhas do `head` fazem diferença:

- `lang="pt-BR"` define a pronúncia do leitor de tela e evita que o navegador ofereça tradução.
- `charset="utf-8"` faz os acentos aparecerem certos.
- `viewport` faz o celular usar a largura real da tela.
- `title` é o texto da aba e do favorito.

No corpo, os elementos marcam regiões:

| Elemento | Significado |
|---|---|
| `header` | Abertura da página ou de uma seção |
| `main` | Conteúdo principal, um só por página |
| `section` | Parte do conteúdo com título próprio |
| `footer` | Fechamento: fonte, contato, data |
| `dl`, `dt`, `dd` | Pares de nome e valor |
| `div` | Nenhum. Serve só para agrupar |

Os números do resumo são pares, "Abertas" e "1", por isso a lista de descrição `dl`. O `aria-labelledby` liga a seção ao título dela, e o leitor de tela anuncia "Resumo" ao entrar ali.

## Títulos formam um sumário

Quem usa leitor de tela costuma pular de título em título, como quem corre os olhos por um sumário. Use um `h1` para o nome da página, `h2` para as seções e `h3` para divisões dentro delas, sem pular nível.

Nunca escolha o título pelo tamanho da letra. O tamanho se muda com CSS; o nível conta a estrutura.

## Tabela é para dados

Uma tabela tem linhas e colunas que se cruzam. Nela:

- `caption` é o nome da tabela;
- `thead` guarda os títulos e `tbody`, os dados;
- `th` com `scope="col"` diz que aquele título vale para a coluna.

O elemento `time` mostra a data do jeito brasileiro e guarda, em `datetime`, a versão que um programa entende.

Não use tabela para posicionar coisas lado a lado. Isso é trabalho do CSS.

## Erros comuns

**Repetir um `id`.** Cada `id` existe uma vez por página. O JavaScript encontra só o primeiro, e o rótulo aponta para o lugar errado.

**`div` clicável.** Ação é `button`, endereço é `a`. Os dois já funcionam com teclado.

**`section` para tudo.** Se o bloco não merece um título, use `div`.

**Acentos trocados por símbolos.** Falta o `charset`, ou o arquivo foi salvo em outra codificação. No VS Code, a barra de baixo precisa mostrar UTF-8.

**Imagem sem `alt`.** O leitor de tela lê o nome do arquivo. Descreva a imagem, ou use `alt=""` se ela for só decoração.

## O que levar daqui

- Escolha o elemento pelo significado; a aparência vem depois, com CSS.
- Um `h1`, seções com `h2`, sem pular nível.
- Dados em linhas e colunas pedem `table`, com `caption` e `th`.
- `div` só quando nenhum outro elemento descreve o conteúdo.
