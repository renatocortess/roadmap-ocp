---
titulo: Props e state
resumo: Diferenciar o dado que o componente recebe do dado que muda enquanto a tela está aberta, e decidir onde cada um mora.
nivel: basico
tipo: aula
duracaoMin: 95
objetivos:
  - Passar dados de um componente para outro com props
  - Guardar com useState um valor que muda na tela
  - Decidir se um dado deve ser prop, state ou cálculo
  - Elevar o state quando dois componentes precisam do mesmo valor
videos:
  - youtubeId: "PH4cMR7PJb4"
    titulo: "🔥 React na Prática: Componentes Dinâmicos, Reutilizáveis e Props! 🚀"
    canal: "Maransatto"
    idioma: pt
    duracaoSeg: 585
    descricao: "Continua a série da aula anterior e transforma um componente fixo em um que recebe dados por props. Comece por ele."
  - youtubeId: "Shw5vBCyN08"
    titulo: "Como ELEVAR O STATE no REACT"
    canal: "Arnaldo Junior"
    idioma: pt
    duracaoSeg: 3232
    descricao: "Aula longa, de 2021, sobre compartilhar um mesmo estado entre componentes diferentes. Veja depois de montar o filtro, se quiser outro exemplo da mesma ideia."
referencias:
  - titulo: Passando props para um componente
    url: https://pt-br.react.dev/learn/passing-props-to-a-component
    descricao: Como passar e ler props, com valor padrão e conteúdo aninhado.
    tipo: documentacao
  - titulo: "State: a memória de um componente"
    url: https://pt-br.react.dev/learn/state-a-components-memory
    descricao: Por que uma variável comum não basta e como o useState funciona.
    tipo: documentacao
  - titulo: State como uma foto instantânea
    url: https://pt-br.react.dev/learn/state-as-a-snapshot
    descricao: Explica por que o valor não muda logo depois de chamar a função de atualização.
    tipo: documentacao
  - titulo: Compartilhando state entre componentes
    url: https://pt-br.react.dev/learn/sharing-state-between-components
    descricao: O passo a passo para elevar o state ao componente pai.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "A tela tem a lista `solicitacoes` e o texto escolhido no `filtro`. Como guardar a lista já filtrada?"
    opcoes:
      - texto: "Em um terceiro state, atualizado sempre que o filtro mudar."
        explicacao: "Funciona até alguém esquecer de atualizar um dos dois. Dado que se calcula a partir de outro não precisa de state."
      - texto: "Em lugar nenhum: calcule em uma variável comum a cada renderização."
        correta: true
        explicacao: "Quando o filtro muda, o componente executa de novo e a conta sai certa. Não há como as duas informações discordarem."
      - texto: "Em uma prop do componente que mostra a lista, alterada por ele mesmo."
        explicacao: "Props são somente leitura. Quem recebe não altera; quem envia é que manda um valor novo."
  - tipo: quiz
    enunciado: "`contador` vale 0. Dentro do clique, o código executa `setContador(contador + 1); console.log(contador);`. O que aparece no console no primeiro clique?"
    opcoes:
      - texto: "`0`"
        correta: true
        explicacao: "Nesta execução do componente, `contador` é uma constante que vale 0. O valor novo só existe na próxima renderização."
      - texto: "`1`"
        explicacao: "Chamar `setContador` pede uma nova renderização, mas não altera a variável que já está em uso."
      - texto: "`undefined`"
        explicacao: "O state sempre tem o valor inicial informado em `useState(0)` até ser atualizado."
  - tipo: quiz
    enunciado: "O filtro precisa ser lido pela lista e pelo cabeçalho, que são componentes irmãos. Onde fica o state?"
    opcoes:
      - texto: "No filtro, e os outros dois leem a variável dele com `import`."
        explicacao: "O state pertence a uma instância do componente na tela. Não dá para importá-lo de outro arquivo."
      - texto: "Em cada um dos três, com o mesmo valor inicial."
        explicacao: "Seriam três valores independentes. Mudar um não muda os outros."
      - texto: "No `index.html`, porque ele é comum à página inteira."
        explicacao: "O HTML inicial não participa do estado do React."
      - texto: "No componente pai dos três, que passa o valor para baixo por props."
        correta: true
        explicacao: "Isso é elevar o state: ele sobe até o pai comum mais próximo, e existe uma única fonte do valor."
  - tipo: pratico
    enunciado: |
      Acrescente um filtro por **área**, ao lado do filtro de status, com as opções `Todas`, `Financeiro`, `Operações` e `TI`. Os dois filtros devem valer juntos, e o cabeçalho precisa continuar certo.

      Está pronto quando `Aberta` com `Financeiro` mostrar 2 solicitações, e `Aberta` com `TI` mostrar nenhuma.
    solucao: |
      O caminho mais limpo é transformar o `FiltroStatus` em um componente que serve para os dois casos:

      ```jsx
      // src/componentes/Filtro.jsx
      export default function Filtro({ rotulo, opcoes, valor, onMudar }) {
        return (
          <label>
            {rotulo}{' '}
            <select value={valor} onChange={(evento) => onMudar(evento.target.value)}>
              <option>Todas</option>
              {opcoes.map((opcao) => (
                <option key={opcao}>{opcao}</option>
              ))}
            </select>
          </label>
        );
      }
      ```

      No `App`, um state para cada filtro e uma conta só:

      ```jsx
      const [status, setStatus] = useState('Todas');
      const [area, setArea] = useState('Todas');

      const visiveis = solicitacoes.filter(
        (s) => (status === 'Todas' || s.status === status) && (area === 'Todas' || s.area === area),
      );
      ```

      ```jsx
      <Filtro rotulo="Status" opcoes={STATUS} valor={status} onMudar={setStatus} />
      <Filtro rotulo="Área" opcoes={['Financeiro', 'Operações', 'TI']} valor={area} onMudar={setArea} />
      ```

      O cabeçalho não mudou: ele recebe `visiveis.length` e nem sabe quantos filtros existem.
---

A aula passada terminou com três cartões idênticos, porque os dados estavam escritos dentro do componente. Faltam duas coisas: um jeito de mandar dados para cada cartão, e um jeito de a tela reagir quando alguém clica. São as **props** e o **state**.

| | Props | State |
|---|---|---|
| O que é | Dado que o componente recebe | Dado que o componente guarda |
| Quem define | O componente pai | O próprio componente |
| Pode mudar? | Só o pai manda um valor novo | Sim, com a função de atualização |
| Exemplo | Título da solicitação | Cartão aberto ou fechado |

## Receber dados com props

Continue no projeto `solicitacoes-web`. Crie `src/dados.js`, que faz o papel da API por enquanto:

```js
export const STATUS = ['Aberta', 'Em análise', 'Aprovada', 'Recusada'];

export const solicitacoes = [
  { id: 1, titulo: 'Acesso ao relatório de vendas', solicitante: 'Ana', area: 'Financeiro', status: 'Aberta' },
  { id: 2, titulo: 'Troca de notebook', solicitante: 'Bruno', area: 'TI', status: 'Em análise' },
  { id: 3, titulo: 'Cadastro de fornecedor', solicitante: 'Carla', area: 'Operações', status: 'Aprovada' },
  { id: 4, titulo: 'Licença do Power BI', solicitante: 'Bruno', area: 'Financeiro', status: 'Aberta' },
];
```

Passar uma prop é parecido com escrever um atributo HTML. Quem recebe usa destructuring no parâmetro:

```jsx
// src/componentes/Cabecalho.jsx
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

O pai escreve `<Cabecalho mostrando={2} total={4} />`. Texto vai entre aspas; qualquer outro valor vai entre chaves. As props são somente leitura: o componente usa o que recebeu e não altera.

## Guardar o que muda com useState

Cada cartão terá um botão para mostrar os detalhes. Estar aberto ou fechado muda enquanto a tela está em uso, então é state:

```jsx
// src/componentes/CartaoSolicitacao.jsx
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

`useState(false)` devolve um par: o valor atual e a função que troca esse valor. Quando você chama `setAberto`, o React executa o componente de novo com o valor novo e atualiza a página. Cada execução dessas é uma **renderização**.

Uma variável comum, com `let`, não serviria. Ela volta ao início a cada renderização, e mudá-la não avisa o React.

Repare no `status = 'Aberta'`: é o valor padrão, usado quando o pai não envia a prop.

## Elevar o state

O filtro de status é diferente. O valor escolhido interessa ao próprio filtro, à lista e ao cabeçalho. Quando mais de um componente precisa do mesmo dado, ele sobe para o pai comum mais próximo. Isso se chama **elevar o state**.

```jsx
// src/componentes/FiltroStatus.jsx
import { STATUS } from '../dados.js';

export default function FiltroStatus({ valor, onMudar }) {
  return (
    <label>
      Status{' '}
      <select value={valor} onChange={(evento) => onMudar(evento.target.value)}>
        <option>Todas</option>
        {STATUS.map((status) => (
          <option key={status}>{status}</option>
        ))}
      </select>
    </label>
  );
}
```

O filtro não guarda nada. Ele recebe o valor e uma função para avisar que mudou. Quem guarda é o `App`:

```jsx
// src/App.jsx
import { useState } from 'react';
import Cabecalho from './componentes/Cabecalho.jsx';
import CartaoSolicitacao from './componentes/CartaoSolicitacao.jsx';
import FiltroStatus from './componentes/FiltroStatus.jsx';
import { solicitacoes } from './dados.js';

export default function App() {
  const [filtro, setFiltro] = useState('Todas');

  // Calculado a cada renderização. Não precisa de outro estado.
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

O caminho é sempre o mesmo: dados descem por props, avisos sobem por funções. A `key` identifica cada item da lista, e a aula 5 explica por quê.

Teste: escolha `Aberta` e confira "Mostrando 2 de 4". Abra um cartão e veja que os outros continuam fechados, porque cada um tem o seu próprio state.

## Prop, state ou cálculo?

Faça as perguntas nesta ordem:

1. Dá para calcular a partir de algo que já existe? Então é uma variável comum, como `visiveis`.
2. Vem do componente pai? É prop.
3. Muda enquanto a tela está aberta? É state, no componente mais baixo que atenda a quem precisa dele.

## Erros comuns

**`Too many re-renders. React limits the number of renders to prevent an infinite loop.`** Você escreveu `onClick={setAberto(true)}`, que executa na hora, em vez de esperar o clique. Passe uma função: `onClick={() => setAberto(true)}`.

**O valor não muda na linha seguinte.** Depois de `setFiltro('Aberta')`, a variável `filtro` ainda tem o valor antigo. O novo só aparece na próxima renderização. Se precisar dele já, guarde em uma variável antes.

**Alterar um objeto ou lista do state.** `lista.push(item)` muda a mesma lista, e o React não percebe. Crie outra: `setLista([...lista, item])`.

**Copiar prop para state.** Em `useState(titulo)`, o valor inicial só é lido uma vez. Se o pai mandar outro título, o cartão continua com o antigo. Use a prop direto.

## O que levar daqui

- Props entram; state fica guardado no componente.
- Chamar a função de atualização faz o React executar o componente de novo.
- O que dá para calcular não vira state.
- Quando dois componentes precisam do mesmo valor, ele mora no pai comum: o dado desce, o aviso sobe.
