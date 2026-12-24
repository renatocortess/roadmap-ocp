---
titulo: Escolher o modelo certo para a tarefa
resumo: Decidir entre um modelo rápido e um mais capaz e interpretar uma comparação entre dois modelos sem se enganar.
nivel: intermediario
tipo: aula
duracaoMin: 60
objetivos:
  - Escolher entre um modelo rápido e um mais capaz a partir da tarefa
  - Reconhecer o que torna uma comparação entre modelos justa ou injusta
  - Interpretar uma tabela de resultados e tirar dela uma decisão
  - Diferenciar um problema do modelo de um problema do prompt
videos:
  - youtubeId: "g5m8mFnwpjw"
    titulo: "Como escolher o Modelo de IA certo para cada tarefa?"
    canal: "Prof. Tiago Segato"
    idioma: pt
    duracaoSeg: 1129
    descricao: "Discute como combinar modelo e tarefa. É de outubro de 2025, então preste atenção no raciocínio e desconsidere os nomes de modelos citados."
  - youtubeId: "pePAAGfh-IU"
    titulo: "How to Pick the Right AI Foundation Model"
    canal: "IBM Technology"
    idioma: en
    duracaoSeg: 474
    descricao: "Apresenta um processo de seis passos para escolher um modelo. Em inglês, com legendas. Compare os passos com o teste descrito nesta aula."
referencias:
  - titulo: Como escolher um modelo
    url: https://platform.claude.com/docs/pt-BR/about-claude/models/choosing-a-model
    descricao: Critérios de capacidade, velocidade e custo, e a recomendação de testar com os seus próprios casos.
    tipo: documentacao
  - titulo: Escolher um modelo de IA (Azure Architecture Center)
    url: https://learn.microsoft.com/pt-br/azure/architecture/ai-ml/guide/choose-ai-model
    descricao: Lista critérios de seleção, começando pela adequação à tarefa.
    tipo: documentacao
  - titulo: Modelos de raciocínio
    url: https://learn.microsoft.com/pt-br/azure/foundry/openai/how-to/reasoning
    descricao: O que muda nos modelos que raciocinam antes de responder, incluindo tempo e tokens.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "É preciso corrigir a ortografia de 40 títulos curtos de solicitações. Por onde começar?"
    opcoes:
      - texto: "Pelo modelo mais capaz, porque ele não erra português."
        explicacao: "Nenhum modelo é infalível, e aqui se pagaria mais tempo e custo por uma tarefa simples."
      - texto: "Pelo modelo rápido, conferindo uma amostra do resultado."
        correta: true
        explicacao: "A tarefa é simples, repetitiva e fácil de conferir. Só vale subir de modelo se a amostra mostrar erros."
      - texto: "Por um modelo de raciocínio, para ele pensar em cada título."
        explicacao: "O raciocínio ajuda em problemas de várias etapas. Em ortografia, ele só deixa a resposta mais lenta."
      - texto: "Por dois modelos ao mesmo tempo, juntando as respostas."
        explicacao: "Isso dobra o trabalho sem indício de que um só não resolve."
  - tipo: quiz
    enunciado: "Um indicador que vai para a diretoria veio dobrado, e a consulta tem quatro tabelas. Qual combinação de fatores aponta para o modelo mais capaz?"
    opcoes:
      - texto: "A resposta precisa ser curta, e o prazo é apertado."
        explicacao: "Tamanho e pressa não dizem se a tarefa é difícil. Pense nos passos e no custo de um erro."
      - texto: "O texto da consulta é longo, e o assunto é técnico."
        explicacao: "Um texto longo pode ser simples, e um curto pode ser difícil. O critério da aula é outro."
      - texto: "O raciocínio tem vários passos, e um erro sai caro."
        correta: true
        explicacao: "É preciso entender tabelas, relação e agregação, e o número errado chega a quem decide. São dois dos três critérios."
      - texto: "O modelo rápido já errou uma tarefa diferente na semana passada."
        explicacao: "Um erro isolado, em outra tarefa, diz pouco sobre esta."
  - tipo: quiz
    enunciado: "Em uma comparação, o modelo A recebeu o prompt original, e o modelo B recebeu uma versão melhorada depois da primeira resposta. O modelo B ganhou. O que dá para concluir?"
    opcoes:
      - texto: "O modelo B é melhor para essa tarefa."
        explicacao: "Pode ser, mas o teste não mostra. O prompt também mudou."
      - texto: "O modelo A deve ser descartado para tarefas parecidas."
        explicacao: "Um teste com condições diferentes não sustenta essa decisão."
      - texto: "O prompt melhorado é que fez a diferença, e os modelos são equivalentes."
        explicacao: "Também é uma aposta. Faltou rodar o mesmo prompt nos dois para saber."
      - texto: "Nada sobre os modelos, porque duas coisas mudaram ao mesmo tempo."
        correta: true
        explicacao: "A melhora pode ter vindo do modelo, do prompt ou dos dois. O teste não separa as causas."
  - tipo: quiz
    enunciado: |
      Resultado de um teste, com os mesmos prompts:

      | Caso | Modelo A (rápido) | Modelo B (mais capaz) |
      |---|---|---|
      | Erro de sintaxe em SQL | certo | certo |
      | `GROUP BY` incompleto | certo | certo |
      | Total dobrado por JOIN | errado | certo |
      | Filtro que anula o LEFT JOIN | errado | certo |

      Qual decisão os dados sustentam melhor?
    opcoes:
      - texto: "Usar o A para erros de sintaxe e o B quando o resultado está errado sem mensagem de erro."
        correta: true
        explicacao: "Os dois empatam nos casos simples, em que a velocidade conta a favor do A. O B se destaca nos que pedem análise do resultado."
      - texto: "Usar o B para tudo, porque acertou os quatro casos."
        explicacao: "Funciona, mas ignora metade da tabela: em dois casos o A deu o mesmo resultado com menos espera."
      - texto: "Usar o A para tudo, porque acertou metade e é mais rápido."
        explicacao: "A outra metade são justamente os erros difíceis de perceber sem ajuda."
      - texto: "Não decidir nada, porque só um teste com centenas de casos permite escolher."
        explicacao: "O teste é pequeno, mas mostra um padrão claro. Dá para decidir e rever depois."
  - tipo: quiz
    enunciado: "Dois modelos diferentes cometem o mesmo erro: supõem que a coluna `Area` nunca é nula. Qual é a hipótese mais útil?"
    opcoes:
      - texto: "Os dois modelos são fracos em SQL, e é melhor procurar um terceiro."
        explicacao: "Um terceiro, com o mesmo pedido, tende a supor a mesma coisa."
      - texto: "O prompt não informou que a coluna aceita nulo."
        correta: true
        explicacao: "Quando modelos diferentes erram igual, o mais provável é que falte informação no pedido."
      - texto: "Os dois acertaram, porque a concordância confirma a resposta."
        explicacao: "Concordar não é estar certo. Os dois podem ter feito a mesma suposição."
  - tipo: quiz
    enunciado: "Por que incluir no teste uma consulta **sem nenhum erro**, pedindo para apontar o problema?"
    opcoes:
      - texto: "Para dar um caso fácil e melhorar a nota geral dos dois modelos."
        explicacao: "Esse caso costuma ser mais difícil do que parece. Pense no que a pergunta sugere ao modelo."
      - texto: "Para medir a velocidade de cada modelo em uma situação neutra."
        explicacao: "A velocidade pode ser medida em qualquer caso. Aqui interessa o conteúdo da resposta."
      - texto: "Para ver se o modelo diz que está tudo certo ou inventa um defeito para concordar."
        correta: true
        explicacao: "A pergunta já supõe um problema. Um modelo que inventa um para agradar também vai concordar com as suas suspeitas erradas."
---

A ferramenta mostra uma lista de modelos, e a pessoa escolhe sempre o mesmo, por hábito. Em tarefas simples, talvez espere mais do que precisa. Nas difíceis, talvez aceite uma resposta fraca que outro modelo acertaria.

Esta aula não traz ranking nem nomes de modelos, porque eles mudam em poucos meses. O que dura é a forma de escolher.

## Dois perfis de modelo

A maioria das plataformas oferece variações entre dois extremos:

| | Modelo rápido | Modelo mais capaz |
|---|---|---|
| Resposta | Em pouco tempo | Pode demorar mais |
| Custo por uso | Menor | Maior |
| Bom para | Resumir, reescrever, classificar, tirar dúvida pontual | Problemas de várias etapas, código, análise com muitas regras |
| Sinal de que não serve | Pula condições, responde na superfície | Demora em algo que o rápido já fazia |

Alguns modelos são chamados **de raciocínio**. Antes da resposta, eles geram uma etapa intermediária para trabalhar o problema. Costumam ir bem em código e matemática. Em troca, demoram mais, e essa etapa também consome tokens.

## Comece pela tarefa

Três perguntas orientam a escolha:

1. **Quantos passos a resposta exige?** Traduzir um parágrafo é um passo. Descobrir por que um total dobrou exige entender tabelas, relação e agregação.
2. **Quanto custa um erro?** Um resumo para uso próprio tolera falhas. Uma consulta que vira indicador para a diretoria, não.
3. **É fácil conferir?** Se dá para verificar em segundos, o modelo rápido é uma boa aposta.

| Tarefa | Passos | Custo do erro | Conferir | Começar por |
|---|---|---|---|---|
| Corrigir a ortografia de títulos | Um | Baixo | Fácil | Rápido |
| Resumir uma reunião para uso próprio | Um | Baixo | Fácil | Rápido |
| Explicar uma mensagem de erro de sintaxe | Poucos | Baixo | Fácil | Rápido |
| Achar por que um indicador dobrou | Vários | Alto | Difícil | Mais capaz |
| Revisar regras de acesso de um sistema | Vários | Alto | Difícil | Mais capaz |

Nenhuma escolha dispensa a conferência. Um modelo mais capaz também erra, e um erro bem escrito é mais difícil de notar.

## Duas respostas lado a lado

Veja o mesmo pedido respondido por dois modelos. As respostas foram escritas para a aula.

```text
Contexto: SQL Server, banco AdventureWorks.
Esperado: listar todos os produtos e, quando houver, a subcategoria.
Obtido: os produtos sem subcategoria não aparecem.
Explique a causa em até 4 linhas e sugira a correção.

SELECT p.Name AS Produto, s.Name AS Subcategoria
FROM Production.Product AS p
LEFT JOIN Production.ProductSubcategory AS s
    ON s.ProductSubcategoryID = p.ProductSubcategoryID
WHERE s.Name <> N'Helmets';
```

**Resposta do modelo A**

```text
O LEFT JOIN está correto, mas alguns produtos podem não ter subcategoria
cadastrada. Verifique se os dados estão completos. Você também pode usar
RIGHT JOIN para garantir que todos os registros apareçam.
```

**Resposta do modelo B**

```text
Nos produtos sem subcategoria, s.Name é nulo. A comparação com nulo não é
verdadeira, então o WHERE descarta essas linhas.
Correção 1: levar a condição para o ON. Os capacetes ficam na lista, sem subcategoria.
Correção 2: usar WHERE s.Name <> N'Helmets' OR s.Name IS NULL. Os capacetes saem.
```

As duas são educadas e bem escritas. A diferença está no conteúdo:

| Critério | A | B |
|---|---|---|
| Achou a causa? | Não. Culpou os dados | Sim: o nulo no `WHERE` |
| A correção funciona? | Não. O `WHERE` continuaria descartando os nulos | Sim, as duas |
| Seguiu o formato? | Sim | Sim |
| Acrescentou algo útil? | Não | Mostrou que as correções dão resultados diferentes |

Quem só procurasse a resposta mais "bonita" talvez empatasse as duas. Com critérios definidos antes, a diferença aparece.

## O que torna uma comparação justa

Avaliações publicadas usam tarefas dos outros. Para saber o que funciona em uma tarefa específica, o teste pequeno e bem-feito tem quatro características:

1. **Casos variados**, de 4 a 6, com dados inventados. Um deles é difícil, e em outro a resposta certa é "não há problema".
2. **Resposta esperada escrita antes.** Depois de ler um texto convincente, é fácil decidir que era aquilo mesmo que se esperava.
3. **As mesmas condições.** Mesmo prompt, uma conversa nova por caso e nenhuma ajuda extra a um dos lados.
4. **Critérios fixos.** Está correto? Seguiu o formato? Deu para usar sem corrigir?

O caso sem problema merece atenção. A pergunta "qual é o erro desta consulta?" já supõe que existe um. Um modelo que inventa um defeito para concordar também vai concordar com uma suspeita errada.

## Uma resposta só é pouco

O mesmo modelo pode acertar agora e errar daqui a cinco minutos, porque a geração tem variação. Nos casos decisivos, três rodadas em conversas novas dizem mais que uma:

| Rodadas | Leitura |
|---|---|
| certo, certo, certo | O acerto é consistente |
| certo, errado, certo | O modelo está no limite dele nesse caso |
| três respostas que se contradizem | Incerteza. Não use sem conferir |

## Registrar e revisar

Uma decisão registrada cabe em uma linha: tarefa, modelo, motivo e data. "Erros de sintaxe: modelo A, porque empatou com o B e responde mais rápido. Dezembro de 2026." Quando a lista de modelos mudar, os mesmos casos podem ser repetidos, em vez de se recomeçar por impressão.

Na ferramenta da empresa, quais modelos estão liberados e se a regra de dados muda conforme o modelo são perguntas para o mentor.

## Confusões comuns

**Escolher pelo texto mais bonito.** Respostas longas e educadas passam confiança. A comparação que vale é com a resposta esperada.

**Ajudar um dos lados.** Se o segundo modelo recebeu uma explicação melhor, o teste mediu o prompt.

**Trocar de modelo quando o problema é o prompt.** Se dois modelos erram do mesmo jeito, provavelmente falta informação no pedido.

**Usar o mais capaz para tudo.** Parece prudente, mas em tarefa simples só acrescenta espera e custo.

## O que levar daqui

- A tarefa decide: número de passos, custo do erro e facilidade de conferir.
- Comece pelo mais leve quando errar é barato, e pelo mais capaz quando errar é caro.
- Uma comparação justa muda só o modelo e define a resposta esperada antes.
- Um caso sem erro mostra se o modelo concorda por concordar.
- Erro igual em modelos diferentes aponta para o prompt.
