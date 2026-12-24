---
titulo: Props e state
resumo: Diferenciar o dado que o componente recebe do dado que muda enquanto a tela está aberta, e decidir onde cada um mora.
nivel: basico
tipo: aula
duracaoMin: 70
objetivos:
  - Diferenciar prop, state e valor calculado
  - Prever o que a tela mostra depois de uma mudança de state
  - Escolher o componente em que um state deve ficar
  - Reconhecer os erros mais comuns de atualização de state
videos:
  - youtubeId: "PH4cMR7PJb4"
    titulo: "🔥 React na Prática: Componentes Dinâmicos, Reutilizáveis e Props! 🚀"
    canal: "Maransatto"
    idioma: pt
    duracaoSeg: 585
    descricao: "Transforma um componente fixo em um que recebe dados por props. Comece por ele e repare no que muda entre a versão fixa e a dinâmica."
  - youtubeId: "Shw5vBCyN08"
    titulo: "Como ELEVAR O STATE no REACT"
    canal: "Arnaldo Junior"
    idioma: pt
    duracaoSeg: 3232
    descricao: "Aula longa, de 2021, sobre compartilhar um mesmo estado entre componentes diferentes. Veja depois do texto, se quiser outro exemplo da mesma ideia."
referencias:
  - titulo: Passando props para um componente
    url: https://pt-br.react.dev/learn/passing-props-to-a-component
    descricao: Como passar e ler props, com valor padrão e conteúdo aninhado.
    tipo: documentacao
  - titulo: State como uma foto instantânea
    url: https://pt-br.react.dev/learn/state-as-a-snapshot
    descricao: Explica por que o valor não muda logo depois de chamar a função de atualização.
    tipo: documentacao
  - titulo: Compartilhando state entre componentes
    url: https://pt-br.react.dev/learn/sharing-state-between-components
    descricao: A explicação oficial de como o state sobe para o componente pai.
    tipo: documentacao
  - titulo: "Tutorial: Jogo da Velha"
    url: https://pt-br.react.dev/learn/tutorial-tic-tac-toe
    descricao: Tutorial oficial em português, com editor na própria página e sem cadastro. Percorre props, state e a subida do state para o pai, os três assuntos desta aula.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "A tela tem a lista `solicitacoes` e o status escolhido em `filtro`. Onde guardar a lista já filtrada?"
    opcoes:
      - texto: "Em um terceiro state, atualizado sempre que o filtro mudar."
        explicacao: "Funciona até alguém esquecer de atualizar um dos dois, e a tela mostrar um filtro com a lista de outro."
      - texto: "Em lugar nenhum: ela é calculada a cada renderização."
        correta: true
        explicacao: "Quando o filtro muda, o componente executa de novo e a conta sai certa. Não há como as duas informações discordarem."
      - texto: "Em uma prop, alterada pelo componente que mostra a lista."
        explicacao: "Props são somente leitura. Quem recebe não altera."
  - tipo: quiz
    enunciado: |
      `contador` vale 0. O que aparece no console no primeiro clique?

      ```jsx
      const [contador, setContador] = useState(0);

      function aoClicar() {
        setContador(contador + 1);
        console.log(contador);
      }
      ```
    opcoes:
      - texto: "`1`"
        explicacao: "Chamar `setContador` pede uma nova renderização. Pense se isso altera a variável que esta execução já está usando."
      - texto: "`undefined`"
        explicacao: "O state tem o valor inicial informado em `useState(0)` até ser atualizado."
      - texto: "Nada, porque a tela é redesenhada antes do `console.log`."
        explicacao: "A função do clique vai até o fim. A nova renderização vem depois."
      - texto: "`0`"
        correta: true
        explicacao: "Nesta execução do componente, `contador` é uma constante que vale 0. O valor novo só existe na próxima renderização."
  - tipo: quiz
    enunciado: "O status escolhido precisa ser lido pelo filtro, pela lista e pelo cabeçalho, que são componentes irmãos. Onde fica o state?"
    opcoes:
      - texto: "No filtro, e os outros dois leem a variável dele com `import`."
        explicacao: "O state pertence a um componente que está na tela. Um `import` traz a função, e não o valor que ela guarda."
      - texto: "Em cada um dos três, com o mesmo valor inicial."
        explicacao: "Seriam três valores independentes. Mudar um não mudaria os outros."
      - texto: "No componente pai dos três, que passa o valor por props."
        correta: true
        explicacao: "Isso é elevar o state: ele sobe até o pai comum mais próximo, e existe uma única fonte do valor."
      - texto: "No cabeçalho, porque ele vem primeiro na página."
        explicacao: "A ordem na página não cria caminho entre irmãos. O cabeçalho não tem como passar props para a lista."
  - tipo: quiz
    enunciado: "Ao abrir a página, o console mostra `Too many re-renders`, antes de qualquer clique. Qual trecho causa isso?"
    opcoes:
      - texto: "`<button onClick={setAberto(true)}>Abrir</button>`"
        correta: true
        explicacao: "Com os parênteses, a função roda durante o desenho da tela, muda o state e provoca outro desenho, que faz o mesmo. O `onClick` precisa receber uma função, como `() => setAberto(true)`."
      - texto: "`<button onClick={() => setAberto(true)}>Abrir</button>`"
        explicacao: "Aqui o `onClick` recebe uma função, que espera o clique para rodar."
      - texto: "`<button onClick={() => setAberto(!aberto)}>Abrir</button>`"
        explicacao: "Este alterna entre aberto e fechado, uma vez por clique. Nada roda sozinho."
      - texto: "`const [aberto, setAberto] = useState(false);`"
        explicacao: "Declarar o state não provoca nova renderização. Quem provoca é a função de atualização."
  - tipo: quiz
    enunciado: "A tela tem quatro `CartaoSolicitacao`, cada um com `const [aberto, setAberto] = useState(false)`. Alguém clica em \"Ver detalhes\" no segundo. O que acontece?"
    opcoes:
      - texto: "Os quatro abrem, porque usam o mesmo código."
        explicacao: "O código é o mesmo, mas a memória não. Pense em quantos valores de `aberto` existem na tela."
      - texto: "Só o segundo abre, e os outros continuam como estavam."
        correta: true
        explicacao: "Cada cartão na tela tem o seu próprio state. Mudar o de um não toca no dos outros."
      - texto: "O segundo abre, e o que estava aberto antes se fecha."
        explicacao: "Para um cartão fechar outro, eles precisariam dividir a informação. Aqui cada um cuida só de si."
      - texto: "Nenhum abre, porque quem decide é o componente pai."
        explicacao: "O pai não participa: o state foi declarado dentro do cartão."
  - tipo: quiz
    enunciado: "Um componente recebe a prop `titulo` e faz `const [texto] = useState(titulo)`, mostrando `texto` na tela. O pai passa a enviar outro título. O que a pessoa vê?"
    opcoes:
      - texto: "O título novo, porque a prop mudou."
        explicacao: "A prop mudou, mas a tela não mostra a prop. Veja o que está sendo desenhado."
      - texto: "Os dois títulos, um depois do outro."
        explicacao: "Há um só valor na tela, o de `texto`. Nada junta os dois."
      - texto: "Um erro de prop somente leitura."
        explicacao: "Ninguém tentou alterar a prop. Ler o valor dela é permitido."
      - texto: "O título antigo."
        correta: true
        explicacao: "O valor inicial do `useState` só é usado na primeira renderização. Mostrar a prop direto resolve, e dispensa o state."
---

A aula passada terminou com cartões idênticos, porque os dados estavam escritos dentro do componente. Faltam duas coisas: um jeito de mandar dados para cada cartão, e um jeito de a tela reagir quando alguém clica. São as **props** e o **state**.

| | Props | State |
|---|---|---|
| O que é | Dado que o componente recebe | Dado que o componente guarda |
| Quem define | O componente pai | O próprio componente |
| Pode mudar? | Só o pai manda um valor novo | Sim, com a função de atualização |
| Exemplo | Título da solicitação | Cartão aberto ou fechado |

## Props: o que vem de fora

Passar uma prop se parece com escrever um atributo HTML. Quem recebe usa destructuring no parâmetro:

```jsx
export default function Cabecalho({ mostrando, total }) {
  return (
    <header>
      <h1>Solicitações</h1>
      <p>
        Mostrando {mostrando} de {total}
      </p>
    </header>
  );
}
```

O pai escreve `<Cabecalho mostrando={2} total={4} />`, e a tela mostra "Mostrando 2 de 4". Texto vai entre aspas; qualquer outro valor vai entre chaves.

As props são **somente leitura**. O componente usa o que recebeu e não altera. Se o número precisa mudar, é o pai que envia outro.

## State: o que o componente lembra

Cada cartão tem um botão para mostrar os detalhes. Estar aberto ou fechado muda enquanto a tela está em uso, então é state:

```jsx
import { useState } from 'react';

export default function CartaoSolicitacao({ titulo, solicitante, area, status = 'Aberta' }) {
  const [aberto, setAberto] = useState(false);

  return (
    <article className="cartao">
      <h2>{titulo}</h2>
      <p>Status: {status}</p>
      <button type="button" onClick={() => setAberto(!aberto)}>
        {aberto ? 'Ocultar detalhes' : 'Ver detalhes'}
      </button>
      {aberto && (
        <p>
          Pedido por {solicitante}, da área {area}.
        </p>
      )}
    </article>
  );
}
```

`useState(false)` devolve um par: o valor atual e a função que troca esse valor. Quando `setAberto` é chamada, o React executa o componente de novo com o valor novo e atualiza a página. Cada execução dessas é uma **renderização**.

| Momento | `aberto` | O que a tela mostra |
|---|---|---|
| Página abre | `false` | Título, status e "Ver detalhes" |
| Depois do 1º clique | `true` | Também a linha "Pedido por Ana, da área Financeiro." e "Ocultar detalhes" |
| Depois do 2º clique | `false` | De volta ao começo |

Com quatro cartões na tela, há quatro valores de `aberto`, um para cada. Abrir o segundo não mexe nos outros.

Uma variável comum, com `let`, não serviria. Ela volta ao início a cada renderização, e mudá-la não avisa o React.

Repare também em `status = 'Aberta'` no parâmetro: é um valor padrão, usado quando o pai não envia a prop.

## O valor não muda na linha seguinte

Dentro de uma renderização, o state é uma foto: vale o mesmo do começo ao fim. Chamar a função de atualização pede uma foto nova, e não altera a atual.

```jsx
// filtro vale 'Todas'
function aoEscolher() {
  setFiltro('Aberta');
  console.log(filtro); // 'Todas'
}
// na próxima renderização, filtro vale 'Aberta'
```

Isso surpreende quem espera que `setFiltro` funcione como uma atribuição. Se o valor novo for necessário já, ele cabe em uma constante antes da chamada.

## Elevar o state

O filtro de status interessa a três partes da tela: ao próprio filtro, à lista e ao cabeçalho, que mostra a contagem. Quando mais de um componente precisa do mesmo dado, ele sobe para o pai comum mais próximo. Isso se chama **elevar o state**.

O filtro, então, não guarda nada. Ele recebe o valor e uma função para avisar que mudou:

```jsx
export default function FiltroStatus({ valor, onMudar }) {
  return (
    <label>
      Status{' '}
      <select value={valor} onChange={(evento) => onMudar(evento.target.value)}>
        <option>Todas</option>
        <option>Aberta</option>
        <option>Em análise</option>
        <option>Aprovada</option>
        <option>Recusada</option>
      </select>
    </label>
  );
}
```

Quem guarda é o `App`:

```jsx
export default function App() {
  const [filtro, setFiltro] = useState('Todas');

  // Calculado a cada renderização. Não precisa de outro state.
  const visiveis =
    filtro === 'Todas' ? solicitacoes : solicitacoes.filter((s) => s.status === filtro);

  return (
    <>
      <Cabecalho mostrando={visiveis.length} total={solicitacoes.length} />
      <main>
        <FiltroStatus valor={filtro} onMudar={setFiltro} />
        {visiveis.map((s) => (
          <CartaoSolicitacao
            key={s.id}
            titulo={s.titulo}
            solicitante={s.solicitante}
            area={s.area}
            status={s.status}
          />
        ))}
      </main>
    </>
  );
}
```

Com as quatro solicitações da primeira aula, a escolha de `Aberta` percorre este caminho:

1. O `select` chama `onMudar('Aberta')`, que é a função `setFiltro` do `App`.
2. O `App` renderiza de novo, com `filtro` valendo `'Aberta'`.
3. `visiveis` é recalculada e fica com 2 itens.
4. O cabeçalho mostra "Mostrando 2 de 4", e a lista, dois cartões.

O dado desce por props, e o aviso sobe por uma função. A `key` identifica cada item da lista, e a aula 5 explica por quê.

## Prop, state ou cálculo?

As perguntas, nesta ordem, resolvem quase todos os casos:

1. Dá para calcular a partir de algo que já existe? Então é uma variável comum, como `visiveis`.
2. Vem do componente pai? É prop.
3. Muda enquanto a tela está aberta? É state, no componente mais baixo que atenda a quem precisa dele.

A primeira pergunta vem antes de propósito. Um dado guardado em dois lugares cedo ou tarde fica diferente em cada um.

## Confusões comuns

**`Too many re-renders`.** Em `onClick={setAberto(true)}`, os parênteses executam a função na hora de desenhar, em vez de esperar o clique. Ela muda o state, a tela é desenhada de novo e o ciclo não termina. O certo é passar uma função: `onClick={() => setAberto(true)}`.

**Alterar um objeto ou lista do state.** `lista.push(item)` muda a mesma lista, e o React não percebe. A cópia resolve: `setLista([...lista, item])`.

**Copiar prop para state.** Em `useState(titulo)`, o valor inicial só é lido na primeira renderização. Se o pai mandar outro título, o cartão continua com o antigo. O caminho é usar a prop direto.

**Guardar no state tudo o que aparece na tela.** A contagem, a lista filtrada e o texto do botão aparecem na tela e são calculados. State é só o mínimo de onde o resto sai.

## O que levar daqui

- Props entram; state fica guardado no componente.
- Chamar a função de atualização faz o React executar o componente de novo. A variável atual não muda.
- O que dá para calcular não vira state.
- Quando dois componentes precisam do mesmo valor, ele mora no pai comum: o dado desce, o aviso sobe.
