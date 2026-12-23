---
titulo: Usar IA para estudar sem terceirizar o raciocínio
resumo: Pedir explicações de DAX, JOIN e erros passo a passo e confirmar que você aprendeu, e não só copiou.
nivel: intermediario
tipo: aula
duracaoMin: 80
objetivos:
  - Pedir uma explicação passo a passo de uma consulta, de uma medida ou de um erro
  - Configurar uma conversa para dar pistas em vez da resposta pronta
  - Prever o resultado de um código antes de rodar e comparar com o obtido
  - Verificar o próprio aprendizado refazendo a solução sem ajuda
videos:
  - youtubeId: "4ljgdjj2izQ"
    titulo: "Como eu estudo programação usando IA (e o que eu nunca peço pra ela fazer)"
    canal: "Arthur Duarte"
    idioma: pt
    duracaoSeg: 874
    descricao: "Mostra na prática um jeito de estudar com IA e as regras que o autor não quebra quando quer aprender. Compare com o roteiro desta aula."
  - youtubeId: "74w3QglA86E"
    titulo: "Como usar a IA para estudar programação"
    canal: "Área Tech Brasil"
    idioma: pt
    duracaoSeg: 797
    descricao: "Explica por que pedir código pronto atrapalha o aprendizado e propõe um passo a passo para quem está começando."
referencias:
  - titulo: Configurar o Copilot para aprender a programar
    url: https://docs.github.com/pt/get-started/learning-to-code/setting-up-copilot-for-learning-to-code
    descricao: Guia do GitHub para fazer a IA agir como tutora. A instrução de exemplo serve em outras ferramentas.
    tipo: documentacao
  - titulo: Função CALCULATE (DAX)
    url: https://learn.microsoft.com/pt-br/dax/calculate-function-dax
    descricao: Como o CALCULATE muda o contexto de filtro. Use para conferir a explicação do exemplo.
    tipo: documentacao
  - titulo: Função KEEPFILTERS (DAX)
    url: https://learn.microsoft.com/pt-br/dax/keepfilters-function-dax
    descricao: Como manter os filtros existentes em vez de substituir. Aparece no exercício.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Você está aprendendo JOIN e travou em um exercício. Qual pedido ajuda mais a aprender?"
    opcoes:
      - texto: "\"Resolva o exercício e explique cada linha da solução.\""
        explicacao: "A explicação é útil, mas você deixou de tentar. Ler uma solução parece mais fácil do que chegar nela."
      - texto: "\"Esta é a minha tentativa. Aponte onde meu raciocínio falha, sem escrever a consulta.\""
        correta: true
        explicacao: "Você já pensou, e a ajuda vai direto na lacuna. A parte de escrever continua sua."
      - texto: "\"Faça um resumo completo sobre JOIN.\""
        explicacao: "Um resumo geral não encontra a sua dúvida. A lacuna aparece na tentativa."
  - tipo: quiz
    enunciado: "Qual é o melhor sinal de que você aprendeu com a ajuda da IA?"
    opcoes:
      - texto: "A explicação pareceu clara quando você leu."
        explicacao: "Clareza ao ler engana. Você reconhece a ideia, mas pode não conseguir usá-la."
      - texto: "O código funcionou na primeira execução."
        explicacao: "Isso diz algo sobre o código, e não sobre quem o copiou."
      - texto: "Você salvou a conversa para consultar depois."
        explicacao: "Guardar é útil, mas não mostra o que ficou com você."
      - texto: "Você resolve um caso parecido no dia seguinte, sem consultar."
        correta: true
        explicacao: "Resolver de novo, com outros dados e sem ajuda, prova que o raciocínio é seu."
  - tipo: pratico
    enunciado: |
      Use a tabela `Solicitacoes` da aula (5 linhas) e a medida:

      ```dax
      Abertas Mantendo Filtro =
      CALCULATE (
          COUNTROWS ( Solicitacoes ),
          KEEPFILTERS ( Solicitacoes[Status] = "Aberta" )
      )
      ```

      1. Escreva o que você espera ver em uma matriz com `Status` nas linhas.
      2. Peça a explicação à IA, em passos, sem contar a sua previsão.
      3. Confira na documentação de `KEEPFILTERS` e, se tiver o Power BI Desktop, na matriz.

      Está pronto quando você conseguir explicar, em três frases suas, a diferença entre as duas medidas.
    solucao: |
      | Status | Abertas | Abertas Mantendo Filtro |
      |---|---|---|
      | Aberta | 2 | 2 |
      | Em análise | 2 | (vazio) |
      | Aprovada | 2 | (vazio) |
      | Recusada | 2 | (vazio) |
      | Total | 2 | 2 |

      Uma explicação em três frases: "Sem `KEEPFILTERS`, o filtro da medida substitui o da linha, e por isso o 2 se repete. Com `KEEPFILTERS`, valem os dois filtros ao mesmo tempo. Na linha Aprovada, nenhuma solicitação é Aprovada e Aberta, então o resultado é vazio."

      Uma linha em que tudo é vazio pode sumir da matriz se a primeira medida não estiver ao lado. Se você previu zero em vez de vazio, o raciocínio está certo: `COUNTROWS` devolve vazio quando não há linhas.
---

Você resolveu cinco exercícios com IA à tarde. No dia seguinte, abre uma tela em branco e não sabe por onde começar. O código era bom, mas quem fez o esforço de pensar foi o modelo. Este roteiro mantém esse esforço com você e usa a IA no que ela faz bem: explicar de novo, de outro jeito, quantas vezes for preciso.

## Tente primeiro, pergunte depois

Siga esta ordem sempre que o objetivo for aprender:

1. **Tente** por 15 minutos e escreva o que você já sabe.
2. **Preveja** o resultado antes de rodar.
3. **Rode** e compare com a previsão.
4. **Pergunte** sobre a diferença entre os dois.
5. **Refaça** sem olhar, de preferência no dia seguinte.

O passo 2 é o mais ignorado e o que mais ensina. Quando a previsão falha, você sabe exatamente o que não entendeu.

Para uma entrega urgente, o caminho pode ser outro. Decida antes qual é o caso: aprender ou entregar.

## Peça que a IA atue como tutora

Por padrão, a ferramenta tende a entregar a solução. Mude isso no começo da conversa:

```text
Estou aprendendo e quero chegar à resposta sozinho. Aja como tutor:
- Não escreva a solução, mesmo que eu peça.
- Faça uma pergunta ou dê uma pista por vez e espere minha resposta.
- Quando eu errar, mostre um caso em que meu raciocínio falha.
- Indique o nome do conceito, para eu procurar na documentação oficial.

Assunto: LEFT JOIN no SQL Server.
Minha dúvida: não entendo por que meu filtro remove linhas que eu queria manter.
```

A documentação do GitHub Copilot sugere a mesma ideia: uma instrução para ensinar conceitos sem dar a solução. Se a IA escapar e entregar a resposta, lembre a regra ou recomece a conversa.

## Entender uma medida DAX passo a passo

Considere uma tabela `Solicitacoes` com cinco linhas inventadas: duas com status Aberta, uma Em análise, uma Aprovada e uma Recusada. A medida é:

```dax
Abertas =
CALCULATE (
    COUNTROWS ( Solicitacoes ),
    Solicitacoes[Status] = "Aberta"
)
```

Você coloca `Status` nas linhas de uma matriz e a medida nos valores. **Preveja antes de continuar**: o que aparece na linha "Aprovada"?

Muita gente responde "vazio" ou "zero". O resultado é 2 em todas as linhas. Agora existe uma pergunta boa para fazer:

```text
Tabela Solicitacoes com 5 linhas: 2 "Aberta", 1 "Em análise", 1 "Aprovada", 1 "Recusada".

Medida:
Abertas = CALCULATE ( COUNTROWS ( Solicitacoes ), Solicitacoes[Status] = "Aberta" )

Em uma matriz com Status nas linhas, eu esperava vazio na linha "Aprovada" e obtive 2.
Explique em passos numerados o que acontece só nessa linha:
qual filtro existe antes do CALCULATE, o que o CALCULATE faz com ele e o que é contado.
```

Uma explicação correta passa por três pontos:

1. A linha da matriz cria o filtro `Status = "Aprovada"`.
2. O argumento do `CALCULATE` filtra a mesma coluna, então ele **substitui** o filtro da linha.
3. O `COUNTROWS` conta com `Status = "Aberta"`, e o resultado é 2.

Confira na página de `CALCULATE`, seção de observações: quando a coluna já está no contexto de filtro, o filtro existente é substituído pelo novo. A frase está lá, então você pode confiar nessa explicação.

Pedir a análise de **uma linha específica** fez diferença. "Explique o CALCULATE" traria um texto geral, que você leria sem descobrir onde a sua previsão falhou.

## O mesmo caminho com JOIN e com erros

Para um `JOIN`, leve duas tabelas pequenas, com três linhas cada, e peça o resultado intermediário, antes do `WHERE`. Depois rode e compare.

Para uma mensagem de erro, peça nesta ordem:

```text
Mensagem de erro completa: (cole aqui, sem dados reais)
1. O que cada parte da mensagem quer dizer?
2. Quais são as três causas mais comuns?
3. Que teste rápido separa uma causa da outra?
Não corrija o código ainda.
```

A terceira pergunta é a que vale. Você sai com um roteiro para o próximo erro, e não só com o conserto deste.

## Verifique se ficou

- **Explique com suas palavras** e peça à IA que aponte o que está errado ou incompleto.
- **Peça um exercício parecido**, sem a solução, e resolva.
- **Mude uma condição** e preveja o novo resultado.
- **Anote** em um caderno de estudo: o que você achava, o que era e o link da documentação.

## Erros comuns

**Ler e achar que aprendeu.** O sintoma é travar diante da tela vazia. A cura é refazer sem consulta.

**Pedir a resposta cedo demais.** Se você não consegue dizer o que já tentou, ainda não é hora de pedir a solução.

**Aprender um erro.** O modelo também erra explicando, e quem está começando não percebe. Confirme na documentação o conceito central de cada conversa.

**Substituir as pessoas.** A IA não conhece as decisões do projeto. Se a dúvida é "por que fizemos assim?", pergunte ao mentor.

## O que levar daqui

- Tente e preveja antes de perguntar.
- Peça pistas e perguntas, e não a solução.
- Pergunte sobre um caso concreto em que sua previsão falhou.
- Confirme o conceito na documentação oficial.
- Você aprendeu quando refaz no dia seguinte, sem ajuda.
