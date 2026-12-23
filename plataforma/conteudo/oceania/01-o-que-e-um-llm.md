---
titulo: O que é um LLM e o que ele não faz
resumo: Entender que o modelo prevê texto em vez de consultar a verdade, e o que isso muda no uso de tokens, contexto e respostas inventadas.
nivel: basico
tipo: aula
duracaoMin: 75
objetivos:
  - Explicar com as próprias palavras como um LLM produz uma resposta
  - Diferenciar o que veio do treinamento do que está no contexto da conversa
  - Reconhecer situações com alto risco de alucinação
  - Levantar com o mentor as regras e os recursos da ferramenta usada pela empresa
videos:
  - youtubeId: "dqTZCknuctk"
    titulo: "LLM: A tecnologia por trás da IA textual - @CursoemVideo Inteligência Artificial"
    canal: "Curso em Vídeo"
    idioma: pt
    duracaoSeg: 1119
    descricao: "Explica em português a tecnologia por trás das ferramentas de IA que escrevem texto. Comece por ele, antes de ler sobre tokens e contexto."
  - youtubeId: "LPZh9BOjkQs"
    titulo: "Large Language Models explained briefly"
    canal: "3Blue1Brown"
    idioma: en
    duracaoSeg: 478
    descricao: "Mostra com animações o modelo prevendo a próxima palavra e como o treinamento ajusta essa previsão. Em inglês, com legendas em português."
referencias:
  - titulo: Como funcionam a IA generativa e os LLMs
    url: https://learn.microsoft.com/pt-br/dotnet/ai/conceptual/how-genai-and-llms-work
    descricao: Explica a geração de texto um token por vez e por que entradas iguais podem dar saídas diferentes.
    tipo: documentacao
  - titulo: Noções básicas sobre tokens
    url: https://learn.microsoft.com/pt-br/dotnet/ai/conceptual/understanding-tokens
    descricao: O que é um token, como o texto é dividido e como isso afeta limite e custo.
    tipo: documentacao
  - titulo: Janelas de contexto
    url: https://platform.claude.com/docs/pt-BR/build-with-claude/context-windows
    descricao: O que entra na janela de contexto e por que mais contexto nem sempre melhora a resposta.
    tipo: documentacao
  - titulo: Introdução a modelos de linguagem grandes
    url: https://developers.google.com/machine-learning/crash-course/llm?hl=pt-br
    descricao: Curso do Google que parte da probabilidade de uma palavra para chegar aos LLMs.
    tipo: curso
exercicios:
  - tipo: quiz
    enunciado: "Você pergunta a um LLM, sem busca na internet nem documentos anexados, quantas férias a sua empresa dá por ano. Ele responde com um número exato e tom seguro. O que é mais provável?"
    opcoes:
      - texto: "Ele consultou o regulamento interno da empresa."
        explicacao: "Sem documento anexado nem conexão com um sistema, o modelo não tem acesso ao regulamento."
      - texto: "Ele produziu uma continuação plausível, sem saber a regra da empresa."
        correta: true
        explicacao: "O modelo completa o texto com o que é comum em perguntas parecidas. O tom seguro não é sinal de que houve consulta."
      - texto: "Ele calculou a resposta a partir das conversas de outros funcionários."
        explicacao: "Gerar uma resposta não é pesquisar conversas de colegas. Se a ferramenta guarda ou reaproveita conversas é outra questão, que se pergunta ao mentor."
  - tipo: quiz
    enunciado: "Depois de uma conversa muito longa, o modelo passou a ignorar uma regra que você deu no começo. Qual é a melhor primeira ação?"
    opcoes:
      - texto: "Abrir uma conversa nova e colar a regra junto com o pedido atual."
        correta: true
        explicacao: "A conversa inteira ocupa a janela de contexto e a regra ficou diluída ou de fora. Recomeçar com o que importa resolve as duas causas."
      - texto: "Repetir a mesma pergunta até a regra voltar a ser seguida."
        explicacao: "Repetir só aumenta o texto acumulado e afasta ainda mais a regra."
      - texto: "Concluir que o modelo foi atualizado e desaprendeu a regra."
        explicacao: "O modelo não aprendeu a regra. Ela só estava no texto da conversa."
  - tipo: quiz
    enunciado: "O que a data de corte de um modelo indica?"
    opcoes:
      - texto: "O dia em que a sua conversa será apagada."
        explicacao: "Isso é política de retenção da ferramenta, sem relação com o treinamento."
      - texto: "O prazo em que o modelo deixa de funcionar."
        explicacao: "Isso seria a data de desativação do modelo. A data de corte fala do conhecimento."
      - texto: "Até quando vão, em geral, os dados usados no treinamento."
        correta: true
        explicacao: "O que aconteceu depois só chega ao modelo se alguém colocar no contexto, por exemplo com uma busca ou um documento."
  - tipo: pratico
    enunciado: |
      Investigue a ferramenta de IA da empresa. Copie a tabela da seção "O que é específico da ferramenta da empresa" e preencha a coluna de resposta, indicando de onde veio cada informação (tela, documento interno ou mentor).

      Está pronto quando nenhuma linha tiver resposta sem fonte. "Perguntei e ainda não sei" é uma resposta válida, com a data da pergunta.
    solucao: |
      Não há gabarito, porque as respostas dependem da empresa. Confira o seu preenchimento assim:

      - Cada resposta tem uma fonte que outra pessoa consegue abrir ou a quem consegue perguntar.
      - Nada foi respondido pela própria IA. Um modelo costuma errar sobre a ferramenta em que está rodando, porque essa informação não estava no treinamento dele.
      - A linha sobre dados está confirmada pelo mentor. Enquanto não estiver, trate a ferramenta como se nenhum dado interno pudesse ser colado.
---

Você cola um erro de SQL na ferramenta de IA da empresa e recebe uma explicação ótima. Na pergunta seguinte, ela cita uma função que não existe, com a mesma segurança. As duas respostas saíram do mesmo mecanismo. Quem entende esse mecanismo sabe quando confiar e quando conferir.

**Um aviso sobre este módulo.** O Oceania é uma plataforma interna e não tem documentação pública. Aqui você aprende conceitos de fontes oficiais, que valem para qualquer ferramenta de IA. O que é próprio do Oceania, como modelos, telas e regras, aparece como investigação: o que observar e o que perguntar ao mentor.

## O modelo prevê o próximo pedaço de texto

LLM é a sigla de *large language model*, ou modelo de linguagem grande. Ele foi treinado com muito texto para uma tarefa: dado o que já está escrito, estimar o que vem a seguir. A resposta sai um pedaço por vez, e cada pedaço novo entra na conta do próximo.

Este programa faz uma versão minúscula da ideia. Salve como `proxima.mjs` e rode com `node proxima.mjs`:

```js
// Texto de "treino": frases inventadas para o exemplo
const texto = `
a solicitação foi aprovada pela área .
a solicitação foi aprovada pela gestora .
a solicitação foi recusada pela área .
a solicitação foi aprovada ontem .
`;

const palavras = texto.trim().split(/\s+/);
const contagem = {};

// Para cada palavra, conta quais vieram logo depois
for (let i = 0; i < palavras.length - 1; i++) {
  const atual = palavras[i];
  const proxima = palavras[i + 1];
  contagem[atual] ??= {};
  contagem[atual][proxima] = (contagem[atual][proxima] ?? 0) + 1;
}

function probabilidades(palavra) {
  const opcoes = contagem[palavra] ?? {};
  const total = Object.values(opcoes).reduce((a, b) => a + b, 0);
  return Object.entries(opcoes)
    .map(([p, n]) => `${p}: ${Math.round((n / total) * 100)}%`)
    .join(", ");
}

console.log("foi ->", probabilidades("foi"));
console.log("pela ->", probabilidades("pela"));
```

A saída é:

```text
foi -> aprovada: 75%, recusada: 25%
pela -> área: 67%, gestora: 33%
```

Depois de "foi", o programa aposta em "aprovada". Ele não sabe se a sua solicitação foi aprovada: só sabe que essa palavra é frequente ali. Um LLM é muito mais sofisticado, porque considera o texto inteiro e não apenas a última palavra. Mesmo assim, o que ele calcula continua sendo o que é provável, e não o que é verdade.

Como há um sorteio entre as opções prováveis, a mesma pergunta pode ter respostas diferentes. Isso é esperado.

## Tokens: a unidade que o modelo lê

O texto é dividido em **tokens**, que podem ser palavras, partes de palavras ou sinais de pontuação. Em inglês, a conta aproximada é de quatro caracteres por token. Em português a divisão muda, e cada modelo tem a sua.

Tokens importam por dois motivos. O limite de tamanho da conversa é medido neles, e o uso por API costuma ser cobrado por eles.

## Contexto: tudo o que o modelo enxerga agora

A **janela de contexto** é a quantidade máxima de tokens que o modelo considera de uma vez. Ela inclui as instruções da ferramenta, as mensagens anteriores, os arquivos anexados e a própria resposta. Funciona como memória de trabalho.

| De onde vem | Exemplo | Limite |
|---|---|---|
| Treinamento | Sintaxe do `LEFT JOIN` | Para na data de corte |
| Contexto | A consulta que você colou | Some ao abrir outra conversa, salvo recurso de memória da ferramenta |

A **data de corte** marca até quando vão, em geral, os dados do treinamento. Uma versão lançada depois dela só entra na resposta se estiver no contexto.

Colocar mais texto nem sempre ajuda. Com muito conteúdo, o modelo pode perder detalhes. Cole o trecho que importa, e não o projeto inteiro.

## Alucinação: texto plausível e errado

**Alucinação** é uma resposta incorreta, ou que contradiz o material fornecido, escrita como se fosse certa. Ela nasce do mesmo mecanismo que gera as respostas boas: quando falta informação, a continuação plausível continua saindo.

O risco é maior em:

- números, datas, citações e links;
- nomes de funções, parâmetros e bibliotecas pouco usadas;
- novidades posteriores à data de corte;
- assuntos internos da empresa, que nunca estiveram no treinamento.

Alguns produtos ligam o modelo a uma busca ou a documentos antes de responder. Isso reduz o problema, mas não o elimina.

## O que é específico da ferramenta da empresa

Observe a tela por alguns minutos e leve ao mentor o que ela não responder:

| Pergunta | Resposta | Fonte |
|---|---|---|
| Quais modelos posso escolher? | | |
| A ferramenta busca na internet ou só usa o que eu colo? | | |
| Ela lê arquivos? Quais tipos e tamanhos? | | |
| O histórico fica salvo? Quem pode ver? | | |
| Que dados posso e não posso colar? | | |
| Existe limite de uso por pessoa? | | |
| A quem aviso se algo der errado? | | |

## Erros comuns

**Usar como buscador.** Aparece quando você pede "o link da documentação" e recebe um endereço que dá erro 404. Peça a explicação ao modelo e procure o link você mesmo.

**Tomar segurança por acerto.** O tom é igual nas respostas certas e nas erradas. O que diferencia as duas é a conferência, assunto da aula 5.

**Perguntar ao modelo sobre ele mesmo.** Perguntas como "qual é a sua versão?" ou "você guarda meus dados?" recebem respostas plausíveis. Consulte a documentação da ferramenta ou o mentor.

## O que levar daqui

- Um LLM estima a continuação provável de um texto. Ele não consulta uma base de verdades.
- O que ele sabe vem do treinamento, até a data de corte, ou do contexto da conversa.
- O contexto é limitado. Cole o que importa e recomece quando a conversa ficar longa.
- Respostas inventadas têm o mesmo tom das corretas.
- O que é próprio da ferramenta da empresa se confirma com o mentor.
