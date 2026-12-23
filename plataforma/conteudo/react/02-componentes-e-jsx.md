---
titulo: Componentes e JSX
resumo: Pensar a tela em pedaços, criar o projeto com Vite e escrever os primeiros componentes seguindo as regras do JSX.
nivel: basico
tipo: aula
duracaoMin: 85
objetivos:
  - Dividir uma tela em componentes antes de escrever código
  - Criar um projeto React com Vite e reconhecer os arquivos principais
  - Escrever componentes que devolvem JSX válido
  - Mostrar valores e trechos condicionais dentro do JSX
videos:
  - youtubeId: "iRy6AP-3luo"
    titulo: "React do Zero com Vite 🚀 | Instalação e Primeiro Componente!"
    canal: "Maransatto"
    idioma: pt
    duracaoSeg: 950
    descricao: "Instala o React com Vite e cria um primeiro componente estático, como nesta aula. As perguntas do instalador mudaram um pouco desde a gravação, em fevereiro de 2025."
  - youtubeId: "IIRGd_FeG-k"
    titulo: "Componentes em React do Zero | Criando Componentes Reutilizáveis"
    canal: "Desvendando o Código"
    idioma: pt
    duracaoSeg: 877
    descricao: "Constrói um componente reutilizável do início e passa por JSX, props e estilos. Assista depois de fazer o exemplo; as props são o assunto da próxima aula."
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
  - titulo: Primeiros passos com o Vite
    url: https://vite.dev/guide/
    descricao: Versão do Node exigida, modelos disponíveis e comando de criação. Em inglês.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Você criou `function cartao() { … }` e usou `<cartao />` na tela. Nada do componente apareceu. Por quê?"
    opcoes:
      - texto: "Um componente sempre precisa receber pelo menos um dado."
        explicacao: "Um componente pode não receber nada. O `Cabecalho` desta aula é assim."
      - texto: "Faltou registrar o componente no `main.jsx`."
        explicacao: "O `main.jsx` só monta o componente raiz. Os outros entram com `import` no arquivo que os usa."
      - texto: "Com inicial minúscula, o React trata o nome como uma tag HTML."
        correta: true
        explicacao: "É a letra maiúscula que diferencia um componente seu de uma tag do navegador. Renomeie para `Cartao`."
  - tipo: quiz
    enunciado: "Qual destes trechos é um JSX válido para devolver em um componente?"
    opcoes:
      - texto: "`<h1 class=\"titulo\">Pedidos</h1>`"
        explicacao: "No JSX, o atributo é `className`. O React até desenha a tela, mas avisa no console que a propriedade é inválida."
      - texto: "`<><h1>Pedidos</h1><img src={foto} alt=\"\" /></>`"
        correta: true
        explicacao: "Há um único elemento raiz (o fragmento), a tag `img` está fechada e o valor de `src` está entre chaves."
      - texto: "`<h1>Pedidos</h1><p>Lista do time</p>`"
        explicacao: "São dois elementos lado a lado. Um componente devolve um só, então envolva os dois em um fragmento."
      - texto: "`<div><input type=\"text\"></div>`"
        explicacao: "No HTML isso passa, mas no JSX toda tag precisa ser fechada: `<input type=\"text\" />`."
  - tipo: pratico
    enunciado: |
      Crie um componente `Rodape`, em `src/componentes/Rodape.jsx`, que mostre o texto `Time de Tecnologia, 2026`, com o **ano calculado** a partir da data de hoje. Use-o no `App`, depois do `main`.

      Está pronto quando o rodapé aparecer uma vez, abaixo dos cartões, e o ano não estiver escrito à mão no código.
    solucao: |
      ```jsx
      export default function Rodape() {
        const ano = new Date().getFullYear();

        return <footer>Time de Tecnologia, {ano}</footer>;
      }
      ```

      No `App.jsx`, importe com `import Rodape from './componentes/Rodape.jsx';` e coloque `<Rodape />` logo depois de `</main>`, ainda dentro do fragmento.

      Se o editor acusar erro de elementos adjacentes, o rodapé ficou fora do `<>...</>`.
  - tipo: pratico
    enunciado: |
      No `CartaoSolicitacao`, mostre um texto diferente para cada situação: `Aguardando análise` quando o status for `Aberta`, e `Em andamento ou concluída` nos outros casos.

      Teste trocando o status do objeto para `Aprovada` e salvando o arquivo.
    solucao: |
      Troque a linha com `&&` por um ternário, que tem os dois caminhos:

      ```jsx
      <strong>
        {solicitacao.status === 'Aberta' ? 'Aguardando análise' : 'Em andamento ou concluída'}
      </strong>
      ```

      Use `&&` quando a alternativa for não mostrar nada, e o ternário quando houver um texto para cada caso.
---

Uma tela com cabeçalho, filtro, lista e formulário, escrita em um arquivo só, vira centenas de linhas em que ninguém acha nada. O React parte de outra ideia: a tela é uma soma de pedaços pequenos, cada um com seu nome e seu arquivo. Cada pedaço é um **componente**.

## Dividir a tela antes de programar

Pegue o rascunho da tela e desenhe um retângulo em volta de cada parte que tem uma função própria. Para a tela de solicitações:

```text
App
├── Cabecalho            título e descrição
└── main
    ├── CartaoSolicitacao    uma solicitação
    ├── CartaoSolicitacao
    └── CartaoSolicitacao
```

Dois sinais de que um pedaço merece ser componente: ele se repete, ou ele tem um nome que o time já usa na conversa ("o cartão", "o filtro"). Se não acontece nenhum dos dois, deixe junto. Dividir demais também atrapalha.

## Criar o projeto

O navegador não entende o código dos componentes diretamente. Quem traduz é o **Vite**, uma ferramenta que também abre um servidor local e atualiza a página a cada alteração. Você precisa do Node.js 22.12 ou mais novo.

```bash
npm create vite@latest solicitacoes-web -- --template react --no-interactive
cd solicitacoes-web
npm install
npm run dev
```

Se o instalador fizer perguntas mesmo assim, escolha **React** e depois **JavaScript**. Abra `http://localhost:5173` para ver a página de exemplo.

Por enquanto, três arquivos interessam:

- `index.html` tem uma `div` vazia com `id="root"`.
- `src/main.jsx` coloca o componente `App` dentro dessa `div`.
- `src/App.jsx` é o componente raiz, onde a sua tela começa.

A aula 8 volta ao Vite com calma.

## Escrever um componente

Um componente é uma função que devolve o que deve aparecer na tela. Crie a pasta `src/componentes` e o arquivo `Cabecalho.jsx`:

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

O que parece HTML dentro do JavaScript é o **JSX**. Ele tem poucas regras:

1. **Um elemento raiz.** Se precisar de dois lado a lado, envolva em `<>` e `</>`, o fragmento, que não cria nada na página.
2. **Toda tag se fecha**, inclusive `<img />` e `<input />`.
3. **`className` no lugar de `class`**, porque `class` já é uma palavra do JavaScript. Pelo mesmo motivo, o `for` do rótulo vira `htmlFor`.
4. **Nome de componente começa com maiúscula.** Com minúscula, o React procura uma tag HTML.

## Colocar valores na tela

Entre chaves, você escreve qualquer expressão JavaScript. Crie `CartaoSolicitacao.jsx`:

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

A última linha do JSX é uma **renderização condicional**: o que vem depois do `&&` só aparece se a condição for verdadeira. Para escolher entre dois textos, use o ternário: `condição ? 'sim' : 'não'`.

Entre as chaves cabe uma expressão, algo que produz um valor. Um `if` ou um `for` não cabem ali; faça a conta antes do `return`, como em `data`.

## Montar a tela

Substitua o conteúdo de `src/App.jsx`:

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
        <CartaoSolicitacao />
      </main>
    </>
  );
}
```

E o de `src/index.css`:

```css
:root {
  font-family: system-ui, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.5;
  color: #1f2937;
  background: #f6f7f9;
}

body { margin: 0; }
header, main { max-width: 60rem; margin: 0 auto; padding: 1rem; }

.cartao {
  background: #ffffff;
  border: 1px solid #d8dee6;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
}
.cartao h2 { margin: 0; font-size: 1.1rem; }
.cartao p { margin: 0.25rem 0; }
```

Aproveite e troque `lang="en"` por `lang="pt-BR"` no `index.html`. Leitores de tela usam esse atributo para escolher a pronúncia.

Salve e olhe o navegador: três cartões iguais. O componente se repete sem copiar código, mas mostra sempre a mesma solicitação, porque os dados estão presos dentro dele. Resolver isso é o assunto da próxima aula.

## Erros comuns

**`Adjacent JSX elements must be wrapped in an enclosing tag`.** O componente devolve dois elementos soltos. Envolva em um fragmento.

**`Invalid DOM property`, com a sugestão de usar `className`.** Aparece no console do navegador quando se cola HTML pronto. A tela pode até funcionar, mas corrija.

**`Objects are not valid as a React child`.** Você colocou o objeto inteiro entre chaves, como `{solicitacao}`. Mostre um campo dele.

**A tela mostra um `0` solto.** Em `{lista.length && <Tabela />}`, uma lista vazia vale `0`, e o React desenha o número. Compare de forma explícita: `lista.length > 0 && …`.

**Definir um componente dentro de outro.** Ele é recriado a cada atualização e perde o que o usuário digitou. Mantenha cada componente no nível principal de um arquivo.

## O que levar daqui

- Componente é uma função com inicial maiúscula que devolve JSX.
- Desenhe a divisão da tela antes de criar arquivos.
- Uma raiz, tags fechadas e `className`: essas regras resolvem a maioria dos erros de JSX.
- Entre chaves vai uma expressão. Use `&&` para mostrar ou não, e o ternário para escolher entre dois.
