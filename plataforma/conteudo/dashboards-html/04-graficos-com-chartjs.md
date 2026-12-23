---
titulo: Gráficos com Chart.js
resumo: Escolher o gráfico pela pergunta, desenhar barras, linha e rosca com Chart.js e atualizar sem recriar.
nivel: intermediario
tipo: aula
duracaoMin: 105
objetivos:
  - Escolher entre barras, linha e rosca de acordo com a pergunta
  - Desenhar os três gráficos a partir da mesma lista de dados
  - Atualizar um gráfico quando o filtro muda, sem criar outro
  - Fazer o gráfico acompanhar o tamanho do cartão
videos:
  - youtubeId: "chWW55Y85Rs"
    titulo: "Introdução ao Chart.js: Como Criar Gráficos para Web com HTML e JavaScript"
    canal: "Bóson Treinamentos"
    idioma: pt
    duracaoSeg: 1489
    descricao: "Introdução de 2026, a partir de um arquivo HTML simples, como nesta aula. Mostra a instalação da biblioteca e os primeiros gráficos. Comece por ele."
  - youtubeId: "uJL40wlqbGI"
    titulo: "Aprendendo criar GRÁFICOS em Javascript com CHARTJS #P1 - Curso de Javascript - Aula 126"
    canal: "CFBCursos"
    idioma: pt
    duracaoSeg: 544
    descricao: "Primeira parte de uma sequência curta sobre a biblioteca. Bom para ver outro exemplo simples antes de escrever o graficos.js."
referencias:
  - titulo: Instalação
    url: https://www.chartjs.org/docs/latest/getting-started/installation.html
    descricao: As formas de incluir a biblioteca, por npm ou CDN. Em inglês.
    tipo: documentacao
  - titulo: Gráficos responsivos
    url: https://www.chartjs.org/docs/latest/configuration/responsive.html
    descricao: Por que o canvas precisa de um contêiner próprio e como usar em grades. Em inglês.
    tipo: documentacao
  - titulo: Atualizar gráficos
    url: https://www.chartjs.org/docs/latest/developers/updates.html
    descricao: Como trocar dados e opções de um gráfico que já existe. Em inglês.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "A pergunta é: \"o número de pedidos está crescendo ao longo do ano?\". Qual gráfico responde melhor?"
    opcoes:
      - texto: "Rosca, com uma fatia para cada mês do ano."
        explicacao: "A rosca mostra partes de um total. Doze fatias parecidas não deixam ver se subiu ou desceu."
      - texto: "Linha, com os meses em ordem no eixo horizontal."
        correta: true
        explicacao: "A inclinação da linha mostra a direção de um valor ao longo do tempo."
      - texto: "Barras ordenadas da maior para a menor quantidade."
        explicacao: "Ordenar por quantidade embaralha os meses, e a evolução se perde. Barras servem, desde que os meses fiquem em ordem."
  - tipo: quiz
    enunciado: "Ao trocar o filtro, o console mostra `Canvas is already in use`. O que o código está fazendo?"
    opcoes:
      - texto: "Criando outro `new Chart` no mesmo canvas."
        correta: true
        explicacao: "Cada canvas aceita um gráfico por vez. Guarde o gráfico criado, troque os dados e chame `update()`. Se precisar mesmo recriar, chame `destroy()` antes."
      - texto: "Passando ao gráfico uma lista de dados vazia."
        explicacao: "Lista vazia gera um gráfico vazio, sem erro."
      - texto: "Carregando a biblioteca pelo CDN duas vezes."
        explicacao: "Carregar duas vezes é desperdício, mas a mensagem fala do canvas, e não da biblioteca."
      - texto: "Usando o mesmo id em dois canvas diferentes da página."
        explicacao: "O id repetido é um erro, e o segundo gráfico tentaria usar o primeiro canvas. Mas aqui o problema surge só ao trocar o filtro, na recriação."
  - tipo: pratico
    enunciado: |
      Troque o gráfico de barras para mostrar as áreas **da maior para a menor** quantidade, e destaque a primeira com a cor `#b45309`.

      Está pronto quando a ordem e o destaque continuarem certos depois de mudar o filtro.
    solucao: |
      No `mostrarGraficos`, conte primeiro e ordene pelo total:

      ```js
      const areas = [...new Set(lista.map((s) => s.area))]
        .map((area) => ({ area, total: contar((s) => s.area === area) }))
        .sort((a, b) => b.total - a.total);

      porArea.data.datasets[0].backgroundColor = areas.map((_, i) => (i === 0 ? '#b45309' : '#1d4ed8'));
      atualizar(porArea, areas.map((a) => a.area), areas.map((a) => a.total));
      ```

      A cor é definida antes de `atualizar`, que chama o `update()` uma vez só.

      `backgroundColor` aceita uma cor para todas as barras ou uma lista, com uma cor para cada. Se houver empate no primeiro lugar, o destaque fica com quem aparece antes. Decida se isso atrapalha a leitura no seu caso.
---

A tabela responde "qual é o status do pedido do Bruno?". Ela não responde "qual área mais pede?" sem que alguém conte linhas. Um gráfico responde de relance, desde que o tipo combine com a pergunta.

## Primeiro a pergunta, depois o gráfico

| Pergunta | Gráfico | Cuidado |
|---|---|---|
| Quem tem mais? | Barras | O eixo começa no zero |
| Como mudou com o tempo? | Linha | O tempo fica em ordem, da esquerda para a direita |
| Qual parte do total? | Rosca | Poucas fatias, no máximo quatro ou cinco |
| Quanto é, exatamente? | Número ou tabela | Um valor sozinho não precisa de gráfico |

Na dúvida, use barras. Comparar comprimentos é mais fácil do que comparar ângulos.

## Incluir a biblioteca

**Chart.js** é uma biblioteca que desenha gráficos em um `canvas`, um elemento que funciona como uma tela de pintura. Antes do seu script, no fim do `body`, acrescente:

```html
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.6.3/dist/chart.umd.min.js"></script>
<script type="module" src="painel.js"></script>
```

O endereço é de um **CDN**, um serviço que distribui bibliotecas prontas. A versão está fixa em `4.6.3`. Sem ela, viria sempre a mais nova, e uma mudança poderia quebrar o painel sem ninguém ter mexido nele.

Se a rede da empresa bloquear CDNs, baixe o arquivo, salve na pasta e use `src="chart.umd.min.js"`.

## Um contêiner para cada gráfico

Entre o resumo e a lista, acrescente:

```html
<section aria-labelledby="titulo-graficos">
  <h2 id="titulo-graficos">Gráficos</h2>
  <div class="graficos">
    <figure>
      <figcaption>Solicitações por área</figcaption>
      <div class="grafico"><canvas id="grafico-area"></canvas></div>
    </figure>
    <figure>
      <figcaption>Solicitações criadas por mês</figcaption>
      <div class="grafico"><canvas id="grafico-mes"></canvas></div>
    </figure>
    <figure>
      <figcaption>Divisão por status</figcaption>
      <div class="grafico"><canvas id="grafico-status"></canvas></div>
    </figure>
  </div>
</section>
```

E no `estilos.css`:

```css
.graficos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(18rem, 100%), 1fr));
  gap: 1rem;
}
figure {
  min-width: 0; /* sem isto, o gráfico não encolhe dentro da grade */
  margin: 0;
  padding: 1rem;
  background: var(--cartao);
  border: 1px solid var(--borda);
  border-radius: 8px;
}
figcaption { font-weight: 600; margin-bottom: 0.5rem; }
.grafico { position: relative; height: 16rem; }
```

O Chart.js mede o elemento **pai** do canvas para saber o tamanho do desenho. Esse pai precisa ter `position: relative`, uma altura e nada além do canvas dentro. O `min-width: 0` no `figure` deixa o gráfico encolher quando a janela estreita.

## Criar uma vez, atualizar sempre

Crie `graficos.js`:

```js
const STATUS = ['Aberta', 'Em análise', 'Aprovada', 'Recusada'];
const CORES_STATUS = ['#1d4ed8', '#b45309', '#15803d', '#b91c1c'];

const inteiros = { beginAtZero: true, ticks: { precision: 0 } };
const semLegenda = { legend: { display: false } };

function criarGrafico(id, type, dataset, options) {
  return new Chart(document.querySelector(id), {
    type,
    data: { labels: [], datasets: [{ label: 'Solicitações', data: [], ...dataset }] },
    options: { maintainAspectRatio: false, ...options },
  });
}

// Cada gráfico nasce uma única vez, vazio.
const porArea = criarGrafico('#grafico-area', 'bar', { backgroundColor: '#1d4ed8' }, {
  indexAxis: 'y', // barras deitadas: o nome da área cabe inteiro
  scales: { x: inteiros },
  plugins: semLegenda,
});
const porMes = criarGrafico('#grafico-mes', 'line', { borderColor: '#1d4ed8' }, {
  scales: { y: inteiros },
  plugins: semLegenda,
});
const porStatus = criarGrafico('#grafico-status', 'doughnut', { backgroundColor: CORES_STATUS }, {
  plugins: { legend: { position: 'bottom' } },
});

function atualizar(grafico, labels, valores) {
  grafico.data.labels = labels;
  grafico.data.datasets[0].data = valores;
  grafico.update();
}

export function mostrarGraficos(lista) {
  const contar = (teste) => lista.filter(teste).length;

  const areas = [...new Set(lista.map((s) => s.area))].sort();
  atualizar(porArea, areas, areas.map((area) => contar((s) => s.area === area)));

  // '2026-11-03T09:12:00' vira '2026-11', que ordena certo como texto
  const meses = [...new Set(lista.map((s) => s.criadaEm.slice(0, 7)))].sort();
  atualizar(
    porMes,
    meses.map((mes) => `${mes.slice(5)}/${mes.slice(0, 4)}`),
    meses.map((mes) => contar((s) => s.criadaEm.startsWith(mes))),
  );

  atualizar(porStatus, STATUS, STATUS.map((status) => contar((s) => s.status === status)));
}
```

A parte importante é a divisão. Os gráficos são criados uma vez, vazios, quando o arquivo carrega. Depois, `atualizar` só troca os rótulos e os valores e chama `update()`, que anima a passagem de um estado para o outro.

Três opções que valem conhecer:

- `maintainAspectRatio: false` faz o gráfico ocupar a altura do contêiner, em vez de manter uma proporção fixa;
- `beginAtZero: true` começa o eixo no zero;
- `precision: 0` evita marcas como 1,5 em uma contagem.

O `Set` guarda valores sem repetir. É assim que a lista de áreas nasce dos dados, sem escrever os nomes no código.

## Ligar ao painel

No `painel.js`, importe a função no topo:

```js
import { mostrarGraficos } from './graficos.js';
```

E chame-a dentro de `mostrarTela`, logo depois de `mostrarNumeros(visiveis)`:

```js
mostrarGraficos(visiveis);
```

Recarregue. Com `Todas`, são três áreas. Escolha `Aberta`: a barra do Financeiro fica sozinha, e a rosca, de uma cor só. O resumo, os gráficos e a tabela contam a mesma história porque recebem a mesma lista.

Isso mostra também um limite: filtrar por status esvazia o gráfico de status. Em um painel real, decida quais partes cada filtro afeta e deixe isso claro na tela.

## Erros comuns

**`Chart is not defined`.** A biblioteca não carregou, ou o script dela está depois do seu. Confira a ordem e a aba Rede.

**`Canvas is already in use`.** Um segundo `new Chart` no mesmo canvas. Atualize o que existe, ou chame `destroy()` antes de criar outro.

**O gráfico cresce sem parar ou não aparece.** O contêiner está sem altura definida ou tem outros elementos junto do canvas.

**Uma cor para cada barra, sem motivo.** O leitor procura um significado que não existe. Use uma cor só e reserve o destaque para o que importa.

**Verde e vermelho como única diferença.** Parte das pessoas não distingue os dois. Mantenha a legenda ou os rótulos.

## O que levar daqui

- A pergunta escolhe o gráfico: comparar, evoluir ou dividir.
- Fixe a versão da biblioteca.
- Cada canvas tem um contêiner só dele, com altura.
- Crie o gráfico uma vez e use `update()` para mudar os dados.
- Números, gráficos e tabela devem sair da mesma lista.
