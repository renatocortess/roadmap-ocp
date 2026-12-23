---
titulo: Aprovações com Teams e e-mail
resumo: Pedir uma aprovação, agir conforme a resposta e decidir o que acontece quando ninguém responde.
nivel: intermediario
tipo: aula
duracaoMin: 120
objetivos:
  - Configurar a ação Iniciar e aguardar uma aprovação
  - Escolher o tipo de aprovação conforme a regra de negócio
  - Tratar aprovação, rejeição e falta de resposta em caminhos separados
  - Explicar o que o limite de 30 dias muda no desenho do fluxo
videos:
  - youtubeId: "3_ttekdUs1Q"
    titulo: "Como Criar um Fluxo de Aprovação no Power Automate + SharePoint + Teams (Tutorial - Passo a Passo)"
    canal: "Disruptivos na Prática"
    idioma: pt
    duracaoSeg: 1758
    descricao: "Constrói uma aprovação com SharePoint e Teams, gravada em 2025. Vai além da aula ao usar vários aprovadores em sequência. Assista depois de fazer o exemplo com um aprovador."
referencias:
  - titulo: Introdução às aprovações
    url: https://learn.microsoft.com/pt-br/power-automate/get-started-approvals
    descricao: Tipos de aprovação, pré-requisitos e onde responder.
    tipo: documentacao
  - titulo: Principais cenários com aprovações
    url: https://learn.microsoft.com/pt-br/power-automate/approvals-howto
    descricao: Respostas personalizadas, reatribuição, cancelamento e vários aprovadores.
    tipo: documentacao
  - titulo: Conector Aprovações
    url: https://learn.microsoft.com/pt-br/connectors/approvals/
    descricao: Limitações conhecidas, formato do destinatário e saídas de cada ação.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Uma compra precisa do aval do gestor **e** do financeiro. Se um deles recusar, ela para na hora. Qual tipo de aprovação usar?"
    opcoes:
      - texto: "Aprovar/Rejeitar – Responder primeiro"
        explicacao: "A primeira resposta encerra o pedido. Bastaria o gestor aprovar para a compra seguir sem o financeiro."
      - texto: "Aprovar/Rejeitar – Todos devem aprovar"
        correta: true
        explicacao: "O pedido só é aprovado com a concordância de todos, e uma única rejeição já o encerra."
      - texto: "Respostas personalizadas – Aguardar todas as respostas"
        explicacao: "Esse tipo espera todas as respostas, mesmo depois de uma recusa, e obriga você a interpretar o conjunto."
  - tipo: quiz
    enunciado: "O fluxo tem uma **Condição** que testa se o Resultado é igual a `approve`. Todas as solicitações aprovadas caem no caminho False. Qual é a causa?"
    opcoes:
      - texto: "O Resultado só fica disponível depois de 30 dias."
        explicacao: "Ele fica disponível assim que a aprovação termina, e a Condição só roda depois disso."
      - texto: "A aprovação foi respondida pelo Teams, e o fluxo só lê respostas de e-mail."
        explicacao: "A resposta vale por qualquer canal: Teams, Outlook ou portal."
      - texto: "O valor é `Approve`, com inicial maiúscula."
        correta: true
        explicacao: "As respostas diferenciam maiúsculas de minúsculas. Confira o valor exato nas saídas da execução, em vez de digitar de memória."
  - tipo: quiz
    enunciado: "Uma aprovação com tempo limite `P3D` não foi respondida. As ações seguintes estão com a configuração padrão. O que acontece?"
    opcoes:
      - texto: "Elas são ignoradas, e a execução termina com falha."
        correta: true
        explicacao: "Por padrão, uma ação só roda se a anterior teve êxito. Para reagir à falta de resposta, marque também \"atingiu o tempo limite\" em **Executar após**."
      - texto: "Elas rodam com o Resultado igual a `Reject`."
        explicacao: "Falta de resposta não é recusa. O Resultado fica sem valor."
      - texto: "O fluxo envia o pedido outra vez."
        explicacao: "Não há reenvio automático. Se você quer um lembrete, precisa construí-lo."
  - tipo: pratico
    enunciado: |
      Monte o exemplo da aula com você como aprovador. Execute três vezes: aprove uma, recuse outra com um comentário e deixe a terceira sem resposta, com o tempo limite em `PT5M` (cinco minutos).

      Está pronto quando as três execuções terminarem com êxito, cada uma por um caminho diferente do Switch, e a recusa mostrar o seu comentário no e-mail.
    solucao: |
      Pontos que costumam travar:

      - A ação de aprovação se chama `Pedir_aprovacao`, e a expressão usa esse nome.
      - O tempo limite fica em **Configurações** da ação de aprovação, e não na do Switch.
      - No Switch, em **Executar após**, estão marcados "com êxito" e "atingiu o tempo limite".

      ```text
      coalesce(outputs('Pedir_aprovacao')?['body/outcome'], 'Sem resposta')
      ```

      Na recusa, o comentário vem da primeira resposta:

      ```text
      first(outputs('Pedir_aprovacao')?['body/responses'])?['comments']
      ```

      Se a terceira execução terminou com falha, o Switch foi ignorado: volte ao **Executar após**. Ao terminar, troque `PT5M` pelo prazo real.
---

"Aprovado, pode seguir." A frase está em algum e-mail de três semanas atrás, ou no chat, ou foi dita no corredor. Quando alguém pergunta quem autorizou a compra, ninguém acha. Um fluxo de aprovação registra quem respondeu, quando e com qual comentário, e ainda dispara o próximo passo.

## O que a ação de aprovação faz

A ação **Iniciar e aguardar uma aprovação** (Start and wait for an approval) envia o pedido e **pausa a execução** até a resposta. As etapas seguintes só rodam depois.

O pedido chega ao aprovador em três lugares: em um e-mail do Outlook com botões, no aplicativo **Aprovações** do Teams e na página **Aprovações** do portal. Ele responde onde preferir, e a resposta vale para todos. O aplicativo móvel do Power Automate foi descontinuado em agosto de 2026, então no celular o caminho é o Teams ou o Outlook.

O conector é padrão. As aprovações ficam guardadas no Dataverse, o banco de dados da plataforma. No ambiente padrão isso é preparado sozinho. Em outros ambientes, o primeiro uso pode depender de um administrador.

## Escolher o tipo conforme a regra

| Tipo | Quando termina |
|---|---|
| Aprovar/Rejeitar – Todos devem aprovar | Quando todos aprovam, ou na primeira rejeição |
| Aprovar/Rejeitar – Responder primeiro | Na primeira resposta de qualquer pessoa |
| Respostas personalizadas | Conforme a opção: uma resposta ou todas, com botões que você define |
| Aprovação sequencial | Depois de passar por cada etapa, em ordem |

Com um único aprovador, use "Responder primeiro". Para vários, separe os endereços com ponto e vírgula em **Atribuído a**.

## Exemplo completo: aprovar, recusar ou ficar sem resposta

1. Crie um fluxo instantâneo chamado `Estudo - Aprovação`, com uma entrada de texto `Título`.
2. Adicione **Iniciar e aguardar uma aprovação** e renomeie a ação para `Pedir_aprovacao`.
3. Preencha:
   - **Tipo de aprovação**: Aprovar/Rejeitar – Responder primeiro
   - **Título**: `Solicitação:` seguido da entrada `Título`
   - **Atribuído a**: o seu e-mail
   - **Detalhes**: o que a pessoa precisa para decidir sem abrir outro sistema
4. Nas **Configurações** da ação, em **Tempo limite da ação**, escreva `P3D`. Esse é o formato ISO 8601 para durações: `P3D` são três dias, `PT5M` são cinco minutos.
5. Adicione um **Switch**. No valor, use a expressão:

```text
coalesce(outputs('Pedir_aprovacao')?['body/outcome'], 'Sem resposta')
```

6. Nas **Configurações** do Switch, em **Executar após** (Run after), abra `Pedir_aprovacao` e marque "com êxito" e "atingiu o tempo limite".
7. Crie três casos, cada um com **Enviar um email (V2)** para você:
   - `Approve`: pedido aprovado
   - `Reject`: pedido recusado, com o comentário
   - `Sem resposta`: ninguém respondeu no prazo
8. Salve e teste.

A expressão do passo 5 junta os três destinos. Quando há resposta, o **Resultado** (outcome) traz `Approve` ou `Reject`. Quando o prazo vence, ele vem nulo, e o `coalesce` coloca `Sem resposta` no lugar.

O passo 6 é o que permite chegar ao terceiro caso. Sem ele, o Switch seria ignorado quando o tempo acabasse.

Os valores `Approve` e `Reject` ficam em inglês mesmo com a tela em português. Confira nas saídas da sua primeira execução, porque as respostas diferenciam maiúsculas.

## Quem respondeu e o que disse

Uma aprovação pode ter várias respostas, por isso **Respostas** é uma lista. Se você escolher um campo dela no conteúdo dinâmico, o designer cria um **Aplicar a cada**. Com um único aprovador, dá para pegar a primeira resposta direto:

```text
first(outputs('Pedir_aprovacao')?['body/responses'])?['responder/displayName']
```

Se esse caminho vier vazio, abra as saídas da ação no histórico e siga os nomes que aparecem lá. As datas da aprovação vêm em UTC. Para exibi-las, converta como na aula 3.

## Quando ninguém responde

Uma execução dura no máximo **30 dias**, incluindo o tempo parado na aprovação. Depois disso, as etapas pendentes expiram. Se você não fizer nada, a solicitação fica esquecida com o status `Em análise`.

Defina um prazo menor e um destino para ele. As opções comuns:

- **Avisar o responsável** pelo processo, que cobra pessoalmente.
- **Escalar**, enviando uma nova aprovação para outra pessoa.
- **Lembrar** o aprovador e abrir um novo prazo.

Qual delas adotar é uma decisão da área, e não sua. Leve a pergunta ao mentor e à pessoa que pediu o fluxo.

## Erros comuns

**Tratar falta de resposta como recusa.** São situações diferentes, e quem pediu merece saber qual aconteceu.

**Aprovador que saiu de férias.** Quem recebeu pode **reatribuir** o pedido, na página **Aprovações**. Quem criou não pode reatribuir, mas pode cancelar.

**Detalhes com formatação elaborada.** O campo aceita Markdown, mas o aplicativo Aprovações do Teams não mostra a formatação. Escreva de um jeito que se leia bem como texto simples.

**Esperar que o pedido saia em nome do solicitante.** O criador do fluxo sempre aparece nos detalhes. Por isso, coloque o nome do solicitante no texto.

**Editar o fluxo com aprovações pendentes.** Não conte com a mudança valendo para pedidos já enviados. Teste com um item novo e acompanhe os antigos até o fim.

## O que levar daqui

- **Iniciar e aguardar uma aprovação** pausa a execução até a resposta.
- O tipo de aprovação traduz a regra de negócio: todos, o primeiro ou em sequência.
- Existem três finais: aprovado, recusado e sem resposta.
- Tempo limite e **Executar após** tratam a falta de resposta.
- Nenhuma execução passa de 30 dias.
