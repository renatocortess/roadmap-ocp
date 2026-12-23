---
titulo: JavaScript no DOM
resumo: Selecionar, criar e atualizar elementos da página a partir de dados, com textContent para não abrir brecha de segurança.
nivel: basico
tipo: aula
duracaoMin: 95
objetivos:
  - Selecionar elementos e alterar o texto deles
  - Criar linhas de tabela a partir de uma lista de dados
  - Reagir à escolha do usuário com um evento
  - Explicar por que dados vão em textContent, e não em innerHTML
videos:
  - youtubeId: "c39YfuI7gR4"
    titulo: "JavaScript - Adicionar elementos ao DOM"
    canal: "Arnaldo Junior"
    idioma: pt
    duracaoSeg: 998
    descricao: "Cria elementos e os coloca na página com createElement e appendChild. É a base da função que monta cada linha da tabela."
  - youtubeId: "ns1LX6mEvyM"
    titulo: "How To Prevent The Most Common Cross Site Scripting Attack"
    canal: "Web Dev Simplified"
    idioma: en
    duracaoSeg: 296
    descricao: "Em inglês. Em cinco minutos, mostra um ataque que entra por innerHTML e como evitar. Veja depois da parte de segurança desta aula."
referencias:
  - titulo: "querySelector"
    url: https://developer.mozilla.org/pt-BR/docs/Web/API/Document/querySelector
    descricao: Como localizar um elemento com um seletor CSS.
    tipo: documentacao
  - titulo: "createElement"
    url: https://developer.mozilla.org/pt-BR/docs/Web/API/Document/createElement
    descricao: Criação de elementos por código, com exemplo.
    tipo: documentacao
  - titulo: "textContent"
    url: https://developer.mozilla.org/pt-BR/docs/Web/API/Node/textContent
    descricao: Leitura e troca do texto, com a comparação com innerHTML.
    tipo: documentacao
  - titulo: "innerHTML"
    url: https://developer.mozilla.org/pt-BR/docs/Web/API/Element/innerHTML
    descricao: O que a propriedade faz e as considerações de segurança.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Uma pessoa cadastra o título `<img src=x onerror=\"…\">`. O painel usa `td.innerHTML = titulo`. O que acontece?"
    opcoes:
      - texto: "Aparece o texto exatamente como foi digitado, com os sinais de menor e maior."
        explicacao: "Esse é o resultado do `textContent`. O `innerHTML` interpreta o texto como HTML."
      - texto: "O código do `onerror` roda no navegador de quem abrir o painel."
        correta: true
        explicacao: "A imagem não existe, o erro dispara e o código executa com as permissões de quem está vendo a página. Esse ataque se chama XSS."
      - texto: "O navegador recusa a linha, porque bloqueia HTML vindo de um banco de dados."
        explicacao: "O navegador não sabe de onde veio o texto. A proteção está no seu código."
  - tipo: quiz
    enunciado: "O console mostra `Cannot set properties of null (setting 'textContent')`. Qual é a causa mais provável?"
    opcoes:
      - texto: "O seletor não encontrou nenhum elemento."
        correta: true
        explicacao: "O `querySelector` devolve `null` quando não acha nada. Confira o id no HTML e o `#` no seletor."
      - texto: "O valor que você tentou mostrar na página é nulo."
        explicacao: "Atribuir `null` ao texto só deixaria o elemento vazio. Quem está nulo é o elemento."
      - texto: "O elemento existe, mas está escondido pelo CSS da página."
        explicacao: "Elementos escondidos continuam no DOM e podem ser alterados."
  - tipo: quiz
    enunciado: "Por que usar `linhas.replaceChildren(…)` em vez de `linhas.append(…)` ao trocar o filtro?"
    opcoes:
      - texto: "Porque o `append` aceita somente um elemento por vez."
        explicacao: "O `append` aceita vários. A diferença está no que acontece com os antigos."
      - texto: "Porque o `replaceChildren` ordena as linhas pela data de criação."
        explicacao: "Ele coloca os elementos na ordem em que você passou."
      - texto: "Porque ele tira as linhas antigas antes de colocar as novas."
        correta: true
        explicacao: "Com `append`, cada troca de filtro somaria linhas às que já estavam ali."
  - tipo: pratico
    enunciado: |
      Acrescente um campo de **busca por título**, ao lado do filtro de status. A lista deve mudar a cada letra digitada, sem diferenciar maiúsculas de minúsculas, e os dois filtros valem juntos.

      Quando nada for encontrado, mostre uma linha com o texto `Nenhuma solicitação encontrada`.

      Está pronto quando `power` encontrar a licença do Power BI e `zzz` mostrar o aviso.
    solucao: |
      No HTML, dentro do parágrafo dos filtros:

      ```html
      <label for="busca">Título</label>
      <input id="busca" type="search" />
      ```

      No `painel.js`:

      ```js
      const busca = document.querySelector('#busca');

      function criarLinhaVazia() {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 5;
        td.textContent = 'Nenhuma solicitação encontrada';
        tr.append(td);
        return tr;
      }

      function mostrarTela() {
        const texto = busca.value.trim().toLowerCase();
        const visiveis = solicitacoes.filter(
          (s) =>
            (filtro.value === 'Todas' || s.status === filtro.value) &&
            s.titulo.toLowerCase().includes(texto),
        );

        mostrarNumeros(visiveis);
        linhas.replaceChildren(
          ...(visiveis.length > 0 ? visiveis.map(criarLinha) : [criarLinhaVazia()]),
        );
      }

      busca.addEventListener('input', mostrarTela);
      ```

      O evento é `input`, que dispara a cada letra. O `change` só dispararia quando a pessoa saísse do campo.

      Com a busca vazia, `includes('')` é verdadeiro para qualquer título, então não é preciso um `if` para esse caso.
---

Os números e as linhas do painel estão escritos à mão no HTML. Se entrar uma solicitação nova, alguém precisa editar o arquivo em quatro lugares e torcer para a soma bater. Nesta aula, a página passa a ser montada a partir dos dados.

## O que é o DOM

Ao abrir a página, o navegador transforma o HTML em uma árvore de objetos na memória. Essa árvore é o **DOM**. O JavaScript mexe nela, e a tela acompanha. O arquivo `index.html` não muda.

Quase tudo se resolve com quatro ações:

| Ação | Código |
|---|---|
| Encontrar | `document.querySelector('#total')` |
| Trocar o texto | `elemento.textContent = '8'` |
| Criar e colocar | `document.createElement('td')` e `linha.append(td)` |
| Reagir | `elemento.addEventListener('change', funcao)` |

## Preparar o HTML

No `index.html`, faça quatro mudanças. Troque os três números do resumo por `0` e deixe o corpo da tabela vazio:

```html
<tbody id="linhas"></tbody>
```

Logo depois da abertura do `main`, coloque o filtro:

```html
<p class="filtros">
  <label for="filtro">Status</label>
  <select id="filtro">
    <option>Todas</option>
    <option>Aberta</option>
    <option>Em análise</option>
    <option>Aprovada</option>
    <option>Recusada</option>
  </select>
</p>
```

E, antes de fechar o `body`, chame o script:

```html
<script type="module" src="painel.js"></script>
```

O `type="module"` permite usar `import` e faz o script rodar só depois de o HTML estar pronto. Acrescente ao `estilos.css`:

```css
.filtros { display: flex; align-items: center; gap: 0.5rem; margin: 0; }
select, button { font: inherit; padding: 0.4rem 0.6rem; }
```

## Os dados em um arquivo

Crie `dados.js`. Na aula 5, uma API toma o lugar dele:

```js
export const solicitacoes = [
  { id: 5, titulo: 'Licença do Power BI', solicitante: 'Bruno', area: 'Financeiro', status: 'Aberta', criadaEm: '2026-12-01T08:30:00' },
  { id: 4, titulo: 'Compra de cadeiras', solicitante: 'Ana', area: 'Operações', status: 'Recusada', criadaEm: '2026-11-18T16:22:00' },
  { id: 3, titulo: 'Novo cadastro de fornecedor', solicitante: 'Carla', area: 'Operações', status: 'Aprovada', criadaEm: '2026-11-10T11:05:00' },
  { id: 2, titulo: 'Troca de notebook', solicitante: 'Bruno', area: 'TI', status: 'Em análise', criadaEm: '2026-11-05T13:40:00' },
  { id: 1, titulo: 'Acesso ao relatório de vendas', solicitante: 'Ana', area: 'Financeiro', status: 'Aberta', criadaEm: '2026-11-03T09:12:00' },
];
```

## Da lista para a tela

Crie `painel.js`:

```js
import { solicitacoes } from './dados.js';

const linhas = document.querySelector('#linhas');
const filtro = document.querySelector('#filtro');

function criarLinha(solicitacao) {
  const tr = document.createElement('tr');
  const data = new Date(solicitacao.criadaEm).toLocaleDateString('pt-BR');
  const valores = [
    solicitacao.titulo,
    solicitacao.solicitante,
    solicitacao.area,
    solicitacao.status,
    data,
  ];

  for (const valor of valores) {
    const td = document.createElement('td');
    td.textContent = valor; // sempre como texto, nunca como HTML
    tr.append(td);
  }
  return tr;
}

function mostrarNumeros(lista) {
  const contar = (status) => lista.filter((s) => s.status === status).length;

  document.querySelector('#total').textContent = lista.length;
  document.querySelector('#abertas').textContent = contar('Aberta');
  document.querySelector('#aprovadas').textContent = contar('Aprovada');
}

function mostrarTela() {
  const visiveis =
    filtro.value === 'Todas'
      ? solicitacoes
      : solicitacoes.filter((s) => s.status === filtro.value);

  mostrarNumeros(visiveis);
  linhas.replaceChildren(...visiveis.map(criarLinha));
}

filtro.addEventListener('change', mostrarTela);
mostrarTela();
```

O fluxo tem três passos: ler o filtro, separar os dados, desenhar. A função `mostrarTela` faz os três e roda no começo e a cada mudança. Os números e a tabela saem da mesma lista `visiveis`, então nunca discordam.

`replaceChildren` tira as linhas antigas e coloca as novas de uma vez.

## Abrir por um servidor local

Com dois cliques, o painel agora aparece vazio. O console explica: módulos são bloqueados em endereços `file://`. No terminal, dentro da pasta, rode:

```bash
npx serve -l 5500
```

Na primeira vez, ele pede para confirmar a instalação. Abra `http://localhost:5500`. A porta 5500 evita conflito com a API, que usa a 3000.

Troque o filtro para `Aberta`: ficam duas linhas, e o resumo acompanha.

## Por que textContent, e não innerHTML

Seria mais curto montar a linha como texto e jogar em `innerHTML`. O problema é que o `innerHTML` interpreta o conteúdo como HTML. Imagine este título, cadastrado por qualquer pessoa com acesso ao formulário:

```html
<img src=x onerror="alert('código de outra pessoa')">
```

Com `innerHTML`, o código dentro de `onerror` roda no navegador de **quem abre o painel**, com o acesso dessa pessoa. É um ataque conhecido como **XSS**. Com `textContent`, aparece só o texto, sem executar nada.

A regra é simples: dado que veio de fora entra com `textContent`. Reserve `innerHTML` para trechos fixos, escritos por você.

## Erros comuns

**`Cannot set properties of null`.** O seletor não achou o elemento. Confira se há `#` antes do id e se o id está igual no HTML.

**A lista cresce a cada filtro.** Você usou `append` sem tirar as linhas antigas.

**A data aparece um dia antes.** `new Date('2026-11-03')`, sem horário, é lido no fuso de Londres e, no Brasil, cai no dia 2. Com data e hora juntas, isso não acontece.

**O evento não dispara.** Você escreveu `addEventListener('change', mostrarTela())`. Com os parênteses, a função roda na hora. Passe só o nome.

## O que levar daqui

- O DOM é a página na memória; mudar o DOM muda a tela.
- Uma função que desenha tudo a partir dos dados é mais segura que vários ajustes soltos.
- Dado vai em `textContent`. `innerHTML` executa código de terceiros.
- Módulos precisam de um servidor local, como `npx serve`.
