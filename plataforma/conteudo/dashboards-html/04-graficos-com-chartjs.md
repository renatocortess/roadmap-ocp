---
titulo: Gráficos com Chart.js
resumo: Escolher o gráfico pela pergunta, ler a configuração de um gráfico do Chart.js e reconhecer os que enganam.
nivel: intermediario
tipo: aula
duracaoMin: 75
objetivos:
  - Escolher entre barras, linha, rosca e número de acordo com a pergunta
  - Prever o desenho de um gráfico a partir da configuração dele
  - Reconhecer um gráfico que leva a uma conclusão errada
  - Explicar por que um gráfico é criado uma vez e depois atualizado
videos:
  - youtubeId: "chWW55Y85Rs"
    titulo: "Introdução ao Chart.js: Como Criar Gráficos para Web com HTML e JavaScript"
    canal: "Bóson Treinamentos"
    idioma: pt
    duracaoSeg: 1489
    descricao: "Introdução de 2026, a partir de um arquivo HTML simples. Mostra como a biblioteca entra na página e os primeiros gráficos tomando forma. Comece por ele."
  - youtubeId: "uJL40wlqbGI"
    titulo: "Aprendendo criar GRÁFICOS em Javascript com CHARTJS #P1 - Curso de Javascript - Aula 126"
    canal: "CFBCursos"
    idioma: pt
    duracaoSeg: 544
    descricao: "Primeira parte de uma sequência curta sobre a biblioteca. Bom para ver outro exemplo simples de tipo, rótulos e valores."
referencias:
  - titulo: Gráficos responsivos
    url: https://www.chartjs.org/docs/latest/configuration/responsive.html
    descricao: Por que o canvas precisa de um contêiner próprio e como usar em grades. Em inglês.
    tipo: documentacao
  - titulo: Atualizar gráficos
    url: https://www.chartjs.org/docs/latest/developers/updates.html
    descricao: Como trocar dados e opções de um gráfico que já existe. Em inglês.
    tipo: documentacao
  - titulo: Exemplos editáveis do Chart.js
    url: https://www.chartjs.org/docs/latest/samples/bar/vertical.html
    descricao: O gráfico aparece com a configuração em um editor logo abaixo, e as mudanças valem na hora. Em inglês, sem cadastro. Troque o tipo de bar para line e compare.
    tipo: ferramenta
  - titulo: From Data to Viz
    url: https://www.data-to-viz.com/
    descricao: Árvore de decisão em inglês que leva do tipo de dado ao gráfico adequado. Os exemplos usam a linguagem R, mas a escolha vale para qualquer ferramenta.
    tipo: ferramenta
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
        explicacao: "Ordenar por quantidade embaralha os meses, e a evolução se perde."
      - texto: "Um número grande, com o total do ano."
        explicacao: "O total responde \"quanto\". Ele não diz se o fim do ano foi maior que o começo."
  - tipo: quiz
    enunciado: "Ao trocar o filtro, o console mostra `Canvas is already in use`. O que o código está fazendo?"
    opcoes:
      - texto: "Passando ao gráfico uma lista de dados vazia."
        explicacao: "Lista vazia gera um gráfico vazio, sem erro."
      - texto: "Trocando os dados sem chamar `update()`."
        explicacao: "Nesse caso não haveria erro: o desenho apenas ficaria como estava."
      - texto: "Criando outro `new Chart` no mesmo canvas."
        correta: true
        explicacao: "Cada canvas aceita um gráfico por vez. O caminho é guardar o gráfico criado, trocar os dados e chamar `update()`."
      - texto: "Desenhando mais barras do que cabem no canvas."
        explicacao: "A biblioteca ajusta o tamanho das barras ao espaço. A mensagem fala de outra coisa."
  - tipo: quiz
    enunciado: |
      O que esta configuração desenha?

      ```js
      new Chart(canvas, {
        type: 'bar',
        data: {
          labels: ['Financeiro', 'Operações', 'TI'],
          datasets: [{ label: 'Solicitações', data: [2, 2, 1] }],
        },
        options: { indexAxis: 'y' },
      });
      ```
    opcoes:
      - texto: "Três barras deitadas, uma por área, e a de TI com metade do comprimento das outras."
        correta: true
        explicacao: "Cada rótulo vira uma barra, na mesma posição do valor. O `indexAxis: 'y'` põe os nomes no eixo vertical, e as barras crescem para o lado."
      - texto: "Três barras em pé, com a altura indicando a quantidade de cada área."
        explicacao: "Seria assim sem a opção do final. Veja em qual eixo ficam os rótulos."
      - texto: "Uma barra só, dividida em três partes, com o total de 5."
        explicacao: "Isso seria um gráfico empilhado, com uma série para cada área. Aqui há uma série com três valores."
      - texto: "Cinco barras, uma para cada solicitação."
        explicacao: "O gráfico não conhece as solicitações, só os três valores já contados."
  - tipo: quiz
    enunciado: "Um gráfico de barras mostra 50 pedidos em outubro e 52 em novembro. A barra de novembro tem o dobro da altura. O que explica isso?"
    opcoes:
      - texto: "Os valores foram arredondados para caber no eixo."
        explicacao: "Arredondar 50 e 52 não produz uma diferença de duas vezes."
      - texto: "O gráfico de barras mostra a variação, e não o valor."
        explicacao: "A barra representa o valor pelo comprimento. Isso só funciona se uma condição do eixo for respeitada."
      - texto: "Os meses estão fora de ordem."
        explicacao: "A ordem atrapalharia a leitura da evolução, mas não muda a altura das barras."
      - texto: "O eixo não começa no zero, e a diferença ficou exagerada."
        correta: true
        explicacao: "Com o eixo começando em 48, as alturas são 2 e 4. Quem olha vê o dobro, e o aumento foi de 4%."
  - tipo: quiz
    enunciado: "Um painel tem filtro de status e uma rosca \"Divisão por status\". A pessoa escolhe `Aberta`, e a rosca fica de uma cor só. O que isso indica?"
    opcoes:
      - texto: "O gráfico perdeu os dados e precisa ser recriado."
        explicacao: "Os dados chegaram certos. A lista filtrada é que só tem um status."
      - texto: "O filtro anula a pergunta da rosca, e o time deve decidir se ela obedece a ele."
        correta: true
        explicacao: "Com um status só, não há divisão para mostrar. Em um painel real, define-se quais partes cada filtro afeta, e a tela deixa isso claro."
      - texto: "A rosca aceita no máximo quatro valores e descartou os outros."
        explicacao: "Poucas fatias é uma recomendação de leitura, e não um limite da biblioteca."
      - texto: "Falta uma lista de cores, com uma para cada fatia."
        explicacao: "Com uma fatia só, qualquer lista de cores daria o mesmo resultado."
  - tipo: quiz
    enunciado: "O painel carrega o Chart.js de um CDN, sem dizer a versão. Um dia os gráficos param de aparecer, e ninguém mexeu no código. Qual é a explicação mais provável?"
    opcoes:
      - texto: "O canvas perdeu a altura, porque o navegador foi atualizado."
        explicacao: "A altura vem do CSS do painel, que não mudou."
      - texto: "O CDN bloqueia páginas que usam a biblioteca há muito tempo."
        explicacao: "Um CDN não conta o tempo de uso. Pense no que ele entrega quando a versão não é informada."
      - texto: "O CDN passou a entregar uma versão mais nova, com mudanças incompatíveis."
        correta: true
        explicacao: "Sem versão no endereço, vem sempre a mais recente. Com a versão fixa, a troca só acontece quando o time decide e testa."
---

A tabela responde "qual é o status do pedido do Bruno?". Ela não responde "qual área mais pede?" sem que alguém conte linhas. Um gráfico responde de relance, desde que o tipo combine com a pergunta.

## Primeiro a pergunta, depois o gráfico

| Pergunta | Gráfico | Cuidado |
|---|---|---|
| Quem tem mais? | Barras | O eixo começa no zero |
| Como mudou com o tempo? | Linha | O tempo fica em ordem, da esquerda para a direita |
| Qual parte do total? | Rosca | Poucas fatias, no máximo quatro ou cinco |
| Quanto é, exatamente? | Número ou tabela | Um valor sozinho não precisa de gráfico |

Na dúvida, barras. Comparar comprimentos é mais fácil do que comparar ângulos.

A mesma lista de solicitações alimenta os três tipos. Com os cinco pedidos da aula 3, a contagem é esta:

```text
Por área          Por mês           Por status
Financeiro  2     11/2026  4        Aberta      2
Operações   2     12/2026  1        Em análise  1
TI          1                       Aprovada    1
                                    Recusada    1
```

## O gráfico que engana sem mentir

Os números podem estar certos e o desenho levar à conclusão errada. O caso mais comum é o eixo cortado. Outubro teve 50 pedidos, e novembro, 52:

```text
Eixo a partir de 0                 Eixo a partir de 48
out  ██████████████████████  50    out  █████  50
nov  ███████████████████████ 52    nov  ██████████  52
```

À esquerda, os meses parecem iguais, e quase são: a diferença é de 4%. À direita, novembro parece o dobro. Em barras, o comprimento **é** o valor, então o eixo precisa começar no zero. Em uma linha, o que se lê é a inclinação, e o corte é mais aceitável, desde que o eixo esteja visível.

Outros dois enganos frequentes: uma cor para cada barra, que faz o leitor procurar um significado que não existe, e verde contra vermelho como única diferença, que parte das pessoas não distingue.

## Como o Chart.js descreve um gráfico

**Chart.js** é uma biblioteca que desenha gráficos em um `canvas`, um elemento que funciona como uma tela de pintura. O gráfico é descrito por um objeto com três partes:

```js
new Chart(document.querySelector('#grafico-area'), {
  type: 'bar',                                  // 1. o tipo
  data: {                                       // 2. os dados
    labels: ['Financeiro', 'Operações', 'TI'],
    datasets: [{ label: 'Solicitações', data: [2, 2, 1], backgroundColor: '#1d4ed8' }],
  },
  options: {                                    // 3. as opções
    indexAxis: 'y',
    scales: { x: { beginAtZero: true, ticks: { precision: 0 } } },
    plugins: { legend: { display: false } },
  },
});
```

```text
Financeiro  ████████████████████
Operações   ████████████████████
TI          ██████████
            0         1         2
```

- `labels` são os nomes, e `data`, os valores. A ligação é pela **posição**: o primeiro nome com o primeiro valor.
- `datasets` é uma lista porque pode haver mais de uma série, como este ano e o ano passado.
- `indexAxis: 'y'` deita as barras, e os nomes compridos cabem inteiros.
- `beginAtZero` começa o eixo no zero, e `precision: 0` evita marcas como 1,5 em uma contagem.

Trocar `type` para `'line'` ou `'doughnut'` muda o desenho, com os mesmos dados. A biblioteca não avisa quando o tipo não combina com a pergunta. Essa parte é de quem escolhe.

## Do registro à contagem

O gráfico não conhece as solicitações. Ele recebe valores já contados, e a contagem é o que mais merece atenção:

```js
const areas = [...new Set(lista.map((s) => s.area))].sort();
// ['Financeiro', 'Operações', 'TI']

const totais = areas.map((area) => lista.filter((s) => s.area === area).length);
// [2, 2, 1]
```

O `Set` guarda valores sem repetir. Assim, a lista de áreas nasce dos dados, e uma área nova aparece sozinha no gráfico.

Para os meses, o começo da data já serve: `'2026-11-03T09:12:00'` vira `'2026-11'`, que tem uma vantagem sobre `'11/2026'`. Escrito com o ano na frente, o texto fica na ordem certa do tempo ao ser ordenado.

## Criar uma vez, atualizar sempre

Quando o filtro muda, os valores mudam. O gráfico continua o mesmo:

```js
function atualizar(grafico, labels, valores) {
  grafico.data.labels = labels;
  grafico.data.datasets[0].data = valores;
  grafico.update(); // redesenha com os dados novos
}
```

Criar outro com `new Chart` no mesmo canvas dá o erro `Canvas is already in use`, porque o anterior ainda está lá. Atualizar também é mais agradável: a biblioteca anima a passagem de um estado para o outro.

Esquecer o `update()` tem um sintoma diferente: nenhum erro, e o desenho parado nos valores antigos.

Veja o que acontece com os três gráficos quando o filtro vai para `Aberta`:

| Gráfico | Com `Todas` | Com `Aberta` |
|---|---|---|
| Por área | 2, 2, 1 | Só Financeiro, com 2 |
| Por mês | 4, 1 | 1, 1 |
| Por status | 2, 1, 1, 1 | Uma fatia só |

A última linha mostra um limite: filtrar por status esvazia a pergunta do gráfico de status. Em um painel real, o time decide quais partes cada filtro afeta e deixa isso claro na tela.

## Um contêiner para cada gráfico

O Chart.js mede o elemento **pai** do canvas para saber o tamanho do desenho. Esse pai precisa ter altura definida, posição relativa e nada além do canvas dentro:

```css
.grafico { position: relative; height: 16rem; }
```

Sem altura, o gráfico pode crescer sem parar ou nem aparecer: ele se ajusta ao pai, e o pai se ajusta a ele.

## De onde vem a biblioteca

Uma página simples costuma carregar o Chart.js de um **CDN**, um serviço que distribui bibliotecas prontas por um endereço:

```html
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.6.3/dist/chart.umd.min.js"></script>
```

O `@4.6.3` fixa a versão. Sem ele, viria sempre a mais nova, e uma mudança poderia quebrar o painel sem ninguém ter mexido nele. Outro ponto a considerar é a rede: algumas empresas bloqueiam CDNs, e nesse caso o arquivo é servido junto com o painel.

## Confusões comuns

**`Chart is not defined`.** A biblioteca não carregou, ou o script dela vem depois do código que a usa. O navegador executa na ordem.

**Rosca com dez fatias.** Ninguém compara dez ângulos. Barras ordenadas respondem melhor, ou as menores se juntam em "Outras".

**Linha ligando categorias.** Uma linha entre Financeiro, Operações e TI sugere uma evolução que não existe. Linha é para o que tem ordem, como o tempo.

**O total do gráfico não bate com o número ao lado.** Os dois precisam sair da mesma lista. Quando não batem, há um filtro aplicado em um só.

## O que levar daqui

- A pergunta escolhe o gráfico: comparar, evoluir ou dividir.
- Barras começam no zero. Um eixo cortado exagera a diferença.
- Uma configuração tem tipo, dados e opções, e rótulo e valor se ligam pela posição.
- O gráfico é criado uma vez e depois atualizado com `update()`.
- Números, gráficos e tabela saem da mesma lista.
