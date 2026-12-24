---
titulo: JavaScript no DOM
resumo: Acompanhar como o JavaScript transforma uma lista de dados em linhas na tela, e por que dados vão em textContent.
nivel: basico
tipo: aula
duracaoMin: 65
objetivos:
  - Prever o que muda na tela quando o JavaScript altera o DOM
  - Explicar o caminho dos dados até as linhas de uma tabela
  - Reconhecer os erros mais comuns ao selecionar elementos e reagir a eventos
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
  - titulo: "textContent"
    url: https://developer.mozilla.org/pt-BR/docs/Web/API/Node/textContent
    descricao: Leitura e troca do texto, com a comparação com innerHTML.
    tipo: documentacao
  - titulo: "innerHTML"
    url: https://developer.mozilla.org/pt-BR/docs/Web/API/Element/innerHTML
    descricao: O que a propriedade faz e as considerações de segurança.
    tipo: documentacao
  - titulo: JSchallenger - exercícios de DOM
    url: https://www.jschallenger.com/javascript-dom-exercises/
    descricao: Exercícios curtos de selecionar, criar e alterar elementos e de reagir a eventos, corrigidos no navegador. Em inglês. Parte deles é gratuita; não é preciso assinar.
    tipo: ferramenta
  - titulo: Playground da MDN
    url: https://developer.mozilla.org/pt-BR/play
    descricao: Editor com HTML, JavaScript, resultado e console na mesma página, sem cadastro. Serve para trocar textContent por innerHTML em um exemplo seu e comparar.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Uma pessoa cadastra o título `<img src=x onerror=\"…\">`. O painel usa `td.innerHTML = titulo`. O que acontece?"
    opcoes:
      - texto: "Aparece o texto como foi digitado, com os sinais de menor e maior."
        explicacao: "Esse é o resultado do `textContent`. O `innerHTML` trata o texto de outra forma."
      - texto: "O código do `onerror` roda no navegador de quem abrir o painel."
        correta: true
        explicacao: "A imagem não existe, o erro dispara e o código executa com o acesso de quem está vendo a página. Esse ataque se chama XSS."
      - texto: "O navegador recusa a linha, porque o HTML veio de um banco de dados."
        explicacao: "O navegador não sabe de onde veio o texto. A proteção precisa estar no código da página."
      - texto: "O código roda no servidor, na hora em que o título é gravado."
        explicacao: "O servidor só guarda o texto. Pense em quem interpreta HTML."
  - tipo: quiz
    enunciado: "O console mostra `Cannot set properties of null (setting 'textContent')`. Qual é a causa mais provável?"
    opcoes:
      - texto: "O valor que seria mostrado na página é nulo."
        explicacao: "Atribuir `null` ao texto só deixaria o elemento vazio. A mensagem fala do que está antes do ponto."
      - texto: "O elemento existe, mas está escondido pelo CSS."
        explicacao: "Elementos escondidos continuam no DOM e podem ser alterados."
      - texto: "O elemento já tinha um texto, e ele precisa ser apagado antes."
        explicacao: "O `textContent` troca o texto que houver. Não é preciso limpar antes."
      - texto: "O seletor não encontrou nenhum elemento."
        correta: true
        explicacao: "O `querySelector` devolve `null` quando não acha nada. As causas comuns são um id diferente no HTML ou a falta do `#`."
  - tipo: quiz
    enunciado: |
      Com as cinco solicitações desta aula na tela, a pessoa muda o filtro para `Aberta`. O que os três números do resumo passam a mostrar?
    opcoes:
      - texto: "Total 2, Abertas 2, Aprovadas 0"
        correta: true
        explicacao: "As funções recebem a lista já filtrada, que tem os dois pedidos do Financeiro. Nela não há nenhum aprovado."
      - texto: "Total 5, Abertas 2, Aprovadas 1"
        explicacao: "Esses são os números sem filtro. Veja qual lista `mostrarTela` entrega para `mostrarNumeros`."
      - texto: "Total 5, Abertas 2, Aprovadas 0"
        explicacao: "Os três números são calculados a partir da mesma lista. O total também."
      - texto: "Total 2, Abertas 2, Aprovadas 1"
        explicacao: "O pedido aprovado não passou pelo filtro, então não está na lista contada."
  - tipo: quiz
    enunciado: "Por que o código usa `linhas.replaceChildren(…)`, e não `linhas.append(…)`, ao trocar o filtro?"
    opcoes:
      - texto: "Porque o `append` aceita somente um elemento por vez."
        explicacao: "O `append` aceita vários. A diferença está no que acontece com as linhas antigas."
      - texto: "Porque o `replaceChildren` põe as linhas em ordem de data."
        explicacao: "Ele coloca os elementos na ordem em que foram passados."
      - texto: "Porque ele tira as linhas antigas antes de colocar as novas."
        correta: true
        explicacao: "Com `append`, cada troca de filtro somaria linhas às que já estavam ali."
      - texto: "Porque o `append` interpreta os dados como HTML."
        explicacao: "O `append` recebe elementos prontos. Quem interpreta texto como HTML é o `innerHTML`."
  - tipo: quiz
    enunciado: |
      A tabela aparece certa quando a página abre, mas mudar o filtro não faz nada. Qual linha tem o defeito?

      ```js
      const filtro = document.querySelector('#filtro');
      filtro.addEventListener('change', mostrarTela());
      ```
    opcoes:
      - texto: "A primeira, porque o seletor deveria ser `.filtro`."
        explicacao: "O campo tem um id, e o `#` está certo. Se ele não fosse encontrado, a segunda linha daria erro."
      - texto: "A segunda, porque os parênteses executam a função na hora."
        correta: true
        explicacao: "`mostrarTela()` roda uma vez, ao abrir, e o que sobra para o evento é o resultado dela, `undefined`. O certo é passar só o nome da função."
      - texto: "A segunda, porque o evento certo de um `select` é `click`."
        explicacao: "O `change` dispara quando a pessoa escolhe outra opção, que é o que se quer."
      - texto: "A segunda, porque falta apagar as linhas antes de chamar a função."
        explicacao: "Quem apaga as linhas é a própria `mostrarTela`. O problema é que ela não está sendo chamada na troca."
  - tipo: quiz
    enunciado: "O JavaScript trocou o texto de `#total` de 0 para 5. A pessoa abre o arquivo `index.html` no servidor. O que está escrito lá?"
    opcoes:
      - texto: "5, porque o arquivo acompanha a tela."
        explicacao: "A tela mostra uma versão da página que está em outro lugar. Pense em onde a mudança aconteceu."
      - texto: "Nada, porque o JavaScript apagou o valor antigo."
        explicacao: "A troca não chegou ao arquivo, nem para escrever nem para apagar."
      - texto: "0, porque a mudança aconteceu na memória do navegador."
        correta: true
        explicacao: "O JavaScript altera o DOM, que é a página em memória. Ao recarregar, tudo começa de novo a partir do arquivo."
---

Os números e as linhas de um painel poderiam estar escritos à mão no HTML. Se entrasse uma solicitação nova, alguém editaria o arquivo em quatro lugares e torceria para a soma bater. O JavaScript resolve isso: a página passa a ser montada a partir dos dados.

## O que é o DOM

Ao abrir a página, o navegador transforma o HTML em uma árvore de objetos na memória. Essa árvore é o **DOM**. O JavaScript mexe nela, e a tela acompanha. O arquivo `index.html` não muda: ao recarregar, tudo volta ao que está escrito nele, e o script roda de novo.

Quase tudo se resolve com quatro ações:

| Ação | Código |
|---|---|
| Encontrar | `document.querySelector('#total')` |
| Trocar o texto | `elemento.textContent = '8'` |
| Criar e colocar | `document.createElement('td')` e `linha.append(td)` |
| Reagir | `elemento.addEventListener('change', funcao)` |

O `querySelector` aceita os mesmos seletores do CSS: `#total` para id, `.cartao` para classe, `td` para elemento. Ele devolve o primeiro que encontrar, ou `null`, que significa "nada".

Um exemplo mínimo, com o antes e o depois:

```html
<p>Total: <strong id="total">0</strong></p>
```

```js
document.querySelector('#total').textContent = 5;
```

```text
antes    Total: 0
depois   Total: 5
```

## Os dados do painel

O corpo da tabela começa vazio no HTML, `<tbody id="linhas"></tbody>`, e os dados ficam em uma lista. Na aula 5, uma API toma o lugar dela:

```js
const solicitacoes = [
  { id: 5, titulo: 'Licença do Power BI', solicitante: 'Bruno', area: 'Financeiro', status: 'Aberta', criadaEm: '2026-12-01T08:30:00' },
  { id: 4, titulo: 'Compra de cadeiras', solicitante: 'Ana', area: 'Operações', status: 'Recusada', criadaEm: '2026-11-18T16:22:00' },
  { id: 3, titulo: 'Novo cadastro de fornecedor', solicitante: 'Carla', area: 'Operações', status: 'Aprovada', criadaEm: '2026-11-10T11:05:00' },
  { id: 2, titulo: 'Troca de notebook', solicitante: 'Bruno', area: 'TI', status: 'Em análise', criadaEm: '2026-11-05T13:40:00' },
  { id: 1, titulo: 'Acesso ao relatório de vendas', solicitante: 'Ana', area: 'Financeiro', status: 'Aberta', criadaEm: '2026-11-03T09:12:00' },
];
```

Cada `{ }` é um registro, e `solicitacao.titulo` lê um campo dele.

## De um registro para uma linha

```js
function criarLinha(solicitacao) {
  const tr = document.createElement('tr');
  const data = new Date(solicitacao.criadaEm).toLocaleDateString('pt-BR');
  const valores = [solicitacao.titulo, solicitacao.solicitante, solicitacao.status, data];

  for (const valor of valores) {
    const td = document.createElement('td');
    td.textContent = valor; // sempre como texto, nunca como HTML
    tr.append(td);
  }
  return tr;
}
```

A função cria uma linha vazia (`tr`), junta quatro valores e, para cada um, cria uma célula (`td`) com o texto dentro. Para o pedido 2, o que ela devolve equivale a este HTML:

```html
<tr>
  <td>Troca de notebook</td>
  <td>Bruno</td>
  <td>Em análise</td>
  <td>05/11/2026</td>
</tr>
```

A linha existe, mas ainda não está na página. Ela só aparece quando for colocada dentro do `tbody`.

## Uma função que desenha tudo

```js
const linhas = document.querySelector('#linhas');
const filtro = document.querySelector('#filtro');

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

O `filter` separa os registros que passam em um teste, e o `map` transforma cada um deles, aqui em uma linha da tabela.

O fluxo tem três passos: ler o filtro, separar os dados, desenhar. A função roda ao abrir a página, por causa da última linha, e a cada mudança do filtro:

| Filtro | `visiveis` | Total | Abertas | Aprovadas | Linhas na tabela |
|---|---|---|---|---|---|
| `Todas` | 5 itens | 5 | 2 | 1 | 5 |
| `Em análise` | 1 item | 1 | 0 | 0 | 1 |
| `Recusada` | 1 item | 1 | 0 | 0 | 1 |

Os números e a tabela saem da mesma lista `visiveis`, então nunca discordam. É uma decisão de projeto: em vez de vários ajustes soltos ("some 1 aqui, apague aquela linha"), a tela inteira é redesenhada a partir dos dados.

O `replaceChildren` tira as linhas antigas e coloca as novas de uma vez. Com `append`, que só acrescenta, a tabela cresceria a cada troca: 5 linhas, depois 6, depois 7.

## Por que textContent, e não innerHTML

Seria mais curto montar a linha como texto e atribuir a `innerHTML`. O problema é que o `innerHTML` interpreta o conteúdo como HTML. Imagine este título, cadastrado por qualquer pessoa com acesso ao formulário:

```html
<img src=x onerror="alert('código de outra pessoa')">
```

| Código do painel | O que a pessoa vê |
|---|---|
| `td.textContent = titulo` | O texto acima, com os sinais de menor e maior |
| `td.innerHTML = titulo` | Uma imagem quebrada, e o código dentro de `onerror` é executado |

Esse código roda no navegador de **quem abre o painel**, com o acesso dessa pessoa. É um ataque conhecido como **XSS**. No exemplo é só um aviso, mas poderia ler dados da página e enviá-los para fora.

A regra é simples: dado que veio de fora entra com `textContent`. O `innerHTML` fica para trechos fixos, escritos por quem fez a página.

## Reagir a um evento

`addEventListener('change', mostrarTela)` diz ao navegador: quando este campo mudar, chame esta função. O segundo argumento é a **função**, e não o resultado dela. Um par de parênteses muda tudo:

```js
filtro.addEventListener('change', mostrarTela);   // guarda a função para depois
filtro.addEventListener('change', mostrarTela()); // executa agora e guarda undefined
```

No segundo caso a tela aparece certa ao abrir, porque a função rodou uma vez. Trocar o filtro não faz nada.

Cada tipo de campo tem seu evento. O `change` dispara quando a escolha termina, e serve para listas de seleção. O `input` dispara a cada letra, e serve para um campo de busca.

## Confusões comuns

**`Cannot set properties of null`.** O que é nulo é o elemento, e não o valor. O seletor não encontrou nada: falta o `#`, o id está diferente no HTML, ou o script rodou antes de o elemento existir.

**A lista cresce a cada filtro.** O código usa `append` sem tirar as linhas antigas.

**A data aparece um dia antes.** `new Date('2026-11-03')`, sem horário, é lido no horário de referência mundial, o UTC. No Brasil, três horas atrás, ainda é dia 2. Com data e hora juntas, sem indicação de fuso, a leitura é feita no horário local.

**"Escondi com CSS, então está protegido."** O elemento continua no DOM, com o texto dentro. Qualquer pessoa consegue ver pelas ferramentas do navegador.

## O que levar daqui

- O DOM é a página na memória. Mudar o DOM muda a tela, e não o arquivo.
- Uma função que redesenha tudo a partir dos dados é mais segura que vários ajustes soltos.
- Dado vai em `textContent`. O `innerHTML` pode executar código de terceiros.
- `null` no console quer dizer que o seletor não achou o elemento.
- Evento recebe o nome da função, sem parênteses.
