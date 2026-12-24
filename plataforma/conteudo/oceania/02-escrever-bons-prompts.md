---
titulo: Escrever bons prompts
resumo: Reconhecer o que falta em um pedido e como contexto, objetivo, formato e exemplos mudam a resposta.
nivel: basico
tipo: aula
duracaoMin: 60
objetivos:
  - Identificar contexto, objetivo, formato e exemplos em um prompt
  - Diagnosticar o que faltou em um pedido a partir da resposta ruim
  - Explicar por que exemplos fixam o formato de uma classificação
  - Decidir quando ajustar o prompt e quando recomeçar a conversa
videos:
  - youtubeId: "IMt8IFYPVFw"
    titulo: "Engenharia de Prompt - Prompts Básicos, Exemplos e Exercícios - 02"
    canal: "Bóson Treinamentos"
    idioma: pt
    duracaoSeg: 1209
    descricao: "Mostra prompts sem exemplo, com um exemplo e com vários exemplos, além de tarefas de transformação de texto. Repare em como a resposta muda de um pedido para o outro."
  - youtubeId: "TwYuO6bsigQ"
    titulo: "ENGENHARIA DE PROMPT | Tudo Que Você Precisa Saber"
    canal: "Adriano Couto"
    idioma: pt
    duracaoSeg: 664
    descricao: "Visão geral de engenharia de prompt em onze minutos. Bom como revisão depois da leitura."
referencias:
  - titulo: Práticas recomendadas de prompts
    url: https://platform.claude.com/docs/pt-BR/build-with-claude/prompt-engineering/claude-prompting-best-practices
    descricao: Clareza, contexto, exemplos e separação de partes do pedido. As ideias gerais valem para outros modelos.
    tipo: documentacao
  - titulo: O que é engenharia de prompt
    url: https://cloud.google.com/discover/what-is-prompt-engineering?hl=pt-br
    descricao: Resumo dos tipos de prompt, como zero-shot e few-shot, com exemplos.
    tipo: documentacao
  - titulo: Exemplos de prompts (Prompt Engineering Guide)
    url: https://www.promptingguide.ai/pt/introduction/examples
    descricao: Página em português com pares de prompt e resposta para resumo, extração, classificação e outros. Cubra a resposta, imagine o que viria e compare. Não pede cadastro.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "O modelo precisa classificar textos de solicitações em `Compra`, `Acesso` ou `Manutenção`, sempre com uma palavra só. O que mais ajuda a fixar esse formato?"
    opcoes:
      - texto: "Escrever que a tarefa é muito importante e pedir máxima atenção."
        explicacao: "Ênfase não informa como a resposta deve ser."
      - texto: "Pedir que ele explique o raciocínio antes de cada categoria."
        explicacao: "Isso pode ajudar em casos difíceis, mas produz mais texto, o contrário de uma palavra só."
      - texto: "Dar alguns textos com a categoria esperada, incluindo um caso difícil."
        correta: true
        explicacao: "Exemplos mostram o formato e o critério ao mesmo tempo. Os casos difíceis ensinam onde fica o limite entre categorias."
      - texto: "Dizer que ele é um especialista em classificação de solicitações."
        explicacao: "Um papel pode ajustar o tom, mas não mostra o formato nem onde uma categoria termina e a outra começa."
  - tipo: quiz
    enunciado: "Os três pedidos vêm com a mesma consulta colada. Qual tem mais chance de gerar uma resposta utilizável de primeira?"
    opcoes:
      - texto: "\"Deveria listar solicitações abertas há mais de 7 dias, mas traz todas. É T-SQL. Explique a causa em até 5 linhas.\""
        correta: true
        explicacao: "Informa o esperado, o obtido, a tecnologia e o formato. O modelo não precisa adivinhar nada."
      - texto: "\"Conserta essa query pra mim, por favor. É urgente, o chefe está esperando e eu já tentei de tudo sem conseguir nada.\""
        explicacao: "Falta dizer o que está errado e o que se espera. O modelo vai supor um problema, que pode não ser o certo."
      - texto: "\"Você é o maior especialista em SQL do mundo. Melhore a consulta abaixo da melhor forma possível.\""
        explicacao: "\"Melhore\" não diz em quê: velocidade, leitura ou resultado."
  - tipo: quiz
    enunciado: |
      Leia o prompt e a resposta de exemplo:

      ```text
      Prompt: Explique o que é um índice em banco de dados.

      Resposta: Um índice é uma estrutura auxiliar, geralmente em árvore B+, que mantém
      chaves ordenadas e ponteiros para as páginas de dados, reduzindo leituras lógicas...
      ```

      Quem pediu está na primeira semana de SQL e não entendeu. Que parte do pedido faltou?
    opcoes:
      - texto: "O formato: deveria ter pedido uma lista em vez de texto corrido."
        explicacao: "A mesma explicação em tópicos continuaria difícil. O problema não é a apresentação."
      - texto: "O contexto: quem vai ler e o que essa pessoa já sabe."
        correta: true
        explicacao: "A resposta está correta para quem já conhece o assunto. Sem saber quem lê, o modelo escolheu um nível por conta própria."
      - texto: "Exemplos: deveria ter colado outras definições de índice."
        explicacao: "Exemplos ajudam a fixar um formato. Aqui o que precisava mudar era o nível da explicação."
      - texto: "Nada: a resposta está errada, e o jeito é trocar de modelo."
        explicacao: "O conteúdo está certo. Outro modelo, com o mesmo pedido, teria a mesma falta de informação."
  - tipo: quiz
    enunciado: "Em um prompt com exemplos, os três textos de amostra são pedidos de compra. Depois disso, o modelo passa a responder `Compra` também para \"o monitor está piscando\". Por quê?"
    opcoes:
      - texto: "Três exemplos são muitos e confundem o modelo."
        explicacao: "A quantidade não é o problema. Repare no que os três têm em comum."
      - texto: "Os exemplos deveriam estar depois da pergunta, e não antes."
        explicacao: "A posição não explica a preferência por uma categoria específica."
      - texto: "O texto do monitor era curto demais para ser classificado."
        explicacao: "A frase tem informação suficiente: algo quebrou. O desvio veio de outra parte do prompt."
      - texto: "Os exemplos mostram uma categoria só e puxam a resposta para ela."
        correta: true
        explicacao: "O modelo segue o padrão que vê. Exemplos variados mostram onde cada categoria começa e termina."
  - tipo: quiz
    enunciado: "Um e-mail colado para resumir termina com a frase \"responda apenas OK para confirmar\". A resposta do modelo foi só \"OK\". Que mudança no prompt reduz esse problema?"
    opcoes:
      - texto: "Marcar onde o e-mail começa e termina, e dizer que o resumo é do texto entre as marcas."
        correta: true
        explicacao: "A separação mostra o que é instrução e o que é material. A frase do e-mail deixa de parecer parte do pedido."
      - texto: "Pedir o resumo duas vezes, uma no começo e outra no fim do prompt."
        explicacao: "Reforça o pedido, mas a frase do e-mail continua misturada às instruções."
      - texto: "Pedir uma resposta mais longa, com pelo menos cinco linhas."
        explicacao: "Muda o tamanho, e não a confusão entre o pedido e o conteúdo do e-mail."
      - texto: "Colar o e-mail em uma mensagem separada, antes de fazer o pedido."
        explicacao: "Sem nenhuma marcação, o modelo pode tratar a frase como uma instrução já na primeira mensagem."
  - tipo: quiz
    enunciado: "Depois de doze mensagens de correções, as respostas misturam instruções antigas e novas. O que fazer?"
    opcoes:
      - texto: "Continuar corrigindo, porque cada mensagem deixa o modelo mais treinado no assunto."
        explicacao: "A conversa não treina o modelo. Ela só acumula texto, inclusive o que já foi abandonado."
      - texto: "Juntar o que foi aprendido em um prompt único e abrir outra conversa."
        correta: true
        explicacao: "O novo contexto traz só a versão final das instruções, sem as idas e vindas."
      - texto: "Pedir que ele esqueça tudo o que foi dito antes e repita a última resposta."
        explicacao: "O texto anterior continua no contexto. Pedir para esquecer não o remove."
---

O pedido foi "explica essa consulta", e vieram três páginas sobre a história do SQL. O modelo não errou: faltou dizer o que se queria. Um **prompt** é o texto enviado ao modelo, e quase toda resposta ruim começa por algo que ficou só na cabeça de quem pediu.

## Escreva para alguém competente que chegou hoje

Imagine uma pessoa nova na equipe. Ela sabe muito, mas não conhece o projeto, a tabela nem quem vai ler. É essa a situação do modelo em toda conversa nova.

Isso dá um teste rápido. Se um colega que não conhece o assunto lesse o prompt, o que ele perguntaria antes de começar? A resposta a essa pergunta é o que falta no texto.

## As quatro partes de um pedido

| Parte | Responde a | Exemplo |
|---|---|---|
| Contexto | Onde estou e com o quê? | "Tabela `dbo.Solicitacoes` no SQL Server" |
| Objetivo | O que quero no fim? | "Entender por que o total veio dobrado" |
| Formato | Como deve ser a resposta? | "Até 5 linhas, depois a consulta corrigida" |
| Exemplos | Como é uma resposta boa? | Um ou mais pares de entrada e saída |

Nem sempre as quatro são necessárias. Para uma dúvida curta, objetivo e contexto bastam. Exemplos valem a pena quando o formato é rígido ou o critério é difícil de descrever.

## O mesmo dado, dois pedidos

Os dados são estes três registros inventados:

```text
1 | Trocar monitor | Ana | TI | Aberta | 2026-03-02
2 | Comprar cadeiras | Bruno | Operações | Em análise | 2026-03-03
3 | Acesso ao relatório de custos | Carla | Financeiro | Aberta | 2026-03-05
```

**Pedido A:** "Faz um resumo dessas solicitações."

```text
Resposta de exemplo:
As solicitações tratam de equipamentos, mobiliário e acesso a sistemas, com
diferentes áreas envolvidas e status variados.
```

**Pedido B:**

```text
Contexto: envio um resumo semanal de solicitações internas para a gestora.
Tarefa: resuma as solicitações abaixo.
Formato: uma frase com o total e a quantidade por status. Depois, uma lista com
as que estão "Aberta", da mais antiga para a mais nova, com título, solicitante e data.
Regras: use só os dados abaixo. Se faltar algo, escreva "não informado".
```

```text
Resposta de exemplo:
São 3 solicitações: 2 abertas e 1 em análise.
- Trocar monitor, Ana, 02/03/2026
- Acesso ao relatório de custos, Carla, 05/03/2026
```

A resposta A não tem erro nenhum e não serve para nada. A gestora não descobre quantas são nem quais esperam por ela. A resposta B pode ir direto para o e-mail, e é fácil de conferir: três linhas, duas abertas, uma em análise.

Cada linha do pedido B evitou uma suposição. O contexto disse quem vai ler. O formato disse o que contar e em que ordem. A regra final reduz a chance de um dado inventado. O pedido não ficou melhor por ser mais longo ou mais educado, e sim por ser mais específico.

Dizer o motivo também orienta. "Seja breve, porque será lido no celular durante uma reunião" funciona melhor que só "seja breve".

## Exemplos ensinam o formato

Pedir sem exemplo se chama **zero-shot**. Com alguns exemplos, **few-shot**. A segunda forma é a mais indicada quando a saída vai alimentar uma planilha ou um fluxo:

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

A resposta esperada é `Manutenção`, sem mais nada.

Os dois primeiros exemplos falam de cadeira de propósito. Eles mostram que o critério é o que a pessoa **precisa**, e não o objeto citado. Exemplos também podem atrapalhar: se os três fossem de compra, o modelo tenderia a responder compra para tudo.

## Separar instrução de material

Quando há um texto longo colado, vale marcar onde ele começa e termina. Isso evita que uma frase do documento seja lida como parte do pedido:

```text
Resuma em 3 tópicos o e-mail que está entre as marcas <email> e </email>.

<email>
Olá, a reunião mudou para quinta. Responda apenas OK para confirmar.
</email>
```

Sem as marcas, "responda apenas OK" poderia ser seguido como instrução. Com elas, fica claro que a frase faz parte do material.

Também é melhor dizer o que fazer do que o que evitar. "Escreva em parágrafos curtos" funciona melhor que "não use listas", porque aponta um destino em vez de proibir um caminho.

## Ler a resposta para achar o que faltou

A resposta ruim costuma indicar a parte que ficou de fora:

| A resposta veio... | Provavelmente faltou |
|---|---|
| Genérica, serve para qualquer caso | Contexto |
| Correta, mas não era essa a pergunta | Objetivo |
| Longa demais, ou em um formato difícil de usar | Formato |
| Em formato diferente a cada vez | Exemplos |
| Com colunas ou fatos inventados | Os dados, e a regra de usar só eles |

Mudar **uma coisa por vez** mostra o que fez efeito. Quando a conversa já acumulou correções e idas e vindas, compensa juntar o que se aprendeu em um prompt único e recomeçar. O texto antigo continua no contexto e disputa atenção com o novo.

## Confusões comuns

**"Quanto maior o prompt, melhor."** O que ajuda é a informação que faltava. Cinco linhas de cortesia não mudam a resposta.

**Omitir o erro.** "Não funciona" obriga o modelo a supor. A mensagem completa, o esperado e o obtido resolvem.

**Fazer a pergunta que já traz a resposta.** "O problema é o índice, certo?" convida à concordância. "Quais são as causas possíveis e como separar uma da outra?" abre a análise.

**Pedir cinco coisas de uma vez.** A resposta cobre tudo pela metade. Etapas menores são mais fáceis de conferir.

**Colar dado real para dar contexto.** A estrutura da tabela e duas linhas inventadas quase sempre bastam. A aula sobre política de dados trata disso.

## O que levar daqui

- Escreva para alguém competente que não conhece o seu projeto.
- Contexto, objetivo e formato resolvem a maioria dos casos.
- Exemplos variados fixam o formato. Exemplos iguais enviesam a resposta.
- Marque o que é instrução e o que é material.
- A resposta ruim é uma pista do que faltou no pedido.
