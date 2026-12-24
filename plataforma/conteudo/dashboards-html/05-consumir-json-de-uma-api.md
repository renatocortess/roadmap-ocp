---
titulo: Consumir JSON de uma API
resumo: Ler uma resposta em JSON, acompanhar o que o painel mostra em cada situação e diagnosticar falhas pela mensagem.
nivel: intermediario
tipo: aula
duracaoMin: 65
objetivos:
  - Ler uma resposta em JSON e localizar um valor nela
  - Prever o que o painel mostra na espera, na falha, na lista vazia e no sucesso
  - Explicar para que servem o tempo limite e a conferência da resposta
  - Diagnosticar falhas comuns a partir da mensagem do console
videos:
  - youtubeId: "mLjrUc5oMGw"
    titulo: "Fetch API - TUDO O QUE VOCÊ PRECISA SABER em 13 MINUTOS"
    canal: "Senhor Programador"
    idioma: pt
    duracaoSeg: 795
    descricao: "Panorama do fetch, com os tipos de pedido e as promessas. Boa introdução ao caminho que os dados fazem até a página."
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
  - titulo: JSONPlaceholder
    url: https://jsonplaceholder.typicode.com/
    descricao: API gratuita com dados falsos, em inglês e sem cadastro. Acrescente /todos ao endereço, no próprio navegador, para ver uma lista em JSON, e /todos/1 para um registro só.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "A API está desligada, e a tela mostra \"Ainda não há solicitações\". O que está errado?"
    opcoes:
      - texto: "Nada: sem API não há dados, então a mensagem está correta."
        explicacao: "A pessoa vai concluir que ninguém pediu nada e tomar uma decisão com base nisso."
      - texto: "O tempo limite do pedido está curto demais para a rede."
        explicacao: "Um tempo maior só demoraria mais para chegar à mesma mensagem errada."
      - texto: "O código trata falha e lista vazia como a mesma coisa."
        correta: true
        explicacao: "Costuma vir de um `catch` que devolve `[]`. São situações diferentes, e só na falha faz sentido oferecer \"Tentar de novo\"."
      - texto: "A API deveria avisar o painel antes de ser desligada."
        explicacao: "Uma API pode cair sem aviso. Quem precisa perceber a falta de resposta é o painel."
  - tipo: quiz
    enunciado: "O painel está em `http://127.0.0.1:5500`, e a API libera a origem `http://localhost:5500`. O navegador deixa o painel ler a resposta?"
    opcoes:
      - texto: "Sim, porque os dois endereços apontam para o mesmo computador."
        explicacao: "O navegador não procura o computador por trás do nome. Ele compara os endereços como estão escritos."
      - texto: "Não, porque são origens diferentes."
        correta: true
        explicacao: "Protocolo, endereço e porta precisam ser iguais, letra por letra. `127.0.0.1` e `localhost` são textos diferentes."
      - texto: "Sim, desde que a porta seja a mesma nos dois."
        explicacao: "A porta é só uma das três partes comparadas."
      - texto: "Não, porque `localhost` só aceita pedidos do próprio servidor."
        explicacao: "`localhost` é o computador em que se está, e aceita pedidos de qualquer programa dele. O motivo é outro."
  - tipo: quiz
    enunciado: |
      A resposta da API foi guardada em `dados`. Qual expressão devolve `Bruno`?

      ```json
      [
        { "id": 1, "titulo": "Acesso ao relatório", "solicitante": "Ana" },
        { "id": 2, "titulo": "Troca de notebook", "solicitante": "Bruno" }
      ]
      ```
    opcoes:
      - texto: "`dados.solicitante[2]`"
        explicacao: "`dados` é uma lista, e uma lista não tem o campo `solicitante`. Primeiro se escolhe o item."
      - texto: "`dados[2].solicitante`"
        explicacao: "O número entre colchetes é a posição, e não o `id`. Veja em que número começa a contagem."
      - texto: "`dados.id(2).solicitante`"
        explicacao: "O `id` é um campo de cada registro, e não um jeito de buscar na lista."
      - texto: "`dados[1].solicitante`"
        correta: true
        explicacao: "As posições começam em 0, então o segundo registro está em `[1]`. Depois do ponto vem o nome do campo."
  - tipo: quiz
    enunciado: "O console mostra `Unexpected token '<'` na linha que lê o JSON. Qual é a causa mais provável?"
    opcoes:
      - texto: "O endereço está errado, e o servidor devolveu uma página HTML."
        correta: true
        explicacao: "Todo HTML começa com `<`, e nenhum JSON válido começa assim. O pedido chegou a um servidor, mas não ao lugar certo."
      - texto: "A lista veio vazia, e o código não esperava por isso."
        explicacao: "Uma lista vazia é `[]`, um JSON válido. Ela é lida sem erro."
      - texto: "Uma das datas está em um formato que o JSON não aceita."
        explicacao: "No JSON, datas são textos comuns entre aspas. O sinal da mensagem não faz parte delas."
      - texto: "O navegador bloqueou a leitura, porque a origem não foi liberada."
        explicacao: "O bloqueio impediria a leitura, com uma mensagem que cita CORS. Aqui o conteúdo foi lido."
  - tipo: quiz
    enunciado: |
      A API responde com status 200 e o corpo `[]`. Seguindo a função `carregar` desta aula, o que a pessoa vê?
    opcoes:
      - texto: "\"Não foi possível carregar as solicitações.\" e o botão \"Tentar de novo\""
        explicacao: "Essa mensagem é do `catch`. Uma resposta 200 com JSON válido não passa por ele."
      - texto: "O painel com os números zerados e a tabela sem linhas"
        explicacao: "O desenho do painel só é chamado no fim da função. Veja o que acontece antes, quando a lista não tem itens."
      - texto: "\"Ainda não há solicitações.\", sem botão"
        correta: true
        explicacao: "O pedido deu certo, a lista tem tamanho zero, e a função mostra o aviso próprio e termina. Tentar de novo não faria diferença."
      - texto: "\"Carregando solicitações…\", sem mudar"
        explicacao: "A espera termina quando a resposta chega, tenha itens ou não."
  - tipo: quiz
    enunciado: "Sem o `AbortSignal.timeout(10_000)`, o que a pessoa veria se a API aceitasse o pedido e travasse antes de responder?"
    opcoes:
      - texto: "A mensagem de falha, assim que a API travasse."
        explicacao: "O navegador não sabe que a API travou. Para ele, a resposta só está demorando."
      - texto: "\"Carregando…\" por muito tempo, sem saber se deve esperar."
        correta: true
        explicacao: "Nada interrompe a espera. Com o limite, o pedido é cancelado depois de dez segundos, e a tela mostra a falha com o botão."
      - texto: "Os dados da visita anterior, guardados pelo navegador."
        explicacao: "O painel começa com a lista vazia a cada visita. Nada no código guarda os dados."
      - texto: "Uma lista vazia, porque nenhum registro chegou."
        explicacao: "Para concluir que a lista é vazia, o painel precisa receber uma resposta. Aqui não veio nenhuma."
---

O painel já filtra, conta e desenha, mas sempre as mesmas cinco solicitações escritas no código. As de verdade estão no banco, atrás de uma API, como a do módulo Node.js. Trocar a fonte é rápido. O que dá trabalho é o que acontece quando a resposta demora, falha ou vem vazia.

## O que a API devolve

Um pedido a `http://localhost:3000/solicitacoes` devolve um texto em **JSON**, um formato para trocar dados entre programas:

```json
[
  {
    "id": 2,
    "titulo": "Troca de notebook",
    "solicitante": "Bruno",
    "area": "TI",
    "status": "Em análise",
    "criadaEm": "2026-11-05T13:40:00.000Z"
  },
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

Os colchetes indicam uma lista, e as chaves, um registro. Dentro dele, cada campo tem nome e valor. Textos vão entre aspas; números, não. Não existe um tipo para datas: elas viajam como texto.

Depois de lido pelo JavaScript, o texto vira uma lista comum:

| Expressão | Valor |
|---|---|
| `dados.length` | 2 |
| `dados[0].titulo` | "Troca de notebook" |
| `dados[1].solicitante` | "Ana" |
| `dados[2]` | `undefined`: não há terceiro item |

A posição começa em 0 e não tem relação com o `id`.

## Buscar e conferir

```js
export async function buscarSolicitacoes(signal) {
  const resposta = await fetch('http://localhost:3000/solicitacoes', { signal });
  if (!resposta.ok) {
    throw new Error(`A API respondeu com erro ${resposta.status}.`);
  }
  return resposta.json();
}
```

O `fetch` faz o pedido e devolve uma **promessa**, um resultado que chega depois. O `await` espera por ela.

A linha do `resposta.ok` é a que mais se esquece. Um erro 500 também é uma resposta, e o `fetch` não reclama dela. Sem essa conferência, o painel tentaria desenhar a mensagem de erro como se fosse a lista.

## Quatro situações, quatro telas

| Situação | O que a pessoa vê | Botão "Tentar de novo" |
|---|---|---|
| Carregando | "Carregando solicitações…" | Não |
| Falha | "Não foi possível carregar as solicitações." | Sim |
| Vazia | "Ainda não há solicitações." | Não |
| Pronta | Resumo, gráficos e tabela | Não |

A diferença entre a segunda e a terceira é a que mais causa prejuízo. Se a API está fora do ar e a tela diz que não há solicitações, alguém conclui que está tudo em dia. Falha é "não sei"; vazia é "sei, e é zero".

A função que conduz tudo fica assim:

```js
let solicitacoes = [];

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
```

A `mostrarSituacao` só troca o texto do aviso e esconde ou revela as partes da página. O caminho de `carregar` é o que importa:

1. mostra "Carregando" e pede os dados;
2. se algo falhar, a execução pula para o `catch`, que registra o detalhe no console, mostra uma mensagem simples e para;
3. se a lista vier vazia, diz isso e para;
4. se vier com dados, revela o conteúdo e desenha.

As funções que desenham são as mesmas da aula 3. Elas recebem uma lista e não sabem de onde ela veio.

## Três cuidados que quase não aparecem no código

**Um limite para a espera.** O `AbortSignal.timeout(10_000)` desiste depois de dez segundos (o número está em milissegundos, e o `_` só facilita a leitura). Uma API pode aceitar o pedido e travar. Sem limite, "Carregando" ficaria na tela por muito tempo.

**A ordem é decidida pela tela.** A legenda da tabela promete "da mais nova para a mais antiga", então o próprio painel ordena. Se dependesse da ordem de chegada, uma mudança na API quebraria a promessa em silêncio. As datas nesse formato, com o ano na frente, ficam na ordem certa quando comparadas como texto.

**Duas mensagens para o mesmo erro.** "Failed to fetch" não diz nada a quem usa o painel, e diz muito a quem vai consertar. O detalhe técnico vai para o console; a tela recebe uma frase clara e uma saída.

## CORS: quando a resposta existe e a página não pode ler

**Origem** é a soma de protocolo, endereço e porta. Uma página só lê a resposta de outra origem se o servidor autorizar, e isso se chama **CORS**. A comparação é feita como texto:

| Painel | A API libera | Lê? |
|---|---|---|
| `http://localhost:5500` | `http://localhost:5500` | Sim |
| `http://127.0.0.1:5500` | `http://localhost:5500` | Não: o endereço é outro texto |
| `http://localhost:5173` | `http://localhost:5500` | Não: a porta é outra |
| `https://localhost:5500` | `http://localhost:5500` | Não: o protocolo é outro |

A liberação acontece na API, com a origem exata do painel. Nada no código da página contorna isso.

## Ler a mensagem antes de mexer no código

| No console | O que aconteceu | Onde olhar |
|---|---|---|
| `Failed to fetch`, sem mais nada | Não houve resposta | API desligada ou rede |
| Mensagem que cita `CORS policy` | Houve resposta, sem autorização para a página | Origens liberadas na API |
| "A API respondeu com erro 500" | A API falhou por dentro | Registros da API |
| `Unexpected token '<'` | Chegou HTML onde se esperava JSON | Endereço do pedido |

## Confusões comuns

**"O filtro mostra dados antigos."** Este painel busca tudo uma vez e filtra na memória. Uma solicitação criada depois só aparece em uma nova busca. Mostrar a hora da última atualização e um botão de atualizar deixa isso claro.

**Buscar milhares de linhas para mostrar três números.** A contagem funciona, e o celular baixa tudo para isso. Quando a lista cresce, a API ganha uma rota que já devolve os totais.

**"JSON é JavaScript."** A aparência é parecida, mas JSON é só texto. Os nomes dos campos vão sempre entre aspas duplas, e não há funções nem comentários.

**Devolver `[]` no `catch`.** Evita um erro no console e cria outro pior: a falha passa a parecer uma lista vazia.

## O que levar daqui

- JSON é texto com listas e registros. As posições começam em 0.
- `resposta.ok` se confere antes de ler os dados, porque um erro 500 também é resposta.
- Falha quer dizer "não sei"; vazio quer dizer "zero". Cada um tem a sua mensagem.
- Um pedido precisa de limite de tempo.
- A mensagem do console já diz se o problema é de rede, de permissão, da API ou do endereço.
