---
titulo: Componentes e JSX
resumo: Pensar a tela em pedaços, ler as regras do JSX e prever o que um componente mostra na página.
nivel: basico
tipo: aula
duracaoMin: 60
objetivos:
  - Decidir que partes de uma tela merecem ser componentes
  - Reconhecer JSX válido e o erro em um JSX inválido
  - Prever o que aparece na tela com valores e trechos condicionais
videos:
  - youtubeId: "IIRGd_FeG-k"
    titulo: "Componentes em React do Zero | Criando Componentes Reutilizáveis"
    canal: "Desvendando o Código"
    idioma: pt
    duracaoSeg: 877
    descricao: "Constrói um componente reutilizável do início e passa por JSX, props e estilos. As props são o assunto da próxima aula; aqui, repare em como a tela é dividida."
  - youtubeId: "iRy6AP-3luo"
    titulo: "React do Zero com Vite 🚀 | Instalação e Primeiro Componente!"
    canal: "Maransatto"
    idioma: pt
    duracaoSeg: 950
    descricao: "Opcional: mostra a instalação e um primeiro componente estático, para quem quer ver como um projeto nasce. Não é preciso instalar nada para estudar este módulo."
referencias:
  - titulo: Seu primeiro componente
    url: https://pt-br.react.dev/learn/your-first-component
    descricao: O que é um componente, como exportar e como usar um dentro do outro.
    tipo: documentacao
  - titulo: Escrevendo marcação com JSX
    url: https://pt-br.react.dev/learn/writing-markup-with-jsx
    descricao: As regras do JSX e o motivo de cada uma.
    tipo: documentacao
  - titulo: Renderização condicional
    url: https://pt-br.react.dev/learn/conditional-rendering
    descricao: Uso de if, operador ternário e && para decidir o que aparece.
    tipo: documentacao
  - titulo: Desafios de renderização condicional
    url: https://pt-br.react.dev/learn/conditional-rendering#challenges
    descricao: Três desafios em português no final da página, com editor, resultado ao lado e solução. Treinam o && e o ternário direto no navegador, sem cadastro.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Um arquivo tem `function cartao() { … }` e a tela usa `<cartao />`. Nada do componente aparece. Por quê?"
    opcoes:
      - texto: "Um componente precisa receber pelo menos um dado."
        explicacao: "Um componente pode não receber nada. O `Cabecalho` desta aula é assim."
      - texto: "A tag deveria ser aberta e fechada, com `<cartao></cartao>`."
        explicacao: "As duas formas são aceitas quando não há conteúdo dentro. O problema continuaria."
      - texto: "Com inicial minúscula, o React trata o nome como uma tag HTML."
        correta: true
        explicacao: "É a letra maiúscula que diferencia um componente de uma tag do navegador. Com `Cartao`, o componente aparece."
      - texto: "A função precisaria ser escrita com arrow function."
        explicacao: "Um componente pode ser escrito das duas formas. A sintaxe da função não interfere aqui."
  - tipo: quiz
    enunciado: "Um componente vai devolver um destes trechos. Qual segue todas as regras do JSX?"
    opcoes:
      - texto: "`<h1 class=\"titulo\">Pedidos</h1>`"
        explicacao: "Um dos atributos tem outro nome no JSX, porque a palavra do HTML já existe no JavaScript. O React avisa no console."
      - texto: "`<><h1>Pedidos</h1><img src={foto} alt=\"\" /></>`"
        correta: true
        explicacao: "Há um único elemento raiz (o fragmento), a tag `img` está fechada e o valor de `src` está entre chaves."
      - texto: "`<h1>Pedidos</h1><p>Lista do time</p>`"
        explicacao: "São dois elementos lado a lado, e um componente devolve um só. Falta algo em volta dos dois."
      - texto: "`<div><input type=\"text\"></div>`"
        explicacao: "No HTML isso passa. No JSX, há uma regra sobre tags que este `input` não cumpre."
  - tipo: quiz
    enunciado: |
      A solicitação está com o status `Em análise`. O que este trecho mostra?

      ```jsx
      <article>
        <h2>Troca de notebook</h2>
        {status === 'Aberta' && <strong>Aguardando análise</strong>}
        <p>{status === 'Aprovada' ? 'Pode retirar' : 'Ainda sem decisão'}</p>
      </article>
      ```
    opcoes:
      - texto: "O título e \"Ainda sem decisão\"."
        correta: true
        explicacao: "A primeira condição é falsa, e o `&&` não mostra nada. A segunda também é falsa, e o ternário mostra o texto depois dos dois-pontos."
      - texto: "O título, \"Aguardando análise\" e \"Ainda sem decisão\"."
        explicacao: "O trecho depois do `&&` depende da comparação antes dele. Confira com qual texto o status é comparado."
      - texto: "O título e a palavra `false`, seguida de \"Ainda sem decisão\"."
        explicacao: "O React não desenha `true` nem `false`. Quando a condição é falsa, aquele lugar fica vazio."
      - texto: "Só o título, porque nenhuma das condições é verdadeira."
        explicacao: "Isso vale para um dos dois operadores. O outro tem sempre dois caminhos."
  - tipo: quiz
    enunciado: "Uma tela mostra um `0` solto onde deveria não haver nada. O código é `{pedidos.length && <Tabela />}`. O que explica o zero?"
    opcoes:
      - texto: "A `Tabela` desenha o total de linhas quando está vazia."
        explicacao: "A `Tabela` nem chega a aparecer quando a lista está vazia. O zero vem de antes dela."
      - texto: "O React mostra a posição do primeiro item da lista."
        explicacao: "A lista está vazia, então não há primeiro item. O número vem da expressão entre chaves."
      - texto: "O `length` de uma lista vazia deveria ser `undefined`."
        explicacao: "Uma lista sem itens tem tamanho conhecido. É esse tamanho que aparece na tela."
      - texto: "O `&&` devolve o próprio `0`, e o React desenha números."
        correta: true
        explicacao: "Quando o lado esquerdo vale zero, a expressão inteira vale zero. A comparação `pedidos.length > 0` produz `false`, que não é desenhado."
  - tipo: quiz
    enunciado: "Uma tela tem um título, um filtro de status e vinte cartões iguais, cada um com título, área e botão. Qual divisão faz mais sentido?"
    opcoes:
      - texto: "Vinte componentes de cartão, um para cada pedido."
        explicacao: "Os cartões têm a mesma estrutura. Com vinte arquivos, uma mudança no visual seria feita vinte vezes."
      - texto: "Um componente para o filtro e um para o cartão, usado vinte vezes."
        correta: true
        explicacao: "O cartão se repete, e o filtro tem nome e função próprios. São os dois sinais de que um pedaço merece ser componente."
      - texto: "Um componente para cada elemento: título, área, botão e moldura."
        explicacao: "Pedaços tão pequenos não têm função própria. Para entender um cartão, seria preciso abrir quatro arquivos."
      - texto: "Um só componente com a tela inteira, para manter tudo junto."
        explicacao: "O cartão ficaria repetido dentro dele, e qualquer ajuste exigiria procurar no meio de centenas de linhas."
  - tipo: quiz
    enunciado: "O console mostra `Objects are not valid as a React child`. Qual trecho causa esse erro?"
    opcoes:
      - texto: "`<p>{solicitacao.titulo}</p>`"
        explicacao: "O título é um texto, e textos podem ser desenhados."
      - texto: "`<p>{solicitacao.status === 'Aberta' ? 'Sim' : 'Não'}</p>`"
        explicacao: "O ternário produz um texto, em qualquer um dos caminhos."
      - texto: "`<p>{solicitacao}</p>`"
        correta: true
        explicacao: "O objeto inteiro está entre as chaves, e o React não sabe como desenhá-lo. É preciso escolher um campo, como `solicitacao.titulo`."
---

Uma tela com cabeçalho, filtro, lista e formulário, escrita em um arquivo só, vira centenas de linhas em que ninguém acha nada. O React parte de outra ideia: a tela é uma soma de pedaços pequenos, cada um com seu nome e seu arquivo. Cada pedaço é um **componente**.

## Dividir a tela antes de pensar em código

O exercício é olhar para o rascunho da tela e desenhar um retângulo em volta de cada parte que tem uma função própria. Para a tela de solicitações, o resultado é este:

```text
App
├── Cabecalho                título e descrição
└── main
    ├── CartaoSolicitacao    uma solicitação
    ├── CartaoSolicitacao
    └── CartaoSolicitacao
```

Dois sinais mostram que um pedaço merece ser componente: ele se repete, ou tem um nome que o time já usa na conversa ("o cartão", "o filtro"). Se não acontece nenhum dos dois, é melhor deixar junto. Dividir demais também atrapalha, porque obriga a abrir cinco arquivos para entender um botão.

## Um componente é uma função que devolve tela

```jsx
export default function Cabecalho() {
  return (
    <header>
      <h1>Solicitações</h1>
      <p>Pedidos do time em um só lugar.</p>
    </header>
  );
}
```

O que parece HTML dentro do JavaScript é o **JSX**. O navegador não entende essa mistura diretamente: uma ferramenta a traduz para JavaScript comum antes de a página ir ao ar. Isso é assunto da aula 8.

Depois de escrito, o componente é usado como se fosse uma tag: `<Cabecalho />`. Na página, aparece o que ele devolve:

```text
Solicitações                       (título grande)
Pedidos do time em um só lugar.
```

## As quatro regras do JSX

1. **Um elemento raiz.** Um componente devolve um elemento só. Quando são dois lado a lado, eles ficam dentro de `<>` e `</>`, o **fragmento**, que agrupa sem criar nada na página.
2. **Toda tag se fecha**, inclusive as que no HTML ficam abertas: `<img />` e `<input />`.
3. **`className` no lugar de `class`**, porque `class` já é uma palavra do JavaScript. Pelo mesmo motivo, o `for` do rótulo vira `htmlFor`.
4. **Nome de componente começa com maiúscula.** `<Cartao />` é um componente; `<cartao />` faz o React procurar uma tag HTML com esse nome.

Compare o mesmo trecho nas duas formas:

```html
<!-- HTML -->
<label class="campo" for="nome">Nome</label>
<input id="nome">
```

```jsx
// JSX: um fragmento em volta, className, htmlFor e input fechado
<>
  <label className="campo" htmlFor="nome">Nome</label>
  <input id="nome" />
</>
```

## Valores entre chaves

Dentro do JSX, chaves abrem espaço para uma expressão JavaScript. O valor dela é desenhado naquele lugar:

```jsx
export default function CartaoSolicitacao() {
  const solicitacao = {
    titulo: 'Acesso ao relatório de vendas',
    solicitante: 'Ana',
    area: 'Financeiro',
    status: 'Aberta',
    criadaEm: '2026-12-01T09:12:00',
  };
  const data = new Date(solicitacao.criadaEm).toLocaleDateString('pt-BR');

  return (
    <article className="cartao">
      <h2>{solicitacao.titulo}</h2>
      <p>
        {solicitacao.solicitante}, {solicitacao.area}
      </p>
      <p>Criada em {data}</p>
      {solicitacao.status === 'Aberta' && <strong>Aguardando análise</strong>}
    </article>
  );
}
```

Na tela:

```text
Acesso ao relatório de vendas
Ana, Financeiro
Criada em 01/12/2026
Aguardando análise
```

Entre as chaves cabe uma **expressão**, algo que produz um valor. Um `if` ou um `for` não cabem ali. Por isso a data foi calculada antes do `return` e guardada em uma constante.

## Mostrar ou não, este ou aquele

A última linha do cartão é uma **renderização condicional**. Há duas formas comuns:

| Forma | Quando a condição é verdadeira | Quando é falsa |
|---|---|---|
| `{condicao && <Aviso />}` | Mostra o aviso | Não mostra nada |
| `{condicao ? 'Sim' : 'Não'}` | Mostra "Sim" | Mostra "Não" |

A escolha sai da pergunta. Se a alternativa é não mostrar nada, `&&` basta. Se há um conteúdo para cada caso, é o ternário.

O React não desenha `true`, `false` nem `null`. Mas desenha números, e isso cria um defeito clássico. Em `{pedidos.length && <Tabela />}`, uma lista vazia faz o lado esquerdo valer `0`. O `&&` devolve esse zero, e ele aparece solto na tela. A comparação explícita `pedidos.length > 0 && …` produz `false` e resolve.

## Montar a tela com os pedaços

O componente `App` é a raiz: usa os outros e decide a ordem deles.

```jsx
import Cabecalho from './componentes/Cabecalho.jsx';
import CartaoSolicitacao from './componentes/CartaoSolicitacao.jsx';

export default function App() {
  return (
    <>
      <Cabecalho />
      <main>
        <CartaoSolicitacao />
        <CartaoSolicitacao />
      </main>
    </>
  );
}
```

Na página aparecem o cabeçalho e **dois cartões idênticos**, os dois com o pedido da Ana. O componente se repete sem copiar código, mas os dados estão presos dentro dele. Mandar dados diferentes para cada cartão é o assunto da próxima aula.

O caminho até o navegador é curto. A página HTML tem uma única `div` vazia, com `id="root"`, e um arquivo de entrada pede ao React que desenhe o `App` dentro dela. Tudo o que a pessoa vê nasce daí.

## Confusões comuns

**`Adjacent JSX elements must be wrapped in an enclosing tag`.** O componente devolve dois elementos soltos. Falta o fragmento em volta.

**`Invalid DOM property`, com a sugestão de usar `className`.** Aparece quando se cola HTML pronto. A tela pode até funcionar, mas o atributo está com o nome errado.

**`Objects are not valid as a React child`.** O objeto inteiro foi colocado entre chaves, como `{solicitacao}`. O React desenha textos e números; de um objeto, é preciso escolher um campo.

**"JSX é HTML."** Ele se parece, mas é JavaScript com outra escrita. Por isso tem regras próprias e aceita chaves com código.

**Definir um componente dentro de outro.** Ele é recriado a cada atualização da tela e perde o que a pessoa digitou. Cada componente fica no nível principal de um arquivo.

## O que levar daqui

- Componente é uma função com inicial maiúscula que devolve JSX.
- Vale separar o que se repete ou o que já tem nome na conversa do time.
- Uma raiz, tags fechadas e `className`: essas regras explicam a maioria dos erros de JSX.
- Entre chaves vai uma expressão. `&&` mostra ou não mostra; o ternário escolhe entre dois.
