---
titulo: Consumir JSON de uma API
resumo: Trocar os dados fixos pela API em Node, com mensagens para espera, falha e lista vazia.
nivel: intermediario
tipo: aula
duracaoMin: 95
objetivos:
  - Buscar uma lista em JSON com fetch e conferir se a resposta deu certo
  - Mostrar a situação certa da tela em cada momento
  - Limitar o tempo de espera por uma resposta
  - Liberar a origem do painel no CORS da API
videos:
  - youtubeId: "mLjrUc5oMGw"
    titulo: "Fetch API - TUDO O QUE VOCÊ PRECISA SABER em 13 MINUTOS"
    canal: "Senhor Programador"
    idioma: pt
    duracaoSeg: 795
    descricao: "Panorama do fetch, com os tipos de pedido e as promessas. Assista antes de escrever o api.js."
  - youtubeId: "fhIDgAfuJZ8"
    titulo: "06/10 Fetch - JavaScript Antes do Framework (React ou Vue.js)"
    canal: "Origamid"
    idioma: pt
    duracaoSeg: 641
    descricao: "Revisa o fetch em JavaScript puro, sem biblioteca, como neste painel. É de 2019, e o recurso funciona do mesmo jeito."
referencias:
  - titulo: Usando Fetch
    url: https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API/Using_Fetch
    descricao: Pedidos, leitura de JSON e conferência da resposta.
    tipo: documentacao
  - titulo: Compartilhamento de recursos com origens diferentes (CORS)
    url: https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Guides/CORS
    descricao: Por que o navegador bloqueia a leitura e como o servidor libera.
    tipo: documentacao
  - titulo: AbortSignal.timeout()
    url: https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static
    descricao: Como definir um tempo máximo para o pedido. Em inglês.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "A API está desligada, e a tela mostra \"Ainda não há solicitações\". O que está errado?"
    opcoes:
      - texto: "Nada: sem API não há dados, então a mensagem está correta."
        explicacao: "A pessoa vai concluir que ninguém pediu nada e tomar uma decisão com base nisso."
      - texto: "O tempo limite do pedido está curto demais para a rede."
        explicacao: "Um tempo maior só demoraria mais para chegar à mesma mensagem errada."
      - texto: "O código trata falha e lista vazia como se fossem a mesma coisa."
        correta: true
        explicacao: "Costuma vir de um `catch` que devolve `[]`. São situações diferentes, e só na falha faz sentido oferecer \"Tentar de novo\"."
  - tipo: quiz
    enunciado: "O painel abre em `http://127.0.0.1:5500`, e a API libera `http://localhost:5500`. Funciona?"
    opcoes:
      - texto: "Sim, porque os dois endereços apontam para o mesmo computador."
        explicacao: "Para o navegador, a origem é comparada como texto: protocolo, endereço e porta."
      - texto: "Não. São origens diferentes, e o navegador bloqueia a leitura."
        correta: true
        explicacao: "Abra o painel pelo endereço liberado, ou acrescente o outro à lista da API."
      - texto: "Sim, desde que a porta seja a mesma nos dois endereços."
        explicacao: "A porta é só uma das três partes. O endereço também precisa ser igual."
  - tipo: pratico
    enunciado: |
      Mostre, no rodapé, **a hora da última atualização**, e acrescente um botão **Atualizar** ao lado do filtro, que busca os dados de novo sem perder o filtro escolhido.

      Está pronto quando, com o filtro em `Aberta`, criar uma solicitação pela API e clicar em Atualizar aumentar o número de abertas.
    solucao: |
      No HTML, um botão junto do filtro e um lugar no rodapé:

      ```html
      <button id="atualizar" type="button">Atualizar</button>
      ```

      ```html
      <p>Fonte: API de solicitações. <span id="atualizado"></span></p>
      ```

      No `painel.js`, dentro de `carregar`, antes de `mostrarTela()`:

      ```js
      const hora = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      document.querySelector('#atualizado').textContent = `Atualizado às ${hora}.`;
      ```

      E no final do arquivo:

      ```js
      document.querySelector('#atualizar').addEventListener('click', carregar);
      ```

      O filtro não se perde porque `carregar` só troca a lista. Quem lê o valor do filtro é `mostrarTela`.

      Para criar uma solicitação de teste, use o arquivo de requisições que você fez no módulo Node.js.
---

O painel já filtra, conta e desenha, mas sempre as mesmas cinco solicitações do `dados.js`. As de verdade estão no banco, atrás da API do módulo Node.js. Trocar a fonte é rápido. O que dá trabalho é o que acontece quando a resposta demora, falha ou vem vazia.

## O que a API devolve

Com a API ligada, abra `http://localhost:3000/solicitacoes` no navegador. Aparece uma lista em **JSON**, um formato de texto para trocar dados:

```json
[
  {
    "id": 1,
    "titulo": "Acesso ao relatório de vendas",
    "solicitante": "Ana",
    "area": "Financeiro",
    "status": "Aberta",
    "criadaEm": "2026-11-03T09:12:00.000Z"
  }
]
```

Os campos são os mesmos do `dados.js`, então as funções que desenham não mudam.

## Buscar os dados

Apague o `dados.js` e crie `api.js`:

```js
const URL_API = 'http://localhost:3000';

export async function buscarSolicitacoes(signal) {
  const resposta = await fetch(`${URL_API}/solicitacoes`, { signal });
  if (!resposta.ok) {
    throw new Error(`A API respondeu com erro ${resposta.status}.`);
  }
  return resposta.json();
}
```

O `fetch` faz o pedido e devolve uma **promessa**, um resultado que chega depois. O `await` espera por ela.

A linha do `resposta.ok` é a que mais se esquece. Um erro 500 também é uma resposta, e o `fetch` não reclama dela. Sem essa conferência, o painel tentaria desenhar a mensagem de erro como se fosse a lista.

## Um lugar para o aviso

A tela tem quatro situações: carregando, erro, vazia e pronta. No `index.html`, acrescente um bloco de aviso no começo do `main` e envolva **tudo o que já existia nele** em uma `div` escondida:

```html
<main>
  <div id="aviso" role="status">
    <p id="mensagem">Carregando solicitações…</p>
    <button id="tentar" type="button" hidden>Tentar de novo</button>
  </div>

  <div id="conteudo" hidden>
    <!-- filtro, resumo, gráficos e lista continuam aqui -->
  </div>
</main>
```

O `role="status"` faz o leitor de tela anunciar as mudanças de mensagem. Como as seções agora estão dentro de `#conteudo`, ajuste o CSS que tratava do `main`:

```css
#conteudo { display: grid; gap: 1.5rem; }
#conteudo > section { min-width: 0; }
[hidden] { display: none !important; }
```

A última regra é necessária porque `display: grid` venceria o atributo `hidden`, e o conteúdo apareceria antes da hora. É um dos raros usos justos do `!important`.

## Trocar a fonte no painel

No `painel.js`, troque a linha que importava `dados.js` e acrescente as novas referências:

```js
import { buscarSolicitacoes } from './api.js';
import { mostrarGraficos } from './graficos.js';

const linhas = document.querySelector('#linhas');
const filtro = document.querySelector('#filtro');
const aviso = document.querySelector('#aviso');
const mensagem = document.querySelector('#mensagem');
const tentar = document.querySelector('#tentar');
const conteudo = document.querySelector('#conteudo');

let solicitacoes = [];
```

As funções `criarLinha`, `mostrarNumeros` e `mostrarTela` ficam como estão. Troque as duas últimas linhas do arquivo por:

```js
function mostrarSituacao(situacao, texto = '') {
  aviso.hidden = situacao === 'pronto';
  conteudo.hidden = situacao !== 'pronto';
  tentar.hidden = situacao !== 'erro';
  mensagem.textContent = texto;
}

async function carregar() {
  mostrarSituacao('carregando', 'Carregando solicitações…');
  try {
    const dados = await buscarSolicitacoes(AbortSignal.timeout(10_000));
    solicitacoes = dados.sort((a, b) => b.criadaEm.localeCompare(a.criadaEm)); // mais nova primeiro
  } catch (erro) {
    console.error(erro);
    mostrarSituacao('erro', 'Não foi possível carregar as solicitações.');
    return;
  }

  if (solicitacoes.length === 0) {
    mostrarSituacao('vazio', 'Ainda não há solicitações.');
    return;
  }
  mostrarSituacao('pronto');
  mostrarTela();
}

filtro.addEventListener('change', mostrarTela);
tentar.addEventListener('click', carregar);
carregar();
```

Acompanhe o caminho de `carregar`:

1. mostra "Carregando" e pede os dados;
2. se falhar, registra o detalhe no console, mostra uma mensagem simples e para;
3. se vier vazia, diz isso;
4. se vier com dados, revela o conteúdo e desenha.

O `AbortSignal.timeout(10_000)` desiste depois de dez segundos. Sem ele, uma API travada deixaria o "Carregando" na tela por muito tempo.

A lista é ordenada aqui porque a legenda da tabela promete "da mais nova para a mais antiga". Não confie na ordem de chegada se a tela depende dela. As datas nesse formato ordenam certo como texto.

## Liberar o painel na API

Rode `npx serve -l 5500` e abra `http://localhost:5500`. Se o console falar em `blocked by CORS policy`, a API não liberou a origem do painel. **Origem** é a soma de protocolo, endereço e porta, e a do painel é nova para ela.

No `.env` da API do módulo Node.js, acrescente a origem, separada por vírgula e sem espaço:

```text
ORIGENS_PERMITIDAS=http://localhost:5173,http://localhost:5500
```

Reinicie a API. A primeira origem é a do módulo React.

## Testar as quatro situações

- **Pronta:** API ligada.
- **Erro:** pare a API e recarregue. Ligue de novo e clique em **Tentar de novo**.
- **Carregando:** na aba Rede do F12, escolha uma conexão lenta.
- **Vazia:** troque por um instante a lista recebida por `[]` no código.

## Erros comuns

**O filtro mostra dados antigos.** O painel busca tudo uma vez e filtra na memória. Para dados que mudam o tempo inteiro, ofereça um botão de atualizar.

**Buscar milhares de linhas para mostrar três números.** Quando a lista crescer, crie na API uma rota que já devolva os totais.

**Mostrar o erro técnico na tela.** "Failed to fetch" não diz nada a quem usa. O detalhe vai no console.

**`Unexpected token '<'`.** Chegou HTML onde se esperava JSON. O endereço está errado, e o servidor devolveu uma página.

## O que levar daqui

- Confira `resposta.ok` antes de ler o JSON.
- Falha e lista vazia pedem mensagens diferentes.
- Dê um limite de tempo ao pedido.
- Se a tela promete uma ordem, ordene você.
- CORS se resolve na API, com a origem exata do painel.
