---
titulo: "Projeto: painel de solicitações"
resumo: Entregar um painel de uma página, com três números e dois gráficos vindos da API em Node, que funcione bem no celular.
nivel: avancado
tipo: projeto
duracaoMin: 300
objetivos:
  - Definir números e gráficos a partir de perguntas reais do time
  - Construir um painel de uma página alimentado por uma API
  - Tratar espera, falha e falta de dados
  - Entregar uma tela legível no celular e utilizável por teclado
referencias:
  - titulo: Referência de elementos HTML
    url: https://developer.mozilla.org/pt-BR/docs/Web/HTML/Reference/Elements
    descricao: Para escolher o elemento certo em cada parte da página.
    tipo: documentacao
  - titulo: Chart.js
    url: https://www.chartjs.org/docs/latest/
    descricao: Tipos de gráfico, opções e exemplos. Em inglês.
    tipo: documentacao
  - titulo: Usando Fetch
    url: https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API/Using_Fetch
    descricao: Consulta rápida para buscar e conferir a resposta da API.
    tipo: documentacao
---

Toda segunda-feira, o time abre a reunião perguntando quantos pedidos estão parados e onde. Alguém exporta uma planilha, conta e lê em voz alta. Você vai trocar isso por uma página que responde em cinco segundos, na TV da sala ou no celular de quem está a caminho.

## O que entregar

Uma única página, em HTML, CSS e JavaScript, sem framework, com:

- **Três números** que respondem às perguntas mais importantes.
- **Dois gráficos** de tipos diferentes, cada um com uma pergunta que ele responde.
- **Dados da API** do módulo Node.js, em `GET /solicitacoes`.
- **Mensagens** para carregando, falha com botão de tentar de novo, e nenhum dado.
- **Hora da última atualização** e a fonte dos dados.
- Um **README** que explique como rodar e o que cada número significa.

A tabela de solicitações não é obrigatória. Se ela não ajuda a responder às perguntas, deixe de fora.

## Etapas

### 1. Perguntas antes de gráficos

Escreva as cinco perguntas que a página precisa responder. Converse com alguém que participaria da reunião. Exemplos:

- Quantos pedidos esperam uma decisão?
- Qual área mais pede?
- Estamos recebendo mais pedidos do que no mês passado?
- Há quantos dias está parado o pedido mais antigo?

Para cada número, anote a definição exata. "Pendente" inclui `Em análise` ou só `Aberta`? Duas pessoas contam diferente se ninguém definir.

### 2. Rascunho

Desenhe no papel a versão de celular e depois a de computador. O número mais importante fica no topo. Mostre o rascunho e as perguntas ao mentor antes de seguir.

### 3. Estrutura e estilo

Monte o HTML semântico com valores fixos e ajuste o CSS até funcionar em 360 e em 1280 pixels de largura. Faça um commit aqui: é um bom ponto de retorno.

### 4. Dados

Busque a lista, calcule os números em funções pequenas e desenhe os gráficos. Uma função que recebe a lista e devolve um número é fácil de conferir:

```js
export function diasDoMaisAntigo(lista, hoje = new Date()) {
  const abertas = lista.filter((s) => s.status === 'Aberta');
  if (abertas.length === 0) return 0;

  const maisAntiga = Math.min(...abertas.map((s) => new Date(s.criadaEm).getTime()));
  return Math.floor((hoje.getTime() - maisAntiga) / (24 * 60 * 60 * 1000));
}
```

Confira cada número do painel com uma consulta no banco. Um painel bonito com a conta errada é pior do que a planilha.

### 5. Teste

- API desligada, depois ligada, e o botão de tentar de novo.
- Nenhuma solicitação no banco.
- Um título com sinais de menor e maior, como `<b>teste</b>`: precisa aparecer como texto.
- Navegação só com teclado e zoom de 200%.
- Um celular de verdade. Se a API só responde no seu computador, use a versão com dados de exemplo da aula anterior.

Mostre a página por cinco segundos a alguém e feche. Pergunte o que a pessoa lembra. Se não for o número mais importante, reveja a hierarquia.

## Critérios de avaliação

| Critério | Está bom quando | Peso |
|---|---|---|
| Responde às perguntas | Cada número e gráfico tem uma pergunta, e a definição está no README | 25% |
| Números corretos | Os valores batem com uma consulta feita no banco | 25% |
| Situações da tela | Carregando, falha e vazio têm mensagem própria | 15% |
| Celular e acessibilidade | Legível em 360 pixels, contraste de 4,5 para 1, uso por teclado, descrição em texto dos gráficos | 20% |
| Código e entrega | Arquivos separados por função, dados em `textContent`, commits claros | 15% |

## Se travar

- **Os gráficos aparecem e os números não.** Olhe o console. Um id errado no HTML interrompe o script naquele ponto.
- **O gráfico estoura no celular.** Falta `min-width: 0` no item da grade.
- **O total do gráfico não bate com o número.** Os dois precisam sair da mesma lista. Procure um filtro aplicado em um só.
- **Erro de CORS.** Acrescente a origem do painel em `ORIGENS_PERMITIDAS`, na API, e reinicie.

## Como entregar

1. Trabalhe em uma branch, como `projeto-painel-solicitacoes`, com um commit por etapa.
2. Abra um pull request com duas imagens, celular e computador, e a lista das perguntas respondidas.
3. Conte na descrição uma decisão que você tomou e o que ficou de fora.
4. Peça a revisão do mentor e responda aos comentários na mesma branch.

Nas imagens e no repositório, só dados inventados. Se o painel for útil para o time com dados reais, combine com o mentor onde publicá-lo.
