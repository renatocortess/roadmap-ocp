---
titulo: Conferir as respostas antes de usar
resumo: Escolher como verificar cada tipo de resposta, achar o erro em um código que parece certo e desconfiar de números e citações.
nivel: intermediario
tipo: aula
duracaoMin: 70
objetivos:
  - Escolher a forma de conferência adequada a cada tipo de resposta
  - Prever o resultado de uma função em casos comuns, vazios e de fronteira
  - Explicar por que testes feitos pela própria IA não garantem a regra
  - Definir quanto conferir de acordo com o estrago de um erro
videos:
  - youtubeId: "T1oqq096sj0"
    titulo: "Alucinação de IA: O que É, Por que Acontece e Como Não ser Enganado | EP. 273"
    canal: "IA Todo Dia | Podcast de Inteligência Artificial"
    idioma: pt
    duracaoSeg: 2005
    descricao: "Episódio sobre o que é alucinação, por que acontece e como identificar uma resposta inventada. Tem capítulos na descrição, úteis para ir direto ao ponto."
  - youtubeId: "E_RvDEfCiYc"
    titulo: "Chat GPT ‘inventa’? Especialista explica o que são alucinações da inteligência artificial"
    canal: "UOL"
    idioma: pt
    duracaoSeg: 351
    descricao: "Trecho de entrevista que relaciona a chance de acerto com o quanto o assunto é conhecido. Curto, serve de introdução."
referencias:
  - titulo: Dependência excessiva da IA
    url: https://learn.microsoft.com/pt-br/security/zero-trust/catalog-ai-attack-techniques/overreliance-on-ai
    descricao: Casos reais de confiança excessiva em respostas de IA e como evitar.
    tipo: documentacao
  - titulo: Reduzir alucinações
    url: https://platform.claude.com/docs/pt-BR/test-and-evaluate/strengthen-guardrails/reduce-hallucinations
    descricao: Técnicas de prompt para diminuir respostas inventadas, como permitir "não sei" e pedir citações do texto.
    tipo: documentacao
  - titulo: "OWASP LLM09: desinformação"
    url: https://genai.owasp.org/llmrisk/llm092025-misinformation/
    descricao: Riscos de respostas falsas, incluindo bibliotecas que não existem. Em inglês.
    tipo: documentacao
  - titulo: COUNT (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/functions/count-transact-sql
    descricao: Página usada no exemplo de conferência na documentação.
    tipo: documentacao
  - titulo: dbfiddle
    url: https://dbfiddle.uk/
    descricao: Roda consultas curtas no navegador, sem cadastro, e tem SQL Server entre as opções. Serve para conferir a consulta de COUNT da aula ou uma afirmação sobre SQL. Em inglês. Use só dados inventados.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: |
      Uma IA sugeriu esta função para calcular o percentual de aprovadas **entre as já decididas**:

      ```js
      function percentualAprovadas(solicitacoes) {
        const aprovadas = solicitacoes.filter((s) => s.status === "Aprovada");
        return (aprovadas.length / solicitacoes.length) * 100;
      }
      ```

      Com 3 aprovadas, 1 recusada e 4 abertas, o que ela devolve, e qual seria o certo?
    opcoes:
      - texto: "Devolve 75, que é o certo."
        explicacao: "75 é o resultado da regra pedida. Confira por qual número a função divide."
      - texto: "Devolve 37,5, e o certo é 75."
        correta: true
        explicacao: "A função divide 3 por todas as 8. A regra pede só as decididas, que são 4."
      - texto: "Devolve 37,5, que é o certo."
        explicacao: "A conta da função está certa, mas as abertas ainda não foram decididas. Releia a regra."
      - texto: "Devolve 75, e o certo é 37,5."
        explicacao: "Os valores estão trocados. Veja quantos itens tem a lista inteira."
  - tipo: quiz
    enunciado: "A IA gerou uma função e também os testes dela, e todos passam. O que isso garante?"
    opcoes:
      - texto: "Que a regra de negócio foi implementada corretamente em todos os casos."
        explicacao: "Os testes só verificam o que alguém pensou em verificar, e aqui foi o próprio modelo."
      - texto: "Que a função está pronta para uso, desde que seja curta."
        explicacao: "Tamanho não tem relação com estar certo."
      - texto: "Que os casos vazios e de fronteira foram cobertos."
        explicacao: "Pode ser que não. Só lendo os testes se descobre o que ficou de fora."
      - texto: "Que o código e os testes concordam entre si."
        correta: true
        explicacao: "Se a regra foi mal entendida, o erro está nos dois. O resultado esperado precisa vir de quem conhece a regra."
  - tipo: quiz
    enunciado: "Qual destas respostas pede a conferência mais cuidadosa?"
    opcoes:
      - texto: "Três sugestões de título para um e-mail interno."
        explicacao: "Basta ler e escolher. Um título ruim não causa estrago."
      - texto: "Uma explicação de `INNER JOIN` para o seu caderno de estudo."
        explicacao: "Merece ser confirmada na documentação, mas um erro aqui se corrige com uma anotação."
      - texto: "Um `UPDATE` para corrigir o status de solicitações."
        correta: true
        explicacao: "Altera dados, pode atingir linhas demais e é difícil de desfazer. Um `SELECT` com o mesmo `WHERE` mostra antes quais linhas seriam atingidas."
      - texto: "A reescrita de um parágrafo que você mesmo escreveu."
        explicacao: "Comparar com o original é rápido, porque o conteúdo é conhecido."
  - tipo: quiz
    enunciado: "A resposta da IA recomenda um pacote do npm que ninguém do time conhece. Qual é a primeira verificação?"
    opcoes:
      - texto: "Instalar em uma pasta separada e observar se funciona."
        explicacao: "A instalação pode executar código do pacote. Se ele for malicioso, a pasta separada não protege a máquina."
      - texto: "Procurar o pacote no site do npm e ver quem o mantém."
        correta: true
        explicacao: "Modelos inventam nomes de pacotes, e há quem publique código malicioso com esses nomes. A existência e a origem vêm antes."
      - texto: "Perguntar à mesma IA se o pacote é confiável."
        explicacao: "Quem inventou o nome também pode inventar a reputação. A conferência precisa de uma fonte de fora."
      - texto: "Pedir a outra IA uma lista de pacotes parecidos."
        explicacao: "Pode trazer alternativas, mas não diz se o primeiro existe nem quem o publicou."
  - tipo: quiz
    enunciado: |
      A IA afirma: "`COUNT(Area)` conta todas as linhas da tabela". Uma consulta de teste devolve:

      | Linhas, com `COUNT(*)` | ComArea, com `COUNT(Area)` |
      |---|---|
      | 3 | 2 |

      O que o teste mostra?
    opcoes:
      - texto: "Que a afirmação está errada: uma das linhas tem `Area` nula e não foi contada."
        correta: true
        explicacao: "`COUNT(expressão)` conta valores não nulos. A diferença entre os dois números é a quantidade de nulos."
      - texto: "Que a afirmação está certa, e a tabela tem uma linha repetida."
        explicacao: "Se contasse todas as linhas, os dois números seriam iguais."
      - texto: "Que uma das áreas aparece duas vezes, e o `COUNT` contou só uma."
        explicacao: "Contar valores distintos exigiria `DISTINCT` na consulta. Aqui o motivo é outro."
  - tipo: quiz
    enunciado: "A mesma pergunta foi feita em duas conversas novas, e as duas respostas foram idênticas. O que se pode concluir?"
    opcoes:
      - texto: "A resposta está certa, porque erros não se repetem."
        explicacao: "Repetem, sim. O mesmo mecanismo pode levar ao mesmo engano duas vezes."
      - texto: "A ferramenta copiou a primeira resposta na segunda conversa."
        explicacao: "Nada no caso mostra isso. Respostas iguais podem surgir de forma independente."
      - texto: "Pouco: respostas iguais podem repetir o mesmo erro, e a conferência continua necessária."
        correta: true
        explicacao: "A contradição é um sinal de incerteza, mas o contrário não vale. Concordância não substitui uma fonte de fora."
---

Em 2023, advogados de Nova York entregaram à Justiça uma petição com decisões judiciais que não existiam. Uma ferramenta de IA havia inventado os casos, com nome e número. O texto estava bem escrito, e ninguém conferiu.

No trabalho com dados, a versão menor disso é um indicador errado no relatório ou uma função que falha só em alguns casos. Quem entrega responde pelo resultado, mesmo que a IA tenha escrito.

## Cada resposta pede uma conferência

| O que veio na resposta | Como conferir |
|---|---|
| Afirmação técnica | Achar a frase equivalente na documentação oficial |
| Código | Comparar o resultado em casos cuja resposta já se conhece |
| Consulta SQL ou medida DAX | Comparar com uma contagem feita de outro jeito |
| Número ou estatística | Refazer a conta a partir da fonte |
| Citação ou link | Abrir e ler o trecho |
| Resumo de documento | Voltar ao original nos pontos que serão usados |

O esforço acompanha o estrago possível:

| Resposta | Se estiver errada | Conferência |
|---|---|---|
| Rascunho de e-mail | Incômodo pequeno | Uma leitura |
| Consulta para um relatório | Decisão com número errado | Comparar com outra contagem |
| `UPDATE` em uma tabela | Dado alterado, difícil de desfazer | Teste, revisão de outra pessoa e plano para voltar atrás |

## Afirmação técnica: a frase precisa existir na documentação

Suponha que a resposta diga: "`COUNT(Area)` conta todas as linhas da tabela". Parece razoável. A documentação do SQL Server distingue duas formas: `COUNT(*)` conta linhas, e `COUNT(expressão)` conta valores **não nulos**.

Uma consulta pequena mostra a diferença:

```sql
SELECT COUNT(*) AS Linhas, COUNT(Area) AS ComArea
FROM (VALUES (N'TI'), (NULL), (N'Financeiro')) AS t (Area);
```

| Linhas | ComArea |
|---|---|
| 3 | 2 |

São três linhas, e uma delas tem área nula. A afirmação estava errada. Em um relatório, a diferença entre os dois números passaria por "dado faltando".

Três cuidados ao consultar a documentação: procurar o nome exato da função, ler a parte que trata do ponto em dúvida, e não só o começo da página, e ver a versão. Uma resposta pode descrever uma tela ou um comando que já mudou.

## Código: o caso comum esconde o erro

O pedido foi uma função que calcule o percentual de solicitações aprovadas **entre as já decididas**, ou seja, aprovadas ou recusadas. A resposta:

```js
// Função sugerida pela IA: percentual de solicitações aprovadas
function percentualAprovadas(solicitacoes) {
  const aprovadas = solicitacoes.filter((s) => s.status === "Aprovada");
  return (aprovadas.length / solicitacoes.length) * 100;
}
```

`filter` guarda só os itens que passam na condição, e `length` conta quantos são. A função parece correta. Antes de aceitar, compare o que a **regra** pede com o que o código devolve em alguns casos:

| Caso | Lista | Esperado pela regra | O código devolve |
|---|---|---|---|
| Comum | 1 aprovada, 1 recusada | 50 | 50 |
| Com não decididas | 1 aprovada, 1 recusada, 1 aberta, 1 em análise | 50 | **25** |
| Vazia | nenhuma | nenhum valor | **NaN** |

O caso comum funcionou, e é por isso que o erro passaria despercebido. A função divide por **todas** as solicitações, e não só pelas decididas. Com a lista vazia, divide zero por zero e devolve `NaN`, que significa "não é um número" e apareceria assim na tela.

A versão que atende à regra:

```js
function percentualAprovadas(solicitacoes) {
  // Só entram na conta as que já foram decididas
  const decididas = solicitacoes.filter(
    (s) => s.status === "Aprovada" || s.status === "Recusada"
  );
  if (decididas.length === 0) return null; // nada decidido ainda

  const aprovadas = decididas.filter((s) => s.status === "Aprovada");
  return (aprovadas.length / decididas.length) * 100;
}
```

Repare onde está a proteção contra o zero. Se ela olhasse para `solicitacoes.length`, uma lista só com solicitações abertas passaria, e a divisão de zero por zero voltaria.

Três tipos de caso pegam a maioria dos problemas: o **comum**, o **vazio** (lista vazia, nulo, texto em branco) e o de **fronteira**, que fica no limite da regra.

## Quem escreve o resultado esperado

É comum pedir à IA também os testes do código. Se todos passam, o que se sabe é que o código e os testes **concordam entre si**. Se a regra foi mal entendida, o erro está nos dois.

No exemplo acima, a IA poderia ter escrito um teste dizendo que 1 aprovada em 4 dá 25%. Ele passaria. Só quem conhece a regra percebe que o esperado era 50%. Por isso o resultado esperado vem de uma pessoa, e de preferência antes de ler a resposta.

## Números, citações e nomes

O modelo escreve números do mesmo jeito que escreve palavras: pelo que é plausível. Uma soma precisa ser refeita na planilha ou no banco. Um percentual de mercado precisa de uma fonte que abra e diga aquilo.

Pedir a **consulta ou a fórmula** em vez do resultado é ainda melhor. A conta feita pelo banco pode ser repetida e revisada.

Nomes de pacotes e bibliotecas merecem o mesmo cuidado. Modelos inventam nomes plausíveis, e há quem publique código malicioso justamente com eles. Antes de qualquer instalação vem a pergunta: esse pacote existe no site oficial, e quem o mantém?

## Pedidos que facilitam a conferência

- "Se não tiver certeza, diga que não sabe."
- "Use só o texto abaixo e copie a frase em que se baseou."
- "Que entradas fariam esse código falhar?"

Eles reduzem respostas inventadas, mas não acabam com elas. Repetir a pergunta em outra conversa também ajuda, com um limite: respostas contraditórias indicam incerteza, e respostas iguais **não** provam acerto.

## Confusões comuns

**Pedir à IA que confira a própria resposta e parar aí.** Ela pode confirmar um erro ou "corrigir" algo certo. Serve para levantar suspeitas, e a confirmação vem de fora.

**"Funcionou, então está certo."** Funcionou no caso que foi olhado. A pergunta é quais casos ficaram de fora.

**Aceitar código que não se entende.** Quem não sabe explicar um trecho também não vai conseguir corrigi-lo. Pedir a explicação linha a linha é um bom uso da ferramenta.

## O que levar daqui

- Quem entrega responde pelo conteúdo, tenha sido escrito por IA ou não.
- Afirmação se confere na documentação. Código se confere com casos de resultado conhecido.
- O resultado esperado vem de quem conhece a regra, e não da IA que escreveu o código.
- Olhe o comum, o vazio e a fronteira.
- Quanto maior o estrago possível, maior a conferência.
