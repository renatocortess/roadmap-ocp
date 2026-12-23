---
titulo: "Projeto: tela de solicitações"
resumo: Entregar uma tela React que lista, filtra e cria solicitações pela API em Node, com mensagens para espera, falha e lista vazia.
nivel: avancado
tipo: projeto
duracaoMin: 300
objetivos:
  - Construir uma tela completa que consome uma API própria
  - Tratar carregamento, erro e lista vazia sem deixar a tela em branco
  - Organizar o código em componentes, páginas e um módulo de API
  - Entregar o projeto em um repositório que outra pessoa consiga executar
referencias:
  - titulo: Pensando em React
    url: https://pt-br.react.dev/learn/thinking-in-react
    descricao: Roteiro para ir do rascunho da tela aos componentes e ao state.
    tipo: documentacao
  - titulo: Gerenciando estado
    url: https://pt-br.react.dev/learn/managing-state
    descricao: Capítulo sobre organizar o state conforme a tela cresce.
    tipo: documentacao
  - titulo: Usando Fetch
    url: https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API/Using_Fetch
    descricao: Consulta rápida para pedidos GET e POST com JSON.
    tipo: documentacao
---

O time recebe pedidos de acesso, troca de equipamento e cadastro por mensagem. Alguns se perdem, e ninguém sabe dizer quantos estão parados. A API do módulo Node.js já guarda esses pedidos no banco. Falta a tela que qualquer pessoa do time consiga usar sem explicação.

## O que entregar

- Uma página com a **tabela** de solicitações: título, solicitante, área, status e data de criação no formato brasileiro.
- Um **filtro por status**, guardado na URL, com as opções `Todas`, `Aberta`, `Em análise`, `Aprovada` e `Recusada`.
- Um **formulário de criação** com título, solicitante e área, com validação dos campos.
- **Mensagens** para carregamento, erro com botão de tentar de novo, e lista vazia.
- Um **README** com o que é preciso instalar, como ligar a API, como rodar a tela e uma imagem dela funcionando.

Fica fora do escopo: login, edição e exclusão. Se sobrar tempo, melhore o que está na lista antes de acrescentar.

## O contrato com a API

A tela conversa com `http://localhost:3000`:

| Pedido | Envia | Recebe |
|---|---|---|
| `GET /solicitacoes` | nada | Lista com todas |
| `GET /solicitacoes?status=Aberta` | nada | Lista só daquele status |
| `POST /solicitacoes` | `{ titulo, solicitante, area }` | 201 e o registro criado |

Cada registro tem `id`, `titulo`, `solicitante`, `area`, `status` e `criadaEm`. Antes de escrever a tela, confirme que a API responde:

```bash
curl http://localhost:3000/solicitacoes
```

Se a sua API ainda não está pronta, comece com uma lista fixa em um arquivo e troque depois. Com as chamadas isoladas em um módulo, essa troca mexe em um lugar só.

## Etapas

### 1. Rascunho e divisão

Desenhe a tela no papel, para computador e para celular. Marque os componentes e anote onde mora cada state. Mostre o rascunho ao mentor antes de programar: mudar um desenho leva minutos.

### 2. Projeto e tela parada

Comece um projeto Vite novo, em vez de copiar o das aulas. Você pode consultar o código que já escreveu. Monte tabela, filtro e formulário com dados fixos, sem funcionar ainda.

### 3. Leitura

Crie o módulo da API, configure o proxy e carregue a lista. Trate as quatro situações da tela logo aqui. Deixar o erro para o final costuma significar não fazer.

### 4. Filtro e criação

Ligue o filtro à URL e o formulário ao `POST`. Depois de criar, a pessoa precisa ver que deu certo: leve-a até o registro ou mostre a lista atualizada com uma mensagem.

### 5. Teste como quem vai usar

Percorra este roteiro no build (`npm run build` e `npm run preview`):

1. Abrir com a API desligada, ligar a API e tentar de novo.
2. Trocar o filtro várias vezes, bem rápido, e conferir se a tabela combina com ele.
3. Enviar o formulário vazio e depois só com espaços.
4. Enviar com a API desligada e conferir se o texto digitado continua lá.
5. Fazer uma solicitação inteira usando só o teclado.
6. Reduzir a janela para 360 pixels de largura.

Peça a uma pessoa que não viu o projeto para criar uma solicitação. Observe sem ajudar e anote onde ela hesitou.

## Critérios de avaliação

| Critério | Está bom quando | Peso |
|---|---|---|
| Funciona | Lista, filtro e criação usam a API, e os dados continuam lá depois do F5 | 30% |
| Situações da tela | Carregando, erro, vazio e pronto têm mensagem própria, e o erro permite tentar de novo | 25% |
| Código | Componentes com uma função clara, chamadas à API em um módulo, `key` vinda do id, nenhum state calculável | 20% |
| Uso | Campos com rótulo, navegação por teclado, tela legível em 360 pixels | 15% |
| Entrega | README que outra pessoa segue sem perguntar, commits pequenos e com mensagem clara | 10% |

O console do navegador deve estar sem erros, e `npm run lint` deve terminar sem apontar problemas.

## Se travar

- **Nada aparece na tabela.** Olhe a aba Rede (F12). Se o pedido não saiu, o problema está na tela. Se saiu e voltou com erro, está na API ou no proxy.
- **Aparece tudo, menos o filtro certo.** Confira o texto enviado. `Em análise` tem acento e espaço, e o banco aceita só os quatro valores exatos.
- **A data sai estranha.** `criadaEm` chega como texto. Converta com `new Date(…)` antes de formatar com `toLocaleDateString('pt-BR')`.
- **A tabela não cabe no celular.** Envolva a tabela em uma `div` com `overflow-x: auto`, para rolar só ela.

Ficou mais de uma hora no mesmo ponto? Escreva o que tentou e o que esperava ver, e leve ao mentor.

## Como entregar

1. Trabalhe em uma branch, como `projeto-tela-solicitacoes`, com um commit por etapa.
2. Confira se `node_modules`, `dist` e `.env.local` não foram enviados.
3. Abra um pull request. Na descrição, conte o que a tela faz, inclua uma imagem e diga o que você faria diferente.
4. Peça a revisão do mentor e responda aos comentários com novos commits na mesma branch.

Use dados inventados no banco de teste e nas imagens. Nomes e pedidos reais não entram no repositório.
