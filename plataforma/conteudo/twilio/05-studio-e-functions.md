---
titulo: "Studio e Functions"
resumo: "Montar um atendimento em fluxo visual, chamar código hospedado na Twilio e decidir quando nenhum dos dois serve."
nivel: intermediario
tipo: aula
duracaoMin: 90
objetivos:
  - "Montar um fluxo no Studio que pergunta, espera a resposta e decide o caminho"
  - "Escrever uma Function que consulta uma API e devolve dados ao fluxo"
  - "Escolher a visibilidade correta de uma Function"
  - "Decidir entre Studio, Functions e a sua própria API"
videos:
  - youtubeId: "0I-VekOzThg"
    titulo: "Chatbots: Boas práticas + criando um no WhatsApp com o Twilio Studio"
    canal: "Nina Talks"
    idioma: pt
    duracaoSeg: 1508
    descricao: "Começa por boas práticas de conversa e constrói um chatbot completo no Studio, em português. É de 2022: o visual da tela mudou, e os blocos são os mesmos."
referencias:
  - titulo: "Primeiros passos no Studio"
    url: https://www.twilio.com/docs/studio/user-guide/get-started
    descricao: "Vocabulário, tela, variáveis e publicação de um fluxo. Em inglês."
    tipo: documentacao
  - titulo: "Execução de uma Function"
    url: https://www.twilio.com/docs/serverless/functions-assets/functions/invocation
    descricao: "O que são context, event e callback, com exemplos. Em inglês."
    tipo: documentacao
  - titulo: "Widget Run Function"
    url: https://www.twilio.com/docs/studio/widget-library/run-function
    descricao: "Como chamar uma Function a partir do fluxo e usar o resultado. Em inglês."
    tipo: documentacao
  - titulo: "Visibilidade de Functions e Assets"
    url: https://www.twilio.com/docs/serverless/functions-assets/visibility
    descricao: "Diferença entre pública, protegida e privada. Em inglês."
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Uma Function consulta dados internos e só o fluxo do Studio deve chamá-la. Qual visibilidade usar?"
    opcoes:
      - texto: "Pública, com um endereço difícil de adivinhar"
        explicacao: "Endereço secreto vaza em logs e capturas de tela. Pública quer dizer que qualquer pessoa pode chamar."
      - texto: "Protegida"
        correta: true
        explicacao: "A Twilio só aceita chamadas com a assinatura dela, e o Studio assina as suas. Quem chamar de fora é recusado."
      - texto: "Privada, a mais fechada das três"
        explicacao: "Uma Function privada não tem endereço: só outras Functions do mesmo serviço a usam. O Studio não consegue chamá-la."
  - tipo: quiz
    enunciado: "No bloco **Send & Wait For Reply**, a pessoa não respondeu no tempo definido. O que acontece?"
    opcoes:
      - texto: "O fluxo segue pela saída de falta de resposta."
        correta: true
        explicacao: "O bloco tem uma transição só para isso. Se você não ligar essa saída a nada, a conversa termina em silêncio."
      - texto: "O fluxo repete a pergunta até que a pessoa responda."
        explicacao: "Só repete se você ligar a saída de volta ao bloco. E, sem um limite de tentativas, isso vira incômodo."
      - texto: "O fluxo fica parado até a pessoa escrever, sem prazo."
        explicacao: "Há sempre um prazo, e o padrão é de uma hora."
  - tipo: pratico
    enunciado: |
      Desenhe e monte um fluxo chamado `consulta-solicitacao`: a pessoa escreve, o fluxo pede o número da solicitação, espera a resposta e confere se veio um número. Se veio, responde `Você consultou a solicitação N.`; se não, pede de novo **uma única vez** e encerra com educação.

      Está pronto quando quatro situações tiverem um fim previsto: número na primeira vez, número na segunda, nenhum número nas duas e nenhuma resposta. Se a sua conta não permitir publicar, entregue o desenho com os blocos e as transições.
    solucao: |
      Blocos, na ordem:

      1. **Trigger**, saída *Incoming Message*, ligado a `pergunta_1`.
      2. **Send & Wait For Reply** `pergunta_1`: "Qual é o número da solicitação?". A resposta vai para `confere_1`, e a falta de resposta, para `encerra`.
      3. **Split Based On…** `confere_1`, testando `widgets.pergunta_1.inbound.Body` com a condição *Regex* `^\s*\d+\s*$`. Se casar, segue para `confirma_1`. Se não, para `pergunta_2`.
      4. **Send & Wait For Reply** `pergunta_2`: "Não entendi. Envie só o número, por exemplo 12."
      5. **Split Based On…** `confere_2`, igual ao primeiro, lendo `pergunta_2`. Se casar, segue para `confirma_2`. Se não, para `encerra`.
      6. **Send Message** `confirma_1` e `confirma_2`, cada um com a variável da sua pergunta.
      7. **Send Message** `encerra`: "Não consegui consultar agora. Escreva de novo quando quiser."

      São dois blocos de pergunta, e não um laço, para garantir no máximo duas tentativas. Um laço exigiria contar as voltas com uma variável.
---

O time de atendimento quer mudar o texto de uma pergunta. Se a conversa está escrita na sua API, isso vira tarefa sua, com branch, revisão e publicação. Em um fluxo visual, a própria equipe ajusta. Em compensação, uma regra complicada em blocos arrastados fica ilegível. A Twilio oferece os dois caminhos, e eles se combinam.

## Studio: a conversa desenhada

O **Studio** é um editor visual. O vocabulário é curto:

- **Flow** (fluxo): a conversa inteira.
- **Widget**: um bloco que faz uma coisa, como enviar, esperar ou decidir.
- **Transition** (transição): a ligação entre blocos, que depende do resultado.
- **Execution** (execução): a passagem de **uma** pessoa pelo fluxo.

Se você já fez um fluxo no Power Automate, a ideia é parecida, com uma diferença: aqui a execução fica parada esperando uma pessoa responder, talvez por horas.

Estes blocos resolvem a maior parte dos casos:

| Bloco | Para que serve |
|---|---|
| Trigger | começo: mensagem, ligação ou chamada pela API |
| Send Message | enviar e seguir em frente |
| Send & Wait For Reply | enviar e esperar a resposta |
| Split Based On… | escolher o caminho por uma condição |
| Run Function | executar um código seu na Twilio |
| Make HTTP Request | chamar uma API externa |

## Montar o primeiro fluxo

1. No console, abra o **Studio** e clique em **Create new Flow**. Dê o nome `atendimento` e escolha **Start from scratch**.
2. Arraste um **Send & Wait For Reply**. Chame-o de `pergunta` e escreva: `Olá. Envie o número da sua solicitação.`
3. Ligue a saída **Incoming Message** do Trigger a ele.
4. Arraste um **Run Function**, chamado `consultar`. Ele vai usar o código da próxima seção.
5. Arraste um **Send Message**, chamado `resultado`, com este texto:

```text
Solicitação {{widgets.pergunta.inbound.Body}}: {{widgets.consultar.parsed.status}}.
```

6. Ligue os blocos e clique em **Publish**. Antes de publicar, as mudanças ficam só em rascunho.

As chaves duplas inserem **variáveis**, na linguagem Liquid. O caminho segue o nome do bloco: `widgets.pergunta.inbound.Body` é o que a pessoa respondeu ali. Por isso, dê nomes claros. `send_and_reply_3` não ajuda ninguém.

Para receber conversas, o fluxo precisa ser ligado ao número ou remetente, na configuração dele. Durante a avaliação há restrições: a documentação informa que Functions não são aceitas na resposta do teste de WhatsApp do console novo. Confirme com o mentor se há uma conta de estudos que permita publicar. Montar e revisar o fluxo já ensina o essencial.

## Functions: código sem servidor

Uma **Function** é um arquivo JavaScript que a Twilio hospeda e executa quando alguém chama o endereço dela. Chama-se isso de *serverless*: o servidor existe, mas você não cuida dele.

Esta procura uma solicitação na API do módulo Node.js:

```js
// Function: /consultar-solicitacao
exports.handler = async (context, event, callback) => {
  const numero = Number(event.numero);
  if (!Number.isInteger(numero)) {
    return callback(null, { encontrada: false, status: 'número inválido' });
  }

  try {
    const resposta = await fetch(`${context.URL_DA_API}/solicitacoes`, {
      signal: AbortSignal.timeout(5000),
    });
    if (!resposta.ok) throw new Error(`A API respondeu ${resposta.status}`);

    const solicitacoes = await resposta.json();
    const achada = solicitacoes.find((item) => item.id === numero);
    return callback(null, {
      encontrada: Boolean(achada),
      status: achada?.status ?? 'não encontrada',
    });
  } catch (erro) {
    console.error('Falha ao consultar a API:', erro.message);
    return callback(null, { encontrada: false, status: 'consulta indisponível agora' });
  }
};
```

A função recebe três argumentos:

- `context`: as variáveis de ambiente, como `URL_DA_API`, cadastradas na tela do serviço. Segredos ficam ali, e não no código.
- `event`: os parâmetros da chamada. No bloco **Run Function**, crie o parâmetro `numero` com o valor `{{widgets.pergunta.inbound.Body}}`.
- `callback`: encerra e devolve o resultado. O primeiro argumento é o erro, e o segundo, a resposta.

O objeto devolvido vira JSON, e o Studio o lê em `widgets.consultar.parsed`. O formato é o CommonJS, com `exports`, e não o ESM que você usa na API.

A Function roda na internet. Ela não enxerga o `localhost` nem um servidor interno da empresa: a API precisa de um endereço que ela alcance.

Uma melhoria fica clara aqui: buscar a lista toda para achar um item é desperdício. Uma rota `GET /solicitacoes/:id` resolveria melhor.

## Quem pode chamar a sua Function

- **Pública**: qualquer pessoa com o endereço.
- **Protegida**: só chamadas assinadas pela Twilio, o que inclui o Studio.
- **Privada**: sem endereço, usada por outras Functions do mesmo serviço.

Para consultas de um fluxo, use a protegida. Uma Function pública que envia mensagens é um convite: quem descobrir o endereço envia por sua conta.

## Qual ferramenta escolher

| Situação | Escolha |
|---|---|
| Perguntas e respostas que o time muda sempre | Studio |
| Um cálculo ou uma consulta curta no meio do fluxo | Function |
| Regra de negócio usada também pelo site e por outros sistemas | sua API |
| Trabalho demorado | sua API, em segundo plano |

Uma Function é interrompida depois de 10 segundos, então ela não serve para processos longos. E regra de negócio repetida em dois lugares acaba diferente nos dois. Deixe-a na API e use o Studio só para conversar.

## Erros comuns

**Mudei o fluxo e nada aconteceu.** Faltou **Publish**.

**Variável vazia na mensagem.** O nome do bloco está errado, ou a pessoa chegou ali por um caminho que não passou por ele.

**A Function termina sem fazer tudo.** O `callback` foi chamado antes do fim de uma operação. Depois dele, a execução para. Use `await` antes.

**Saída de falha solta.** Todo bloco que chama algo externo tem uma saída de erro. Ligue-a a uma mensagem, ou a pessoa fica sem resposta.

## O que levar daqui

- Studio desenha a conversa, e cada pessoa é uma execução.
- Nomeie os blocos: as variáveis dependem disso.
- Function é código curto, com limite de 10 segundos e, em geral, protegida.
- Regra de negócio fica na API.
- Ligue as saídas de falha e de falta de resposta.
