---
titulo: Aprovações com Teams e e-mail
resumo: Entender como um fluxo espera uma decisão, escolher o tipo de aprovação e prever o que acontece quando ninguém responde.
nivel: intermediario
tipo: aula
duracaoMin: 65
objetivos:
  - Explicar o que acontece com a execução enquanto a aprovação está pendente
  - Escolher o tipo de aprovação conforme a regra de negócio
  - Prever o caminho seguido em caso de aprovação, recusa e falta de resposta
  - Explicar o que o limite de 30 dias muda no desenho do fluxo
videos:
  - youtubeId: "3_ttekdUs1Q"
    titulo: "Como Criar um Fluxo de Aprovação no Power Automate + SharePoint + Teams (Tutorial - Passo a Passo)"
    canal: "Disruptivos na Prática"
    idioma: pt
    duracaoSeg: 1758
    descricao: "Mostra uma aprovação com SharePoint e Teams funcionando, gravada em 2025. Vai além da aula ao usar vários aprovadores em sequência. Assista depois de ler o exemplo com um aprovador."
referencias:
  - titulo: Introdução às aprovações
    url: https://learn.microsoft.com/pt-br/power-automate/get-started-approvals
    descricao: Tipos de aprovação e os lugares onde a pessoa pode responder.
    tipo: documentacao
  - titulo: Principais cenários com aprovações
    url: https://learn.microsoft.com/pt-br/power-automate/approvals-howto
    descricao: Respostas personalizadas, reatribuição, cancelamento e vários aprovadores.
    tipo: documentacao
  - titulo: Conector Aprovações
    url: https://learn.microsoft.com/pt-br/connectors/approvals/
    descricao: Limitações conhecidas e saídas de cada ação.
    tipo: documentacao
  - titulo: Criar fluxos de aprovação com o Power Automate
    url: https://learn.microsoft.com/pt-br/training/modules/build-approval-flows/
    descricao: Módulo em português do Microsoft Learn com simulações clicáveis no navegador, que mostram a tela sem precisar de um ambiente, e um teste no fim.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Uma compra precisa do aval do gestor **e** do financeiro. Se um deles recusar, ela para na hora. Qual tipo de aprovação traduz essa regra?"
    opcoes:
      - texto: "Aprovar/Rejeitar – Responder primeiro"
        explicacao: "A primeira resposta encerra o pedido. Bastaria o gestor aprovar para a compra seguir sem o financeiro."
      - texto: "Aprovar/Rejeitar – Todos devem aprovar"
        correta: true
        explicacao: "O pedido só é aprovado com a concordância de todos, e uma única rejeição já o encerra."
      - texto: "Respostas personalizadas – Aguardar todas as respostas"
        explicacao: "Esse tipo espera todo mundo responder, mesmo depois de uma recusa, e o fluxo ainda teria de interpretar o conjunto."
      - texto: "Duas aprovações \"Responder primeiro\" ao mesmo tempo, uma para cada pessoa"
        explicacao: "Uma recusa em uma delas não encerra a outra. A regra pede que tudo pare."
  - tipo: quiz
    enunciado: |
      Leia o trecho do fluxo:

      ```text
      1. Atualizar item             Status = "Em análise"
      2. Iniciar e aguardar uma aprovação
      3. Enviar um email (V2)       "Recebemos sua solicitação"
      ```

      Quando o solicitante recebe o e-mail da etapa 3?
    opcoes:
      - texto: "Logo depois de criar o pedido, porque a aprovação corre em paralelo."
        explicacao: "As etapas estão em sequência. Releia o que a ação de aprovação faz com a execução."
      - texto: "Ao mesmo tempo que o gestor recebe o pedido de aprovação."
        explicacao: "Enviar o pedido é só o começo da etapa 2. Ela ainda não terminou nesse momento."
      - texto: "Depois que o gestor responder."
        correta: true
        explicacao: "A etapa 2 pausa a execução até a resposta. Um aviso de recebimento deveria vir antes dela."
      - texto: "Só se o gestor aprovar."
        explicacao: "Uma recusa também conclui a etapa 2 com êxito, e a etapa 3 rodaria do mesmo jeito."
  - tipo: quiz
    enunciado: "Uma **Condição** testa se o Resultado da aprovação é igual a `approve`. Todas as solicitações aprovadas seguem pelo caminho False. Qual é a causa?"
    opcoes:
      - texto: "O valor devolvido é `Approve`, com inicial maiúscula."
        correta: true
        explicacao: "A comparação diferencia maiúsculas de minúsculas. O valor exato aparece nas saídas da etapa, no histórico."
      - texto: "O Resultado só fica disponível no fim dos 30 dias."
        explicacao: "Ele fica disponível assim que a aprovação termina, e a Condição só roda depois disso."
      - texto: "A resposta veio pelo Teams, e o fluxo só lê respostas de e-mail."
        explicacao: "A resposta vale por qualquer canal: Teams, Outlook ou portal."
      - texto: "O valor vem em português, como `Aprovado`."
        explicacao: "O idioma da tela não muda o valor interno, que fica em inglês. O detalhe é outro."
  - tipo: quiz
    enunciado: "Uma aprovação com tempo limite de três dias não foi respondida. A etapa seguinte está com a configuração padrão. O que acontece?"
    opcoes:
      - texto: "Ela roda, com o Resultado igual a `Reject`."
        explicacao: "Falta de resposta não é recusa. O Resultado fica sem valor."
      - texto: "O pedido é enviado outra vez ao aprovador."
        explicacao: "Não há reenvio automático. Um lembrete precisa ser desenhado no fluxo."
      - texto: "A execução continua esperando até completar 30 dias."
        explicacao: "O tempo limite da ação vence antes e encerra a espera."
      - texto: "Ela é ignorada, e a execução termina com falha."
        correta: true
        explicacao: "Por padrão, uma ação só roda se a anterior teve êxito. Para reagir à falta de resposta, a etapa seguinte precisa aceitar também o status de tempo limite atingido."
  - tipo: quiz
    enunciado: |
      No fluxo da aula, o Switch avalia:

      ```text
      coalesce(outputs('Pedir_aprovacao')?['body/outcome'], 'Sem resposta')
      ```

      O gestor recusou com o comentário "Fora do orçamento". Qual caso é executado?
    opcoes:
      - texto: "`Sem resposta`, porque a solicitação não foi aprovada."
        explicacao: "Esse caso cobre a ausência de decisão. Aqui houve uma."
      - texto: "`Reject`"
        correta: true
        explicacao: "O Resultado veio preenchido, então o `coalesce` devolve ele mesmo. O comentário fica em outro campo, dentro das respostas."
      - texto: "`Fora do orçamento`"
        explicacao: "Esse é o comentário. O Resultado guarda a decisão, e não o texto digitado."
      - texto: "Padrão, porque a recusa traz um comentário junto."
        explicacao: "O comentário não altera o valor do Resultado, que combina com um dos casos previstos."
  - tipo: quiz
    enunciado: "Uma área quer dar 45 dias para o aprovador responder. O que isso significa para o fluxo?"
    opcoes:
      - texto: "Basta definir o tempo limite da ação em 45 dias."
        explicacao: "O tempo limite da ação não estica a duração máxima da execução, que é menor que isso."
      - texto: "Basta usar uma licença premium, que retira o limite de duração."
        explicacao: "A licença muda outros limites. A duração máxima de uma execução vale para todas."
      - texto: "Uma execução só não basta. O processo precisa ser dividido, por exemplo com um segundo pedido."
        correta: true
        explicacao: "Uma execução dura no máximo 30 dias, incluindo a espera. Um prazo maior pede outra execução ou uma regra de escalonamento antes disso."
---

"Aprovado, pode seguir." A frase está em algum e-mail de três semanas atrás, ou no chat, ou foi dita no corredor. Quando alguém pergunta quem autorizou a compra, ninguém acha. Um fluxo de aprovação registra quem respondeu, quando e com qual comentário, e ainda dispara o próximo passo.

## A execução para e espera

A ação **Iniciar e aguardar uma aprovação** (Start and wait for an approval) envia o pedido e **pausa a execução** até a resposta. As etapas seguintes só rodam depois.

```text
10/12 09:00  Pedido enviado ao gestor        execução em andamento
10/12 a 12/12                                execução parada, esperando
12/12 16:40  Gestor responde "Aprovar"       a etapa seguinte começa
```

O pedido chega ao aprovador em três lugares: em um e-mail do Outlook com botões, no aplicativo **Aprovações** do Teams e na página **Aprovações** do portal. Ele responde onde preferir, e a resposta vale para todos.

O conector é padrão. O registro das aprovações fica no Dataverse, o banco de dados da plataforma.

## O tipo de aprovação traduz a regra

| Tipo | Quando termina |
|---|---|
| Aprovar/Rejeitar – Todos devem aprovar | Quando todos aprovam, ou na primeira rejeição |
| Aprovar/Rejeitar – Responder primeiro | Na primeira resposta de qualquer pessoa |
| Respostas personalizadas | Conforme a opção: uma resposta ou todas, com botões definidos por quem criou |
| Aprovação sequencial | Depois de passar por cada etapa, em ordem |

Com Ana e Bruno como aprovadores, a mesma sequência de respostas leva a finais diferentes:

| O que aconteceu | Todos devem aprovar | Responder primeiro |
|---|---|---|
| Ana aprova, Bruno ainda não respondeu | Continua esperando | Aprovado |
| Ana recusa, Bruno ainda não respondeu | Recusado | Recusado |
| Ana aprova, depois Bruno recusa | Recusado | Aprovado (a resposta do Bruno nem chega a contar) |

A escolha não é técnica. Ela sai da frase de quem pediu o fluxo: "precisa dos dois" ou "qualquer um dos dois resolve".

## Três finais, e não dois

É comum desenhar só o "sim" e o "não". Falta o terceiro: ninguém respondeu. Este fluxo cobre os três:

```text
Gatilho: Acionar um fluxo manualmente (entrada: Título)
  1. Iniciar e aguardar uma aprovação  "Pedir_aprovacao"
       tipo: Responder primeiro
       tempo limite: P3D
  2. Switch sobre
       coalesce(outputs('Pedir_aprovacao')?['body/outcome'], 'Sem resposta')
       executar após: com êxito OU tempo limite atingido
         caso "Approve"       → e-mail: pedido aprovado
         caso "Reject"        → e-mail: pedido recusado, com o comentário
         caso "Sem resposta"  → e-mail: ninguém respondeu no prazo
```

`P3D` é o formato ISO 8601 para durações: três dias. `PT5M` seriam cinco minutos. O **Resultado** (outcome) é o campo que traz a decisão.

| O que o gestor fez | Status da etapa 1 | Resultado | Valor do Switch |
|---|---|---|---|
| Aprovou | Com êxito | `Approve` | `Approve` |
| Recusou | Com êxito | `Reject` | `Reject` |
| Não respondeu em 3 dias | Tempo limite atingido | nulo | `Sem resposta` |

Duas peças fazem a terceira linha funcionar. O `coalesce` troca o nulo por um texto que o Switch reconhece. E a configuração **Executar após** (Run after) autoriza o Switch a rodar mesmo quando a etapa anterior estourou o tempo. Sem ela, o Switch seria ignorado e a execução terminaria em falha, porque o padrão é continuar só após êxito.

Repare também na segunda linha: uma recusa é uma etapa **com êxito**. A ação fez o trabalho dela, que era obter uma decisão.

Os valores `Approve` e `Reject` ficam em inglês mesmo com a tela em português, e a comparação diferencia maiúsculas. `approve` não combina com `Approve`.

## Quem respondeu e o que disse

Uma aprovação pode ter várias respostas, por isso **Respostas** é uma lista:

```json
{
  "outcome": "Reject",
  "responses": [
    { "responder": { "displayName": "Bruno" }, "comments": "Fora do orçamento" }
  ]
}
```

Com um único aprovador, `first` pega a primeira resposta direto, sem laço:

```text
first(outputs('Pedir_aprovacao')?['body/responses'])?['comments']
→ Fora do orçamento
```

As datas da aprovação vêm em UTC, como todas as outras do Power Automate.

## Quando ninguém responde

Uma execução dura no máximo **30 dias**, incluindo o tempo parado na aprovação. Depois disso, as etapas pendentes expiram. Se o fluxo não prevê nada, a solicitação fica esquecida com o status `Em análise`.

Por isso se define um prazo menor e um destino para ele:

| Destino | O que faz | Bom quando |
|---|---|---|
| Avisar o responsável pelo processo | Uma pessoa cobra a resposta | Há poucos pedidos |
| Escalar | Envia uma nova aprovação a outra pessoa | O prazo é importante, e existe um substituto |
| Lembrar | Avisa o mesmo aprovador e abre novo prazo | O atraso costuma ser só esquecimento |

Qual delas adotar é uma decisão da área, e não de quem monta o fluxo.

## Confusões comuns

**Tratar falta de resposta como recusa.** São situações diferentes, e quem pediu merece saber qual aconteceu.

**Colocar o aviso de recebimento depois da aprovação.** Como a execução para, o "recebemos seu pedido" chegaria dias depois, junto com a decisão.

**Esperar que o pedido saia em nome do solicitante.** O criador do fluxo sempre aparece nos detalhes. O nome do solicitante precisa estar no texto.

**Achar que quem criou o fluxo pode trocar o aprovador.** Quem recebeu o pedido pode **reatribuir** a outra pessoa. Quem criou só pode cancelar.

## O que levar daqui

- **Iniciar e aguardar uma aprovação** pausa a execução até a resposta.
- O tipo de aprovação traduz a regra: todos, o primeiro ou em sequência.
- Existem três finais: aprovado, recusado e sem resposta.
- Tempo limite, **Executar após** e `coalesce` tratam juntos a falta de resposta.
- Nenhuma execução passa de 30 dias.
