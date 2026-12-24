---
titulo: "Estudo de caso: painel de solicitações"
resumo: Analisar um painel pronto, de três números e dois gráficos, com as definições, as decisões do time e os defeitos que apareceram.
nivel: avancado
tipo: projeto
duracaoMin: 70
objetivos:
  - Relacionar cada número e cada gráfico à pergunta que ele responde
  - Prever como uma definição diferente muda o resultado
  - Justificar as decisões de estrutura, visual e publicação do caso
  - Diagnosticar defeitos de contagem, segurança, layout e cache
referencias:
  - titulo: Referência de elementos HTML
    url: https://developer.mozilla.org/pt-BR/docs/Web/HTML/Reference/Elements
    descricao: Para rever o significado de cada elemento usado na estrutura do painel.
    tipo: documentacao
  - titulo: Chart.js
    url: https://www.chartjs.org/docs/latest/
    descricao: Tipos de gráfico, opções e exemplos. Em inglês.
    tipo: documentacao
  - titulo: Quiz de HTML do W3Schools
    url: https://www.w3schools.com/quiztest/quiztest.asp?qtest=HTML
    descricao: 40 perguntas de múltipla escolha em inglês, sem cadastro, para uma revisão geral de HTML depois de fechar o módulo. Pode haver perguntas sobre elementos que não apareceram aqui.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Se o time tivesse definido \"esperando decisão\" só como `Aberta`, que números o painel mostraria na reunião de 14/12?"
    opcoes:
      - texto: "4 pedidos, e o mais antigo há 39 dias"
        explicacao: "A quantidade está certa. Confira o status do pedido que tem 39 dias."
      - texto: "4 pedidos, e o mais antigo há 13 dias"
        correta: true
        explicacao: "Com status `Aberta` há os pedidos 5, 6, 8 e 10. O mais antigo deles é o 5, criado em 1º de dezembro. A definição muda os dois números."
      - texto: "7 pedidos, e o mais antigo há 13 dias"
        explicacao: "O total de 7 inclui os que estão em análise. Conte só as linhas com `Aberta`."
      - texto: "3 pedidos, e o mais antigo há 39 dias"
        explicacao: "Esses são os que estão em análise, justamente os que ficariam de fora."
  - tipo: quiz
    enunciado: "Em um rascunho, os três números estavam em `h2`, para ficarem grandes. O que isso causaria?"
    opcoes:
      - texto: "O sumário da página teria \"7\", \"39 dias\" e \"6\" como se fossem seções."
        correta: true
        explicacao: "Quem usa leitor de tela navega pelos títulos, e esses não dizem do que tratam. O tamanho da letra vem do CSS; o par de nome e valor pede `dl`, `dt` e `dd`."
      - texto: "O JavaScript não conseguiria trocar o texto dentro de um título."
        explicacao: "O `textContent` funciona em qualquer elemento. A escolha do elemento não atrapalha o código."
      - texto: "O navegador mostraria só o primeiro, porque cada página aceita um `h2`."
        explicacao: "Pode haver vários `h2`. O título que costuma ser um só por página é outro."
      - texto: "A grade deixaria de funcionar, porque títulos ocupam a linha inteira."
        explicacao: "Dentro de uma grade, quem define o lugar é a grade, qualquer que seja o elemento."
  - tipo: quiz
    enunciado: "No dia 2 de dezembro, a linha de pedidos criados caía de 4, em novembro, para 2, em dezembro. Alguém comentou que a procura tinha despencado. O que explica a queda?"
    opcoes:
      - texto: "O eixo não começava no zero e exagerou a diferença."
        explicacao: "Um eixo cortado muda a inclinação, e não os valores. Aqui o próprio valor de dezembro era baixo."
      - texto: "Os pedidos aprovados saíram da contagem do mês."
        explicacao: "O gráfico conta pela data de criação, qualquer que seja o status."
      - texto: "Uma linha não serve para mostrar valores por mês."
        explicacao: "Serve: os meses têm ordem, e a pergunta é sobre evolução. O problema está em um dos pontos."
      - texto: "Dezembro tinha só dois dias, e novembro, o mês inteiro."
        correta: true
        explicacao: "Os pontos não eram comparáveis. O time passou a escrever \"dez (até dia 14)\" no rótulo, para ninguém ler um mês incompleto como queda."
  - tipo: quiz
    enunciado: |
      Para o painel "nunca mostrar erro", alguém sugere esta mudança. O que acontece quando a API cair?

      ```diff
         } catch (erro) {
           console.error(erro);
      -    mostrarSituacao('erro', 'Não foi possível carregar os pedidos.');
      -    return;
      +    lista = [];
         }
      ```
    opcoes:
      - texto: "A tela fica parada em \"Carregando pedidos…\"."
        explicacao: "A função continua depois do `catch`. Siga as linhas seguintes com uma lista vazia."
      - texto: "A tela mostra os números da última busca que funcionou."
        explicacao: "A lista acabou de ser trocada por uma vazia. Não sobrou nada da busca anterior."
      - texto: "A tela diz que não há pedidos, e o time entende que está tudo em dia."
        correta: true
        explicacao: "A falha passou a parecer uma lista vazia. \"Não sei\" virou \"zero\", e a reunião decide com base em uma informação falsa."
      - texto: "A página fica em branco, e o motivo aparece no console."
        explicacao: "O detalhe vai mesmo para o console, mas a página ainda tem um caminho a seguir quando a lista está vazia."
  - tipo: quiz
    enunciado: "No teste, um pedido chamado `<b>urgente</b>` apareceu na tela como **urgente**, em negrito. Por que o time tratou isso como falha grave?"
    opcoes:
      - texto: "Porque um título digitado por qualquer pessoa estava virando HTML na página."
        correta: true
        explicacao: "Se `<b>` funciona, uma tag com código também funciona, no navegador de quem abre o painel. É a porta do XSS. O `textContent` mostra os sinais como texto."
      - texto: "Porque o negrito dava destaque a um pedido que não era o mais antigo."
        explicacao: "O destaque indevido incomoda, mas é só o sintoma. Pense no que mais poderia estar entre os sinais de menor e maior."
      - texto: "Porque o banco tinha gravado o título com a formatação errada."
        explicacao: "O banco guardou o texto exatamente como foi digitado. Quem o transformou foi a página."
      - texto: "Porque o elemento `b` não é aceito dentro de um painel acessível."
        explicacao: "Ele é aceito. O problema é quem decidiu colocá-lo ali."
  - tipo: quiz
    enunciado: "No celular, os gráficos passavam da borda, e a página inteira rolava para o lado. Qual mudança corrige a causa?"
    opcoes:
      - texto: "`overflow: hidden` no `body`, para cortar o que sobra."
        explicacao: "A barra some, e a parte cortada do gráfico também. A causa continua lá."
      - texto: "`min-width: 0` nos cartões, para eles poderem encolher na grade."
        correta: true
        explicacao: "Um item de grade não fica menor que o próprio conteúdo, a não ser que isso seja permitido. Com a regra, o cartão encolhe, e o gráfico acompanha."
      - texto: "`width: 360px` em cada gráfico, para caber em um celular."
        explicacao: "Resolve em um aparelho e quebra nos outros, inclusive na TV da sala."
      - texto: "Trocar o Chart.js por uma tabela nas telas pequenas."
        explicacao: "Uma tabela larga teria o mesmo problema. O que falta é o cartão aceitar uma largura menor."
  - tipo: quiz
    enunciado: "O painel não mostrava os nomes de quem fez os pedidos, mas a resposta da API trazia todos. Qual mudança protege esses nomes?"
    opcoes:
      - texto: "Apagar o campo no `painel.js`, logo depois de receber a lista."
        explicacao: "Nesse momento os nomes já chegaram ao navegador, e a resposta pode ser lida nas ferramentas dele."
      - texto: "Publicar o painel com HTTPS."
        explicacao: "O HTTPS protege o caminho contra terceiros. Quem abre o painel continua recebendo a resposta inteira."
      - texto: "Fazer a API enviar só os campos que o painel usa."
        correta: true
        explicacao: "O que não sai do servidor não pode ser lido por ninguém. Foi o que a rota própria do painel resolveu."
      - texto: "Compactar o JavaScript, para o código ficar ilegível."
        explicacao: "Os nomes não estão no código, e sim nos dados que ele baixa."
  - tipo: quiz
    enunciado: "Depois da correção da contagem, os celulares mostravam 7, e a TV da sala, 4. Qual medida evita que isso se repita para todo mundo?"
    opcoes:
      - texto: "Publicar os mesmos arquivos outra vez."
        explicacao: "A TV nem chegou a pedir o arquivo novo. Publicar de novo não muda isso."
      - texto: "Pedir a cada pessoa uma atualização forçada da página."
        explicacao: "Resolve em um aparelho por vez, e só até a próxima versão."
      - texto: "Aumentar o `max-age`, para o navegador buscar com mais frequência."
        explicacao: "O `max-age` é o tempo em que a cópia vale. Pense no que acontece quando ele cresce."
      - texto: "Dar um nome novo ao arquivo a cada versão."
        correta: true
        explicacao: "Com outro endereço, a cópia guardada não serve, e o navegador baixa o arquivo novo. O `index.html`, que aponta para ele, precisa ser conferido a cada visita."
  - tipo: quiz
    enunciado: |
      Qual é o problema de deixar esta descrição fixa no HTML?

      ```html
      <canvas role="img"
        aria-label="Esperando decisão, por área. Operações: 3, Financeiro: 2, TI: 2."></canvas>
      ```
    opcoes:
      - texto: "O leitor de tela já lê os valores do `canvas`, e eles seriam repetidos."
        explicacao: "O `canvas` é uma imagem pintada. Sem a descrição, não há nada para ler ali."
      - texto: "Os dados mudam, e a descrição passa a dizer uma coisa e o gráfico, outra."
        correta: true
        explicacao: "Quem ouve a página receberia números velhos sem saber. Por isso o texto é gerado dos mesmos valores que desenham o gráfico."
      - texto: "Falta dizer o tipo do gráfico e a cor das barras."
        explicacao: "Isso descreve o desenho. A informação que interessa, o assunto e os valores, já está ali."
      - texto: "O `aria-label` só vale em elementos clicáveis, como botões."
        explicacao: "Ele também dá nome a imagens e regiões, e o `role=\"img\"` deixa claro que se trata de uma imagem."
  - tipo: quiz
    enunciado: "Três meses depois, a gerente quer cruzar área, mês, solicitante e tempo de espera, com uma combinação diferente a cada reunião. O que esse pedido sugere?"
    opcoes:
      - texto: "Reavaliar a ferramenta, porque explorar dados é o ponto forte do Power BI."
        correta: true
        explicacao: "O HTML foi escolhido por serem poucos números e perguntas fixas. Esse motivo deixou de valer, e cada cruzamento novo teria que ser programado."
      - texto: "Acrescentar um gráfico ao painel para cada combinação possível."
        explicacao: "São muitas combinações, e a página perderia a resposta em cinco segundos, que era o objetivo dela."
      - texto: "Manter o painel e trocar as barras por roscas, que mostram mais dimensões."
        explicacao: "Uma rosca mostra partes de um total só. Ela não cruza quatro informações."
      - texto: "Trocar o painel por uma tabela com todos os pedidos e os nomes."
        explicacao: "A tabela lista, e não cruza. E os nomes foram retirados da página por um motivo."
---

Toda segunda-feira, o time abria a reunião perguntando quantos pedidos estavam parados e onde. Alguém exportava uma planilha, contava e lia em voz alta. O painel deste caso trocou isso por uma página que responde em cinco segundos, na TV da sala ou no celular de quem está a caminho.

Este caso mostra a página pronta, as decisões do time e o que deu errado no caminho.

## As perguntas vieram antes dos gráficos

O time escreveu o que queria saber na reunião e deu a cada pergunta uma forma de resposta:

| Pergunta | Resposta no painel |
|---|---|
| Quantos pedidos esperam uma decisão? | Número |
| Há quanto tempo espera o mais antigo? | Número, em dias |
| Quantos chegaram neste mês? | Número |
| Em que área está a fila? | Barras |
| Estamos recebendo mais pedidos do que antes? | Linha, por mês |

A primeira pergunta gerou a discussão mais longa. Um pedido `Em análise` está esperando decisão? Para metade do time, não: alguém já olhou. A definição escolhida foi **`Aberta` ou `Em análise`**, porque nos dois casos quem pediu ainda não tem resposta. Ela ficou escrita no rodapé da página.

## Os dados da reunião de 14 de dezembro

Estes são os pedidos criados desde novembro. Todos os anteriores já tinham sido decididos.

| id | Área | Status | Criado em |
|---|---|---|---|
| 1 | Financeiro | Aprovada | 03/11 09:12 |
| 2 | TI | Em análise | 05/11 13:40 |
| 3 | Operações | Aprovada | 10/11 11:05 |
| 4 | Operações | Recusada | 18/11 16:22 |
| 5 | Financeiro | Aberta | 01/12 08:30 |
| 6 | TI | Aberta | 02/12 10:15 |
| 7 | Operações | Em análise | 04/12 15:20 |
| 8 | Financeiro | Aberta | 07/12 09:05 |
| 9 | Operações | Em análise | 09/12 11:30 |
| 10 | Operações | Aberta | 11/12 16:45 |

A reunião começou às 14h, e o painel mostrava isto:

```text
┌──────────────────┬──────────────────┬──────────────────┐
│ Esperando        │ Mais antigo      │ Criados em       │
│ decisão          │                  │ dezembro         │
│ 7                │ 39 dias          │ 6                │
└──────────────────┴──────────────────┴──────────────────┘

Esperando decisão, por área          Criados por mês
Operações   ███████████████  3       jul 3   ago 5   set 4   out 6   nov 4
Financeiro  ██████████  2            dez (até dia 14) 6
TI          ██████████  2

Atualizado às 14:00. Fonte: API de solicitações.
"Esperando decisão" soma os status Aberta e Em análise.
```

O pedido mais antigo é o 2, de 5 de novembro. Nenhum nome de solicitante aparece.

## O código que conta

Cada número sai de uma função pequena, que recebe a lista e devolve um valor:

```js
export function pendentes(lista) {
  return lista.filter((s) => s.status === 'Aberta' || s.status === 'Em análise');
}

export function diasDoMaisAntigo(lista, hoje = new Date()) {
  const datas = pendentes(lista).map((s) => new Date(s.criadaEm).getTime());
  if (datas.length === 0) return 0;

  return Math.floor((hoje.getTime() - Math.min(...datas)) / (24 * 60 * 60 * 1000));
}
```

A segunda usa a primeira. A definição de "esperando decisão" existe em um lugar só, e os dois números não têm como discordar dela. O `Math.min` acha a data mais antiga, em milissegundos; a divisão transforma a diferença em dias, e o `Math.floor` descarta a parte do dia que ainda não se completou.

Funções assim são fáceis de conferir: com a lista acima e a hora da reunião, o resultado precisa ser 7 e 39.

A busca segue o desenho da aula 5:

```js
async function carregar() {
  mostrarSituacao('carregando', 'Carregando pedidos…');
  let lista;
  try {
    lista = await buscarPedidos(AbortSignal.timeout(10_000));
  } catch (erro) {
    console.error(erro);
    mostrarSituacao('erro', 'Não foi possível carregar os pedidos.');
    return;
  }

  if (lista.length === 0) {
    mostrarSituacao('vazio', 'Nenhum pedido registrado.');
    return;
  }
  mostrarSituacao('pronto');
  desenhar(lista);
}
```

## A estrutura e o visual

Os três números são pares de nome e valor, então estão em uma `dl`, dentro de uma `section` com título. Os gráficos são imagens com descrição em texto, gerada dos mesmos valores.

```css
.numeros, .graficos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(18rem, 100%), 1fr));
  gap: 1rem;
}
.numeros > *, .graficos > * { min-width: 0; }
```

Na TV, os três números ficam lado a lado. No celular, um embaixo do outro, com o mais importante no topo. A ordem é a do HTML, e o teclado e o leitor de tela seguem a mesma.

## As decisões, com o que ficou de fora

| Decisão | Alternativa descartada | Motivo |
|---|---|---|
| Página em HTML | Relatório no Power BI | São cinco respostas fixas, e a página entra na intranet que o time já abre |
| Barras para as áreas | Rosca | Comparar comprimentos é mais fácil que comparar ângulos |
| Uma cor só nas barras | Uma cor por área | Cores diferentes sugerem um significado que não existe |
| Sem tabela de pedidos | Tabela completa | Ela não responde a nenhuma das cinco perguntas |
| Rótulo "dez (até dia 14)" | Só "dez" | O mês está incompleto, e a comparação engana |
| Intranet, com login | Hospedagem pública gratuita | São dados internos. O lugar foi confirmado com a equipe de TI |

A primeira decisão depende de as perguntas continuarem fixas. Quando elas mudam a cada reunião, o custo de programar cada cruzamento muda a conta.

## O que deu errado no caminho

**Dois totais diferentes.** Na primeira versão, o número dizia 4, e as barras somavam 7. O número contava só `Aberta`; o gráfico, também `Em análise`. Ninguém percebeu olhando a tela: o defeito apareceu quando o time comparou cada valor com uma consulta no banco. A função `pendentes` nasceu dessa correção.

**A queda que não existia.** No dia 2 de dezembro, a linha caía de 4 para 2, e alguém comentou que a procura tinha despencado. O último ponto comparava dois dias com um mês inteiro. O rótulo passou a dizer até que dia ele vai.

**O título em negrito.** O painel chegou a mostrar o título do pedido mais antigo, com `innerHTML`. Em um teste, um pedido chamado `<b>urgente</b>` apareceu em negrito. Era sinal de que qualquer texto digitado no formulário virava HTML, com ou sem más intenções. O time trocou por `textContent` e depois tirou o título, que não respondia a nenhuma pergunta.

**O gráfico que estourava no celular.** Um item de grade não encolhe abaixo do tamanho do conteúdo, e o gráfico empurrava a página para o lado. O `min-width: 0` resolveu.

**Os nomes que ninguém via.** A página não mostrava solicitantes, mas baixava todos: a rota da API devolvia o registro completo. Quem abrisse as ferramentas do navegador leria nomes e títulos. A API ganhou uma rota para o painel, que envia só área, status e data.

**A TV atrasada.** Depois da correção da contagem, os celulares mostravam 7, e a TV, 4. Ela usava a cópia guardada do `painel.js`. Os arquivos passaram a ter um nome novo a cada versão, e o `index.html` passou a ser conferido com o servidor em toda visita.

Repare que nenhum desses defeitos gerou mensagem de erro. A página abria, os números apareciam, e ainda assim ela estava errada, lenta para atualizar ou expondo o que não devia.

## Revisão do módulo pelo caso

- **HTML:** o elemento diz o que o conteúdo é. Número com nome é `dl`, e não título.
- **CSS:** a grade distribui os cartões por regra, e os itens precisam poder encolher.
- **JavaScript:** a tela é redesenhada a partir de uma lista, e dado de fora entra com `textContent`.
- **Gráficos:** a pergunta escolhe o tipo, e o rótulo avisa quando os pontos não são comparáveis.
- **API:** falha e lista vazia têm mensagens diferentes, e o painel baixa só o que usa.
- **Acessibilidade:** a descrição do gráfico sai dos dados, e a ordem do HTML serve a todos.
- **Publicação:** o lugar depende dos dados, e o cache entra no plano desde a primeira versão.

## O que levar daqui

- A definição de cada número vem antes do código e fica escrita na tela.
- Uma regra de contagem mora em uma função só. Duas cópias acabam discordando.
- Cada valor é conferido com o banco. Um painel bonito com a conta errada é pior que a planilha.
- O que o navegador baixa faz parte do que foi publicado, mesmo que não apareça.
