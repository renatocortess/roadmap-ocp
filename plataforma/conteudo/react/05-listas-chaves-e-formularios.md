---
titulo: Listas, chaves e formulários
resumo: Mostrar uma lista em tabela com a key certa e criar um formulário controlado que valida e acrescenta itens.
nivel: intermediario
tipo: aula
duracaoMin: 100
objetivos:
  - Transformar uma lista de dados em linhas de tabela com map
  - Escolher uma key estável e explicar o defeito que o índice causa
  - Montar um formulário controlado com um único state
  - Validar os campos e mostrar o erro de forma acessível
videos:
  - youtubeId: "LdWCo6WLqbo"
    titulo: "Diferença entre map e foreach no componente React"
    canal: "DevSuperior"
    idioma: pt
    duracaoSeg: 58
    descricao: "Em menos de um minuto, mostra por que a lista na tela se monta com map, e não com forEach."
  - youtubeId: "NtYO03Jq3EE"
    titulo: "Como manipular dados de formulários no React JS"
    canal: "Fabio Bergmann"
    idioma: pt
    duracaoSeg: 551
    descricao: "Compara três formas de ler um formulário: useState, evento de envio e a biblioteca React Hook Form. Ajuda a ver que o formulário controlado é uma escolha, com vantagens e custos."
  - youtubeId: "o59EnbaSQ14"
    titulo: "ReactJS - Manipulando valores de um formulário com useState e onChange"
    canal: "Vinicius Dacal"
    idioma: pt
    duracaoSeg: 146
    descricao: "Demonstração rápida do campo ligado ao state, em pouco mais de dois minutos. Boa para rever a ideia central antes de escrever o formulário."
referencias:
  - titulo: Renderizando listas
    url: https://pt-br.react.dev/learn/rendering-lists
    descricao: Uso de map e filter no JSX e regras para escolher a key.
    tipo: documentacao
  - titulo: Componente input
    url: https://pt-br.react.dev/reference/react-dom/components/input
    descricao: Campos controlados e não controlados, com os avisos mais comuns.
    tipo: documentacao
  - titulo: Escolhendo a estrutura do state
    url: https://pt-br.react.dev/learn/choosing-the-state-structure
    descricao: Como agrupar valores relacionados e evitar state repetido.
    tipo: documentacao
  - titulo: Atualizando arrays no state
    url: https://pt-br.react.dev/learn/updating-arrays-in-state
    descricao: Acrescentar, remover e trocar itens sem alterar a lista original.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Qual é a melhor `key` para as linhas de uma tabela de solicitações que vem do banco?"
    opcoes:
      - texto: "O `id` da solicitação."
        correta: true
        explicacao: "É único na lista e não muda quando a ordem muda. O React consegue acompanhar cada linha."
      - texto: "A posição do item na lista."
        explicacao: "A posição muda quando entra um item no começo ou quando a lista é ordenada. O que foi digitado em uma linha passa para outra."
      - texto: "`Math.random()`, para nunca repetir."
        explicacao: "A key muda a cada renderização, então o React descarta e recria todas as linhas, e o que foi digitado nelas se perde."
      - texto: "O título da solicitação."
        explicacao: "Duas pessoas podem abrir pedidos com o mesmo título, e a key deixaria de ser única."
  - tipo: quiz
    enunciado: "Um campo tem `value={dados.titulo}` e nenhum `onChange`. O que acontece quando a pessoa digita?"
    opcoes:
      - texto: "O texto aparece, mas não vai para o state."
        explicacao: "Seria o comportamento de um campo não controlado, com `defaultValue` no lugar de `value`."
      - texto: "O React cria o `onChange` sozinho."
        explicacao: "Ele não adivinha onde guardar o valor. Só mostra um aviso no console."
      - texto: "Nada aparece: o campo fica preso no valor do state."
        correta: true
        explicacao: "Em um campo controlado, o que aparece é sempre o state. Sem `onChange`, o state não muda, e o campo também não."
  - tipo: quiz
    enunciado: "Para que serve `evento.preventDefault()` na função de envio do formulário?"
    opcoes:
      - texto: "Impedir que o formulário seja enviado com campos vazios."
        explicacao: "Quem faz isso é a sua validação. O `preventDefault` atua mesmo com tudo preenchido."
      - texto: "Impedir que o navegador recarregue a página ao enviar."
        correta: true
        explicacao: "O comportamento padrão do HTML é mandar os dados e carregar uma página nova. Isso apagaria o state inteiro do React."
      - texto: "Impedir que a pessoa clique duas vezes no botão."
        explicacao: "Para isso, desabilite o botão durante o envio. Você fará isso na próxima aula."
  - tipo: pratico
    enunciado: |
      Veja o defeito da `key` com seus olhos. Acrescente à tabela uma coluna com um campo de texto (`<input aria-label="Anotação" />`) e troque a `key` da linha pelo índice do `map`.

      1. Digite uma anotação na primeira linha.
      2. Crie uma solicitação pelo formulário.
      3. Observe em qual linha a anotação ficou.

      Depois volte para `key={s.id}` e repita. Escreva em uma frase o que mudou.
    solucao: |
      ```jsx
      {solicitacoes.map((s, indice) => (
        <tr key={indice}>
          {/* ...as outras colunas... */}
          <td>
            <input aria-label="Anotação" />
          </td>
        </tr>
      ))}
      ```

      Com o índice, a anotação fica na primeira linha, que agora é a solicitação **nova**. Para o React, "linha 0" continua sendo a mesma linha, só com outros textos.

      Com `key={s.id}`, a anotação acompanha a solicitação em que foi escrita e desce para a segunda linha.

      Esse defeito não gera mensagem de erro nenhuma. Por isso vale criar o hábito de usar o id.
  - tipo: pratico
    enunciado: |
      Acrescente um botão **Aprovar** em cada linha. Ele muda o status daquela solicitação para `Aprovada` e só aparece quando ela ainda não está aprovada.

      Está pronto quando aprovar a linha 2 não alterar as outras e o botão sumir dela.
    solucao: |
      A lista mora no `App`, então a mudança acontece lá:

      ```jsx
      function aprovar(id) {
        setSolicitacoes((atuais) =>
          atuais.map((s) => (s.id === id ? { ...s, status: 'Aprovada' } : s)),
        );
      }
      ```

      Passe a função para a tabela com `<TabelaSolicitacoes solicitacoes={visiveis} onAprovar={aprovar} />` e receba-a nas props. Na linha, acrescente uma célula (e um título no `thead`):

      ```jsx
      <td>
        {s.status !== 'Aprovada' && (
          <button type="button" onClick={() => onAprovar(s.id)}>
            Aprovar
          </button>
        )}
      </td>
      ```

      Se o filtro estiver em `Aberta`, a linha some ao ser aprovada. Está certo: ela deixou de atender ao filtro.
---

Até aqui a tela só mostra solicitações. Falta o outro lado: alguém preencher um formulário e a nova linha aparecer. As duas partes trabalham sobre a mesma lista, e cada uma tem uma armadilha clássica. Na lista, é a `key`. No formulário, é quem manda no texto do campo.

## Da lista para a tabela

Com muitas solicitações, uma tabela compara melhor do que cartões. Crie `src/componentes/TabelaSolicitacoes.jsx`:

```jsx
export default function TabelaSolicitacoes({ solicitacoes }) {
  if (solicitacoes.length === 0) {
    return <p>Nenhuma solicitação encontrada.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th scope="col">Título</th>
          <th scope="col">Solicitante</th>
          <th scope="col">Área</th>
          <th scope="col">Status</th>
        </tr>
      </thead>
      <tbody>
        {solicitacoes.map((s) => (
          <tr key={s.id}>
            <td>{s.titulo}</td>
            <td>{s.solicitante}</td>
            <td>{s.area}</td>
            <td>{s.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

O `map` devolve uma lista de elementos, e o React desenha um por um. O `if` no começo trata a lista vazia: uma tabela só com cabeçalho parece defeito.

## Para que serve a key

A **key** é a identidade de cada item entre irmãos. Quando a lista muda, o React compara as keys antigas com as novas para saber quem entrou, quem saiu e quem só mudou de lugar.

Uma boa key é única na lista e não muda com o tempo. O `id` do banco atende às duas condições. O índice do `map` não atende: se entra um item no começo, a posição de todos muda, e o que estava digitado em uma linha aparece em outra. O primeiro exercício prático mostra isso acontecendo.

## O formulário controlado

Em um **formulário controlado**, o state guarda o que está em cada campo. O campo mostra o state, e cada tecla atualiza o state. Assim você valida, limpa ou preenche o formulário mexendo só nos dados.

Crie `src/componentes/FormularioSolicitacao.jsx`:

```jsx
import { useState } from 'react';

const VAZIO = { titulo: '', solicitante: '', area: '' };
const AREAS = ['Financeiro', 'Operações', 'TI'];

export default function FormularioSolicitacao({ onCriar }) {
  const [dados, setDados] = useState(VAZIO);
  const [erro, setErro] = useState('');

  function aoDigitar(evento) {
    const { name, value } = evento.target;
    setDados((anterior) => ({ ...anterior, [name]: value }));
  }

  function aoEnviar(evento) {
    evento.preventDefault(); // sem isto, o navegador recarrega a página
    const titulo = dados.titulo.trim();
    const solicitante = dados.solicitante.trim();

    if (!titulo || !solicitante || !dados.area) {
      setErro('Preencha título, solicitante e área.');
      return;
    }

    onCriar({ titulo, solicitante, area: dados.area });
    setDados(VAZIO);
    setErro('');
  }

  return (
    <form onSubmit={aoEnviar}>
      <label>
        Título
        <input name="titulo" value={dados.titulo} onChange={aoDigitar} maxLength={120} />
      </label>
      <label>
        Solicitante
        <input name="solicitante" value={dados.solicitante} onChange={aoDigitar} maxLength={120} />
      </label>
      <label>
        Área
        <select name="area" value={dados.area} onChange={aoDigitar}>
          <option value="">Escolha uma área</option>
          {AREAS.map((area) => (
            <option key={area}>{area}</option>
          ))}
        </select>
      </label>
      {erro && (
        <p className="erro" role="alert">
          {erro}
        </p>
      )}
      <button type="submit">Criar solicitação</button>
    </form>
  );
}
```

Três detalhes merecem atenção:

- **Uma função para todos os campos.** Em `[name]: value`, os colchetes usam o conteúdo da variável como nome do campo. Por isso o `name` de cada campo precisa ser igual ao nome no state.
- **`trim()`** tira espaços das pontas. Sem ele, um título com três espaços passaria na validação.
- **`role="alert"`** faz o leitor de tela anunciar o erro assim que ele aparece.

O envio está no `onSubmit` do formulário, e não no clique do botão. Com isso, a tecla Enter também funciona.

## Juntar as duas partes

O formulário cria e a tabela mostra. A lista interessa aos dois, então ela vira state do `App`:

```jsx
import { useState } from 'react';
import Cabecalho from './componentes/Cabecalho.jsx';
import FiltroStatus from './componentes/FiltroStatus.jsx';
import FormularioSolicitacao from './componentes/FormularioSolicitacao.jsx';
import TabelaSolicitacoes from './componentes/TabelaSolicitacoes.jsx';
import { solicitacoes as iniciais } from './dados.js';

export default function App() {
  const [solicitacoes, setSolicitacoes] = useState(iniciais);
  const [filtro, setFiltro] = useState('Todas');

  const visiveis =
    filtro === 'Todas' ? solicitacoes : solicitacoes.filter((s) => s.status === filtro);

  function criar(dados) {
    const nova = { ...dados, id: crypto.randomUUID(), status: 'Aberta' };
    setSolicitacoes((atuais) => [nova, ...atuais]);
  }

  return (
    <>
      <Cabecalho mostrando={visiveis.length} total={solicitacoes.length} />
      <main>
        <FormularioSolicitacao onCriar={criar} />
        <FiltroStatus valor={filtro} onMudar={setFiltro} />
        <TabelaSolicitacoes solicitacoes={visiveis} />
      </main>
    </>
  );
}
```

O id provisório nasce em `criar`, uma única vez por item. Na próxima aula, quem gera o id é a API.

Acrescente ao `src/index.css`:

```css
table { width: 100%; border-collapse: collapse; background: #ffffff; margin-top: 1rem; }
th, td { text-align: left; padding: 0.5rem 0.75rem; border-bottom: 1px solid #d8dee6; }

form { display: grid; gap: 0.75rem; max-width: 24rem; margin: 1rem 0; }
form label { display: grid; gap: 0.25rem; }
input, select, button { font: inherit; padding: 0.4rem 0.6rem; }
.erro { color: #b42318; }
```

Teste três situações: enviar vazio, enviar com Enter e filtrar por `Recusada`. A última deve mostrar o texto de lista vazia.

A validação da tela existe para ajudar quem preenche. Ela não protege o banco, porque dá para chamar a API sem passar pela tela. A API precisa validar de novo.

## Erros comuns

**`Each child in a list should have a unique "key" prop.`** Falta a `key` no elemento mais externo devolvido pelo `map`, e não em um elemento dentro dele.

**O campo não aceita digitação.** Há `value` sem `onChange`, ou o `name` não bate com o nome no state.

**`A component is changing an uncontrolled input to be controlled`.** O valor começou como `undefined` e depois virou texto. Inicie cada campo com `''`.

**Gerar a key durante a renderização.** Com `key={crypto.randomUUID()}`, ela muda sempre, e as linhas são recriadas a cada tecla. Gere o id quando o item nasce.

**`crypto.randomUUID is not a function`.** O navegador só oferece essa função em páginas `https` ou em `localhost`. Acontece ao abrir a tela pelo endereço de rede da sua máquina.

## O que levar daqui

- `map` monta a lista; a key vai no elemento de fora e vem do dado.
- Índice como key passa o conteúdo digitado de uma linha para outra, sem avisar.
- No formulário controlado, o campo mostra o state e o `onChange` o atualiza.
- Trate o envio no `onSubmit`, com `preventDefault`.
- Validar na tela ajuda a pessoa; quem protege os dados é a API.
