---
titulo: Usar IA para estudar sem terceirizar o raciocínio
resumo: Reconhecer os pedidos que ensinam e os que só entregam a resposta, e usar a previsão para descobrir o que falta entender.
nivel: intermediario
tipo: aula
duracaoMin: 50
objetivos:
  - Diferenciar um pedido que ensina de um pedido que só entrega a solução
  - Prever o resultado de uma medida DAX e comparar com o obtido
  - Escolher a pergunta que explica por que uma previsão falhou
  - Reconhecer os sinais de que o aprendizado ficou
videos:
  - youtubeId: "4ljgdjj2izQ"
    titulo: "Como eu estudo programação usando IA (e o que eu nunca peço pra ela fazer)"
    canal: "Arthur Duarte"
    idioma: pt
    duracaoSeg: 874
    descricao: "Mostra um jeito de estudar com IA e as regras que o autor não quebra quando quer aprender. Compare com o roteiro desta aula."
  - youtubeId: "74w3QglA86E"
    titulo: "Como usar a IA para estudar programação"
    canal: "Área Tech Brasil"
    idioma: pt
    duracaoSeg: 797
    descricao: "Explica por que pedir código pronto atrapalha o aprendizado e propõe um passo a passo para quem está começando."
referencias:
  - titulo: Configurar o Copilot para aprender a programar
    url: https://docs.github.com/pt/get-started/learning-to-code/setting-up-copilot-for-learning-to-code
    descricao: Guia do GitHub para fazer a IA agir como tutora. Leia a instrução de exemplo, que serve em outras ferramentas.
    tipo: documentacao
  - titulo: Função CALCULATE (DAX)
    url: https://learn.microsoft.com/pt-br/dax/calculate-function-dax
    descricao: Como o CALCULATE muda o contexto de filtro. É a página que confirma a explicação do exemplo.
    tipo: documentacao
  - titulo: Função KEEPFILTERS (DAX)
    url: https://learn.microsoft.com/pt-br/dax/keepfilters-function-dax
    descricao: Como manter os filtros existentes em vez de substituir, a segunda medida da aula.
    tipo: documentacao
  - titulo: SQLBolt - OUTER JOINs
    url: https://sqlbolt.com/lesson/select_queries_with_outer_joins
    descricao: Lição curta em inglês, no navegador e sem cadastro, boa para treinar a previsão. Antes de cada consulta, anote quantas linhas devem voltar, e só então veja o resultado.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Você está aprendendo JOIN e travou em um exercício. Qual pedido ajuda mais a aprender?"
    opcoes:
      - texto: "\"Resolva o exercício e explique cada linha da solução.\""
        explicacao: "A explicação é útil, mas a tentativa deixou de ser sua. Acompanhar uma solução parece mais fácil do que chegar nela."
      - texto: "\"Faça um resumo completo sobre JOIN, com todos os tipos.\""
        explicacao: "Um resumo geral não encontra a sua dúvida. A lacuna aparece na tentativa."
      - texto: "\"Esta é a minha tentativa. Onde o raciocínio falha? Não escreva a consulta.\""
        correta: true
        explicacao: "Você já pensou, e a ajuda vai direto na lacuna. A parte de escrever continua sua."
      - texto: "\"Me dê cinco exercícios de JOIN já resolvidos para eu ler.\""
        explicacao: "Ler soluções prontas mantém o mesmo problema: quem pensou foi o modelo."
  - tipo: quiz
    enunciado: |
      Na tabela `Solicitacoes` da aula há 2 linhas `Aberta`, 1 `Em análise`, 1 `Aprovada` e 1 `Recusada`. Considere esta medida, em uma matriz com `Status` nas linhas:

      ```dax
      Recusadas =
      CALCULATE (
          COUNTROWS ( Solicitacoes ),
          Solicitacoes[Status] = "Recusada"
      )
      ```

      O que aparece na linha `Aberta`?
    opcoes:
      - texto: "2, a quantidade de solicitações abertas."
        explicacao: "Esse seria o resultado se valesse o filtro da linha. Veja o que o `CALCULATE` faz com um filtro na mesma coluna."
      - texto: "1, a quantidade de solicitações recusadas."
        correta: true
        explicacao: "O filtro da medida substitui o da linha, porque os dois são sobre `Status`. O 1 se repete em todas as linhas."
      - texto: "Vazio, porque nenhuma solicitação é aberta e recusada ao mesmo tempo."
        explicacao: "Isso aconteceria se os dois filtros valessem juntos, o que pede outra função."
      - texto: "3, a soma das abertas com as recusadas."
        explicacao: "Os filtros não se somam. Um deles deixa de valer."
  - tipo: quiz
    enunciado: |
      A mesma medida agora usa `KEEPFILTERS`:

      ```dax
      Recusadas Mantendo Filtro =
      CALCULATE (
          COUNTROWS ( Solicitacoes ),
          KEEPFILTERS ( Solicitacoes[Status] = "Recusada" )
      )
      ```

      Em quais linhas da matriz, sem contar o total, aparece um número?
    opcoes:
      - texto: "Só na linha `Recusada`."
        correta: true
        explicacao: "Com `KEEPFILTERS`, valem o filtro da linha e o da medida. Só ali os dois combinam, e nas outras o resultado é vazio."
      - texto: "Em todas, com o valor 1."
        explicacao: "Esse é o comportamento da versão sem `KEEPFILTERS`."
      - texto: "Em todas, com o valor 0 onde não há recusadas."
        explicacao: "`COUNTROWS` não devolve zero quando não há linhas. E veja em quais linhas os dois filtros combinam."
      - texto: "Em nenhuma, porque os dois filtros se anulam."
        explicacao: "Eles se combinam, e não se anulam. Procure a linha em que os dois pedem a mesma coisa."
  - tipo: quiz
    enunciado: "Você esperava ver vazio na linha \"Aprovada\" da matriz e apareceu 2. Qual pergunta à IA tem mais chance de mostrar o que faltou entender?"
    opcoes:
      - texto: "\"O que é a função CALCULATE?\""
        explicacao: "Viria uma explicação geral, talvez correta, sem tocar no ponto em que a previsão falhou."
      - texto: "\"Corrija a medida para a linha Aprovada ficar vazia.\""
        explicacao: "A medida mudaria, e o motivo do 2 continuaria sem explicação."
      - texto: "\"O DAX está com defeito nessa matriz?\""
        explicacao: "A pergunta já supõe a causa. O resultado segue uma regra, e é ela que interessa."
      - texto: "\"Esperava vazio na linha Aprovada e obtive 2. Que filtros valem nessa linha, passo a passo?\""
        correta: true
        explicacao: "Traz o esperado, o obtido e um caso só. A resposta precisa explicar justamente a diferença entre os dois."
  - tipo: quiz
    enunciado: |
      Este é um trecho de conversa:

      ```text
      Pessoa: Aja como tutor. Estou aprendendo LEFT JOIN. Meu filtro remove linhas
              que eu queria manter. Por quê?
      IA:     O problema é o WHERE. Aqui está a consulta corrigida:
              SELECT ... LEFT JOIN ... ON ... AND s.Name <> N'Helmets'
      ```

      A pessoa queria chegar à resposta sozinha. O que mais faltou dizer no pedido?
    opcoes:
      - texto: "Que a dúvida era urgente."
        explicacao: "Urgência tende a trazer a solução ainda mais depressa."
      - texto: "Que a IA não deve escrever a solução, e sim dar uma pista por vez."
        correta: true
        explicacao: "\"Aja como tutor\" é vago. Sem a regra explícita, a tendência é entregar a consulta pronta."
      - texto: "Que a IA deve usar o banco AdventureWorks nos exemplos."
        explicacao: "Mudaria os dados do exemplo, e não o tipo de ajuda."
      - texto: "Que a resposta deve ter mais detalhes sobre cada cláusula."
        explicacao: "Uma solução mais detalhada continua sendo uma solução pronta."
  - tipo: quiz
    enunciado: "Qual é o melhor sinal de que você aprendeu com a ajuda da IA?"
    opcoes:
      - texto: "A explicação pareceu clara quando você leu."
        explicacao: "Clareza ao ler engana. Você reconhece a ideia, mas pode não conseguir usá-la."
      - texto: "O código funcionou na primeira execução."
        explicacao: "Isso diz algo sobre o código, e não sobre quem o copiou."
      - texto: "Você resolve um caso parecido no dia seguinte, sem consultar."
        correta: true
        explicacao: "Resolver de novo, com outros dados e sem ajuda, mostra que o raciocínio é seu."
      - texto: "A IA disse que o seu entendimento está correto."
        explicacao: "Ela pode concordar com um engano. A prova está no que você consegue fazer sem ela."
---

Alguém resolve cinco exercícios com IA à tarde. No dia seguinte, abre uma tela em branco e não sabe por onde começar. O código era bom, mas quem fez o esforço de pensar foi o modelo. Dá para manter esse esforço com você e usar a IA no que ela faz bem: explicar de novo, de outro jeito, quantas vezes for preciso.

## Aprender e entregar pedem usos diferentes

A mesma ferramenta serve a dois objetivos, e o pedido muda conforme o objetivo:

| | Quero entregar | Quero aprender |
|---|---|---|
| Quem escreve a solução | A IA pode escrever | Você |
| Papel da IA | Fazer | Perguntar, dar pistas, apontar falhas |
| Quando perguntar | No começo | Depois de tentar |
| Como saber que deu certo | O resultado foi conferido | Você refaz sem ajuda |

Os dois usos são legítimos. O engano é estar no primeiro achando que está no segundo.

## A previsão mostra o que falta

O ciclo de estudo tem cinco momentos:

1. **Tentar** e escrever o que já se sabe.
2. **Prever** o resultado, antes de vê-lo.
3. **Ver** o resultado e comparar com a previsão.
4. **Perguntar** sobre a diferença entre os dois.
5. **Refazer** sem olhar, de preferência no dia seguinte.

O segundo é o mais ignorado e o que mais ensina. Quem só olha o resultado pensa "faz sentido" e segue. Quem previu outra coisa sabe exatamente onde está a lacuna.

## O mesmo pedido, com e sem tutor

A dúvida é um filtro que faz linhas sumirem de um `LEFT JOIN`. As respostas foram escritas para a aula.

**Sem instrução**

```text
Pedido:   Meu filtro remove linhas que eu queria manter. Como arrumo?
Resposta: Leve a condição do WHERE para o ON. A consulta fica assim: ...
```

**Com instrução de tutor**

```text
Pedido:   Estou aprendendo e quero chegar à resposta sozinho. Não escreva a solução.
          Dê uma pista por vez e espere minha resposta. Assunto: LEFT JOIN.
          Dúvida: meu filtro remove linhas que eu queria manter.
Resposta: Nas linhas que sumiram, que valor tem a coluna que você está filtrando?
```

A primeira resposta está certa e resolve o problema de hoje. A segunda obriga a olhar para o nulo, que é a causa, e serve para o próximo filtro também.

O que fez diferença foi uma regra explícita: **não escreva a solução**. Pedir apenas "aja como tutor" é vago, e a tendência é receber o código pronto. A documentação do GitHub Copilot sugere a mesma ideia, com uma instrução para ensinar conceitos sem dar soluções.

## Um exemplo: a medida que não obedece à linha

A tabela `Solicitacoes` tem cinco linhas inventadas: duas `Aberta`, uma `Em análise`, uma `Aprovada` e uma `Recusada`. A medida:

```dax
Abertas =
CALCULATE (
    COUNTROWS ( Solicitacoes ),
    Solicitacoes[Status] = "Aberta"
)
```

`COUNTROWS` conta linhas, e `CALCULATE` faz a conta com um filtro diferente. A medida vai para uma matriz com `Status` nas linhas. **Faça a sua previsão antes de continuar**: o que aparece na linha "Aprovada"?

Muita gente responde "vazio" ou "zero". O resultado é este:

| Status | Abertas |
|---|---|
| Aberta | 2 |
| Em análise | 2 |
| Aprovada | 2 |
| Recusada | 2 |
| Total | 2 |

Agora existe uma pergunta boa para fazer:

```text
Tabela com 5 linhas: 2 "Aberta", 1 "Em análise", 1 "Aprovada", 1 "Recusada".
Em uma matriz com Status nas linhas, eu esperava vazio na linha "Aprovada" e obtive 2.
Explique em passos o que acontece só nessa linha: qual filtro existe antes do CALCULATE,
o que o CALCULATE faz com ele e o que é contado.
```

Uma explicação correta passa por três pontos:

1. A linha da matriz cria o filtro `Status = "Aprovada"`.
2. O argumento do `CALCULATE` filtra a mesma coluna, então ele **substitui** o filtro da linha.
3. O `COUNTROWS` conta com `Status = "Aberta"`, e o resultado é 2.

A página de `CALCULATE` na documentação confirma o segundo ponto: se a coluna já está no contexto de filtro, o filtro existente é substituído pelo novo. A explicação não vale porque a IA disse, e sim porque a frase está lá.

Perguntar sobre **uma linha específica** fez diferença. "Explique o CALCULATE" traria um texto geral, sem mostrar onde a previsão falhou.

## Mudar uma condição e prever de novo

Entendido o primeiro caso, uma variação testa se o raciocínio ficou. `KEEPFILTERS` faz valer os **dois** filtros, o da linha e o da medida:

```dax
Abertas Mantendo Filtro =
CALCULATE (
    COUNTROWS ( Solicitacoes ),
    KEEPFILTERS ( Solicitacoes[Status] = "Aberta" )
)
```

| Status | Abertas | Abertas Mantendo Filtro |
|---|---|---|
| Aberta | 2 | 2 |
| Em análise | 2 | (vazio) |
| Aprovada | 2 | (vazio) |
| Recusada | 2 | (vazio) |
| Total | 2 | 2 |

Na linha "Aprovada", nenhuma solicitação é aprovada **e** aberta ao mesmo tempo. Não sobra linha para contar, e `COUNTROWS` devolve vazio, e não zero.

Quem acerta a segunda tabela sem consultar entendeu a primeira. Quem erra descobriu o que estudar.

## O mesmo caminho com mensagens de erro

Diante de um erro, a tentação é colar a mensagem e pedir o conserto. Três perguntas ensinam mais:

```text
1. O que cada parte da mensagem quer dizer?
2. Quais são as causas mais comuns?
3. Que verificação rápida separa uma causa da outra?
Não corrija o código ainda.
```

A terceira é a que vale. Em vez do conserto deste erro, fica um roteiro para o próximo.

## Confusões comuns

**Ler e achar que aprendeu.** Reconhecer uma ideia é diferente de conseguir usá-la. O sintoma é travar diante da tela vazia.

**Pedir a resposta cedo demais.** Quem ainda não consegue dizer o que tentou não tem uma dúvida, tem uma tarefa.

**Aprender um erro.** O modelo também erra explicando, e quem está começando não percebe. O conceito central de cada conversa merece uma olhada na documentação.

**Substituir as pessoas.** A IA não conhece as decisões do projeto. "Por que fizemos assim?" é uma pergunta para o time.

## O que levar daqui

- Decida antes se o objetivo é aprender ou entregar. O pedido muda.
- Preveja o resultado antes de vê-lo. A previsão que falha mostra o que estudar.
- Peça pistas, com a regra explícita de não escrever a solução.
- Pergunte sobre um caso concreto, com o esperado e o obtido.
- Você aprendeu quando refaz depois, sem ajuda.
