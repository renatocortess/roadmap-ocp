---
titulo: "Studio e Functions"
resumo: "Ler um atendimento desenhado em blocos, entender o que uma Function faz e decidir onde cada regra deve ficar."
nivel: intermediario
tipo: aula
duracaoMin: 65
objetivos:
  - "Prever o caminho de uma pessoa em um fluxo do Studio"
  - "Ler uma Function e dizer o que ela devolve ao fluxo"
  - "Escolher a visibilidade correta de uma Function"
  - "Decidir entre Studio, Functions e a API da empresa"
videos:
  - youtubeId: "0I-VekOzThg"
    titulo: "Chatbots: Boas práticas + criando um no WhatsApp com o Twilio Studio"
    canal: "Nina Talks"
    idioma: pt
    duracaoSeg: 1508
    descricao: "Começa por boas práticas de conversa e mostra um chatbot completo sendo montado no Studio, em português. É de 2022: o visual da tela mudou, e os blocos são os mesmos."
referencias:
  - titulo: "Primeiros passos no Studio"
    url: https://www.twilio.com/docs/studio/user-guide/get-started
    descricao: "Vocabulário, tela, variáveis e publicação de um fluxo. Em inglês."
    tipo: documentacao
  - titulo: "Bloco Send & Wait For Reply"
    url: https://www.twilio.com/docs/studio/widget-library/send-wait-reply
    descricao: "O bloco que pergunta e espera, com o prazo padrão e as saídas possíveis. Em inglês."
    tipo: documentacao
  - titulo: "Execução de uma Function"
    url: https://www.twilio.com/docs/serverless/functions-assets/functions/invocation
    descricao: "O que são context, event e callback, com exemplos. Em inglês."
    tipo: documentacao
  - titulo: "Visibilidade de Functions e Assets"
    url: https://www.twilio.com/docs/serverless/functions-assets/visibility
    descricao: "Diferença entre pública, protegida e privada. Em inglês."
    tipo: documentacao
  - titulo: "Excalidraw"
    url: https://excalidraw.com/
    descricao: "Opcional, sem cadastro. Um quadro para desenhar no navegador. Desenhe um fluxo de atendimento com caixas e setas e confira se toda pergunta tem uma seta para a falta de resposta."
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Uma Function consulta dados internos, e só o fluxo do Studio deve chamá-la. Qual visibilidade usar?"
    opcoes:
      - texto: "Pública, com um endereço difícil de adivinhar"
        explicacao: "Endereço secreto vaza em logs e capturas de tela. Pública quer dizer que qualquer pessoa pode chamar."
      - texto: "Protegida"
        correta: true
        explicacao: "A Twilio só aceita chamadas com a assinatura dela, e o Studio assina as suas. Quem chamar de fora é recusado."
      - texto: "Privada, a mais fechada das três"
        explicacao: "Uma Function privada não tem endereço: só outras Functions do mesmo serviço a usam. O Studio não consegue chamá-la."
  - tipo: quiz
    enunciado: "No fluxo desta aula, a pessoa responde `amanhã` à primeira pergunta e `12` à segunda. O que ela recebe por último?"
    opcoes:
      - texto: "`Não entendi. Envie só o número, por exemplo 12.`"
        explicacao: "Essa mensagem apareceu no meio do caminho, depois da primeira resposta. Siga o que acontece com a segunda."
      - texto: "`Não consegui consultar agora. Escreva de novo quando quiser.`"
        explicacao: "Esse é o fim de quem não respondeu ou errou duas vezes. Aqui a segunda resposta foi um número."
      - texto: "Nada, porque a primeira resposta inválida encerra a conversa"
        explicacao: "O fluxo prevê uma segunda chance. Veja para onde vai a saída \"não é número\" do primeiro teste."
      - texto: "`Você consultou a solicitação 12.`"
        correta: true
        explicacao: "`amanhã` leva à segunda pergunta. `12` passa no segundo teste e chega à confirmação, que lê a segunda resposta."
  - tipo: quiz
    enunciado: "No bloco **Send & Wait For Reply**, a pessoa não respondeu no prazo, e a saída de falta de resposta não está ligada a nada. O que acontece?"
    opcoes:
      - texto: "A conversa termina, sem nenhum aviso para a pessoa."
        correta: true
        explicacao: "O bloco segue por aquela saída, e ela não leva a lugar algum. A pessoa fica sem saber que acabou."
      - texto: "O fluxo repete a pergunta até que ela responda."
        explicacao: "Só repetiria se a saída voltasse ao bloco. Alguém teria de desenhar essa ligação."
      - texto: "O fluxo fica parado até ela escrever, sem prazo."
        explicacao: "O bloco tem um prazo, e o padrão é de uma hora. O enunciado diz que ele passou."
      - texto: "O Studio impede a publicação de um fluxo assim."
        explicacao: "Saídas soltas são permitidas. Por isso o descuido só aparece com uma pessoa de verdade."
  - tipo: quiz
    enunciado: "O fluxo chama a Function desta aula com `numero` igual a `doze`. Com o texto `Solicitação {{widgets.pergunta.inbound.Body}}: {{widgets.consultar.parsed.status}}.`, o que a pessoa recebe?"
    opcoes:
      - texto: "`Solicitação 12: Aberta.`"
        explicacao: "A Function não entende números por extenso. Veja o que `Number('doze')` produz."
      - texto: "`Solicitação doze: não encontrada.`"
        explicacao: "Esse texto sai quando o número é válido e a lista não o contém. Aqui a Function para antes de consultar a API."
      - texto: "`Solicitação doze: número inválido.`"
        correta: true
        explicacao: "`Number('doze')` é `NaN`, que não é inteiro. A Function devolve esse status, e a primeira variável repete o que a pessoa escreveu."
      - texto: "`Solicitação doze: consulta indisponível agora.`"
        explicacao: "Esse é o caminho do `catch`, quando a API falha. Nenhuma chamada chegou a ser feita."
  - tipo: quiz
    enunciado: "A regra \"solicitações acima de um certo valor pedem duas aprovações\" vale para o site, o painel e o WhatsApp. Onde ela deve ficar?"
    opcoes:
      - texto: "No Studio, para que o time a ajuste sem programar"
        explicacao: "Ajustar textos ali é uma vantagem. Mas o site e o painel não passam pelo Studio."
      - texto: "Na API da empresa, que os três usam"
        correta: true
        explicacao: "Em um lugar só, a regra é igual para todos. O Studio fica com a conversa e pergunta à API."
      - texto: "Em uma Function, chamada pelo fluxo"
        explicacao: "Ela atenderia o WhatsApp. O site e o painel precisariam de uma cópia, e cópias acabam diferentes."
      - texto: "Nos três lugares, para que um não dependa do outro"
        explicacao: "A primeira mudança esquecida em um deles cria duas regras. Pense em quem consulta quem."
  - tipo: quiz
    enunciado: "Um relatório leva 40 segundos para ficar pronto. Por que uma Function não serve para gerá-lo?"
    opcoes:
      - texto: "Porque Functions não conseguem chamar APIs externas."
        explicacao: "Conseguem: a Function da aula faz isso com `fetch`. O obstáculo é outro."
      - texto: "Porque uma Function só pode devolver texto, e não números."
        explicacao: "Ela devolve um objeto, com qualquer tipo de valor. Pense na duração."
      - texto: "Porque Functions só executam enquanto a pessoa está digitando."
        explicacao: "Quem chama a Function decide quando ela executa. A pessoa nem sabe que ela existe."
      - texto: "Porque ela é interrompida depois de 10 segundos."
        correta: true
        explicacao: "Function é para código curto. Trabalho demorado fica na API da empresa, em segundo plano."
---

O time de atendimento quer mudar o texto de uma pergunta. Se a conversa está escrita na API, isso vira tarefa de quem programa, com branch, revisão e publicação. Em um fluxo visual, a própria equipe ajusta. Em compensação, uma regra complicada em blocos arrastados fica ilegível. A Twilio oferece os dois caminhos, e eles se combinam.

## Studio: a conversa desenhada

O **Studio** é um editor visual de conversas. O vocabulário é curto:

- **Flow** (fluxo): a conversa inteira.
- **Widget**: um bloco que faz uma coisa, como enviar, esperar ou decidir.
- **Transition** (transição): a ligação entre blocos, que depende do resultado.
- **Execution** (execução): a passagem de **uma** pessoa pelo fluxo.

A ideia é parecida com a de um fluxo no Power Automate, com uma diferença: aqui a execução fica parada esperando uma pessoa responder, talvez por horas. Se cem pessoas escrevem, são cem execuções, cada uma em um ponto do desenho.

Estes blocos resolvem a maior parte dos casos:

| Bloco | Para que serve |
|---|---|
| Trigger | começo: mensagem, ligação ou chamada pela API |
| Send Message | enviar e seguir em frente |
| Send & Wait For Reply | enviar e esperar a resposta |
| Split Based On… | escolher o caminho por uma condição |
| Run Function | executar um código seu na Twilio |
| Make HTTP Request | chamar uma API externa |

## Ler um fluxo do começo ao fim

Este fluxo pede o número de uma solicitação e dá uma segunda chance a quem errar:

```text
Trigger
  └→ pergunta_1   "Qual é o número da solicitação?"
       ├ respondeu      → confere_1
       └ não respondeu  → encerra

confere_1   a resposta de pergunta_1 é um número?
       ├ sim → confirma_1   "Você consultou a solicitação N."
       └ não → pergunta_2

pergunta_2  "Não entendi. Envie só o número, por exemplo 12."
       ├ respondeu      → confere_2
       └ não respondeu  → encerra

confere_2   a resposta de pergunta_2 é um número?
       ├ sim → confirma_2   "Você consultou a solicitação N."
       └ não → encerra

encerra     "Não consegui consultar agora. Escreva de novo quando quiser."
```

A melhor forma de conferir um fluxo é seguir pessoas diferentes por ele:

| A pessoa | Caminho | Termina em |
|---|---|---|
| responde `12` | pergunta_1, confere_1 | `confirma_1`, com 12 |
| responde `oi` e depois `7` | pergunta_1, confere_1, pergunta_2, confere_2 | `confirma_2`, com 7 |
| responde `oi` e depois `sei lá` | pergunta_1, confere_1, pergunta_2, confere_2 | `encerra` |
| não responde | pergunta_1 | `encerra`, depois do prazo |

Todas as situações têm um fim previsto. São dois blocos de pergunta, e não um laço, para garantir no máximo duas tentativas. Uma seta de volta à `pergunta_1` seria mais curta e poderia repetir a pergunta para sempre.

O prazo de espera de cada pergunta é configurável, e o padrão é de uma hora. A saída de falta de resposta existe em todo bloco que espera. Se ela não leva a lugar algum, a conversa termina em silêncio.

### Variáveis seguem o nome do bloco

Chaves duplas inserem valores no texto. O caminho usa o nome do bloco em que a informação nasceu:

```text
Você consultou a solicitação {{widgets.pergunta_1.inbound.Body}}.
```

`inbound.Body` é o que a pessoa respondeu ali. Por isso há duas confirmações no fluxo: `confirma_1` lê a `pergunta_1`, e `confirma_2` lê a `pergunta_2`. E por isso os nomes importam. `send_and_reply_3` não ajuda ninguém.

## Functions: código sem servidor

Conferir se veio um número é pouco. Para buscar o status de verdade, o fluxo precisa de código. Uma **Function** é um arquivo JavaScript que a Twilio hospeda e executa quando alguém a chama. Chama-se isso de *serverless*: o servidor existe, mas não é a empresa que cuida dele.

Esta procura uma solicitação na API do módulo Node.js:

```js
exports.handler = async (context, event, callback) => {
  const numero = Number(event.numero);
  if (!Number.isInteger(numero)) {
    return callback(null, { status: 'número inválido' });
  }

  try {
    const resposta = await fetch(`${context.URL_DA_API}/solicitacoes`, {
      signal: AbortSignal.timeout(5000), // desiste depois de 5 segundos
    });
    if (!resposta.ok) throw new Error(`A API respondeu ${resposta.status}`);

    const solicitacoes = await resposta.json();
    const achada = solicitacoes.find((item) => item.id === numero);
    return callback(null, { status: achada?.status ?? 'não encontrada' });
  } catch (erro) {
    console.error('Falha ao consultar a API:', erro.message);
    return callback(null, { status: 'consulta indisponível agora' });
  }
};
```

A função recebe três argumentos:

- `context`: as variáveis de ambiente, como `URL_DA_API`. Segredos ficam ali, e não no código.
- `event`: os parâmetros da chamada. O bloco **Run Function** envia `numero` com a resposta da pessoa.
- `callback`: encerra e devolve o resultado. O primeiro argumento é o erro, e o segundo, a resposta.

O objeto devolvido vira JSON, e o Studio o lê pelo nome do bloco. Se ele se chama `consultar`, o valor está em `widgets.consultar.parsed.status`:

| `event.numero` | O que acontece | `status` devolvido |
|---|---|---|
| `1`, que existe | a API responde, e o item é achado | `Aberta` |
| `99`, que não existe | a API responde, e nada é achado | `não encontrada` |
| `oi` | `Number('oi')` é `NaN`: nem chama a API | `número inválido` |
| `1`, com a API fora do ar | o `catch` assume | `consulta indisponível agora` |

Repare que a falha também devolve um texto. A pessoa está esperando uma resposta e não pode ficar no vazio.

A Function roda na internet. Ela não enxerga um servidor interno da empresa: a API precisa de um endereço que ela alcance. E o formato é o CommonJS, com `exports`, e não o ESM das aulas de Node.js.

## Quem pode chamar a Function

| Visibilidade | Quem chama | Exemplo de uso |
|---|---|---|
| Pública | qualquer pessoa com o endereço | um webhook de outro sistema |
| Protegida | só chamadas assinadas pela Twilio, o que inclui o Studio | consultas de um fluxo |
| Privada | só outras Functions do mesmo serviço; não tem endereço | código compartilhado |

Uma Function pública que envia mensagens é um convite: quem descobrir o endereço envia, e a empresa paga.

## Onde cada coisa deve ficar

| Situação | Escolha | Motivo |
|---|---|---|
| Perguntas e respostas que o time muda com frequência | Studio | muda sem programar |
| Um cálculo ou uma consulta curta no meio do fluxo | Function | código pequeno, perto da conversa |
| Regra de negócio usada também pelo site | API da empresa | um lugar só para todos |
| Trabalho demorado | API da empresa, em segundo plano | a Function é interrompida depois de 10 segundos |

Regra de negócio repetida em dois lugares acaba diferente nos dois. O Studio conversa, e a API decide.

## Confusões comuns

**"Mudei o fluxo e nada aconteceu."** As mudanças ficam em rascunho até alguém publicar. Quem conversa vê a versão publicada.

**Variável vazia na mensagem.** O nome do bloco está errado, ou a pessoa chegou ali por um caminho que não passou por ele.

**A Function termina sem fazer tudo.** O `callback` foi chamado antes do fim de uma operação, e depois dele a execução para. Falta um `await` antes.

**Saída de falha solta.** Todo bloco que chama algo externo tem uma saída de erro. Sem ligação, a pessoa fica sem resposta.

## O que levar daqui

- O Studio desenha a conversa, e cada pessoa é uma execução.
- Um fluxo se confere seguindo cada caminho até o fim, inclusive o do silêncio.
- As variáveis dependem do nome dos blocos.
- Function é código curto, com limite de 10 segundos e, para um fluxo, protegida.
- Regra de negócio fica na API.
