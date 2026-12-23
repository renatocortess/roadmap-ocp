---
titulo: Várias páginas com React Router
resumo: Dar um endereço a cada tela, passar dados pela URL e tratar o caminho que não existe, com a versão 8 do React Router.
nivel: avancado
tipo: aula
duracaoMin: 105
objetivos:
  - Declarar rotas com uma moldura comum a todas as páginas
  - Navegar por links e por código sem recarregar a página
  - Ler um id do caminho e guardar o filtro na URL
  - Tratar endereços inexistentes, na tela e na hospedagem
videos:
  - youtubeId: "Q2zFYh1jvgU"
    titulo: "React Router V7 - Guia para iniciantes 2026"
    canal: "Dev. Odair Michael"
    idioma: pt
    duracaoSeg: 1445
    descricao: "Guia para iniciantes sobre a versão 7. A ideia de rotas é a mesma; na versão 8, os imports vêm do pacote react-router, como nesta aula."
referencias:
  - titulo: Rotas no modo declarativo
    url: https://reactrouter.com/start/declarative/routing
    descricao: Rotas aninhadas, rota inicial, rota de moldura e parâmetros no caminho. Em inglês.
    tipo: documentacao
  - titulo: Navegação
    url: https://reactrouter.com/start/declarative/navigating
    descricao: Diferença entre Link, NavLink e useNavigate, e quando usar cada um. Em inglês.
    tipo: documentacao
  - titulo: Valores na URL
    url: https://reactrouter.com/start/declarative/url-values
    descricao: Leitura de parâmetros do caminho e da busca. Em inglês.
    tipo: documentacao
  - titulo: Escolher um modo
    url: https://reactrouter.com/start/modes
    descricao: Os três modos do React Router e o que cada um acrescenta. Em inglês.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Qual vantagem de guardar o filtro em `?status=Aberta`, em vez de em um `useState`?"
    opcoes:
      - texto: "O filtro fica escondido de quem usa a tela."
        explicacao: "É o contrário: tudo o que está na URL é visível. Por isso não se coloca dado sigiloso ali."
      - texto: "A API deixa de precisar validar o status."
        explicacao: "A URL pode ser editada por qualquer pessoa. A validação na API fica ainda mais necessária."
      - texto: "O endereço pode ser copiado, recarregado e enviado a um colega com o mesmo filtro."
        correta: true
        explicacao: "A URL vira a fonte do valor. F5, favoritos e o botão Voltar passam a funcionar como a pessoa espera."
  - tipo: quiz
    enunciado: "O que faz o `<Outlet />` dentro do `Layout`?"
    opcoes:
      - texto: "Marca o lugar em que a página da rota atual aparece."
        correta: true
        explicacao: "O menu e a moldura ficam parados, e só o conteúdo do `Outlet` muda de uma rota para outra."
      - texto: "Abre a página em outra aba."
        explicacao: "Isso é o atributo `target` de um link."
      - texto: "Lista todas as rotas do projeto."
        explicacao: "Ele mostra só a rota filha que combina com o endereço atual."
      - texto: "Redireciona para a página inicial."
        explicacao: "Redirecionar é tarefa do componente `Navigate` ou do `useNavigate`."
  - tipo: quiz
    enunciado: "Depois de publicar, abrir `/nova` pelo menu funciona, mas recarregar nela dá erro 404. Qual é a causa?"
    opcoes:
      - texto: "A rota `nova` não foi declarada."
        explicacao: "Se não tivesse sido, o clique no menu também falharia."
      - texto: "O servidor procura um arquivo chamado `nova`, que não existe."
        correta: true
        explicacao: "Só existe o `index.html`. É preciso configurar a hospedagem para devolver esse arquivo em qualquer caminho, e então o React Router escolhe a página."
      - texto: "O navegador guardou uma versão antiga."
        explicacao: "Cache antigo mostraria uma página velha, e não um 404 do servidor."
  - tipo: pratico
    enunciado: |
      O texto "Voltar para a lista" leva sempre para a lista completa, e a pessoa perde o filtro que tinha escolhido. Mude para que ela volte à lista **com o filtro anterior**.

      Está pronto quando este caminho funcionar: filtrar por `Aberta`, abrir uma solicitação, voltar e ver só as abertas. Abrir o detalhe direto pelo endereço também precisa ter um jeito de chegar à lista.
    solucao: |
      Uma saída é mandar o filtro junto com o link. Na `Lista`, passe `filtro={filtro}` para a tabela, e nela:

      ```jsx
      <Link to={`/solicitacoes/${s.id}`} state={{ filtro }}>
        {s.titulo}
      </Link>
      ```

      No `Detalhe`, leia esse valor com `useLocation`, importado de `react-router`:

      ```jsx
      const { state } = useLocation();
      const filtro = state?.filtro ?? 'Todas';
      const volta = filtro === 'Todas' ? '/' : `/?${new URLSearchParams({ status: filtro })}`;
      ```

      E use `<Link to={volta}>Voltar para a lista</Link>`. Chame o `useLocation` no topo do componente, antes de qualquer `return`.

      Quando a página é aberta direto pelo endereço, `state` é `null`, e o `?.` com `??` leva à lista completa. Usar "voltar uma página" no histórico falharia nesse caso, porque não há página anterior do seu site.
---

A tela de solicitações cresceu. Lista, formulário e detalhes dividem o mesmo endereço, e não dá para mandar a um colega o link de um pedido específico. O **roteamento** resolve isso: cada endereço corresponde a uma página, e a troca acontece sem recarregar o site.

## Instalar e envolver a aplicação

O React não traz roteamento. A biblioteca mais usada é o React Router:

```bash
npm install react-router
```

Esta aula usa a versão 8, que pede Node.js 22.22 ou mais novo. Muito material na internet importa de `react-router-dom`. Esse pacote parou na versão 7; na 8, tudo vem de `react-router`.

A biblioteca tem três modos de uso. Ficaremos no **declarativo**, o mais simples. Os outros dois acrescentam busca de dados e recursos de framework.

Em `src/main.jsx`, envolva o `App`:

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
```

## Declarar as rotas

O `src/App.jsx` vira o mapa do site:

```jsx
import { Route, Routes } from 'react-router';
import Layout from './componentes/Layout.jsx';
import Detalhe from './paginas/Detalhe.jsx';
import Lista from './paginas/Lista.jsx';
import NaoEncontrada from './paginas/NaoEncontrada.jsx';
import Nova from './paginas/Nova.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Lista />} />
        <Route path="nova" element={<Nova />} />
        <Route path="solicitacoes/:id" element={<Detalhe />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  );
}
```

- `index` é a página inicial.
- `:id` é um **parâmetro**: aceita qualquer valor naquele trecho do endereço.
- `*` pega o que não combinou com nenhuma outra rota.
- A rota de fora não tem caminho. Ela serve de moldura para as demais.

A moldura fica em `src/componentes/Layout.jsx`:

```jsx
import { NavLink, Outlet } from 'react-router';

export default function Layout() {
  return (
    <>
      <header>
        <nav aria-label="Principal">
          <NavLink to="/" end>
            Solicitações
          </NavLink>
          <NavLink to="/nova">Nova solicitação</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
```

O **`Outlet`** marca o lugar da página atual. O `NavLink` é um link que recebe a classe `active` quando o endereço combina. O `end` exige combinação exata; sem ele, um caminho pai fica marcado também nas páginas filhas. No CSS:

```css
nav { display: flex; gap: 1rem; }
nav a.active { font-weight: 700; }
```

Links comuns usam `Link`. Uma tag `a` com `href` também muda de página, mas recarrega o site e apaga o state.

## A lista, com o filtro na URL

Os avisos de carregamento e erro vão se repetir, então viram um componente, `src/componentes/Aviso.jsx`:

```jsx
export default function Aviso({ situacao, erro, onTentar }) {
  if (situacao === 'carregando') return <p role="status">Carregando solicitações…</p>;
  if (situacao === 'erro') {
    return (
      <div className="erro" role="alert">
        <p>{erro}</p>
        <button type="button" onClick={onTentar}>
          Tentar de novo
        </button>
      </div>
    );
  }
  return null;
}
```

Crie a pasta `src/paginas` e, nela, `Lista.jsx`:

```jsx
import { useSearchParams } from 'react-router';
import Aviso from '../componentes/Aviso.jsx';
import FiltroStatus from '../componentes/FiltroStatus.jsx';
import TabelaSolicitacoes from '../componentes/TabelaSolicitacoes.jsx';
import { useSolicitacoes } from '../useSolicitacoes.js';

export default function Lista() {
  const [parametros, setParametros] = useSearchParams();
  const filtro = parametros.get('status') ?? 'Todas';
  const { situacao, dados, erro, recarregar } = useSolicitacoes(filtro);

  function mudarFiltro(status) {
    setParametros(status === 'Todas' ? {} : { status });
  }

  return (
    <>
      <h1>Solicitações</h1>
      <FiltroStatus valor={filtro} onMudar={mudarFiltro} />
      <Aviso situacao={situacao} erro={erro} onTentar={recarregar} />
      {situacao === 'pronto' && <TabelaSolicitacoes solicitacoes={dados} />}
    </>
  );
}
```

O `useSearchParams` lê e escreve a parte do endereço depois do `?`. O filtro deixou de ser state: a URL é a fonte do valor. Escolha `Em análise`, recarregue a página e use o botão Voltar do navegador. Os três funcionam.

Na tabela, o título vira link. Importe `Link` de `react-router` e troque a primeira célula:

```jsx
<td>
  <Link to={`/solicitacoes/${s.id}`}>{s.titulo}</Link>
</td>
```

## O detalhe, com o id do caminho

```jsx
// src/paginas/Detalhe.jsx
import { Link, useParams } from 'react-router';
import Aviso from '../componentes/Aviso.jsx';
import { useSolicitacoes } from '../useSolicitacoes.js';

export default function Detalhe() {
  const { id } = useParams();
  const { situacao, dados, erro, recarregar } = useSolicitacoes('Todas');

  if (situacao !== 'pronto') {
    return <Aviso situacao={situacao} erro={erro} onTentar={recarregar} />;
  }

  // O id da URL é sempre texto, e o da API é número.
  const solicitacao = dados.find((s) => String(s.id) === id);
  if (!solicitacao) return <p>Não existe solicitação com o número {id}.</p>;

  return (
    <article>
      <h1>{solicitacao.titulo}</h1>
      <p>Status: {solicitacao.status}</p>
      <p>
        Pedido por {solicitacao.solicitante}, da área {solicitacao.area}.
      </p>
      <Link to="/">Voltar para a lista</Link>
    </article>
  );
}
```

Para funcionar com as duas rotas básicas da API, a página pega a lista e procura nela. Serve para dezenas de linhas. Se você fez o exercício do módulo Node.js que cria `GET /solicitacoes/:id`, prefira essa rota: ela traz só o registro pedido.

## Navegar depois de criar

Quando a navegação é consequência de uma ação, e não de um clique em link, use o `useNavigate`:

```jsx
// src/paginas/Nova.jsx
import { useNavigate } from 'react-router';
import { criarSolicitacao } from '../api.js';
import FormularioSolicitacao from '../componentes/FormularioSolicitacao.jsx';

export default function Nova() {
  const navegar = useNavigate();

  async function criar(dados) {
    const nova = await criarSolicitacao(dados);
    navegar(`/solicitacoes/${nova.id}`);
  }

  return (
    <>
      <h1>Nova solicitação</h1>
      <FormularioSolicitacao onCriar={criar} />
    </>
  );
}
```

A última página é a do endereço errado:

```jsx
// src/paginas/NaoEncontrada.jsx
import { Link } from 'react-router';

export default function NaoEncontrada() {
  return (
    <>
      <h1>Página não encontrada</h1>
      <p>
        <Link to="/">Ir para a lista de solicitações</Link>
      </p>
    </>
  );
}
```

## Avisar a hospedagem

Existe um único arquivo HTML, e as rotas vivem no JavaScript. Se alguém abre `/nova` direto, o servidor procura um arquivo com esse nome e responde 404. O Vite já trata isso no seu computador; a hospedagem precisa ser configurada. Na Vercel, crie um `vercel.json` na raiz do projeto:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Arquivos que existem de verdade, como imagens e scripts, continuam sendo entregues normalmente.

## Erros comuns

**`useRoutes() may be used only in the context of a <Router> component.`** O `BrowserRouter` não está em volta do `App`.

**`Failed to resolve import "react-router-dom"`.** O código veio de um exemplo antigo. Troque por `react-router`.

**O detalhe nunca encontra a solicitação.** O id da URL é texto. `'2' === 2` é falso, então converta um dos lados.

**Uma tela escondida tratada como tela protegida.** Tirar o link do menu não impede ninguém de digitar o endereço. A permissão é verificada na API.

## O que levar daqui

- Uma rota liga um endereço a uma página; a rota de moldura guarda o que é comum.
- `Link` para clicar, `NavLink` para menu, `useNavigate` depois de uma ação.
- Id vai no caminho; filtro vai na busca, depois do `?`.
- Valores da URL são texto e podem ser editados por qualquer pessoa.
- Na hospedagem, qualquer caminho precisa devolver o `index.html`.
