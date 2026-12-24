---
titulo: Várias páginas com React Router
resumo: Entender como um endereço vira uma tela, o que guardar na URL e por que recarregar uma rota pode dar 404.
nivel: avancado
tipo: aula
duracaoMin: 65
objetivos:
  - Prever que página aparece para cada endereço
  - Escolher entre link, link de menu e navegação por código
  - Decidir o que vai no caminho, o que vai na busca e o que fica no state
  - Explicar por que uma rota que funciona no clique falha ao recarregar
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
exercicios:
  - tipo: quiz
    enunciado: "Qual é a vantagem de guardar o filtro em `?status=Aberta`, em vez de em um `useState`?"
    opcoes:
      - texto: "O filtro fica escondido de quem usa a tela."
        explicacao: "Tudo o que está na URL é visível. Por isso não se coloca dado sigiloso ali."
      - texto: "A API deixa de precisar validar o status recebido."
        explicacao: "A URL pode ser editada por qualquer pessoa. A validação na API fica ainda mais necessária."
      - texto: "O link pode ser recarregado ou enviado a um colega com o mesmo filtro."
        correta: true
        explicacao: "A URL vira a fonte do valor. F5, favoritos e o botão Voltar passam a funcionar como a pessoa espera."
      - texto: "O componente deixa de renderizar quando o filtro muda."
        explicacao: "Ele renderiza do mesmo jeito, porque precisa mostrar outra lista. O que muda é de onde o valor vem."
  - tipo: quiz
    enunciado: |
      Estas são as rotas do site:

      ```jsx
      <Route element={<Layout />}>
        <Route index element={<Lista />} />
        <Route path="nova" element={<Nova />} />
        <Route path="solicitacoes/:id" element={<Detalhe />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
      ```

      Alguém digita o endereço `/solicitacoes`, sem nada depois. Que página aparece dentro do `Layout`?
    opcoes:
      - texto: "`NaoEncontrada`"
        correta: true
        explicacao: "A rota do detalhe exige um valor no lugar de `:id`, e a lista está no endereço inicial, `/`. Sobra a rota `*`, que pega o que não combinou."
      - texto: "`Lista`"
        explicacao: "O nome engana. Veja em qual endereço a rota marcada com `index` responde."
      - texto: "`Detalhe`, com o `id` vazio"
        explicacao: "O `:id` aceita qualquer valor, mas precisa haver algum naquele trecho do endereço."
      - texto: "Nenhuma: só o menu do `Layout`"
        explicacao: "Isso aconteceria se faltasse a rota `*`. Ela existe para o endereço que não combina com as outras."
  - tipo: quiz
    enunciado: "Depois de criar uma solicitação, a tela deve ir sozinha para a página do registro novo. O que se usa?"
    opcoes:
      - texto: "Um `Link` no botão de envio, apontando para o registro."
        explicacao: "O `Link` navega no clique, antes de a API responder. O id do registro ainda não existe nesse momento."
      - texto: "O `useNavigate`, chamado depois que a API responde."
        correta: true
        explicacao: "A navegação é consequência de uma ação que terminou bem. Só então se conhece o id para montar o endereço."
      - texto: "Um `NavLink`, que muda de página quando fica ativo."
        explicacao: "O `NavLink` é um link de menu que ganha destaque na página atual. Ele não navega sem clique."
      - texto: "Uma tag `a` comum, com o `href` do registro."
        explicacao: "Também depende de clique, e ainda recarregaria o site inteiro."
  - tipo: quiz
    enunciado: "Depois de publicar, chegar a `/nova` pelo menu funciona, mas recarregar a página nela dá erro 404. Qual é a causa?"
    opcoes:
      - texto: "A rota `nova` não foi declarada."
        explicacao: "Se não tivesse sido, o clique no menu também falharia."
      - texto: "O navegador guardou uma versão antiga do site."
        explicacao: "Uma cópia guardada mostraria uma página velha, e não um 404 enviado pelo servidor."
      - texto: "O state do formulário se perde ao recarregar."
        explicacao: "O state se perde mesmo, mas isso só limparia os campos. A página ainda apareceria."
      - texto: "O servidor procura um arquivo `nova`, que não existe."
        correta: true
        explicacao: "Só existe o `index.html`. A hospedagem precisa devolver esse arquivo em qualquer caminho, e então o React Router escolhe a página."
  - tipo: quiz
    enunciado: |
      Em `/solicitacoes/2`, a página diz que o pedido não existe, embora ele esteja na lista. Qual linha causa isso?

      ```jsx
      const { id } = useParams();
      const solicitacao = dados.find((s) => s.id === id);
      if (!solicitacao) return <p>Não existe solicitação {id}.</p>;
      ```
    opcoes:
      - texto: "A do `useParams`, que deveria receber o nome do parâmetro."
        explicacao: "O `useParams` devolve todos os parâmetros do caminho, e o `id` foi retirado com destructuring."
      - texto: "A do `find`, porque compara um número com um texto."
        correta: true
        explicacao: "O id da URL é sempre texto, `'2'`, e o da API é o número `2`. Com `===`, os dois são diferentes. Converter um dos lados resolve."
      - texto: "A do `if`, que deveria comparar com `null`."
        explicacao: "O `!` cobre `undefined` e `null`. O teste está certo; o que chega nele é que não está."
      - texto: "A do `find`, porque o certo seria usar `filter`."
        explicacao: "O `filter` devolveria uma lista, mas com o mesmo teste ela viria vazia."
  - tipo: quiz
    enunciado: "O time escondeu do menu o link `/aprovacoes` para quem não é gestor. O que falta para a página ficar protegida?"
    opcoes:
      - texto: "Nada: sem o link, ninguém chega até ela."
        explicacao: "Qualquer pessoa pode digitar o endereço na barra do navegador."
      - texto: "Trocar o nome da rota por um difícil de adivinhar."
        explicacao: "Os nomes das rotas estão no JavaScript que o navegador baixa, e endereços são copiados e enviados."
      - texto: "Verificar a permissão na API, a cada pedido."
        correta: true
        explicacao: "A tela roda no computador do visitante e pode ser alterada por ele. Quem decide o que cada pessoa lê ou grava precisa ser o servidor."
      - texto: "Usar `NavLink` com `end`, que exige combinação exata."
        explicacao: "O `end` controla quando o link aparece destacado. Não tem relação com permissão."
---

Quando a tela de solicitações cresce, lista, formulário e detalhes passam a dividir o mesmo endereço. Não dá para mandar a um colega o link de um pedido específico, e o botão Voltar tira a pessoa do sistema. O **roteamento** resolve isso: cada endereço corresponde a uma página, e a troca acontece sem recarregar o site.

## Um site, um arquivo HTML

Em um site tradicional, cada endereço pede um documento ao servidor. Em uma aplicação React como a deste módulo, existe um único `index.html`. O JavaScript observa a barra de endereço e decide que componente desenhar.

O React não traz isso pronto. A biblioteca mais usada é o **React Router**. Esta aula mostra a versão 8, no modo **declarativo**, o mais simples dos três que ela oferece. Muito material na internet importa de `react-router-dom`; esse pacote parou na versão 7, e na 8 tudo vem de `react-router`.

## O mapa de rotas

As rotas são declaradas em um lugar só, e funcionam como o mapa do site:

```jsx
<Routes>
  <Route element={<Layout />}>
    <Route index element={<Lista />} />
    <Route path="nova" element={<Nova />} />
    <Route path="solicitacoes/:id" element={<Detalhe />} />
    <Route path="*" element={<NaoEncontrada />} />
  </Route>
</Routes>
```

- `index` é a página do endereço inicial, `/`.
- `:id` é um **parâmetro**: aceita qualquer valor naquele trecho, mas exige que haja um.
- `*` pega o que não combinou com nenhuma outra rota.
- A rota de fora não tem caminho. Ela serve de moldura para as demais.

| Endereço digitado | Página |
|---|---|
| `/` | `Lista` |
| `/nova` | `Nova` |
| `/solicitacoes/7` | `Detalhe`, com `id` valendo `'7'` |
| `/solicitacoes` | `NaoEncontrada`: falta o valor do parâmetro |
| `/solicitacoes/7/editar` | `NaoEncontrada`: há um trecho a mais |

Repare que `/solicitacoes/999` abre o `Detalhe`. A rota combina; quem descobre que o pedido 999 não existe é a página, depois de procurar.

## A moldura e o Outlet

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

O **`Outlet`** marca o lugar da página atual. Ao ir de `/` para `/nova`, o menu fica parado e só o conteúdo dele muda:

```text
/                                    /nova
┌─────────────────────────────┐      ┌─────────────────────────────┐
│ [Solicitações]  Nova solic. │      │ Solicitações  [Nova solic.] │
├─────────────────────────────┤      ├─────────────────────────────┤
│ Outlet: Lista               │      │ Outlet: Nova                │
└─────────────────────────────┘      └─────────────────────────────┘
```

Os colchetes mostram o item ativo do menu.

## Três jeitos de mudar de página

| Recurso | Quando se usa |
|---|---|
| `Link` | A pessoa clica para ir a outra página |
| `NavLink` | O mesmo, em um menu: recebe a classe `active` na página atual |
| `useNavigate` | O código decide navegar, depois de uma ação |

Uma tag `a` comum também muda de página, mas recarrega o site inteiro e apaga o state.

O `useNavigate` aparece quando a navegação é consequência de algo, e não de um clique em link:

```jsx
const navegar = useNavigate();

async function criar(dados) {
  const nova = await criarSolicitacao(dados); // espera a API
  navegar(`/solicitacoes/${nova.id}`);        // só agora existe um id
}
```

Se a API falhar, a segunda linha não roda, e a pessoa continua no formulário.

O `end`, no menu, exige combinação exata. Sem ele, um link de caminho pai fica destacado também nas páginas filhas.

## O que guardar na URL

A URL tem dois lugares para valores:

```text
/solicitacoes/7          caminho: QUAL registro
/?status=Aberta          busca, depois do ?: COMO ver a lista
```

O id vai no caminho porque identifica a página: sem ele, não há o que mostrar. O filtro vai na busca porque é opcional: sem ele, a lista aparece completa.

O `useParams` lê o caminho, e o `useSearchParams` lê e escreve a busca:

```jsx
const [parametros, setParametros] = useSearchParams();
const filtro = parametros.get('status') ?? 'Todas';

function mudarFiltro(status) {
  setParametros(status === 'Todas' ? {} : { status });
}
```

O filtro deixou de ser state. A fonte do valor é a URL, e isso muda a experiência:

| Ação | Filtro em `useState` | Filtro na URL |
|---|---|---|
| Recarregar a página | Volta para "Todas" | Continua |
| Enviar o link a um colega | Chega sem filtro | Chega com o filtro |
| Botão Voltar | Sai da página | Desfaz o último filtro |

Nem tudo merece ir para lá. Um cartão aberto ou o texto pela metade em um formulário interessam só àquele momento, e ficam bem no state. A pergunta que decide: alguém gostaria de recarregar ou compartilhar isso?

Dois cuidados. Tudo o que está na URL é visível, então dado sigiloso não vai ali. E qualquer pessoa pode editar o endereço, então o código não confia no que lê.

## O id da URL é texto

```jsx
const { id } = useParams();            // '2', texto
dados.find((s) => s.id === id);        // undefined: 2 é diferente de '2'
dados.find((s) => String(s.id) === id); // encontra
```

A comparação `===` considera o tipo. O número da API e o texto da URL nunca são iguais, e a página diz que o pedido não existe. Converter um dos lados resolve.

## Por que recarregar pode dar 404

Clicar em "Nova solicitação" não fala com o servidor: o React Router troca o endereço e desenha a página. Recarregar é diferente. O navegador pede `/nova` ao servidor, que procura um arquivo com esse nome.

```text
Clique no menu   o JavaScript troca a página                  funciona
F5 em /nova      servidor: "não tenho o arquivo nova"         404
```

A solução é da hospedagem: configurá-la para devolver o `index.html` em qualquer caminho que não seja um arquivo existente. O JavaScript carrega, lê o endereço e mostra a página certa. As ferramentas de desenvolvimento já fazem isso, e por essa razão o problema só aparece depois de publicar.

## Confusões comuns

**Tela escondida não é tela protegida.** Tirar o link do menu não impede ninguém de digitar o endereço. A permissão é verificada na API, a cada pedido.

**`useRoutes() may be used only in the context of a <Router> component.`** Falta o `BrowserRouter`, o componente que envolve o `App` inteiro e liga o React Router ao endereço do navegador.

**`Failed to resolve import "react-router-dom"`.** O código veio de um exemplo da versão 7 ou anterior. Na 8, o pacote é `react-router`.

**"O `Link` é igual ao `a`."** Na página, os dois viram um link. A diferença é que o `Link` troca a tela sem recarregar, e o que estava em memória continua lá.

## O que levar daqui

- Uma rota liga um endereço a uma página; a rota de moldura guarda o que é comum, e o `Outlet` marca o que muda.
- `Link` para clicar, `NavLink` para menu, `useNavigate` depois de uma ação.
- Id vai no caminho; filtro vai na busca, depois do `?`.
- Valores da URL são texto, visíveis e editáveis por qualquer pessoa.
- Na hospedagem, qualquer caminho precisa devolver o `index.html`.
