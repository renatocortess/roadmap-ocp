---
titulo: Intenções e entidades
resumo: Separar o que a pessoa quer dos dados que ela informa e entender o que muda em bots com IA generativa.
nivel: basico
tipo: aula
duracaoMin: 85
objetivos:
  - Identificar a intenção e as entidades em mensagens reais
  - Escrever frases de treinamento variadas para uma intenção
  - Decidir que dados o bot deve pedir e quais pode deduzir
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
    descricao: "Aula prática dedicada a entidades e para que servem. É de 2019, então acompanhe o raciocínio e não os menus."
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
exercicios:
  - tipo: quiz
    enunciado: "Na mensagem \"abre um pedido de monitor pro Financeiro\", qual é a separação correta?"
    opcoes:
      - texto: "Intenção: monitor. Entidades: abrir e Financeiro."
        explicacao: "Monitor é o que está sendo pedido, um dado. A intenção é a ação que a pessoa quer."
      - texto: "Intenção: abrir solicitação. Entidades: item monitor, área Financeiro."
        correta: true
        explicacao: "A ação é a intenção. O item e a área são os dados necessários para executá-la."
      - texto: "Intenção: abrir solicitação para o Financeiro. Entidades: nenhuma."
        explicacao: "Colocar a área na intenção obrigaria a criar uma intenção por área. Dado que varia é entidade."
  - tipo: quiz
    enunciado: "O bot confunde \"cancelar solicitação\" com \"consultar solicitação\". O que olhar primeiro?"
    opcoes:
      - texto: "Se o canal está cortando as mensagens mais longas."
        explicacao: "As duas frases são curtas. O canal não explica a troca entre as intenções."
      - texto: "Se a API de solicitações está lenta."
        explicacao: "A API só entra depois da interpretação, e o erro aconteceu antes."
      - texto: "Se as frases das duas são parecidas demais."
        correta: true
        explicacao: "Exemplos que só repetem \"solicitação\" não ensinam a diferença. Reforce o verbo e o objetivo de cada uma."
  - tipo: pratico
    enunciado: |
      Para a intenção **Consultar status**:

      1. Escreva 8 frases que pessoas diferentes usariam. Pelo menos 3 não podem ter a palavra "status".
      2. Liste as entidades, dizendo se são obrigatórias e o que perguntar quando faltarem.
      3. Escreva 3 frases parecidas que **não** são dessa intenção.

      Está pronto quando um colega, vendo as 11 frases misturadas, separar as 8 das 3 sem ajuda.
    solucao: |
      Frases possíveis:

      1. qual o status da solicitação 2
      2. minha solicitação já foi aprovada?
      3. cadê meu pedido de monitor
      4. a 2 andou?
      5. quero ver como está o que pedi semana passada
      6. ainda tá em análise?
      7. acompanhar solicitação
      8. alguém já olhou o pedido das cadeiras?

      | Entidade | Obrigatória? | Se faltar |
      |---|---|---|
      | Número | Não | Buscar pelas solicitações da pessoa |
      | Item | Não | Mostrar as mais recentes para escolher |

      Alguma referência é necessária, mas nenhuma em particular. Exigir o número trava quem não o guardou.

      Frases que não são dessa intenção: "quero abrir uma solicitação", "cancela a solicitação 2", "quem aprova as solicitações do TI?". Elas usam as mesmas palavras e pedem outra coisa. São as que mais ensinam onde fica o limite.
---

Uma pessoa escreve "cadê o monitor que pedi?". Ela não usou as palavras "status", "consultar" nem "solicitação". Um colega entenderia na hora. Para o bot entender, alguém precisou pensar em duas coisas: o que ela quer e que dados ela já deu.

## Intenção é o objetivo, entidade é o dado

**Intenção** (*intent*) é o que a pessoa quer fazer. **Entidade** (*entity*) é uma informação dentro da mensagem que ajuda a cumprir o objetivo.

| Mensagem | Intenção | Entidades |
|---|---|---|
| "quero pedir uma cadeira" | Abrir solicitação | item: cadeira |
| "a solicitação 2 foi aprovada?" | Consultar status | número: 2 |
| "o que está aberto no TI?" | Listar solicitações | status: Aberta, área: TI |
| "quero falar com alguém" | Falar com atendente | nenhuma |

Uma forma de separar: a intenção vira o **verbo** da ação e a entidade vira o **parâmetro**. A terceira linha poderia chamar `GET /solicitacoes?status=Aberta` e filtrar pela área.

Se você está criando uma intenção para cada área ou produto, provavelmente transformou entidade em intenção.

## Como o bot aprende a reconhecer uma intenção

Nos bots clássicos, você escreve frases de exemplo para cada intenção. O sistema compara a mensagem com elas e dá uma **pontuação de confiança**. Abaixo de um limite, nenhuma intenção é escolhida e o bot cai na resposta de "não entendi", chamada de *fallback*.

A documentação do Dialogflow CX sugere de 10 a 20 frases por intenção. A do Copilot Studio, na modalidade clássica, fala em 5 a 20 frases curtas por tópico. A quantidade ajuda menos do que a variedade. Compare:

```text
Pouco útil:                          Útil:
quero consultar o status             qual o status da 2
gostaria de consultar o status       já aprovaram meu pedido?
preciso consultar o status           cadê o monitor que pedi
queria consultar o status            a solicitação das cadeiras andou?
```

O conjunto da esquerda muda só o começo da frase. O da direita muda o vocabulário, a ordem e o dado informado. Busque essas frases nas conversas que você observou na aula 1, sem copiar dados pessoais.

## Entidades prontas, listas e sinônimos

As plataformas já reconhecem tipos comuns, como data, número e e-mail. Para o vocabulário do negócio, você cria listas com um valor oficial e seus sinônimos:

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

O formato muda em cada ferramenta, mas a ideia é a mesma. A pessoa escreve "finanças" e o sistema recebe `Financeiro`, que é o valor gravado no banco. Sem isso, a consulta não encontra nada.

## Perguntar só o que falta

Uma ação costuma precisar de vários dados. **Slot filling**, ou preenchimento de campos, é o processo de coletar os que faltam. Para abrir uma solicitação, a API espera `titulo`, `solicitante` e `area`:

```text
Pessoa: preciso de um monitor novo pro financeiro
Bot:    Vou abrir a solicitação "Monitor novo" para o Financeiro. Confirma?
```

O bot aproveitou o item e a área, e o solicitante veio do login. Um fluxo ruim perguntaria os três, um por um, e a pessoa teria que repetir o que acabou de escrever.

Para cada dado, decida nesta ordem: dá para saber sem perguntar? Já foi dito? Só então pergunte. E confirme antes de gravar.

## O que muda com IA generativa

Quando um modelo de linguagem faz a interpretação, a lista de frases perde importância. O modelo escolhe a ação lendo o nome e a **descrição** dela. No Copilot Studio, esse modo se chama orquestração generativa. Segundo a documentação, ele lida com mais de uma intenção na mesma mensagem e pede sozinho os dados que faltam.

| | Clássico | Generativo |
|---|---|---|
| O que você escreve | Frases de exemplo | Descrições claras de cada ação |
| Duas intenções juntas | Costuma pegar uma | Consegue tratar as duas |
| Falha típica | "Não entendi" | Escolhe a ação errada com segurança |
| Como testar | Frases variadas | Frases variadas, repetidas mais de uma vez |

Uma descrição como "cuida de solicitações" não separa nada. Escreva o limite: "Consulta o andamento de uma solicitação que já existe. Não abre nem cancela solicitações."

O conceito continua valendo nos dois casos. Pensar em intenção e entidade ajuda a decidir o que o bot faz e de que dados precisa, qualquer que seja a tecnologia.

## Erros comuns

**Intenções que se sobrepõem.** "Dúvida sobre pedido" e "Consultar status" disputam as mesmas frases, e o bot alterna entre elas. Junte as duas ou escreva o limite de cada uma.

**Só frases da equipe.** Quem criou o bot escreve "solicitação". Quem usa escreve "aquele negócio que pedi". Use a linguagem observada.

**Aceitar o valor sem validar.** "Dia 31 de fevereiro" ou uma área inexistente não podem seguir para a API. Confira e ofereça as opções válidas.

## O que levar daqui

- Intenção é o que a pessoa quer. Entidade é o dado que ela informa.
- Dado que varia não vira intenção nova.
- Frases variadas ensinam mais que muitas frases iguais.
- Pergunte só o que falta e confirme antes de gravar.
- Em bots generativos, a descrição de cada ação faz o papel das frases.
