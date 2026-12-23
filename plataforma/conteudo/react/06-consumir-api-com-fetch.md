---
titulo: Consumir uma API com fetch
resumo: Buscar e enviar dados para a API em Node tratando carregamento, erro e cancelamento, e entender o erro de CORS.
nivel: intermediario
tipo: aula
duracaoMin: 115
objetivos:
  - Isolar as chamadas à API em um módulo próprio
  - Representar carregamento, erro e dados com um único state
  - Cancelar um pedido que perdeu a utilidade
  - Explicar o que é CORS e liberar a origem certa na API
videos:
  - youtubeId: "aKViwmpMfnw"
    titulo: "Async/Await e Try/Catch no Fetch API do React (Padrão Profissional)"
    canal: "Desvendando o Código"
    idioma: pt
    duracaoSeg: 1176
    descricao: "Usa fetch com async/await e try/catch em um componente React e discute o tratamento de erros. Assista antes de escrever o api.js."
  - youtubeId: "Fha6Il-5RYE"
    titulo: "O que é CORS - Resolvendo o erro No 'Access-Control-Allow-Origin' header is present  | Dias de Dev"
    canal: "Dias de Dev"
    idioma: pt
    duracaoSeg: 885
    descricao: "Explica a regra de mesma origem e mostra como habilitar o CORS no servidor. É a mensagem que você verá se a API não liberar a sua tela."
referencias:
  - titulo: Usando Fetch
    url: https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API/Using_Fetch
    descricao: Como fazer pedidos, enviar JSON e conferir se a resposta deu certo.
    tipo: documentacao
  - titulo: useEffect
    url: https://pt-br.react.dev/reference/react/useEffect
    descricao: Referência do Hook, com a parte sobre buscar dados em efeitos e as alternativas.
    tipo: documentacao
  - titulo: Compartilhamento de recursos com origens diferentes (CORS)
    url: https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Guides/CORS
    descricao: O que o navegador bloqueia, quais cabeçalhos liberam e como funciona a consulta prévia.
    tipo: documentacao
  - titulo: Middleware cors do Express
    url: https://expressjs.com/en/resources/middleware/cors/
    descricao: Instalação e opções do pacote que envia os cabeçalhos de CORS. Em inglês.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "A API respondeu com status 500. O que acontece com `const resposta = await fetch(url)`?"
    opcoes:
      - texto: "O `fetch` lança um erro, e o código cai no `catch`."
        explicacao: "Isso só acontece quando não há resposta, como em uma falha de rede. Um 500 é uma resposta."
      - texto: "O `fetch` devolve a resposta normalmente, com `resposta.ok` igual a `false`."
        correta: true
        explicacao: "Cabe a você conferir `ok` ou `status`. Sem essa checagem, a tela trata a mensagem de erro como se fossem dados."
      - texto: "O `fetch` repete o pedido até dar certo."
        explicacao: "Ele faz um pedido por chamada. Repetir é decisão do seu código ou de uma biblioteca."
  - tipo: quiz
    enunciado: "O navegador mostra erro de CORS, mas o mesmo endereço funciona no `curl`. O que isso indica?"
    opcoes:
      - texto: "A API está fora do ar."
        explicacao: "Se estivesse, o `curl` também falharia."
      - texto: "O endereço está escrito errado no React."
        explicacao: "Um endereço errado daria 404 ou falha de conexão. A mensagem de CORS diz que a origem não foi liberada."
      - texto: "Faltou enviar um cabeçalho especial no `fetch`."
        explicacao: "A permissão vem na resposta do servidor. Nenhum cabeçalho enviado pela tela resolve."
      - texto: "A API respondeu, mas não autorizou a origem da sua página."
        correta: true
        explicacao: "Quem aplica o CORS é o navegador, e o `curl` não tem essa regra. O ajuste é na API ou no caminho até ela."
  - tipo: quiz
    enunciado: "Por que cancelar o pedido anterior quando o filtro muda?"
    opcoes:
      - texto: "Para que uma resposta atrasada não substitua os dados do filtro atual."
        correta: true
        explicacao: "As respostas podem chegar fora de ordem. Sem o cancelamento, a tela pode mostrar `Aberta` no filtro e as recusadas na tabela."
      - texto: "Porque o navegador só permite um pedido por vez."
        explicacao: "Ele faz vários ao mesmo tempo. É justamente por isso que a ordem de chegada não é garantida."
      - texto: "Para desfazer no banco o que o pedido anterior gravou."
        explicacao: "O cancelamento só faz o navegador desistir da resposta. O servidor pode já ter processado o pedido, e aqui o cancelamento é usado em leituras."
  - tipo: pratico
    enunciado: |
      Compare as quatro situações da tela, uma de cada vez:

      1. **Carregando:** nas ferramentas do navegador (F12), na aba Rede, escolha uma conexão lenta e recarregue.
      2. **Erro:** pare a API e troque o filtro.
      3. **Recuperação:** ligue a API e clique em **Tentar de novo**.
      4. **Lista vazia:** escolha um status sem registros.

      Está pronto quando nenhuma delas deixar a tela em branco e o texto digitado no formulário não se perder ao enviar com a API desligada.
    solucao: |
      | Situação | O que a tela mostra |
      |---|---|
      | Carregando | "Carregando solicitações…" |
      | Erro | "Não foi possível falar com a API. Ela está ligada?" e o botão |
      | Recuperação | A tabela, depois do clique |
      | Vazia | "Nenhuma solicitação encontrada." |

      Se o texto do formulário sumiu no envio com falha, o `setDados(VAZIO)` está fora do lugar. Ele precisa ficar logo **depois** do `await onCriar(…)`, dentro do `try`, para só rodar quando der certo.
  - tipo: pratico
    enunciado: |
      A mensagem "A API respondeu com erro 400" não ajuda quem preenche o formulário. Se a API mandar um JSON com o campo `erro`, mostre esse texto. Se não mandar, mantenha a mensagem atual.

      É assim que a API do módulo Node.js responde. Se a sua usar outro nome de campo, ajuste.
    solucao: |
      No `pedir`, troque o tratamento de `!resposta.ok`:

      ```js
      if (!resposta.ok) {
        const corpo = await resposta.json().catch(() => null);
        throw new Error(corpo?.erro ?? `A API respondeu com erro ${resposta.status}.`);
      }
      ```

      O `.catch(() => null)` cobre a resposta que não é JSON, como uma página de erro de um servidor intermediário. O `?.` evita quebrar quando `corpo` é `null`.

      Mostre só mensagens feitas para o usuário. Detalhes do banco ou do código não devem sair da API.
---

A tela de solicitações ainda trabalha com uma lista escrita no código. Agora ela vai conversar com a API do módulo Node.js, em `http://localhost:3000`. Buscar os dados é uma linha. O trabalho está no que acontece em volta: a espera, a falha e a pessoa que troca o filtro antes de a resposta chegar.

## Um lugar só para falar com a API

Se cada componente fizer o seu `fetch`, mudar o endereço da API vira uma caça ao tesouro. Crie `src/api.js`:

```js
const URL_API = 'http://localhost:3000';

async function pedir(caminho, opcoes) {
  let resposta;
  try {
    resposta = await fetch(`${URL_API}${caminho}`, opcoes);
  } catch (erro) {
    if (erro.name === 'AbortError') throw erro; // cancelado por nós, não é falha
    throw new Error('Não foi possível falar com a API. Ela está ligada?');
  }

  if (!resposta.ok) {
    throw new Error(`A API respondeu com erro ${resposta.status}.`);
  }
  return resposta.json();
}

export function listarSolicitacoes(status, signal) {
  const busca = status === 'Todas' ? '' : `?${new URLSearchParams({ status })}`;
  return pedir(`/solicitacoes${busca}`, { signal });
}

export function criarSolicitacao(dados) {
  return pedir('/solicitacoes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
}
```

O `fetch` devolve uma **promessa**: um resultado que chega depois. O `await` espera por ele dentro de uma função `async`.

Repare que há duas falhas diferentes. Se a API está desligada, o `fetch` lança um erro. Se ela responde 400 ou 500, o `fetch` considera que deu certo, porque houve resposta. Por isso a checagem de `resposta.ok` é sua.

`URLSearchParams` cuida de espaços e acentos do endereço, como em `Em análise`.

## Três situações em um state

Quem busca dados está sempre em uma de três situações: carregando, com erro ou pronto. Guardar em um único objeto evita combinações impossíveis, como carregando e com erro ao mesmo tempo.

Crie um **Hook próprio**, uma função que começa com `use` e reúne outros Hooks. O arquivo é `src/useSolicitacoes.js`:

```js
import { useEffect, useState } from 'react';
import { listarSolicitacoes } from './api.js';

export function useSolicitacoes(status) {
  const [estado, setEstado] = useState({ situacao: 'carregando', dados: [], erro: '' });
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    const controle = new AbortController();

    async function carregar() {
      setEstado({ situacao: 'carregando', dados: [], erro: '' });
      try {
        const dados = await listarSolicitacoes(status, controle.signal);
        setEstado({ situacao: 'pronto', dados, erro: '' });
      } catch (erro) {
        if (erro.name === 'AbortError') return;
        setEstado({ situacao: 'erro', dados: [], erro: erro.message });
      }
    }

    carregar();
    return () => controle.abort(); // limpeza: cancela o pedido anterior
  }, [status, tentativa]);

  const recarregar = () => setTentativa((anterior) => anterior + 1);

  return { ...estado, recarregar };
}
```

O **`AbortController`** cancela o pedido. Imagine a pessoa escolhendo `Aberta` e logo depois `Recusada`: são dois pedidos no ar, e nada garante a ordem de chegada. A limpeza do efeito cancela o primeiro, e só o último atualiza a tela.

O contador `tentativa` está nas dependências. Somar 1 nele faz o efeito rodar de novo, e é assim que `recarregar` funciona.

## Mostrar cada situação

O `src/App.jsx` fica menor, porque a busca saiu dele:

```jsx
import { useState } from 'react';
import { criarSolicitacao } from './api.js';
import FiltroStatus from './componentes/FiltroStatus.jsx';
import FormularioSolicitacao from './componentes/FormularioSolicitacao.jsx';
import TabelaSolicitacoes from './componentes/TabelaSolicitacoes.jsx';
import { useSolicitacoes } from './useSolicitacoes.js';

export default function App() {
  const [filtro, setFiltro] = useState('Todas');
  const { situacao, dados, erro, recarregar } = useSolicitacoes(filtro);

  async function criar(nova) {
    await criarSolicitacao(nova);
    recarregar();
  }

  return (
    <main>
      <h1>Solicitações</h1>
      <FormularioSolicitacao onCriar={criar} />
      <FiltroStatus valor={filtro} onMudar={setFiltro} />

      {situacao === 'carregando' && <p role="status">Carregando solicitações…</p>}
      {situacao === 'erro' && (
        <div className="erro" role="alert">
          <p>{erro}</p>
          <button type="button" onClick={recarregar}>
            Tentar de novo
          </button>
        </div>
      )}
      {situacao === 'pronto' && <TabelaSolicitacoes solicitacoes={dados} />}
    </main>
  );
}
```

O filtro agora vai para a API, que devolve só o necessário. Depois de criar, a tela busca a lista de novo, e o `id` e a data vêm do banco.

## Enviar sem perder o que foi digitado

No `FormularioSolicitacao.jsx`, acrescente um state e troque a função de envio:

```jsx
const [enviando, setEnviando] = useState(false);

async function aoEnviar(evento) {
  evento.preventDefault();
  const titulo = dados.titulo.trim();
  const solicitante = dados.solicitante.trim();

  if (!titulo || !solicitante || !dados.area) {
    setErro('Preencha título, solicitante e área.');
    return;
  }

  setErro('');
  setEnviando(true);
  try {
    await onCriar({ titulo, solicitante, area: dados.area });
    setDados(VAZIO); // só limpa se deu certo
  } catch (falha) {
    setErro(falha.message);
  } finally {
    setEnviando(false);
  }
}
```

E o botão, que fica desabilitado durante o envio para ninguém criar o pedido duas vezes:

```jsx
<button type="submit" disabled={enviando}>
  {enviando ? 'Enviando…' : 'Criar solicitação'}
</button>
```

## CORS: o bloqueio que vem do navegador

Ligue a API e a tela. Se a API ainda não estiver preparada, o console mostra algo assim:

```text
Access to fetch at 'http://localhost:3000/solicitacoes' from origin
'http://localhost:5173' has been blocked by CORS policy: No
'Access-Control-Allow-Origin' header is present on the requested resource.
```

**Origem** é o conjunto de protocolo, endereço e porta. A tela está na porta 5173 e a API na 3000, então são origens diferentes. O navegador só entrega a resposta à página se o servidor disser que aquela origem pode ler. Esse acordo se chama **CORS**.

A permissão é dada na API. Se você fez o módulo Node.js, a origem `http://localhost:5173` já está liberada, na variável `ORIGENS_PERMITIDAS` do `.env`. Em uma API sem isso, instale o pacote com `npm install cors` e ligue antes das rotas:

```js
import cors from 'cors';

app.use(cors({ origin: 'http://localhost:5173' }));
```

Depois de mudar a API, reinicie-a e recarregue a tela. Na aula 8 você verá outra saída, o proxy do Vite, em que as duas partes ficam na mesma origem.

CORS não é controle de acesso. Ele limita o que páginas de outros sites leem pelo navegador, e qualquer programa fora dele continua chamando a API. Quem pode fazer o quê se resolve com autenticação.

## Quando usar uma biblioteca

O nosso Hook busca de novo a cada visita e não guarda nada. Em sistemas maiores, a documentação do React sugere ferramentas com cache, como TanStack Query e SWR. Entenda primeiro o que elas fazem por você, que é o que você acabou de escrever.

## Erros comuns

**Dois pedidos ao abrir a página.** É o `StrictMode` em desenvolvimento. O primeiro aparece como cancelado na aba Rede, sinal de que a limpeza funciona.

**`useEffect(async () => …)`.** Um efeito devolve a limpeza, e uma função `async` devolve uma promessa. Crie a função `async` dentro do efeito e chame-a.

**Usar `mode: 'no-cors'` para calar o erro.** O erro some, e os dados também: a resposta chega ilegível.

**A API recebe o corpo vazio.** Faltou o cabeçalho `Content-Type: application/json` ou o `JSON.stringify`.

## O que levar daqui

- As chamadas ficam em um módulo; os componentes não conhecem o endereço da API.
- O `fetch` só falha sozinho quando não há resposta. Confira `resposta.ok`.
- Carregando, erro, vazio e pronto: a tela precisa de um desenho para cada um.
- Cancele na limpeza o pedido que perdeu a utilidade.
- CORS se resolve no servidor, liberando a origem certa.
