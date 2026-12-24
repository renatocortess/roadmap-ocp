---
titulo: Consumir uma API com fetch
resumo: Entender o que a tela mostra enquanto espera, quando falha e quando a resposta chega fora de ordem, e ler o erro de CORS.
nivel: intermediario
tipo: aula
duracaoMin: 75
objetivos:
  - Prever o que o fetch faz com cada tipo de falha
  - Relacionar carregamento, erro, lista vazia e pronto com o que a tela mostra
  - Explicar por que um pedido antigo precisa ser cancelado
  - Diagnosticar um bloqueio de CORS e dizer onde ele se resolve
videos:
  - youtubeId: "aKViwmpMfnw"
    titulo: "Async/Await e Try/Catch no Fetch API do React (Padrão Profissional)"
    canal: "Desvendando o Código"
    idioma: pt
    duracaoSeg: 1176
    descricao: "Usa fetch com async/await e try/catch em um componente React e discute o tratamento de erros. Combina com a primeira metade desta aula."
  - youtubeId: "Fha6Il-5RYE"
    titulo: "O que é CORS - Resolvendo o erro No 'Access-Control-Allow-Origin' header is present  | Dias de Dev"
    canal: "Dias de Dev"
    idioma: pt
    duracaoSeg: 885
    descricao: "Explica a regra de mesma origem e o que o servidor precisa responder para liberar a leitura. É a mensagem de erro analisada no fim desta aula."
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
  - titulo: JSONPlaceholder
    url: https://jsonplaceholder.typicode.com/
    descricao: API gratuita com dados falsos, em inglês e sem cadastro. Compare no navegador o endereço /todos/1, que devolve um registro, com /todos/9999, que responde 404 e um objeto vazio.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "A API respondeu com status 500. O que acontece com `const resposta = await fetch(url)`?"
    opcoes:
      - texto: "O `fetch` devolve a resposta normalmente, com `resposta.ok` igual a `false`."
        correta: true
        explicacao: "Houve resposta, então o `fetch` cumpriu o papel dele. Cabe ao código conferir `ok`. Sem isso, a tela trata a mensagem de erro como se fossem dados."
      - texto: "O `fetch` lança um erro, e o código vai direto para o `catch`."
        explicacao: "Isso acontece quando não há resposta nenhuma, como em uma falha de rede. Um 500 é uma resposta."
      - texto: "O `fetch` repete o pedido até receber um status de sucesso."
        explicacao: "Ele faz um pedido por chamada. Repetir é decisão do código ou de uma biblioteca."
      - texto: "O `fetch` devolve `undefined`, porque não há dados."
        explicacao: "Mesmo com erro, a resposta existe e traz status, cabeçalhos e, às vezes, uma mensagem."
  - tipo: quiz
    enunciado: "O navegador mostra um erro de CORS, mas o mesmo endereço funciona no `curl`, um programa de linha de comando. O que isso indica?"
    opcoes:
      - texto: "A API está fora do ar."
        explicacao: "Se estivesse, o `curl` também falharia."
      - texto: "O endereço está escrito errado no código da tela."
        explicacao: "Um endereço errado daria 404 ou falha de conexão. A mensagem fala de permissão, e não de endereço."
      - texto: "Faltou enviar um cabeçalho especial no `fetch`."
        explicacao: "A tela não consegue se autorizar sozinha. Pense em quem dá a permissão."
      - texto: "A API respondeu, mas não autorizou a origem da página."
        correta: true
        explicacao: "Quem aplica o CORS é o navegador, e o `curl` não tem essa regra. O ajuste é na API ou no caminho até ela."
  - tipo: quiz
    enunciado: "A pessoa escolhe `Aberta` e, logo depois, `Recusada`. O filtro mostra `Recusada`, mas a tabela traz os pedidos abertos. O que aconteceu?"
    opcoes:
      - texto: "O navegador só aceita um pedido por vez e ignorou o segundo."
        explicacao: "Ele faz vários ao mesmo tempo. É isso que torna a ordem de chegada imprevisível."
      - texto: "A resposta do primeiro pedido chegou por último e substituiu a do segundo."
        correta: true
        explicacao: "Nada garante que as respostas cheguem na ordem dos pedidos. Cancelar o primeiro na limpeza do efeito impede que ele atualize a tela."
      - texto: "A API guardou o filtro anterior e o aplicou de novo."
        explicacao: "Cada pedido leva o próprio filtro no endereço. A API não se lembra do anterior."
      - texto: "O state do filtro não chegou a ser atualizado."
        explicacao: "O filtro na tela mostra `Recusada`, então ele mudou. O problema está nos dados."
  - tipo: quiz
    enunciado: |
      Uma tela trata as situações como nesta aula. O que aparece quando o state é este?

      ```js
      { situacao: 'pronto', dados: [], erro: '' }
      ```
    opcoes:
      - texto: "\"Carregando solicitações…\", porque ainda não há dados."
        explicacao: "A espera tem uma situação própria. Aqui a resposta já chegou."
      - texto: "A mensagem de erro com o botão \"Tentar de novo\"."
        explicacao: "Não houve falha: o campo `erro` está vazio, e a situação é outra."
      - texto: "\"Nenhuma solicitação encontrada.\""
        correta: true
        explicacao: "O pedido deu certo e voltou sem registros. A tabela recebe uma lista vazia e mostra o texto próprio para isso."
      - texto: "Uma área em branco, porque nenhuma condição atende."
        explicacao: "A situação `pronto` tem um componente para mostrar, e ele trata a lista vazia."
  - tipo: quiz
    enunciado: |
      A API falhou no envio, a mensagem de erro apareceu, mas o texto digitado no formulário sumiu. Qual é a causa?

      ```jsx
      setEnviando(true);
      try {
        setDados(VAZIO);
        await onCriar({ titulo, solicitante, area });
      } catch (falha) {
        setErro(falha.message);
      } finally {
        setEnviando(false);
      }
      ```
    opcoes:
      - texto: "Os campos são limpos antes de saber se o envio deu certo."
        correta: true
        explicacao: "A limpeza precisa ficar depois do `await`. Se `onCriar` falha, a execução vai direto para o `catch`, e o texto continua no lugar."
      - texto: "O `finally` apaga os dados quando há erro."
        explicacao: "O `finally` só muda `enviando`. Ele roda nos dois casos, e não toca nos campos."
      - texto: "O `catch` deveria chamar `setDados` com os valores antigos."
        explicacao: "Seria um remendo para uma linha que rodou cedo demais. Procure essa linha."
      - texto: "Faltou `preventDefault`, e a página recarregou."
        explicacao: "Se a página tivesse recarregado, a mensagem de erro também teria sumido."
  - tipo: quiz
    enunciado: "Uma tela guarda a busca em três states separados: `carregando`, `erro` e `dados`. Qual problema um único state com a `situacao` evita?"
    opcoes:
      - texto: "A demora, porque um state só é lido mais rápido do que três."
        explicacao: "A diferença de velocidade não existe na prática. O ganho está em outra coisa."
      - texto: "O bloqueio de CORS, que depende da ordem dos states."
        explicacao: "O CORS depende da origem e do servidor. A organização do state não interfere."
      - texto: "O segundo pedido, que o React faz quando há states demais."
        explicacao: "O número de states não gera pedidos. Quem os dispara é o efeito."
      - texto: "Combinações sem sentido, como carregando e com erro ao mesmo tempo."
        correta: true
        explicacao: "Com três valores soltos, basta esquecer de atualizar um. Com uma situação por vez, a tela está sempre em exatamente uma delas."
---

Até aqui a tela trabalhou com uma lista escrita no código. Em um sistema de verdade, os dados vêm de uma API, como a do módulo Node.js, em `http://localhost:3000`. Pedir os dados é uma linha. O trabalho está em volta: a espera, a falha e a pessoa que troca o filtro antes de a resposta chegar.

## Pedir e esperar

```js
const resposta = await fetch('http://localhost:3000/solicitacoes?status=Aberta');
const dados = await resposta.json();
```

O `fetch` devolve uma **promessa**: um resultado que chega depois. O `await` espera por ele, dentro de uma função marcada com `async`. A segunda linha lê o corpo da resposta e o transforma de JSON em objetos.

```json
[
  { "id": 1, "titulo": "Acesso ao relatório de vendas", "solicitante": "Ana", "area": "Financeiro", "status": "Aberta", "criadaEm": "2026-12-01T09:12:00.000Z" },
  { "id": 4, "titulo": "Licença do Power BI", "solicitante": "Bruno", "area": "Financeiro", "status": "Aberta", "criadaEm": "2026-12-03T14:05:00.000Z" }
]
```

## Duas falhas diferentes

O `fetch` só considera falha a **falta de resposta**. Se o servidor respondeu, mesmo que com erro, para ele deu certo.

| O que aconteceu | O `fetch` | Como o código percebe |
|---|---|---|
| API desligada ou sem rede | Lança um erro | O `catch` captura |
| Status 200 | Devolve a resposta | `resposta.ok` é `true` |
| Status 400, 404 ou 500 | Devolve a resposta | `resposta.ok` é `false` |

A última linha é a que mais se esquece. Sem conferir `ok`, a tela tenta desenhar uma mensagem de erro como se fosse a lista. Uma função que cobre os dois casos fica assim:

```js
async function pedir(caminho, opcoes) {
  let resposta;
  try {
    resposta = await fetch(`${URL_API}${caminho}`, opcoes);
  } catch (erro) {
    if (erro.name === 'AbortError') throw erro; // cancelado de propósito, não é falha
    throw new Error('Não foi possível falar com a API. Ela está ligada?');
  }

  if (!resposta.ok) {
    throw new Error(`A API respondeu com erro ${resposta.status}.`);
  }
  return resposta.json();
}
```

O costume é deixar essa função em um módulo próprio, como `api.js`, e nunca escrever `fetch` dentro dos componentes. Quando o endereço da API muda, a mudança acontece em um lugar só.

## Uma situação por vez

Quem busca dados está sempre em uma destas situações, e a tela precisa de um desenho para cada uma:

| Situação | O que a tela mostra |
|---|---|
| Carregando | "Carregando solicitações…" |
| Erro | A mensagem e o botão "Tentar de novo" |
| Pronto, sem registros | "Nenhuma solicitação encontrada." |
| Pronto, com registros | A tabela |

Guardar isso em um único state evita combinações impossíveis. Com três valores soltos (`carregando`, `erro` e `dados`), basta esquecer de atualizar um para a tela mostrar o erro e o aviso de espera ao mesmo tempo.

```jsx
const [estado, setEstado] = useState({ situacao: 'carregando', dados: [], erro: '' });
```

No JSX, cada situação tem a sua linha:

```jsx
{situacao === 'carregando' && <p role="status">Carregando solicitações…</p>}
{situacao === 'erro' && <Aviso texto={erro} onTentar={recarregar} />}
{situacao === 'pronto' && <TabelaSolicitacoes solicitacoes={dados} />}
```

A lista vazia não precisa de uma linha própria aqui, porque a `TabelaSolicitacoes` já trata esse caso.

## O pedido que perdeu a utilidade

Imagine a pessoa escolhendo `Aberta` e logo depois `Recusada`. São dois pedidos no ar, e nada garante a ordem de chegada:

```text
0,0 s  escolhe Aberta     pedido 1 sai
0,3 s  escolhe Recusada   pedido 2 sai
0,6 s                     resposta 2 chega: tabela mostra as recusadas
1,4 s                     resposta 1 chega: tabela mostra as abertas
                          o filtro ainda diz Recusada
```

A solução é cancelar o primeiro pedido quando o filtro muda. A limpeza do efeito, vista na aula 4, é o lugar certo:

```jsx
useEffect(() => {
  const controle = new AbortController();

  async function carregar() {
    setEstado({ situacao: 'carregando', dados: [], erro: '' });
    try {
      const dados = await listarSolicitacoes(status, controle.signal);
      setEstado({ situacao: 'pronto', dados, erro: '' });
    } catch (erro) {
      if (erro.name === 'AbortError') return; // cancelado: não mexe na tela
      setEstado({ situacao: 'erro', dados: [], erro: erro.message });
    }
  }

  carregar();
  return () => controle.abort(); // limpeza: cancela o pedido anterior
}, [status]);
```

Quando `status` muda, o React roda a limpeza, que cancela o pedido 1, e depois o efeito de novo, que faz o pedido 2. O `AbortController` é o recurso do navegador que faz esse cancelamento.

Cancelar só faz o navegador desistir da resposta. O servidor pode já ter processado o pedido. Em uma leitura, como aqui, isso não importa.

Esse efeito costuma ser guardado em um **Hook próprio**, uma função que começa com `use` e reúne outros Hooks, como `useSolicitacoes(status)`. O componente recebe a situação e os dados sem saber de onde vieram.

## Enviar sem perder o que foi digitado

No envio, a ordem das linhas decide o que a pessoa perde se algo falhar:

```jsx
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
```

Quando `onCriar` falha, a execução pula para o `catch`, e os campos continuam preenchidos. O `finally` roda nos dois casos. Enquanto `enviando` é verdadeiro, o botão fica desabilitado, para ninguém criar o pedido duas vezes.

## CORS: o bloqueio que vem do navegador

Uma mensagem assusta todo mundo na primeira vez:

```text
Access to fetch at 'http://localhost:3000/solicitacoes' from origin
'http://localhost:5173' has been blocked by CORS policy: No
'Access-Control-Allow-Origin' header is present on the requested resource.
```

**Origem** é o conjunto de protocolo, endereço e porta. A tela está na porta 5173 e a API na 3000, então são origens diferentes. O navegador só entrega a resposta à página se o servidor disser, em um cabeçalho, que aquela origem pode ler:

```http
HTTP/1.1 200 OK
Access-Control-Allow-Origin: http://localhost:5173
```

Esse acordo se chama **CORS**. Três consequências ajudam no diagnóstico:

- A permissão é dada **na API**. Nenhum código da tela resolve.
- Quem aplica a regra é o navegador. Por isso o mesmo endereço funciona em programas como o `curl`.
- CORS não é controle de acesso. Ele limita o que páginas de outros sites leem pelo navegador, e qualquer programa fora dele continua chamando a API. Quem pode fazer o quê se resolve com autenticação.

## Confusões comuns

**Usar `mode: 'no-cors'` para calar o erro.** O erro some, e os dados também: a resposta chega ilegível para o código.

**`useEffect(async () => …)`.** Um efeito devolve a limpeza, e uma função `async` devolve uma promessa. Por isso a função `async` fica dentro do efeito e é chamada ali.

**A API recebe o corpo vazio no `POST`.** Falta o cabeçalho `Content-Type: application/json`, ou os dados não passaram por `JSON.stringify`, que transforma o objeto em texto.

**Dois pedidos ao abrir a página.** Em desenvolvimento, é o `StrictMode`. O primeiro aparece como cancelado, sinal de que a limpeza funciona.

**Reescrever tudo isso em cada projeto.** Sistemas maiores usam bibliotecas com cache, como TanStack Query e SWR. Elas resolvem os mesmos problemas desta aula, e fica mais fácil usá-las sabendo quais são.

## O que levar daqui

- O `fetch` só falha sozinho quando não há resposta. Para o resto, existe `resposta.ok`.
- Carregando, erro, vazio e pronto: a tela precisa de um desenho para cada um.
- Respostas podem chegar fora de ordem. A limpeza do efeito cancela o pedido velho.
- O formulário só se limpa depois que o envio deu certo.
- CORS se resolve no servidor, liberando a origem certa.
