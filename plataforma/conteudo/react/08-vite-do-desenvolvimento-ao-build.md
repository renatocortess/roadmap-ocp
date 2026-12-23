---
titulo: "Vite: do desenvolvimento ao build"
resumo: Rodar o projeto, configurar endereços por ambiente, encaminhar chamadas à API com o proxy e testar os arquivos finais.
nivel: avancado
tipo: aula
duracaoMin: 90
objetivos:
  - Explicar a diferença entre o servidor de desenvolvimento e o build
  - Usar variáveis de ambiente sem expor segredos
  - Configurar o proxy do Vite para a API local
  - Gerar o build e testá-lo antes de publicar
videos:
  - youtubeId: "87vbkrF03cM"
    titulo: "Utilizando o Vite em aplicações React"
    canal: "TecEdu4All"
    idioma: pt
    duracaoSeg: 1351
    descricao: "Explica como o Vite funciona, migra um projeto antigo e cria um do zero. É de 2023: a ideia continua, mas as versões e as perguntas do instalador mudaram."
  - youtubeId: "d5B0_twMSLM"
    titulo: "Como configurar variaveis de ambiente .env no React Js + Vite"
    canal: "Thiago"
    idioma: pt
    duracaoSeg: 263
    descricao: "Passo a passo do arquivo .env com o prefixo VITE_. Assista com um cuidado em mente: tirar o valor do GitHub não o esconde de quem abre o site."
referencias:
  - titulo: Variáveis de ambiente e modos
    url: https://vite.dev/guide/env-and-mode
    descricao: Arquivos .env, prefixo VITE_ e o que fica visível no navegador. Em inglês.
    tipo: documentacao
  - titulo: Opções do servidor
    url: https://vite.dev/config/server-options
    descricao: Porta, proxy e demais opções do servidor de desenvolvimento. Em inglês.
    tipo: documentacao
  - titulo: Build para produção
    url: https://vite.dev/guide/build
    descricao: O que o build gera, navegadores atendidos e caminho base. Em inglês.
    tipo: documentacao
  - titulo: Publicar um site estático
    url: https://vite.dev/guide/static-deploy
    descricao: Teste local do build e receitas para GitHub Pages, Vercel e outros. Em inglês.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Onde a chave secreta de um serviço pago deve ficar em um projeto com tela React e API Node?"
    opcoes:
      - texto: "No `.env.local` da tela, com o prefixo `VITE_`, porque esse arquivo não vai para o Git."
        explicacao: "O arquivo fica fora do Git, mas o valor é copiado para dentro do JavaScript publicado. Qualquer visitante consegue ler."
      - texto: "No ambiente da API."
        correta: true
        explicacao: "O código do servidor não é enviado ao navegador. A tela pede à API, e a API usa a chave."
      - texto: "No `vercel.json`, porque ele é lido somente pela hospedagem no momento da publicação."
        explicacao: "Esse arquivo vai para o repositório. Todos que têm acesso ao código veriam a chave."
  - tipo: quiz
    enunciado: "Você mudou `VITE_URL_API` na hospedagem, e o site continua chamando o endereço antigo. Por quê?"
    opcoes:
      - texto: "Falta gerar um novo build."
        correta: true
        explicacao: "O valor é gravado nos arquivos durante o build. Mudar a variável não altera o que já foi gerado."
      - texto: "Variáveis de ambiente só funcionam no computador de quem desenvolve o projeto."
        explicacao: "Elas funcionam na hospedagem também, desde que existam no momento do build."
      - texto: "O navegador do visitante precisa ter a mesma variável definida."
        explicacao: "O navegador não lê variáveis de ambiente. Ele recebe o JavaScript com o valor já escrito."
  - tipo: quiz
    enunciado: "O proxy do Vite resolve o erro de CORS em desenvolvimento. Como ele faz isso?"
    opcoes:
      - texto: "Ele desliga a verificação de CORS do navegador enquanto o servidor estiver ligado."
        explicacao: "O Vite não controla o navegador. A regra continua valendo."
      - texto: "Ele altera o código da API para acrescentar os cabeçalhos que faltam na resposta."
        explicacao: "A API não é tocada. Ela pode continuar sem nenhum cabeçalho de CORS."
      - texto: "O navegador fala só com o Vite, que repassa o pedido à API."
        correta: true
        explicacao: "Para o navegador, a tela e os dados vêm da mesma origem. A conversa entre o Vite e a API acontece entre servidores, onde o CORS não se aplica."
      - texto: "Ele guarda uma cópia das respostas da API e entrega essa cópia quando há bloqueio."
        explicacao: "O proxy repassa cada pedido. Ele não guarda respostas."
  - tipo: pratico
    enunciado: |
      Mostre no rodapé da tela o nome do ambiente. Em desenvolvimento, deve aparecer `Desenvolvimento`; no build, `Produção`. Use arquivos `.env`, sem `if` no código.

      Confira também o que acontece com uma variável **sem** o prefixo: crie `SENHA_TESTE=abc123`, gere o build e procure `abc123` na pasta `dist`.
    solucao: |
      Crie dois arquivos na raiz do projeto:

      ```text
      # .env.development
      VITE_NOME_AMBIENTE=Desenvolvimento
      SENHA_TESTE=abc123
      ```

      ```text
      # .env.production
      VITE_NOME_AMBIENTE=Produção
      SENHA_TESTE=abc123
      ```

      No `Layout`, depois do `main`:

      ```jsx
      <footer>{import.meta.env.VITE_NOME_AMBIENTE}</footer>
      ```

      O `npm run dev` lê o primeiro arquivo, e o `npm run build`, o segundo. Reinicie o servidor depois de criar os arquivos.

      A busca por `abc123` não encontra nada, porque só variáveis com `VITE_` chegam ao código. Já "Produção" está lá, em texto puro. Use essa imagem sempre que pensar em colocar algo sensível em uma variável `VITE_`.

      Apague `SENHA_TESTE` no final.
---

O projeto funciona no seu computador, com o endereço da API escrito no código e o servidor de desenvolvimento ligado. Nenhuma das duas coisas serve para publicar. Esta aula mostra o que o Vite faz em cada fase e como sair de uma para a outra sem surpresas.

## Duas fases, dois resultados

| Comando | O que faz | Quando usar |
|---|---|---|
| `npm run dev` | Liga um servidor local e atualiza a página a cada alteração | Enquanto programa |
| `npm run build` | Gera a pasta `dist`, com arquivos prontos e compactados | Antes de publicar |
| `npm run preview` | Serve a pasta `dist` no seu computador | Para testar o build |

**Build** é a tradução do projeto para arquivos que o navegador entende: HTML, CSS e JavaScript comuns. O navegador do visitante não precisa de React instalado, nem de Vite, nem de Node.

A pasta `src` tem o que passa por essa tradução. Já a pasta `public` é copiada como está, e serve para arquivos como o ícone do site.

## Variáveis de ambiente

O endereço da API muda conforme o lugar: um no seu computador, outro na versão publicada. Valores assim ficam em **variáveis de ambiente**, fora do código.

O Vite lê arquivos na raiz do projeto:

| Arquivo | Quando vale | Vai para o Git? |
|---|---|---|
| `.env` | Sempre | Sim, se não tiver nada pessoal |
| `.env.local` | Sempre, só na sua máquina | Não |
| `.env.development` | No `npm run dev` | Sim |
| `.env.production` | No `npm run build` | Sim |

No código, o valor aparece em `import.meta.env`. Três regras evitam quase todos os problemas:

1. **Só chega à tela o que começa com `VITE_`.** É uma proteção contra vazamento por descuido.
2. **O valor é gravado no arquivo final durante o build.** Qualquer visitante pode lê-lo. Senha, chave e token nunca vão ali.
3. **É sempre texto.** `VITE_ATIVO=false` chega como `'false'`, que o JavaScript considera verdadeiro.

Troque a primeira linha de `src/api.js`:

```js
const URL_API = import.meta.env.VITE_URL_API ?? '/api';
```

Se a variável existir, ela é usada. Se não, o endereço é `/api`, que será tratado pelo proxy.

## Proxy para a API local

Na aula 6, a API precisou liberar a origem da tela. Existe outra saída para o desenvolvimento: o **proxy**, um intermediário que recebe o pedido e o repassa. Edite o `vite.config.js`:

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (caminho) => caminho.replace(/^\/api/, ''),
      },
    },
  },
});
```

A tela pede `/api/solicitacoes` ao próprio Vite. Ele tira o `/api` do começo e repassa para `http://localhost:3000/solicitacoes`. Como o navegador só conversa com uma origem, não há bloqueio de CORS.

Reinicie o `npm run dev` e olhe a aba Rede: os pedidos saem para a porta 5173.

O proxy existe só no seu computador. Na versão publicada, escolha um dos dois caminhos: a hospedagem encaminha `/api` para a API, ou a tela usa o endereço completo em `VITE_URL_API` e a API libera aquela origem no CORS.

## Gerar e testar o build

```bash
npm run build
npm run preview
```

O primeiro comando lista os arquivos gerados e o tamanho de cada um. Os nomes têm um código no meio, como `index-CWjV5K2_.js`. Ele muda quando o conteúdo muda, e assim o navegador nunca usa uma cópia velha.

O segundo abre a versão final em `http://localhost:4173`. O proxy continua valendo ali, então deixe a API ligada. Faça este roteiro:

- a lista carrega e o filtro funciona;
- criar uma solicitação leva ao detalhe;
- recarregar em `/nova` não dá erro;
- o console do navegador está sem mensagens vermelhas.

O `preview` serve para conferência. Ele não foi feito para atender usuários de verdade.

## Preparar para publicar

A pasta `dist` não vai para o Git: a hospedagem roda o build a partir do código. Na Vercel, ao importar o repositório, o projeto Vite é reconhecido, e as variáveis são cadastradas nas configurações do projeto.

No GitHub Pages, o site costuma ficar em uma subpasta com o nome do repositório. Avise o Vite, ou os arquivos não serão encontrados:

```js
export default defineConfig({
  base: '/nome-do-repositorio/',
  plugins: [react()],
});
```

Antes de publicar qualquer tela com dados internos, combine com o time onde ela pode ficar e quem pode acessar.

## Erros comuns

**A variável aparece como `undefined`.** Falta o prefixo `VITE_`, ou o servidor não foi reiniciado depois da mudança no `.env`.

**Funciona no `dev` e falha publicado.** Quase sempre é o endereço da API: o proxy não existe lá. Confira na aba Rede para onde o pedido foi.

**`Unexpected token '<'` ao ler a resposta.** A tela esperava JSON e recebeu HTML. O pedido a `/api` caiu na regra que devolve o `index.html`.

**Tela branca no GitHub Pages.** Falta o `base`, e os arquivos `.js` dão 404.

**Abrir o `dist/index.html` com dois cliques.** Módulos não carregam por `file://`. Use o `npm run preview`.

## O que levar daqui

- `dev` é para programar, `build` gera o que vai ao ar e `preview` confere.
- Variável `VITE_` é pública. Segredo fica na API.
- O valor é fixado no build; mudou a variável, gere outro.
- O proxy resolve o CORS só em desenvolvimento.
- Teste sempre o build antes de publicar.
