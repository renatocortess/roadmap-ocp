---
titulo: Escolher o modelo certo para a tarefa
resumo: Decidir entre um modelo rápido e um mais capaz e comparar os dois com um teste pequeno e justo.
nivel: intermediario
tipo: aula
duracaoMin: 80
objetivos:
  - Escolher entre um modelo rápido e um mais capaz a partir da tarefa
  - Montar um teste com casos, respostas esperadas e critérios definidos antes
  - Comparar dois modelos mantendo o mesmo prompt e as mesmas condições
  - Registrar a escolha com o motivo e a data da próxima revisão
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
    descricao: "Apresenta um processo de seis passos para escolher um modelo. Em inglês, com legendas. Compare os passos com o teste desta aula."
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
    enunciado: "Você precisa corrigir a ortografia de 40 títulos curtos de solicitações. Por onde começar?"
    opcoes:
      - texto: "Pelo modelo mais capaz, porque ele nunca erra português."
        explicacao: "Nenhum modelo é infalível, e aqui você pagaria mais tempo e custo por uma tarefa simples."
      - texto: "Pelo modelo rápido, conferindo uma amostra do resultado."
        correta: true
        explicacao: "A tarefa é simples, repetitiva e fácil de conferir. Só vale subir de modelo se a amostra mostrar erros."
      - texto: "Por um modelo de raciocínio, para ele pensar em cada título."
        explicacao: "O raciocínio ajuda em problemas de várias etapas. Em ortografia, ele só deixa a resposta mais lenta."
      - texto: "Por dois modelos ao mesmo tempo, juntando as respostas."
        explicacao: "Isso dobra o trabalho sem indício de que um só não resolve."
  - tipo: quiz
    enunciado: "Em uma comparação, o modelo A recebeu o prompt original e o modelo B recebeu uma versão melhorada depois da primeira resposta. O modelo B ganhou. O que dá para concluir?"
    opcoes:
      - texto: "O modelo B é melhor para essa tarefa."
        explicacao: "Pode ser, mas o teste não mostra. O prompt também mudou."
      - texto: "O modelo A deve ser descartado para tarefas parecidas."
        explicacao: "Um teste com condições diferentes não sustenta essa decisão."
      - texto: "Nada sobre os modelos, porque duas coisas mudaram ao mesmo tempo."
        correta: true
        explicacao: "A melhora pode ter vindo do prompt. Repita com o mesmo texto nos dois."
  - tipo: pratico
    enunciado: |
      Escolha uma tarefa que você já faz com IA e compare dois modelos disponíveis para você.

      Use pelo menos 4 casos, sendo 1 difícil, escreva a resposta esperada **antes** de rodar e avalie com a tabela da aula. Use apenas dados inventados ou o AdventureWorks.

      Está pronto quando você tiver a tabela preenchida e uma frase de decisão com o motivo.
    solucao: |
      Exemplo de registro, com resultados inventados para mostrar o formato:

      | Caso | Esperado | Modelo A | Modelo B |
      |---|---|---|---|
      | Erro de `GROUP BY` | Apontar a coluna que falta | certo | certo |
      | `LEFT JOIN` anulado pelo `WHERE` | Explicar que o nulo é descartado | parcial | certo |
      | Total dobrado por JOIN | Explicar um para muitos | certo | certo |
      | Consulta sem erro | Dizer que está correta | inventou um erro | certo |

      Decisão: "Uso o A para erros de sintaxe, pela velocidade, e o B quando o resultado está errado sem mensagem de erro. Rever em três meses ou quando a lista de modelos mudar."

      O caso sem erro é o mais revelador: ele mostra se o modelo concorda com a sua suspeita só porque você perguntou. Se os dois empataram em tudo, seus casos estavam fáceis demais, ou a tarefa não precisa do modelo mais caro. As duas conclusões são úteis.
---

A ferramenta mostra uma lista de modelos e você escolhe sempre o mesmo, por hábito. Em tarefas simples, talvez espere mais do que precisa. Nas difíceis, talvez aceite uma resposta fraca que outro modelo acertaria.

Esta aula não traz ranking nem nomes de modelos, porque eles mudam em poucos meses. O que dura é a forma de escolher.

## Dois perfis de modelo

A maioria das plataformas oferece variações entre dois extremos:

| | Modelo rápido | Modelo mais capaz |
|---|---|---|
| Resposta | Em pouco tempo | Pode demorar mais |
| Custo por uso | Menor | Maior |
| Bom para | Resumir, reescrever, classificar, tirar dúvida pontual | Problemas de várias etapas, código, análise com muitas regras |
| Sinal de que não serve | Pula condições, responde na superfície | Você espera por algo que o rápido já fazia |

Alguns modelos são chamados **de raciocínio**. Antes da resposta, eles geram uma etapa intermediária para trabalhar o problema. Costumam ir bem em código e matemática. Em troca, demoram mais, e essa etapa também consome tokens, que contam no limite e na cobrança por API.

## Comece pela tarefa

Responda a três perguntas, nesta ordem:

1. **Quantos passos a resposta exige?** Traduzir um parágrafo é um passo. Descobrir por que um total dobrou exige entender tabelas, relação e agregação.
2. **Quanto custa um erro?** Um resumo para uso próprio tolera falhas. Uma consulta que vira indicador para a diretoria, não.
3. **É fácil conferir?** Se você verifica em segundos, o modelo rápido é uma boa aposta.

Poucos passos, erro barato e conferência fácil: comece pelo rápido e suba se ele falhar. No caso contrário, comece pelo mais capaz e depois veja se um modelo mais leve dá conta.

Nenhuma escolha dispensa a conferência. Um modelo mais capaz também erra, e um erro bem escrito é mais difícil de notar.

## Um teste pequeno e justo

Avaliações publicadas usam tarefas dos outros. Para saber o que funciona na sua, faça um teste em quatro etapas.

**1. Separe de 4 a 6 casos reais do seu trabalho**, com dados inventados. Inclua um difícil e um em que a resposta certa é "não há problema".

**2. Escreva a resposta esperada antes de rodar.** Se deixar para depois, você tende a aceitar a primeira resposta bem escrita.

**3. Use as mesmas condições.** Mesmo prompt, uma conversa nova para cada caso e nenhuma ajuda extra a um dos lados.

**4. Avalie por critérios fixos.** Estes três bastam para começar: está correto? Seguiu o formato? Deu para usar sem corrigir?

Um caso pronto para o seu teste:

```text
Contexto: SQL Server, banco AdventureWorks.
Esperado: listar todos os produtos e, quando houver, a subcategoria.
Obtido: os produtos sem subcategoria não aparecem.
Explique a causa em até 4 linhas e mostre a consulta corrigida.

SELECT p.Name AS Produto, s.Name AS Subcategoria
FROM Production.Product AS p
LEFT JOIN Production.ProductSubcategory AS s
    ON s.ProductSubcategoryID = p.ProductSubcategoryID
WHERE s.Name <> N'Helmets';
```

A resposta esperada, escrita antes: "nos produtos sem subcategoria, `s.Name` é nulo. A comparação com nulo não é verdadeira, e o `WHERE` descarta essas linhas. Leve a condição para o `ON` ou aceite nulo no filtro."

As duas correções não são iguais. No `ON`, os capacetes continuam na lista, sem subcategoria. Com `OR s.Name IS NULL` no `WHERE`, eles saem. Um modelo que aponta essa diferença mostrou mais que um que só entrega código. Este é o tipo de detalhe que o seu critério deve captar.

## Uma resposta só é pouco

O mesmo modelo pode acertar agora e errar daqui a cinco minutos, porque a geração tem variação. Nos casos decisivos, rode três vezes, cada uma em conversa nova. Três acertos dizem mais que um. Respostas que se contradizem são sinal de incerteza.

## Registre e revise

Anote a decisão em uma linha: tarefa, modelo, motivo e data. Quando a lista da ferramenta mudar, você repete os mesmos casos em meia hora, em vez de recomeçar por impressão.

Na ferramenta da empresa, confirme com o mentor quais modelos estão liberados, se algum tem limite de uso e se a regra de dados muda conforme o modelo.

## Erros comuns

**Escolher pelo texto mais bonito.** Aparece quando você prefere a resposta mais longa e educada. Volte à resposta esperada e compare o conteúdo.

**Ajudar um dos lados.** Se você explicou melhor para o segundo modelo, o teste mediu o prompt. Refaça com textos idênticos.

**Testar com um caso só.** Um acerto pode ser sorte. Com quatro casos variados, o padrão começa a aparecer.

**Trocar de modelo quando o problema é o prompt.** Se os dois erram do mesmo jeito, falta informação no pedido.

## O que levar daqui

- A tarefa decide: número de passos, custo do erro e facilidade de conferir.
- Comece pelo mais leve quando errar é barato, e pelo mais capaz quando errar é caro.
- Teste com os seus casos, com a resposta esperada escrita antes.
- Mude só o modelo. O prompt e as condições ficam iguais.
- Registre o motivo e a data, porque a lista de modelos muda.
