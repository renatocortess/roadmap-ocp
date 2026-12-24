---
titulo: O que é um LLM e o que ele não faz
resumo: Entender que o modelo prevê texto em vez de consultar a verdade, e o que isso muda no uso de tokens, contexto e respostas inventadas.
nivel: basico
tipo: aula
duracaoMin: 50
objetivos:
  - Explicar como um LLM produz uma resposta
  - Diferenciar o que veio do treinamento do que está no contexto da conversa
  - Reconhecer pedidos com alto risco de alucinação
  - Separar o que vale para qualquer LLM do que depende da ferramenta da empresa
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
  - titulo: Janelas de contexto
    url: https://platform.claude.com/docs/pt-BR/build-with-claude/context-windows
    descricao: O que entra na janela de contexto e por que mais contexto nem sempre melhora a resposta.
    tipo: documentacao
  - titulo: Introdução a modelos de linguagem grandes
    url: https://developers.google.com/machine-learning/crash-course/llm?hl=pt-br
    descricao: Curso do Google que parte da probabilidade de uma palavra para chegar aos LLMs.
    tipo: curso
  - titulo: Tiktokenizer
    url: https://tiktokenizer.vercel.app/
    descricao: Página em inglês, sem cadastro, que divide um texto em tokens e mostra a contagem. Compare uma frase em português com a tradução em inglês. A divisão vale para os modelos listados lá. Use só textos inventados.
    tipo: ferramenta
  - titulo: Introdução à IA generativa e aos agentes
    url: https://learn.microsoft.com/pt-br/training/modules/fundamentals-generative-ai/
    descricao: Módulo em português do Microsoft Learn. Leia as unidades sobre LLMs e solicitações e responda à avaliação no fim. O exercício pode ser pulado.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Alguém pergunta a um LLM, sem busca na internet nem documentos anexados, quantos dias de folga extra a empresa dá por ano. Ele responde com um número exato e tom seguro. O que é mais provável?"
    opcoes:
      - texto: "Ele consultou o regulamento interno da empresa."
        explicacao: "Sem documento anexado nem conexão com um sistema, o modelo não tem acesso ao regulamento."
      - texto: "Ele produziu uma continuação plausível, sem conhecer a regra."
        correta: true
        explicacao: "O modelo completa o texto com o que é comum em perguntas parecidas. O tom seguro não é sinal de que houve consulta."
      - texto: "Ele calculou a média das respostas dadas a outros funcionários."
        explicacao: "Gerar uma resposta não é pesquisar conversas de colegas nem fazer média delas."
      - texto: "Ele avisaria se não soubesse, então o número deve estar certo."
        explicacao: "O modelo nem sempre sinaliza a falta de informação. O texto continua saindo do mesmo jeito."
  - tipo: quiz
    enunciado: |
      Um programa conta que palavra veio depois de cada palavra nestas frases:

      ```text
      o pedido foi aprovado hoje
      o pedido foi aprovado ontem
      o pedido foi recusado ontem
      o pedido foi aprovado ontem
      ```

      O que ele sugere depois de "foi", e o que isso diz sobre o próximo pedido?
    opcoes:
      - texto: "\"aprovado\", com 75%. Diz que essa palavra é a mais comum ali, e nada sobre o próximo pedido."
        correta: true
        explicacao: "São 3 de 4 frases. O programa conhece a frequência das palavras, e não a situação de um pedido real."
      - texto: "\"aprovado\", com 75%. Diz que o próximo pedido tem 75% de chance de ser aprovado."
        explicacao: "A conta está certa, e a leitura não. As frases são só texto, e não um histórico de decisões que prevê a próxima."
      - texto: "\"ontem\", com 75%, porque é a palavra que mais aparece no fim das frases."
        explicacao: "\"ontem\" aparece em 3 frases, mas depois de outra palavra. Veja o que vem logo após \"foi\"."
      - texto: "\"recusado\", porque apareceu menos e ainda falta equilibrar."
        explicacao: "O programa não busca equilíbrio. Ele favorece o que foi mais frequente."
  - tipo: quiz
    enunciado: "Depois de uma conversa muito longa, o modelo passou a ignorar uma regra dada no começo. O que tem mais chance de resolver?"
    opcoes:
      - texto: "Repetir a mesma pergunta até a regra voltar a ser seguida."
        explicacao: "Repetir só aumenta o texto acumulado e deixa a regra ainda mais longe."
      - texto: "Esperar algumas horas, para o modelo descansar a memória."
        explicacao: "O tempo não altera o que está no texto da conversa."
      - texto: "Trocar a regra por uma mais severa, mantendo a conversa."
        explicacao: "O tom não ataca a causa. Pense no tanto de texto que o modelo precisa considerar de uma vez."
      - texto: "Começar outra conversa, com a regra junto do pedido atual."
        correta: true
        explicacao: "A conversa inteira ocupa a janela de contexto, e a regra ficou diluída ou de fora. Recomeçar com o que importa resolve as duas causas."
  - tipo: quiz
    enunciado: "Uma biblioteca lançou uma versão nova no mês passado, depois da data de corte do modelo. Como obter ajuda útil sobre ela?"
    opcoes:
      - texto: "Perguntar normalmente, porque o modelo se atualiza a cada conversa."
        explicacao: "Conversar com o modelo não refaz o treinamento dele."
      - texto: "Pedir que ele responda \"com os dados mais recentes\"."
        explicacao: "O pedido não cria informação nova. Ele responderia com o que tem, no mesmo tom."
      - texto: "Colocar na conversa o trecho da documentação da versão nova."
        correta: true
        explicacao: "O que não veio do treinamento precisa chegar pelo contexto."
      - texto: "Escolher uma conversa antiga, em que a versão já tenha sido citada por engano."
        explicacao: "Um texto errado no contexto só aumenta a chance de outra resposta errada."
  - tipo: quiz
    enunciado: "Qual destes pedidos, feito sem nenhum material anexado, tem **maior** risco de alucinação?"
    opcoes:
      - texto: "\"Explique a diferença entre INNER JOIN e LEFT JOIN.\""
        explicacao: "É um assunto muito presente em textos públicos. O risco existe, mas é bem menor."
      - texto: "\"Reescreva este parágrafo que colei em tom mais formal.\""
        explicacao: "O conteúdo está no próprio pedido. O modelo trabalha sobre ele."
      - texto: "\"Cite três estudos, com autores e links, sobre aprovação de compras.\""
        correta: true
        explicacao: "Citações, nomes e links são justamente o que o modelo completa com texto plausível. Cada um precisa ser aberto e conferido."
      - texto: "\"Sugira cinco nomes para um relatório de solicitações.\""
        explicacao: "Não há resposta falsa para uma sugestão de nome. No máximo, ela não agrada."
  - tipo: quiz
    enunciado: "Você quer saber se a ferramenta de IA da empresa guarda o histórico das conversas. Qual fonte serve?"
    opcoes:
      - texto: "O próprio modelo, com a pergunta \"você guarda o que eu escrevo?\"."
        explicacao: "Ele responderia algo plausível. Essa informação não fazia parte do treinamento."
      - texto: "A documentação da ferramenta ou o responsável por ela na empresa."
        correta: true
        explicacao: "Retenção é uma decisão da ferramenta e da empresa. Só quem a administra pode confirmar."
      - texto: "Um artigo sobre como outra ferramenta de IA trata o histórico."
        explicacao: "Cada ferramenta tem a própria regra. O que vale em uma não se transfere para outra."
---

Alguém cola um erro de SQL em uma ferramenta de IA e recebe uma explicação ótima. Na pergunta seguinte, ela cita uma função que não existe, com a mesma segurança. As duas respostas saíram do mesmo mecanismo. Quem entende esse mecanismo sabe quando confiar e quando conferir.

**Um aviso sobre este módulo.** O Oceania é uma plataforma interna, com vários modelos, e não tem documentação pública. As aulas ensinam conceitos de fontes oficiais, que valem para qualquer ferramenta de IA. Os prompts e as respostas que aparecem aqui foram escritos para a aula, como exemplo. O que é próprio do Oceania, como modelos, telas e regras, se confirma com o mentor.

## O modelo prevê o próximo pedaço de texto

**LLM** é a sigla de *large language model*, ou modelo de linguagem grande. Ele foi treinado com muito texto para uma tarefa: dado o que já está escrito, estimar o que vem a seguir. A resposta sai um pedaço por vez, e cada pedaço novo entra na conta do próximo.

Uma versão minúscula da ideia ajuda a enxergar. Imagine um programa que leu só estas quatro frases:

```text
a solicitação foi aprovada pela área
a solicitação foi aprovada pela gestora
a solicitação foi recusada pela área
a solicitação foi aprovada ontem
```

Ele conta o que veio depois de cada palavra:

| Depois de | Palavra seguinte | Quantas vezes | Probabilidade |
|---|---|---|---|
| foi | aprovada | 3 de 4 | 75% |
| foi | recusada | 1 de 4 | 25% |
| pela | área | 2 de 3 | 67% |
| pela | gestora | 1 de 3 | 33% |

Se o texto é "a sua solicitação foi", o programa aposta em "aprovada". Ele não sabe se a sua solicitação foi aprovada. Só sabe que essa palavra é frequente ali.

Um LLM é muito mais sofisticado, porque considera o texto inteiro, e não apenas a última palavra. Mesmo assim, o que ele calcula continua sendo o que é **provável**, e não o que é **verdade**. Nos assuntos muito escritos, as duas coisas costumam coincidir, e a resposta sai certa. Nos outros, não.

Como há um sorteio entre as opções prováveis, a mesma pergunta pode ter respostas diferentes. Isso é esperado, e não um defeito.

## Tokens: a unidade que o modelo lê

O texto é dividido em **tokens**, que podem ser palavras, partes de palavras ou sinais de pontuação. Uma palavra comum pode ser um token só. Uma palavra longa, como "solicitação", pode virar dois ou três. Em inglês, a conta aproximada é de quatro caracteres por token. Em português a divisão muda, e cada modelo tem a sua.

Tokens importam por dois motivos. O limite de tamanho da conversa é medido neles, e o uso por programas costuma ser cobrado por eles.

## Contexto: tudo o que o modelo enxerga agora

A **janela de contexto** é a quantidade máxima de tokens que o modelo considera de uma vez. Ela inclui as instruções da ferramenta, as mensagens anteriores, os arquivos anexados e a própria resposta. Funciona como memória de trabalho.

| De onde vem | Exemplo | Limite |
|---|---|---|
| Treinamento | A sintaxe do `LEFT JOIN` | Para na data de corte |
| Contexto | A consulta colada na conversa | Some ao abrir outra conversa, salvo recurso de memória da ferramenta |

A **data de corte** marca até quando vão, em geral, os dados do treinamento. Uma versão lançada depois dela só entra na resposta se estiver no contexto.

Duas consequências práticas:

- O modelo não "aprende" com a sua correção para sempre. Ela vale enquanto estiver no texto da conversa.
- Colocar mais texto nem sempre ajuda. Com muito conteúdo, o modelo pode perder detalhes. O trecho que importa funciona melhor que o projeto inteiro.

## Alucinação: texto plausível e errado

**Alucinação** é uma resposta incorreta, ou que contradiz o material fornecido, escrita como se fosse certa. Compare duas respostas de exemplo para a mesma pessoa:

```text
Pergunta 1: O que o COUNT(*) conta no SQL Server?
Resposta:   Ele conta as linhas do resultado, inclusive as que têm valores nulos.

Pergunta 2: Qual função do SQL Server conta só valores nulos?
Resposta:   Use a função COUNT_NULL(coluna), que devolve a quantidade de nulos.
```

A primeira está certa. A segunda é inventada: `COUNT_NULL` não existe. O nome segue o padrão das funções de verdade, e é por isso que convence. Nada no tom separa as duas.

Ela nasce do mesmo mecanismo que gera as respostas boas. Quando falta informação, a continuação plausível continua saindo. O risco é maior em:

- números, datas, citações e links;
- nomes de funções, parâmetros e bibliotecas pouco usadas;
- novidades posteriores à data de corte;
- assuntos internos da empresa, que nunca estiveram no treinamento.

Alguns produtos ligam o modelo a uma busca ou a documentos antes de responder. Isso reduz o problema, mas não o elimina.

## O que vale para todos e o que é de cada ferramenta

O modelo é uma parte da história. A ferramenta em volta dele define outras coisas, e elas mudam de uma para outra:

| Vale para qualquer LLM | Depende da ferramenta e da empresa |
|---|---|
| Prevê texto, não consulta verdades | Quais modelos estão disponíveis |
| Tem data de corte e janela de contexto | Se busca na internet ou lê arquivos |
| Pode alucinar | Se o histórico fica salvo e quem vê |
| Pode responder diferente à mesma pergunta | Que dados podem ser colados |

As perguntas da coluna da direita não se respondem por dedução, nem perguntando ao próprio modelo. A fonte é a documentação da ferramenta ou o mentor.

## Confusões comuns

**Usar como buscador.** O pedido "me dê o link da documentação" pode trazer um endereço que não existe. O modelo escreve links do mesmo jeito que escreve frases.

**Tomar segurança por acerto.** O tom é igual nas respostas certas e nas erradas. O que diferencia as duas é a conferência.

**Perguntar ao modelo sobre ele mesmo.** "Qual é a sua versão?" e "você guarda meus dados?" recebem respostas plausíveis, e não consultas a um cadastro.

**Achar que respostas diferentes provam defeito.** A variação faz parte da geração. Ela até ajuda: respostas que se contradizem são um sinal de incerteza.

## O que levar daqui

- Um LLM estima a continuação provável de um texto. Ele não consulta uma base de verdades.
- O que ele sabe vem do treinamento, até a data de corte, ou do contexto da conversa.
- O contexto é limitado. O que importa precisa estar nele, sem excesso.
- Respostas inventadas têm o mesmo tom das corretas.
- O que é próprio da ferramenta da empresa se confirma com quem cuida dela.
