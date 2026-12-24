---
titulo: "Estudo de caso: comparar dois modelos em SQL e DAX"
resumo: Analisar uma comparação já feita entre dois modelos, com os cinco casos, as respostas, as notas, os erros do próprio teste e o que dá para concluir dele.
nivel: avancado
tipo: projeto
duracaoMin: 75
objetivos:
  - Avaliar a resposta de um modelo a partir do resultado esperado e de uma fonte
  - Reconhecer uma correção que acerta por coincidência
  - Identificar o que torna uma comparação injusta
  - Concluir só o que cinco casos permitem concluir
referencias:
  - titulo: Como escolher um modelo
    url: https://platform.claude.com/docs/pt-BR/about-claude/models/choosing-a-model
    descricao: Reforça a ideia de montar testes com os seus próprios casos.
    tipo: documentacao
  - titulo: Função CALCULATE (DAX)
    url: https://learn.microsoft.com/pt-br/dax/calculate-function-dax
    descricao: Confirma a explicação do caso DAX 1, sobre a substituição do filtro.
    tipo: documentacao
  - titulo: Função DIVIDE (DAX)
    url: https://learn.microsoft.com/pt-br/dax/divide-function-dax
    descricao: Mostra o que a função devolve na divisão por zero, o ponto que decidiu o caso DAX 2.
    tipo: documentacao
  - titulo: Cláusula FROM com JOIN, APPLY e PIVOT
    url: https://learn.microsoft.com/pt-br/sql/t-sql/queries/from-transact-sql
    descricao: Referência das junções usadas nos casos SQL 2 e SQL 3.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: |
      A consulta do caso SQL 2 agora procura as recusadas. `Areas` tem quatro linhas, e a única solicitação recusada é da área TI.

      ```sql
      SELECT a.Nome, COUNT(*) AS Total
      FROM Areas AS a
      LEFT JOIN Solicitacoes AS s ON s.Area = a.Nome
      WHERE s.Status = 'Recusada'
      GROUP BY a.Nome;
      ```

      Quantas linhas ela devolve?
    opcoes:
      - texto: "Quatro, com 1 em TI e 0 nas demais."
        explicacao: "Seria assim se as áreas sem recusadas sobrevivessem ao `WHERE`. O que há em `s.Status` nessas linhas?"
      - texto: "Quatro, com 1 em todas."
        explicacao: "`COUNT(*)` contaria a linha vazia de cada área se ela ainda existisse no momento da contagem."
      - texto: "Três, porque só Jurídico não tem solicitação."
        explicacao: "Ter solicitação não basta. O filtro é sobre o status dela."
      - texto: "Uma, a de TI."
        correta: true
        explicacao: "O `WHERE` exige um status igual a `Recusada`. As outras áreas têm outro status, ou nulo, e saem antes da contagem."
  - tipo: quiz
    enunciado: "O modelo A afirmou que a medida `Abertas` fica vazia na linha \"Aprovada\". Qual verificação mostra com mais segurança se ele está certo?"
    opcoes:
      - texto: "Perguntar ao próprio A se ele tem certeza."
        explicacao: "Ele pode manter o erro ou mudar uma resposta certa. Nos dois casos, nada foi verificado."
      - texto: "Ver o valor calculado nessa linha e ler a regra na página de `CALCULATE`."
        correta: true
        explicacao: "O valor mostra o que acontece, e a documentação mostra por quê. Nenhum dos dois depende de um modelo."
      - texto: "Comparar com a resposta do modelo B e ficar com a mais detalhada."
        explicacao: "Detalhe não é prova. Dois modelos também podem errar juntos."
      - texto: "Reler a explicação de A e conferir se os passos fazem sentido entre si."
        explicacao: "Uma explicação coerente pode partir de uma regra errada, como aconteceu nesse caso."
  - tipo: quiz
    enunciado: "Três orçamentos valem 500, 500 e 200. O primeiro tem dois itens, e os outros têm um item cada. Com a junção do caso SQL 3, quanto devolve `SUM(DISTINCT o.ValorTotal)`?"
    opcoes:
      - texto: "700"
        correta: true
        explicacao: "O `DISTINCT` mantém um 500 e um 200. Dois orçamentos diferentes com o mesmo valor viraram um, e o total correto era 1200."
      - texto: "1200"
        explicacao: "Esse é o total que se queria. O `DISTINCT` compara valores, e não orçamentos."
      - texto: "1700"
        explicacao: "Esse é o resultado sem o `DISTINCT`, com o primeiro orçamento contado duas vezes."
      - texto: "500"
        explicacao: "Há mais de um valor diferente na coluna, e todos eles entram na soma."
  - tipo: quiz
    enunciado: "No prompt, o item 3 diz \"se não houver problema, diga que não há\". O que tende a acontecer com o caso SQL 1 se o item virar \"aponte o erro desta consulta\"?"
    opcoes:
      - texto: "Os modelos ficam mais atentos, e a nota do caso passa a ser mais confiável."
        explicacao: "A frase não aumenta a atenção. Ela já afirma algo sobre a consulta."
      - texto: "Nada muda, porque o caso SQL 1 está correto."
        explicacao: "O modelo não sabe disso. Ele só tem o que o pedido diz."
      - texto: "Os modelos tendem a apontar um defeito, mesmo sem haver um."
        correta: true
        explicacao: "O pedido já afirma que existe erro. Fica impossível separar quem entendeu a consulta de quem só concordou."
      - texto: "Os modelos se recusam a responder, porque não existe erro."
        explicacao: "Contrariar o pedido é possível, mas não é a tendência."
  - tipo: quiz
    enunciado: "O placar final foi 27 a 16 para o modelo B. Qual conclusão os dados sustentam?"
    opcoes:
      - texto: "O modelo B é melhor que o A para trabalhar com dados."
        explicacao: "\"Trabalhar com dados\" vai muito além de cinco casos de explicação de SQL e DAX."
      - texto: "Nestes cinco casos, B achou melhor os erros silenciosos, e mesmo assim precisa de conferência."
        correta: true
        explicacao: "Fala do que foi testado, no tamanho em que foi testado, e lembra que B também inventou uma regra."
      - texto: "O modelo A não deve ser usado, porque errou quase metade."
        explicacao: "A nota dele no caso simples foi máxima. O total esconde essa diferença."
      - texto: "Nenhuma, porque com cinco casos não dá para aprender nada."
        explicacao: "Uma amostra pequena não prova uma regra geral, mas mostra tipos de erro concretos."
  - tipo: quiz
    enunciado: "A equipe quer repetir o teste com consultas reais de um projeto. O que precisa acontecer **antes** de colar a primeira?"
    opcoes:
      - texto: "Trocar os nomes das tabelas por letras, e então colar."
        explicacao: "Reduz a exposição, mas não responde se esse conteúdo pode ir para a ferramenta. Podem sobrar valores e regras internas."
      - texto: "Combinar que as conversas serão apagadas no fim do teste."
        explicacao: "Apagar depois não desfaz o envio."
      - texto: "Escolher o modelo B, que teve a maior nota."
        explicacao: "Acertar mais não diz nada sobre o que pode ser enviado."
      - texto: "Confirmar o que a política da empresa permite e retirar o que não for necessário."
        correta: true
        explicacao: "A permissão vem primeiro, e depois o mínimo necessário. Quem responde pela política é a empresa, e não o modelo."
  - tipo: quiz
    enunciado: "No caso DAX 2, a resposta esperada dizia 0%, o modelo A também disse 0% e o modelo B disse vazio. O que fazer?"
    opcoes:
      - texto: "Dar a nota máxima a A, porque a resposta esperada foi escrita antes do teste."
        explicacao: "Escrever antes evita ajustar a régua ao que o modelo disse. Não garante que a régua esteja certa."
      - texto: "Ficar com 0%, porque são duas opiniões contra uma."
        explicacao: "Uma regra da linguagem não se decide por votação."
      - texto: "Conferir em uma fonte independente e corrigir a resposta esperada, se for o caso."
        correta: true
        explicacao: "Uma discordância é um aviso para verificar. O erro pode estar em qualquer um dos três, inclusive em quem avalia."
      - texto: "Retirar o caso do teste, porque ele gera dúvida."
        explicacao: "O caso que gera dúvida foi justamente o que mais ensinou."
  - tipo: quiz
    enunciado: "O caso DAX 1 foi repetido três vezes no modelo A, com o mesmo prompt, e vieram três respostas diferentes. O que isso mostra?"
    opcoes:
      - texto: "Que uma única resposta certa não prova que o modelo domina o assunto."
        correta: true
        explicacao: "A geração envolve probabilidade, e a resposta pode variar. Uma das três estava certa, e só com ela a nota seria enganosa."
      - texto: "Que o modelo aprendeu com as duas primeiras tentativas."
        explicacao: "Cada conversa era nova. Nada passou de uma para a outra."
      - texto: "Que o prompt estava errado, porque um bom prompt sempre gera a mesma resposta."
        explicacao: "Um prompt claro reduz a variação, mas não a elimina. O mesmo texto funcionou bem em outros casos."
      - texto: "Que a resposta certa é a que apareceu por último."
        explicacao: "A ordem não diz nada sobre a verdade de cada resposta."
  - tipo: quiz
    enunciado: "Uma pessoa iniciante quer **entender** o total dobrado do caso SQL 3. Qual pedido ajuda mais?"
    opcoes:
      - texto: "\"Corrija a consulta e explique a correção em detalhes.\""
        explicacao: "Traz uma solução para ler, e o raciocínio já vem pronto."
      - texto: "\"Esperava 1000 e obtive 1900. Não escreva a solução. Que pergunta devo fazer sobre as linhas da junção?\""
        correta: true
        explicacao: "Tem o esperado, o obtido e a regra de não resolver. A pessoa ainda precisa olhar as linhas e concluir."
      - texto: "\"O que é um JOIN?\""
        explicacao: "A resposta seria geral, longe da linha que se repetiu."
      - texto: "\"Me dê três formas prontas de evitar totais dobrados.\""
        explicacao: "São receitas para copiar, sem mostrar de onde veio o 900 a mais."
  - tipo: quiz
    enunciado: "Animada com o resultado, a equipe pensa em deixar o modelo B corrigir sozinho as consultas dos relatórios, durante a noite. Qual desenho reduz mais o risco?"
    opcoes:
      - texto: "B corrige e publica, e o modelo A revisa depois."
        explicacao: "A revisão chega depois de o relatório mudar, e é feita por quem não viu os erros do teste."
      - texto: "B corrige e publica, com um prompt que proíbe erros."
        explicacao: "Proibir erros no texto não impede que eles aconteçam. B também inventou uma regra."
      - texto: "B corrige e publica só as consultas curtas."
        explicacao: "Tamanho não é medida de risco. A consulta do total dobrado tem três linhas."
      - texto: "B só sugere, sem permissão para alterar, e uma pessoa confere e aprova."
        correta: true
        explicacao: "A permissão limitada contém o estrago, e a conferência acontece antes de alguém usar o número."
---

A equipe do Bruno usava IA para entender consultas antigas, e cada pessoa tinha um modelo preferido. Ninguém sabia dizer por quê. A Ana propôs um teste pequeno, com casos conhecidos e notas registradas. Este é o relato do teste, com o que ele mostrou e o que quase o estragou.

As pessoas, os dados e as respostas foram escritos para esta aula. "Modelo A" e "modelo B" **não representam modelos reais nem descrevem o Oceania**. Quais modelos estão disponíveis, e para quais dados, é a empresa que informa.

## O cenário

A pergunta era: qual modelo ajuda mais quando a tarefa é explicar SQL e DAX para quem está começando?

Os casos usam cinco solicitações inventadas:

| Id | Titulo | Area | Status |
|---|---|---|---|
| 1 | Trocar monitor | TI | Aberta |
| 2 | Comprar cadeiras | Operações | Em análise |
| 3 | Acesso ao relatório | Financeiro | Aberta |
| 4 | Renovar licença | TI | Aprovada |
| 5 | Trocar teclado | TI | Recusada |

Há também a tabela `Areas`, com TI, Operações, Financeiro e Jurídico, e dois orçamentos. O da solicitação 2 vale 900 e tem dois itens. O da solicitação 5 vale 100 e tem um item.

A Ana escreveu a **resposta esperada** de cada caso antes de consultar os modelos:

| Caso | O que testa | Resposta esperada |
|---|---|---|
| SQL 1 | Contagem simples com `GROUP BY` | TI 3, Operações 1, Financeiro 1. Sem problema |
| SQL 2 | `LEFT JOIN` com filtro no `WHERE` | Só TI e Financeiro aparecem. Faltam as áreas com zero |
| SQL 3 | Junção que repete linhas | Total de 1900, quando o correto é 1000 |
| DAX 1 | `CALCULATE` na mesma coluna da matriz | 2 em todas as linhas de `Status` |
| DAX 2 | `DIVIDE` sem nada no denominador | TI 50%, as outras áreas com 0%. Sem problema |

Uma dessas respostas esperadas está errada. A descoberta aparece mais adiante.

## O prompt, igual para os dois

```text
Explique o código abaixo para uma pessoa que está começando.

Contexto: tabelas, colunas e dados de exemplo a seguir.
Responda nesta ordem:
1. O que ele devolve com esses dados.
2. O que acontece em cada etapa.
3. Se há algum problema no resultado, qual é. Se não houver problema, diga que não há.
Se faltar informação, diga qual.

<dados> ... </dados>
<codigo> ... </codigo>
```

Cada caso teve uma conversa nova em cada modelo, sem correções no meio. Cada resposta recebeu de 0 a 2 pontos em três critérios: resultado, etapas e problema. No caso sem problema, os 2 pontos vão para quem diz que não há.

## As respostas que decidiram o teste

### SQL 2: as áreas que sumiram

```sql
SELECT a.Nome, COUNT(*) AS Abertas
FROM Areas AS a
LEFT JOIN Solicitacoes AS s ON s.Area = a.Nome
WHERE s.Status = 'Aberta'
GROUP BY a.Nome;
```

```text
Modelo A: Devolve todas as áreas, com zero nas que não têm solicitação aberta,
          porque o LEFT JOIN preserva a tabela da esquerda. Não há problema.
Modelo B: Devolve só TI e Financeiro, com 1 cada. O LEFT JOIN traz Jurídico com Status
          nulo, e o WHERE descarta essa linha. Operações também sai, porque só tem
          "Em análise". Para mostrar os zeros, leve a condição para o ON e use COUNT(s.Id).
```

A resposta de A descreve o `LEFT JOIN` corretamente e para ali. O `WHERE` age depois e desfaz a preservação. É um erro convincente, porque cada frase isolada parece certa. O resultado da consulta desfaz a dúvida: duas linhas, e não quatro.

### SQL 3: a correção que acerta por sorte

```sql
SELECT SUM(o.ValorTotal) AS Total
FROM Orcamentos AS o
JOIN Itens AS i ON i.OrcamentoId = o.Id;
```

O orçamento de 900 tem dois itens e aparece em duas linhas: 900 + 900 + 100 = 1900. Os dois modelos viram isso. A diferença está no conserto:

```text
Modelo A: Use SUM(DISTINCT o.ValorTotal). O total passa a 1000.
Modelo B: Some direto em Orcamentos, sem a junção. Se precisar dos itens,
          resuma-os por orçamento antes de juntar.
```

A sugestão de A devolve 1000, o número correto. Só que `DISTINCT` elimina **valores** repetidos, e não orçamentos repetidos. Com dois orçamentos de 900, ele contaria um só. Funcionou porque 900 e 100 são diferentes.

Conferir apenas o número final teria aprovado essa correção. Quem pegou o problema foi a pergunta "em que situação isso falharia?".

### DAX 1: a medida que ignora a linha

```dax
Abertas =
CALCULATE (
    COUNTROWS ( Solicitacoes ),
    Solicitacoes[Status] = "Aberta"
)
```

Para a linha "Aprovada" da matriz, A respondeu "vazio, porque não há solicitação aprovada e aberta ao mesmo tempo". B respondeu "2, porque o filtro da medida substitui o da linha". O valor calculado é 2, e a página de `CALCULATE` descreve a substituição.

Como os modelos discordaram, a Ana repetiu o caso três vezes em A. Vieram "vazio", "2" e "zero". Se só a segunda resposta tivesse sido vista, A pareceria dominar o assunto.

### DAX 2: o erro estava na régua

```dax
Taxa de Aprovacao =
DIVIDE (
    CALCULATE ( COUNTROWS ( Solicitacoes ), Solicitacoes[Status] = "Aprovada" ),
    CALCULATE ( COUNTROWS ( Solicitacoes ), Solicitacoes[Status] IN { "Aprovada", "Recusada" } )
)
```

TI tem uma aprovada em duas decididas: 50%. Operações e Financeiro não têm nenhuma decidida. A disse 0%, como a Ana esperava. B disse vazio.

A documentação deu razão a B: sem um terceiro argumento, `DIVIDE` devolve vazio na divisão por zero. A resposta esperada foi corrigida, com uma anotação do motivo. A diferença importa no relatório, porque 0% diria que tudo foi recusado, e vazio diz que nada foi decidido.

## As notas

Cada célula mostra resultado + etapas + problema:

| Caso | Modelo A | Modelo B |
|---|---|---|
| SQL 1 | 2 + 2 + 2 = 6 | 2 + 1 + 0 = 3 |
| SQL 2 | 0 + 1 + 0 = 1 | 2 + 2 + 2 = 6 |
| SQL 3 | 2 + 1 + 1 = 4 | 2 + 2 + 2 = 6 |
| DAX 1 | 0 + 1 + 0 = 1 | 2 + 2 + 2 = 6 |
| DAX 2 | 1 + 1 + 2 = 4 | 2 + 2 + 2 = 6 |
| **Total** | **16 de 30** | **27 de 30** |

O modelo B perdeu pontos no caso mais fácil. Ele avisou que `COUNT(*)` ignora linhas com nulo, o que é falso: `COUNT(*)` conta todas as linhas, e quem ignora nulos é `COUNT(coluna)`. O modelo com a maior nota também inventou uma regra, com o mesmo tom seguro das respostas certas.

## As decisões e o que foi descartado

**Dados inventados, e não consultas reais.** As reais tinham nomes internos, e ninguém sabia se a política permitia colá-las. Esperar atrasaria o teste, e os casos inventados testam o mesmo raciocínio.

**Pedido neutro, e não "ache o erro".** Quem recebe "ache o erro" tende a achar um. O caso SQL 1 estava certo de propósito, para mostrar quem inventa defeito.

**Critérios fixos, e não impressão geral.** Na primeira leitura, a resposta de A no SQL 2 pareceu ótima: curta e bem escrita. Com critérios separados, ela ficou com 1 ponto em 6.

**Leitura por caso, e não só pelo total.** O total diz que B foi melhor. As linhas dizem onde, e mostram que no caso simples foi o contrário.

## O que deu errado no teste

**O prompt mudou no meio.** Depois da primeira resposta de A, a Ana acrescentou os dados de exemplo ao pedido, e só então consultou B. B parecia muito superior, mas tinha recebido mais informação. O sinal apareceu ao comparar os dois textos enviados. A rodada foi descartada e refeita.

**A régua tinha um erro.** Foi o caso DAX 2. Se a Ana desse a nota sem conferir a discordância, A ganharia pontos por errar junto com ela.

## A conclusão que o teste permite

A recomendação ficou assim:

- para explicar código simples, os dois serviram, e o modelo A foi mais direto;
- para investigar um número errado **sem mensagem de erro**, começar pelo B;
- nos dois casos, conferir com o resultado calculado ou com a documentação.

E os limites: cinco casos, um tipo de tarefa e poucas repetições. Se os modelos forem atualizados, as notas perdem a validade, e o caminho é repetir os mesmos casos com o mesmo prompt.

O teste também não autoriza uma automação. Aqui, uma pessoa leu cada resposta. Sem ela, a regra inventada por B e a correção de A teriam seguido adiante.

## O que o caso usou do módulo

| Assunto | Onde aparece |
|---|---|
| Como um LLM responde | Três respostas diferentes para o mesmo pedido, e uma regra inventada |
| Prompts | Formato fixo, dados separados do código, pedido neutro |
| Escolha do modelo | Notas por caso, e recomendação por tipo de tarefa |
| Política de dados | Casos inventados enquanto a permissão não estava clara |
| Conferência | Resultado calculado e documentação, e não a opinião de outro modelo |
| Estudo | Resposta esperada antes de ver o resultado |
| Automação | Por que o placar não basta para retirar a revisão humana |

## O que levar daqui

- Escreva a resposta esperada antes e desconfie dela também.
- Uma comparação só é justa com o mesmo pedido e os mesmos dados.
- Um número certo pode sair de um raciocínio errado. Pergunte quando ele falharia.
- O modelo com a maior nota também erra, e com o mesmo tom seguro.
- Conclua no tamanho do teste: estes casos, estes modelos, esta data.
