---
titulo: Escrever bons prompts
resumo: Montar pedidos com contexto, objetivo, formato e exemplos, e melhorar um prompt fraco em poucas rodadas.
nivel: basico
tipo: aula
duracaoMin: 90
objetivos:
  - Montar um prompt com contexto, objetivo, formato da resposta e exemplos
  - Reescrever um pedido vago até ele produzir uma resposta utilizável
  - Usar exemplos para fixar o formato de uma classificação
  - Decidir quando ajustar o prompt e quando recomeçar a conversa
videos:
  - youtubeId: "IMt8IFYPVFw"
    titulo: "Engenharia de Prompt - Prompts Básicos, Exemplos e Exercícios - 02"
    canal: "Bóson Treinamentos"
    idioma: pt
    duracaoSeg: 1209
    descricao: "Mostra prompts sem exemplo, com um exemplo e com vários exemplos, além de tarefas de transformação de texto. Acompanhe repetindo os pedidos na ferramenta."
  - youtubeId: "TwYuO6bsigQ"
    titulo: "ENGENHARIA DE PROMPT | Tudo Que Você Precisa Saber"
    canal: "Adriano Couto"
    idioma: pt
    duracaoSeg: 664
    descricao: "Visão geral de engenharia de prompt em onze minutos. Bom como revisão depois de praticar."
referencias:
  - titulo: Práticas recomendadas de prompts
    url: https://platform.claude.com/docs/pt-BR/build-with-claude/prompt-engineering/claude-prompting-best-practices
    descricao: Clareza, contexto, exemplos e separação de partes do pedido. As ideias gerais valem para outros modelos.
    tipo: documentacao
  - titulo: Escrever prompts (Microsoft Learn)
    url: https://learn.microsoft.com/pt-br/training/modules/fundamentals-generative-ai/6-writing-prompts
    descricao: Unidade curta sobre prompt de sistema, prompt do usuário e dicas de escrita.
    tipo: curso
  - titulo: O que é engenharia de prompt
    url: https://cloud.google.com/discover/what-is-prompt-engineering?hl=pt-br
    descricao: Resumo dos tipos de prompt, como zero-shot e few-shot, com exemplos.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Você quer que o modelo classifique textos de solicitações em `Compra`, `Acesso` ou `Manutenção`, sempre com uma palavra só. O que mais ajuda a fixar esse formato?"
    opcoes:
      - texto: "Escrever que a tarefa é muito importante e pedir máxima atenção."
        explicacao: "Ênfase não informa como a resposta deve ser."
      - texto: "Pedir que ele seja criativo na classificação."
        explicacao: "Criatividade é o oposto do que se quer em uma lista fechada de categorias."
      - texto: "Dar alguns exemplos de texto com a categoria esperada, incluindo um caso difícil."
        correta: true
        explicacao: "Exemplos mostram o formato e o critério ao mesmo tempo. Os casos difíceis ensinam onde fica o limite entre categorias."
  - tipo: quiz
    enunciado: "Qual pedido tem mais chance de gerar uma resposta utilizável de primeira?"
    opcoes:
      - texto: "\"Esta consulta T-SQL deveria listar solicitações abertas há mais de 7 dias, mas traz todas. Explique a causa em até 5 linhas e mostre só a linha corrigida.\" (com a consulta)"
        correta: true
        explicacao: "Informa o esperado, o obtido, a tecnologia e o formato. O modelo não precisa adivinhar nada."
      - texto: "\"Conserta essa query pra mim, por favor, é urgente e o chefe está esperando.\" (com a consulta)"
        explicacao: "Falta dizer o que está errado e o que se espera. O modelo vai supor um problema, que pode não ser o seu."
      - texto: "\"Você é o maior especialista em SQL do mundo. Melhore a consulta abaixo.\" (com a consulta)"
        explicacao: "Dar um papel pode ajustar o tom, mas \"melhore\" não diz em quê: velocidade, leitura ou resultado."
  - tipo: pratico
    enunciado: |
      Pegue este pedido vago e melhore em três rodadas, guardando o prompt e a resposta de cada uma:

      > Faz um resumo dessas solicitações.

      Use estes dados inventados:

      ```text
      1 | Trocar monitor | Ana | TI | Aberta | 2026-03-02
      2 | Comprar cadeiras | Bruno | Operações | Em análise | 2026-03-03
      3 | Acesso ao relatório de custos | Carla | Financeiro | Aberta | 2026-03-05
      ```

      Está pronto quando a resposta puder ser colada em um e-mail para a gestora sem edição e com os números corretos.
    solucao: |
      Uma versão final possível:

      ```text
      Contexto: sou estagiário e envio um resumo semanal de solicitações internas para a gestora.
      Tarefa: resuma as solicitações abaixo.
      Formato: uma frase com o total e a quantidade por status. Depois, uma lista com as que estão "Aberta", da mais antiga para a mais nova, com título, solicitante e data em dd/mm/aaaa.
      Regras: use só os dados abaixo. Se faltar alguma informação, escreva "não informado".

      Dados (id | título | solicitante | área | status | data):
      1 | Trocar monitor | Ana | TI | Aberta | 2026-03-02
      2 | Comprar cadeiras | Bruno | Operações | Em análise | 2026-03-03
      3 | Acesso ao relatório de custos | Carla | Financeiro | Aberta | 2026-03-05
      ```

      Confira na mão: são 3 no total, 2 abertas e 1 em análise. A lista deve ter Ana (02/03/2026) e Carla (05/03/2026), nessa ordem.

      O que mudou o resultado foi dizer quem vai ler, descrever as colunas e fixar o formato. Se a sua terceira versão só ficou mais educada ou mais longa, ela ainda não resolveu a causa.
---

Você pede "explica essa consulta" e recebe três páginas sobre a história do SQL. O modelo não errou: faltou dizer o que você queria. Um **prompt** é o texto que você envia ao modelo, e quase toda resposta ruim começa por algo que ficou só na sua cabeça.

## Escreva para alguém competente que chegou hoje

Imagine uma pessoa nova na equipe: sabe muito, mas não conhece o projeto, a tabela nem quem vai ler. É essa a situação do modelo em toda conversa nova.

Isso dá um teste rápido. Mostre o prompt a um colega que não conhece o assunto. Se ele perguntaria algo antes de começar, coloque a resposta no texto.

## As quatro partes de um pedido

| Parte | Responde a | Exemplo |
|---|---|---|
| Contexto | Onde estou e com o quê? | "Tabela `dbo.Solicitacoes` no SQL Server" |
| Objetivo | O que quero no fim? | "Entender por que o total veio dobrado" |
| Formato | Como deve ser a resposta? | "Até 5 linhas, depois a consulta corrigida" |
| Exemplos | Como é uma resposta boa? | Um ou mais pares de entrada e saída |

Você não precisa sempre das quatro. Para uma dúvida curta, objetivo e contexto bastam. Exemplos valem a pena quando o formato é rígido ou o critério é difícil de descrever.

## Antes e depois

Antes:

```text
minha query tá errada, arruma

SELECT Area, COUNT(*) FROM dbo.Solicitacoes WHERE Status = 'Aberta'
```

O modelo consegue adivinhar que falta um `GROUP BY`. Mas não sabe se você quer ver áreas sem solicitação aberta, qual é o banco nem se você quer aprender ou só copiar.

Depois:

```text
Contexto: SQL Server, tabela dbo.Solicitacoes (Id, Titulo, Solicitante, Area, Status, CriadaEm).
Objetivo: contar as solicitações com status "Aberta" por área. A consulta abaixo dá erro.
Formato: explique a causa em até 3 linhas e depois mostre a consulta corrigida.
Estou aprendendo, então diga também como eu reconheceria esse erro sozinho.

SELECT Area, COUNT(*) FROM dbo.Solicitacoes WHERE Status = 'Aberta'
```

Uma resposta correta para esse pedido traz esta consulta:

```sql
SELECT Area, COUNT(*) AS Abertas
FROM dbo.Solicitacoes
WHERE Status = 'Aberta'
GROUP BY Area;
```

Cada linha do pedido evitou uma suposição. A estrutura da tabela impede que o modelo invente colunas. O limite de linhas evita a aula de história. A última frase muda o tipo de resposta, de conserto para explicação.

Dizer o motivo também ajuda. "Seja breve, porque vou ler no celular durante uma reunião" orienta melhor que só "seja breve".

## Exemplos ensinam o formato

Pedir sem exemplo se chama **zero-shot**. Com alguns exemplos, **few-shot**. A segunda forma é a mais indicada quando a saída vai alimentar um fluxo ou uma planilha:

```text
Classifique cada texto em Compra, Acesso ou Manutenção. Responda só com a categoria.

Texto: "Preciso de duas cadeiras novas"
Categoria: Compra

Texto: "A cadeira da sala 2 quebrou o braço"
Categoria: Manutenção

Texto: "Não consigo abrir a pasta do Financeiro"
Categoria: Acesso

Texto: "O monitor da recepção está piscando"
Categoria:
```

Os dois primeiros exemplos falam de cadeira de propósito. Eles mostram que o critério é o que a pessoa precisa, e não o objeto citado. Use exemplos variados: se os três fossem de compra, o modelo tenderia a responder compra.

## Separe instrução de material

Quando colar um texto longo, marque onde ele começa e termina. Isso evita que uma frase do documento seja lida como parte do pedido:

```text
Resuma em 3 tópicos o e-mail que está entre as marcas <email> e </email>.

<email>
Olá, a reunião mudou para quinta...
</email>
```

Prefira dizer o que fazer. "Escreva em parágrafos curtos" funciona melhor que "não use listas", porque aponta um destino em vez de proibir um caminho.

## Melhorar em rodadas

O primeiro prompt raramente é o último. Leia a resposta, ache o que faltou e mude **uma coisa por vez**, para saber o que fez efeito. Se a conversa acumulou correções e idas e vindas, junte o que aprendeu em um prompt único e abra outra conversa.

Guarde os prompts que funcionam em um arquivo. Eles viram modelos para a próxima vez.

## Erros comuns

**Pedir cinco coisas de uma vez.** A resposta cobre tudo pela metade. Divida em etapas e confira cada uma antes da próxima.

**Omitir o erro.** "Não funciona" obriga o modelo a supor. Cole a mensagem completa, o que você esperava e o que aconteceu.

**Fazer a pergunta que já traz a resposta.** "O problema é o índice, certo?" convida à concordância. Pergunte "quais são as causas possíveis e como testo cada uma?".

**Colar dado real para dar contexto.** A estrutura da tabela e duas linhas inventadas quase sempre bastam. A aula 4 trata disso.

## O que levar daqui

- Escreva para alguém competente que não conhece o seu projeto.
- Contexto, objetivo e formato resolvem a maioria dos casos.
- Use exemplos variados quando o formato precisa ser sempre igual.
- Separe com marcas o que é instrução e o que é material.
- Mude uma coisa por rodada e guarde o que funcionou.
