---
titulo: "Logs, códigos de erro e custos"
resumo: "Descobrir em que trecho uma mensagem parou, o que cada código de erro pede e o que forma a conta no fim do mês."
nivel: avancado
tipo: aula
duracaoMin: 50
objetivos:
  - "Localizar o trecho em que uma mensagem parou a partir das pistas disponíveis"
  - "Decidir entre corrigir, esperar ou desistir a partir de um código de erro"
  - "Interpretar um relatório de status sem confundir enviada com entregue"
  - "Calcular quantas mensagens entram na conta de um cenário"
  - "Diferenciar um alerta de consumo de um limite de envio"
videos:
  - youtubeId: "Hfld0UVt0L8"
    titulo: "Troubleshoot your messaging app like a pro - Twilio Liftoff Messaging"
    canal: "TwilioDevs"
    idioma: en
    duracaoSeg: 171
    descricao: "Vídeo curto do canal oficial, em inglês com legendas, sobre os painéis usados para acompanhar e investigar mensagens. Mostra na tela os registros que a aula descreve."
referencias:
  - titulo: "Dicionário de erros da Twilio"
    url: https://www.twilio.com/docs/api/errors
    descricao: "Busca por código, com causas possíveis e soluções. Compare 30003 com 63016 e veja como um pede espera e o outro, correção. Em inglês."
    tipo: documentacao
  - titulo: "Workbench"
    url: https://www.twilio.com/docs/usage/workbench
    descricao: "A área do console que reúne os erros entre a Twilio e os seus webhooks. Em inglês."
    tipo: documentacao
  - titulo: "Alertas de consumo (Usage Triggers)"
    url: https://www.twilio.com/docs/usage/api/usage-trigger
    descricao: "O que um alerta pode medir, com que frequência e como avisa. Em inglês."
    tipo: documentacao
  - titulo: "Preços da Twilio"
    url: https://www.twilio.com/pt-br/pricing
    descricao: "Ponto de partida oficial para consultar valores atuais por produto e país."
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "A pessoa diz que não recebeu o aviso. No log da Twilio não existe **nenhum** registro dessa mensagem. Onde procurar agora?"
    opcoes:
      - texto: "No aparelho da pessoa, que pode estar sem sinal"
        explicacao: "Um aparelho sem sinal gera um registro com falha de entrega. Aqui não há registro algum."
      - texto: "Na operadora, que pode ter filtrado o texto"
        explicacao: "A operadora só age sobre o que a Twilio enviou. Sem registro, não houve envio."
      - texto: "No log da API da empresa"
        correta: true
        explicacao: "Se a Twilio não tem registro, o pedido não foi feito ou foi recusado na chamada. O motivo está do lado de quem pediu."
      - texto: "No webhook de status, que pode ter falhado"
        explicacao: "O aviso de status vem depois do envio. Uma falha nele não apaga o registro da mensagem na Twilio."
  - tipo: quiz
    enunciado: "Uma mensagem falhou com 63016, fora da janela de 24 horas. O programa deve tentar de novo automaticamente?"
    opcoes:
      - texto: "Sim, a cada minuto, até a janela abrir."
        explicacao: "A janela só abre se a pessoa escrever. Repetir gera falhas em série."
      - texto: "Sim, uma vez, com o mesmo texto, depois de uma hora."
        explicacao: "Esperar ajuda quando a causa é passageira, como um aparelho desligado. Pense se esta passa sozinha."
      - texto: "Não, e a pessoa deve ser retirada da lista de avisos."
        explicacao: "Isso caberia se ela tivesse pedido para sair. Este erro não diz nada sobre a vontade dela."
      - texto: "Não, porque o mesmo pedido falharia igual: é preciso enviar um modelo."
        correta: true
        explicacao: "O erro diz que aquele conteúdo não é permitido naquele momento. O resultado só muda se o pedido mudar."
  - tipo: quiz
    enunciado: |
      O status atual de 200 mensagens de WhatsApp é este:

      | Status | Quantidade |
      |---|---|
      | `queued` | 5 |
      | `sent` | 20 |
      | `delivered` | 60 |
      | `read` | 110 |
      | `undelivered` | 3 |
      | `failed` | 2 |

      Quantas têm chegada confirmada ao aparelho?
    opcoes:
      - texto: "60"
        explicacao: "Você contou só um dos status que confirmam a chegada. Há outro que não seria possível sem ela."
      - texto: "170"
        correta: true
        explicacao: "São as 60 entregues mais as 110 lidas: quem leu também recebeu. As 20 em `sent` ainda não têm confirmação."
      - texto: "190"
        explicacao: "Essa soma inclui `sent`, que só diz que a operadora ou o WhatsApp aceitou a mensagem."
      - texto: "195"
        explicacao: "Isso é tudo o que não falhou. Não ter falhado ainda é diferente de ter chegado."
  - tipo: quiz
    enunciado: |
      Na Twilio, a mensagem `SM4d…` está como `delivered`. No banco da empresa, ela continua como `sent`. A lista de erros de webhook mostra um 11200 no mesmo minuto. Qual é a explicação?
    opcoes:
      - texto: "A pessoa recebeu a mensagem, e o aviso de status não foi aceito pela API."
        correta: true
        explicacao: "O 11200 trata da conversa entre a Twilio e o webhook. A entrega aconteceu, e só o banco não ficou sabendo."
      - texto: "A mensagem não chegou, e a Twilio mostra um status errado."
        explicacao: "`delivered` vem de uma confirmação de entrega. Veja de que trecho o 11200 fala."
      - texto: "A mensagem chegou duas vezes, e o banco guardou a primeira."
        explicacao: "Nada indica dois envios: há um identificador só. O que falta é uma atualização."
      - texto: "A pessoa bloqueou o remetente depois de receber."
        explicacao: "Um bloqueio não muda o que já foi entregue nem gera erro de webhook."
  - tipo: quiz
    enunciado: "São 300 solicitações por mês, cada uma de uma pessoa diferente e com 2 avisos por WhatsApp. De cada 5 pessoas, 1 responde com uma mensagem e recebe uma resposta em texto livre. Sobre quantas mensagens incide a taxa da Twilio?"
    opcoes:
      - texto: "600"
        explicacao: "Esses são só os avisos. A taxa da Twilio alcança também o que entra e o que se responde."
      - texto: "660"
        explicacao: "Falta um dos lados da conversa. Confira se você contou as mensagens recebidas e as respostas a elas."
      - texto: "720"
        correta: true
        explicacao: "São 300 × 2 = 600 avisos, 300 ÷ 5 = 60 mensagens recebidas e 60 respostas."
      - texto: "840"
        explicacao: "Essa conta aplica o \"1 em cada 5\" aos avisos. O enunciado fala em pessoas."
  - tipo: quiz
    enunciado: "O time criou um alerta para avisar quando o gasto do dia passar de um valor. De madrugada, um laço com defeito começou a enviar mensagens sem parar. O que o alerta faz?"
    opcoes:
      - texto: "Bloqueia novos envios assim que o valor é atingido."
        explicacao: "O nome engana. Veja o que ele faz e o que ele deixa acontecer."
      - texto: "Avisa que o valor foi ultrapassado, e os envios continuam."
        correta: true
        explicacao: "Quem interrompe é o limite escrito no programa, ou uma pessoa que veja o aviso. Às 3h, talvez ninguém veja."
      - texto: "Apaga as mensagens repetidas e mantém uma de cada."
        explicacao: "O alerta mede consumo. Ele não examina o conteúdo nem mexe em mensagens."
      - texto: "Devolve o valor gasto além do limite configurado."
        explicacao: "O alerta não altera a cobrança. Mensagem enviada é mensagem cobrada."
---

"O sistema não mandou a mensagem." Pode ser verdade, mas também pode ser que o número estivesse errado, que a janela tivesse fechado, que a operadora tenha filtrado o texto ou que o celular estivesse desligado. São causas de donos diferentes para o mesmo sintoma. Investigar bem é descobrir em qual trecho a mensagem parou.

## Seguir a mensagem pelo caminho

A investigação percorre o desenho da primeira aula e para no primeiro ponto em que a mensagem sumiu:

| Pergunta | Onde está a resposta | Se a resposta for "não" |
|---|---|---|
| 1. A API tentou enviar? | log da API: há uma linha com o `sid`? | a chamada não foi feita ou foi recusada |
| 2. A Twilio aceitou? | log de mensagens da Twilio, pelo `sid` | o pedido nunca chegou lá |
| 3. A pessoa recebeu? | status da mensagem: `delivered` ou `read` | o código de erro diz o motivo |
| 4. A API ficou sabendo? | banco da empresa, comparado com a Twilio | o webhook de status falhou |

A Twilio guarda dois registros, e confundi-los custa tempo. O **log de mensagens** conta a história de cada mensagem: para onde foi, em que status parou e com qual código. O **Debugger** lista os erros entre a Twilio e os seus webhooks.

Veja um caso. A Carla diz que não recebeu o aviso da solicitação 12:

```text
log da API         14:02  enviada  sid=SM4d…  status=queued
log da Twilio      SM4d…  status=undelivered  erro=30003
banco da empresa   SM4d…  status=undelivered
```

As perguntas 1 e 2 têm resposta "sim": a API tentou, e a Twilio aceitou. A 3 é "não", com o código 30003: o aparelho estava fora de alcance. A 4 é "sim", porque o banco tem o mesmo status. O sistema funcionou, e o celular estava desligado.

Essa busca só funciona se o `sid` estiver gravado junto do registro da empresa. Ele também é a primeira coisa que o suporte da Twilio pede.

## O código de erro pede uma decisão

O código vale mais que a mensagem, porque o texto pode mudar. O que interessa é a atitude que ele pede:

| Código | O que houve | Atitude |
|---|---|---|
| 20003 | credencial inválida ou sem permissão | corrigir a configuração |
| 21211 | número de destino inválido | corrigir o cadastro |
| 63016 | fora da janela de 24 horas | corrigir: usar modelo aprovado |
| 30007 | mensagem filtrada | corrigir: rever o texto e o consentimento |
| 11200 | o webhook não respondeu bem | corrigir a API |
| 30003 | aparelho fora de alcance | esperar e tentar mais tarde |
| 21610 | a pessoa pediu para não receber | desistir |
| 63024 | o WhatsApp não aceita esse destinatário | desistir desse canal |

São três atitudes:

- **Corrigir**, quando o pedido está errado. Repetir não adianta: o mesmo pedido falha do mesmo jeito.
- **Esperar**, quando a causa passa sozinha. Só aqui faz sentido uma nova tentativa automática, com um número máximo.
- **Desistir**, quando a pessoa não quer ou não pode receber.

Um programa que repete tudo sem distinguir irrita quem pediu para sair, esconde os defeitos do cadastro e aumenta a conta. Para qualquer outro código, existe o [dicionário de erros](https://www.twilio.com/docs/api/errors).

## Ler o conjunto, e não só um caso

Uma falha isolada é um celular desligado. Cinquenta falhas iguais são um defeito. Por isso, o log rende mais quando é agrupado por código:

```text
53 falhas em 420 mensagens
30003:  4
63016: 47
21211:  2
```

Os 4 aparelhos fora de alcance são rotina. Os 2 números inválidos pedem uma conferência no cadastro. Os 47 com o mesmo código contam outra história: alguma parte do sistema está mandando texto livre fora da janela. É por ali que se começa.

O agrupamento usa o `sid` como exemplo de cada código, e não o telefone. Com o identificador se encontra tudo na Twilio, e o relatório não acumula dados pessoais.

## O que forma o custo

Os valores mudam, então o que vale aprender é a conta:

- **Quantidade.** No WhatsApp, cada mensagem conta. No SMS, conta cada **parte**: um texto de 300 caracteres do alfabeto básico ocupa duas.
- **Direção.** Receber também pode ser cobrado.
- **País de destino.** A mesma mensagem tem preços bem diferentes de um país para outro.
- **Taxa de terceiros.** Operadoras, no SMS, e a Meta, no WhatsApp, conforme a categoria.
- **Mensalidade.** Um número alugado custa todo mês, com ou sem uso.
- **Outros produtos.** O Studio tem preço próprio, somado ao das mensagens que ele envia.

### Uma estimativa, passo a passo

O cenário: 200 solicitações por mês, com 1 aviso cada. De cada 4 pessoas, 1 responde e recebe uma resposta em texto livre.

| Tipo de mensagem | Conta | Quantidade | Taxa da Twilio | Taxa da Meta |
|---|---|---|---|---|
| Aviso, por modelo de utilidade | 200 × 1 | 200 | sim | sim |
| Mensagem recebida | 200 ÷ 4 | 50 | sim | não |
| Resposta em texto livre | 50 × 1 | 50 | sim | sim |
| **Total** | | **300** | **300** | **250** |

A taxa da Twilio incide sobre o que entra e o que sai. A da Meta, sobre o que a empresa envia, pela regra em vigor em dezembro de 2026.

Duas coisas tornam uma estimativa confiável. A primeira é escrever as premissas: "1 em cada 4 pessoas" e "1 em cada 4 avisos" dão resultados diferentes quando há mais de um aviso por pessoa. A segunda é registrar a data da consulta e a moeda ao lado de qualquer valor. A referência é a [página oficial de preços](https://www.twilio.com/pt-br/pricing).

## Alerta avisa, limite impede

Um laço com defeito ou uma chave vazada gasta em minutos o que seria de um mês. A Twilio oferece o **alerta de consumo** (*Usage Trigger*): define-se o que medir, o período e um valor, e ela avisa quando o consumo passa dele. A conferência acontece cerca de uma vez por minuto.

O alerta só avisa e **não interrompe** nada. A trava de verdade fica no programa:

| | Alerta de consumo | Limite no programa |
|---|---|---|
| Onde fica | na Twilio | no código da empresa |
| O que faz | avisa que o valor passou | recusa o envio seguinte |
| Pega um laço com defeito? | avisa depois que o gasto começou | sim, para no máximo definido |
| Pega uma chave vazada? | sim, porque mede a conta inteira | não: quem a usa não passa pelo programa |

A última linha mostra por que os dois são necessários. Quem cria e recebe os alertas em uma conta da empresa é decisão do mentor.

## Confusões comuns

**Tratar `sent` como entregue em um relatório.** O número fica bonito e errado. Contam `delivered` e `read`, e quem leu também recebeu.

**Investigar pelo horário errado.** Os registros da API da Twilio usam UTC, três horas à frente de Brasília. Uma mensagem das 22h do dia 4 aparece à 1h do dia 5.

**Ler 11200 como falha de entrega.** Ele fala do webhook. A mensagem pode ter chegado, e só o banco da empresa não soube.

**Descobrir o gasto pela fatura.** O alerta precisa existir antes do primeiro envio em produção.

## O que levar daqui

- Siga a mensagem do log da API até o aparelho e pare onde ela sumiu.
- O código de erro decide entre corrigir, esperar e desistir.
- Muitas falhas com o mesmo código apontam um defeito, e não azar.
- A conta soma o que sai, o que entra, o país, a categoria e a mensalidade.
- O alerta avisa, e o limite no código impede.
