---
titulo: Intenções e entidades
resumo: Separar o que a pessoa quer dos dados que ela informa e entender o que muda em bots com IA generativa.
nivel: basico
tipo: aula
duracaoMin: 60
objetivos:
  - Identificar a intenção e as entidades em uma mensagem
  - Reconhecer um bom conjunto de frases de exemplo para uma intenção
  - Decidir que dados o bot deve pedir e quais já tem
  - Explicar o que muda quando um modelo generativo faz a interpretação
videos:
  - youtubeId: "CzoI7mjhfj8"
    titulo: "Introdução ao Dialogflow para criação de Chatbots"
    canal: "IA Expert Academy"
    idioma: pt
    duracaoSeg: 646
    descricao: "Noções introdutórias de uma ferramenta em que intenções são a peça central. É de 2020 e as telas mudaram, mas o conceito é o mesmo."
  - youtubeId: "ydGVdoE0aa0"
    titulo: "DialogFlow Na Prática - Trabalhando Com Entidades"
    canal: "Canal eConhecimento"
    idioma: pt
    duracaoSeg: 982
    descricao: "Dedicado a entidades e para que servem. É de 2019, então acompanhe o raciocínio e não os menus."
referencias:
  - titulo: Compreensão de linguagem em agentes
    url: https://learn.microsoft.com/pt-br/microsoft-copilot-studio/guidance/language-understanding
    descricao: Compara a interpretação por frases de gatilho com a orquestração generativa.
    tipo: documentacao
  - titulo: Entidades e preenchimento de campos
    url: https://learn.microsoft.com/pt-br/microsoft-copilot-studio/advanced-entities-slot-filling
    descricao: Entidades prontas, entidades personalizadas e como o bot evita perguntar o que já foi dito.
    tipo: documentacao
  - titulo: Intents (Dialogflow CX)
    url: https://docs.cloud.google.com/dialogflow/cx/docs/concept/intent?hl=pt-br
    descricao: Frases de treinamento, pontuação de confiança e o caso sem correspondência.
    tipo: documentacao
  - titulo: Entidades (Dialogflow CX)
    url: https://docs.cloud.google.com/dialogflow/cx/docs/concept/entity?hl=pt-br
    descricao: Entidades do sistema e personalizadas, com valor de referência e sinônimos.
    tipo: documentacao
  - titulo: Microsoft Learn - Trabalhar com entidades e variáveis
    url: https://learn.microsoft.com/pt-br/training/modules/power-virtual-agents-entities/
    descricao: Módulo em português, no navegador, só de leitura. As unidades sobre entidades e sinônimos reforçam esta aula, e há um "Teste seus conhecimentos" no fim. Os menus são do Copilot Studio, então fique com os conceitos.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Na mensagem \"abre um pedido de monitor pro Financeiro\", qual é a separação correta?"
    opcoes:
      - texto: "Intenção: monitor. Entidades: abrir e Financeiro."
        explicacao: "Monitor é o que está sendo pedido, um dado. A intenção é a ação que a pessoa quer."
      - texto: "Intenção: abrir solicitação para o Financeiro. Entidades: nenhuma."
        explicacao: "Com a área dentro da intenção, seria preciso criar uma intenção por área."
      - texto: "Intenção: abrir solicitação. Entidades: item monitor e área Financeiro."
        correta: true
        explicacao: "A ação é a intenção. O item e a área são os dados necessários para executá-la."
      - texto: "Intenção: falar com o Financeiro. Entidade: item monitor."
        explicacao: "A pessoa não pediu contato com a área. Ela disse para quem é o pedido."
  - tipo: quiz
    enunciado: "O bot precisa reconhecer a intenção **Consultar status**. Qual conjunto de frases de exemplo ensina mais?"
    opcoes:
      - texto: "\"quero o status\", \"preciso do status\", \"gostaria do status\", \"queria o status\""
        explicacao: "Muda só o começo da frase. Quem não usar a palavra \"status\" fica de fora."
      - texto: "\"cadê meu monitor\", \"já aprovaram?\", \"status da 2\", \"o pedido das cadeiras andou?\""
        correta: true
        explicacao: "Varia o vocabulário, a ordem e o dado informado. É assim que pessoas diferentes perguntam a mesma coisa."
      - texto: "\"status da 1\", \"status da 2\", \"status da 3\", \"status da 4\""
        explicacao: "O número é um dado que varia. Repetir a mesma frase com outro número acrescenta pouco."
      - texto: "\"status\", \"abrir pedido\", \"cancelar\", \"falar com atendente\""
        explicacao: "São quatro objetivos diferentes. Juntos, ensinam o bot a confundir as intenções."
  - tipo: quiz
    enunciado: "Para abrir uma solicitação, o sistema precisa de título, solicitante e área. A pessoa está conectada e escreve: \"preciso de duas cadeiras\". O que o bot deve perguntar?"
    opcoes:
      - texto: "O título, o solicitante e a área, nessa ordem."
        explicacao: "Dois desses dados o bot já tem. Procure de onde vem cada um."
      - texto: "O solicitante e a área."
        explicacao: "A pessoa está conectada, então um desses dados já é conhecido."
      - texto: "Nada, pois já dá para gravar a solicitação."
        explicacao: "Falta um dado que não foi dito nem pode ser deduzido da mensagem."
      - texto: "Só a área."
        correta: true
        explicacao: "O título vem da mensagem, e o solicitante vem do login. Depois da área, falta só confirmar antes de gravar."
  - tipo: quiz
    enunciado: "A pessoa escreve \"pedidos abertos das finanças\". O bot entende a intenção, mas a consulta volta vazia, embora existam pedidos abertos do Financeiro. Qual é a causa mais provável?"
    opcoes:
      - texto: "\"finanças\" seguiu para a consulta sem virar o valor oficial `Financeiro`."
        correta: true
        explicacao: "O banco guarda `Financeiro`. Uma lista de sinônimos na entidade faria essa troca antes da consulta."
      - texto: "Faltam frases de exemplo na intenção de listar pedidos."
        explicacao: "A intenção foi reconhecida. O problema apareceu depois, com o dado."
      - texto: "A pontuação de confiança ficou abaixo do limite."
        explicacao: "Nesse caso, o bot diria que não entendeu, e a consulta nem aconteceria."
      - texto: "\"finanças\" deveria ser uma intenção, e não uma entidade."
        explicacao: "A área é um dado que varia. Transformá-la em intenção multiplicaria os fluxos."
  - tipo: quiz
    enunciado: "Em um bot clássico, \"cancelar solicitação\" e \"consultar solicitação\" se confundem com frequência. O que investigar primeiro?"
    opcoes:
      - texto: "Se o sistema de solicitações está lento."
        explicacao: "A consulta só acontece depois da interpretação, e o erro foi antes."
      - texto: "Se o canal está cortando as mensagens longas."
        explicacao: "As duas frases são curtas. O canal não explica a troca."
      - texto: "Se as frases de exemplo das duas são parecidas demais."
        correta: true
        explicacao: "Exemplos que só repetem \"solicitação\" não ensinam a diferença. Ela está no verbo e no objetivo de cada uma."
      - texto: "Se falta uma entidade para o número da solicitação."
        explicacao: "O número diz de qual solicitação se fala. Ele não separa cancelar de consultar."
  - tipo: quiz
    enunciado: "Em um bot com IA generativa, a ação de consulta tem a descrição \"Cuida de solicitações\", e o bot a aciona até quando alguém quer cancelar. Qual descrição corrige o problema?"
    opcoes:
      - texto: "\"Cuida de solicitações com muita atenção e precisão.\""
        explicacao: "O adjetivo não diz ao modelo quando usar a ação e quando não usar."
      - texto: "\"Consulta o andamento de uma solicitação existente. Não abre nem cancela.\""
        correta: true
        explicacao: "Diz o que a ação faz e onde ela termina. O modelo escolhe lendo o nome e a descrição."
      - texto: "\"Cuida de solicitações, status, cancelamentos, aberturas e dúvidas.\""
        explicacao: "Amplia ainda mais o alcance, e a ação passaria a disputar todos os pedidos."
      - texto: "\"Ação 3: usar depois das ações 1 e 2.\""
        explicacao: "A ordem não informa o objetivo. O modelo continuaria sem saber para que ela serve."
---

Uma pessoa escreve "cadê o monitor que pedi?". Ela não usou as palavras "status", "consultar" nem "solicitação". Um colega entenderia na hora. Para um bot entender, alguém precisou pensar em duas coisas: o que ela quer e que dados ela já deu.

As conversas desta aula são inventadas e usam um bot imaginário.

## Intenção é o objetivo, entidade é o dado

**Intenção** (*intent*) é o que a pessoa quer fazer. **Entidade** (*entity*) é uma informação dentro da mensagem que ajuda a cumprir o objetivo.

| Mensagem | Intenção | Entidades |
|---|---|---|
| "quero pedir uma cadeira" | Abrir solicitação | item: cadeira |
| "a solicitação 2 foi aprovada?" | Consultar status | número: 2 |
| "o que está aberto no TI?" | Listar solicitações | status: Aberta, área: TI |
| "quero falar com alguém" | Falar com atendente | nenhuma |

Uma forma de separar: a intenção vira o **verbo** da ação, e a entidade vira o **parâmetro**. A terceira linha poderia chamar `GET /solicitacoes?status=Aberta` e filtrar pela área.

Um sinal de alerta: se há uma intenção para cada área ou produto, um dado provavelmente virou intenção. "Abrir para o TI", "Abrir para o Financeiro" e "Abrir para Operações" são uma intenção só, com uma entidade que varia.

## Como um bot clássico reconhece a intenção

Nos bots clássicos, alguém escreve frases de exemplo para cada intenção. O sistema compara a mensagem com elas e calcula uma **pontuação de confiança**. Abaixo de um limite, nenhuma intenção é escolhida, e o bot cai na resposta de "não entendi", chamada de *fallback*.

A documentação do Dialogflow CX sugere de 10 a 20 frases por intenção. A do Copilot Studio, na modalidade clássica, fala em 5 a 20 frases curtas por assunto. A quantidade ajuda menos do que a variedade. Compare:

```text
Pouco útil:                          Útil:
quero consultar o status             qual o status da 2
gostaria de consultar o status       já aprovaram meu pedido?
preciso consultar o status           cadê o monitor que pedi
queria consultar o status            a solicitação das cadeiras andou?
```

O conjunto da esquerda muda só o começo da frase. O da direita muda o vocabulário, a ordem e o dado informado. Ele ensina o que há de comum entre jeitos diferentes de perguntar.

Tão úteis quanto os exemplos são as frases parecidas que **não** pertencem à intenção:

| Frase | Intenção |
|---|---|
| "a solicitação 2 andou?" | Consultar status |
| "cancela a solicitação 2" | Cancelar |
| "quem aprova as solicitações do TI?" | Dúvida sobre o processo |

As três têm a mesma palavra-chave e pedem coisas diferentes. É nelas que se vê onde fica o limite. Quando duas intenções compartilham quase as mesmas frases, o bot alterna entre elas.

## Entidades, listas e sinônimos

As plataformas já reconhecem tipos comuns, como data, número e e-mail. Para o vocabulário do negócio, usam-se listas com um valor oficial e seus sinônimos:

```json
{
  "entidade": "area",
  "valores": [
    { "valor": "Operações", "sinonimos": ["operação", "ops", "operacional"] },
    { "valor": "Financeiro", "sinonimos": ["finanças", "fin", "contas"] },
    { "valor": "TI", "sinonimos": ["tecnologia", "informática", "suporte"] }
  ]
}
```

A pessoa escreve "finanças", e o sistema recebe `Financeiro`, que é o valor gravado no banco:

| Mensagem | Com a lista | Sem a lista |
|---|---|---|
| "pedidos das finanças" | Consulta `Financeiro` e encontra | Consulta `finanças` e volta vazia |

Sem o sinônimo, a intenção está certa, a consulta funciona e a resposta é inútil. É um erro difícil de perceber, porque nada falhou.

## Perguntar só o que falta

Uma ação costuma precisar de vários dados. **Slot filling**, ou preenchimento de campos, é o processo de coletar os que faltam. Para abrir uma solicitação, a API espera `titulo`, `solicitante` e `area`:

```text
Pessoa: preciso de um monitor novo pro financeiro
Bot:    Vou abrir a solicitação "Monitor novo" para o Financeiro. Confirma?
```

| Dado | De onde veio |
|---|---|
| Título | Da mensagem |
| Área | Da mensagem, pela lista de sinônimos |
| Solicitante | Do login |

Um fluxo ruim perguntaria os três, um por um, e a pessoa teria que repetir o que acabou de escrever. Para cada dado, a ordem das perguntas é: dá para saber sem perguntar? Já foi dito? Só então pergunte. E confirme antes de gravar.

Nem todo dado útil é obrigatório. Para consultar um status, exigir o número trava quem não o guardou. O item ou a lista das mais recentes também servem.

## O que muda com IA generativa

Quando um modelo de linguagem faz a interpretação, a lista de frases perde importância. O modelo escolhe a ação lendo o nome e a **descrição** dela. No Copilot Studio, esse modo se chama orquestração generativa. Segundo a documentação, ele lida com mais de uma intenção na mesma mensagem e pede sozinho os dados que faltam.

| | Clássico | Generativo |
|---|---|---|
| O que se escreve | Frases de exemplo | Descrições claras de cada ação |
| Duas intenções juntas | Costuma pegar uma | Consegue tratar as duas |
| Falha típica | "Não entendi" | Escolhe a ação errada com segurança |
| Como testar | Frases variadas | Frases variadas, repetidas mais de uma vez |

Uma descrição como "cuida de solicitações" não separa nada. Compare com: "Consulta o andamento de uma solicitação que já existe. Não abre nem cancela solicitações." A segunda diz o que a ação faz **e** onde ela termina.

Pensar em intenção e entidade continua valendo nos dois casos, porque ajuda a decidir o que o bot faz e de que dados precisa.

## Confusões comuns

**"Vou usar as frases que o time usa."** Quem criou o bot escreve "solicitação". Quem usa escreve "aquele negócio que pedi".

**"O bot reconheceu a data, então ela é válida."** "Dia 31 de fevereiro" ou uma área inexistente não podem seguir para o sistema. O dado ainda precisa ser conferido.

**"Com IA generativa, não preciso definir nada."** O trabalho mudou de lugar. Descrições vagas geram escolhas erradas, e com um tom confiante.

## O que levar daqui

- Intenção é o que a pessoa quer. Entidade é o dado que ela informa.
- Dado que varia não vira intenção nova.
- Frases variadas ensinam mais que muitas frases iguais.
- Pergunte só o que falta e confirme antes de gravar.
- Em bots generativos, a descrição de cada ação faz o papel das frases.
