---
titulo: "Logs, códigos de erro e custos"
resumo: "Descobrir por que uma mensagem não chegou, entender o que é cobrado e receber um aviso antes da conta crescer."
nivel: avancado
tipo: aula
duracaoMin: 80
objetivos:
  - "Investigar uma falha na ordem certa, do seu programa até o aparelho"
  - "Usar o código de erro para decidir entre corrigir, esperar ou desistir"
  - "Listar os fatores que formam o custo de uma mensagem"
  - "Criar um alerta de consumo"
videos:
  - youtubeId: "Hfld0UVt0L8"
    titulo: "Troubleshoot your messaging app like a pro - Twilio Liftoff Messaging"
    canal: "TwilioDevs"
    idioma: en
    duracaoSeg: 171
    descricao: "Vídeo curto do canal oficial, em inglês com legendas, sobre os painéis usados para acompanhar e investigar mensagens. Mostra onde olhar antes de abrir um chamado."
referencias:
  - titulo: "Dicionário de erros da Twilio"
    url: https://www.twilio.com/docs/api/errors
    descricao: "Busca por código, com causas possíveis e soluções. Em inglês."
    tipo: documentacao
  - titulo: "Workbench"
    url: https://www.twilio.com/docs/usage/workbench
    descricao: "Debugger e alarmes na barra inferior do console novo. Em inglês."
    tipo: documentacao
  - titulo: "Alertas de consumo (Usage Triggers)"
    url: https://www.twilio.com/docs/usage/api/usage-trigger
    descricao: "O que um alerta pode medir, com que frequência e como avisa. Em inglês."
    tipo: documentacao
  - titulo: "Preços da Twilio"
    url: https://www.twilio.com/pt-br/pricing
    descricao: "Ponto de partida oficial para consultar valores atuais por produto e país."
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "O usuário diz que não recebeu o aviso. No log da Twilio não existe **nenhum** registro dessa mensagem. Onde procurar agora?"
    opcoes:
      - texto: "No aparelho da pessoa, que pode estar sem sinal"
        explicacao: "Um aparelho sem sinal gera um registro com falha de entrega. Aqui a mensagem nem chegou à Twilio."
      - texto: "Na operadora, que pode ter filtrado o texto"
        explicacao: "A operadora só age sobre o que a Twilio enviou. Sem registro, não houve envio."
      - texto: "No log da sua API"
        correta: true
        explicacao: "Se a Twilio não tem registro, o pedido não foi feito ou foi recusado na chamada. O erro está do seu lado, provavelmente capturado e escondido."
  - tipo: quiz
    enunciado: "Uma mensagem falhou com 63016, fora da janela. O programa deve tentar de novo automaticamente?"
    opcoes:
      - texto: "Sim, a cada minuto, até a janela abrir."
        explicacao: "A janela só abre se a pessoa escrever. Repetir gera falhas em série e nenhum resultado."
      - texto: "Não, porque o mesmo pedido vai falhar igual. É preciso enviar um modelo aprovado."
        correta: true
        explicacao: "O erro diz que o conteúdo não é permitido naquele momento. Só muda o resultado se você mudar o pedido."
      - texto: "Sim, uma vez, com o mesmo texto."
        explicacao: "Uma nova tentativa ajuda quando a causa é passageira, como aparelho desligado. Aqui a causa é uma regra."
  - tipo: pratico
    enunciado: |
      Faça uma estimativa mensal para este cenário: 400 solicitações por mês, cada uma com **2 avisos** de mudança de status por WhatsApp, e 1 em cada 4 pessoas responde com uma mensagem, que recebe **uma** resposta em texto livre.

      Monte uma tabela com a quantidade de cada tipo de mensagem e consulte os valores na página oficial. Está pronto quando a tabela tiver as quantidades certas, a data da consulta e a moeda.
    solucao: |
      | Tipo | Conta | Quantidade |
      |---|---|---|
      | Modelo de utilidade enviado | 400 × 2 | 800 |
      | Mensagem recebida | 400 ÷ 4 | 100 |
      | Resposta em texto livre | 100 × 1 | 100 |
      | **Total que passa pela Twilio** | | **1.000** |

      A taxa da Twilio incide sobre as 1.000, porque ela cobra o que entra e o que sai. A taxa da Meta incide sobre o que a empresa envia: 800 de utilidade e 100 de serviço, conforme a regra vigente para o Brasil.

      O valor em dinheiro depende do dia, e por isso não está aqui. Consulte a página de preços do WhatsApp, escolha Brasil e anote a data. Se "1 em cada 4" fosse interpretado como 1 em 4 **avisos**, e não pessoas, as respostas dobrariam: deixe a premissa escrita.
---

"O sistema não mandou a mensagem." Pode ser verdade, mas também pode ser que o número estivesse errado, que a janela tivesse fechado, que a operadora tenha filtrado o texto ou que o celular estivesse desligado. São quatro donos diferentes para o mesmo sintoma. Investigar bem é descobrir em qual trecho a mensagem parou.

## Investigar do começo ao fim

Siga o caminho da mensagem e pare no primeiro ponto em que ela sumiu:

1. **A sua API tentou enviar?** Procure no log a linha do envio e o `MessageSid`. Sem SID, a chamada falhou, e o motivo está no seu log.
2. **A Twilio recebeu?** Procure o SID em **Messaging**, **Logs**. Ali estão o status e o código de erro.
3. **A Twilio entregou?** `undelivered` ou `failed` traz um código que explica o motivo.
4. **O seu webhook soube?** Se o console mostra `delivered` e o seu banco ainda diz `sent`, o problema é o aviso de status. Abra o **Debugger**.

Existem, portanto, dois lugares no console. O **log de mensagens** conta a história de cada mensagem. O **Debugger** lista os erros entre a Twilio e os seus webhooks. No console novo, ele fica no **Workbench**, a barra no rodapé.

Essa busca só funciona se o SID estiver gravado junto do seu registro. Guarde-o sempre.

## Ler o código de erro

O código vale mais que a mensagem, porque o texto pode mudar. O que interessa é a decisão que ele pede:

| Código | O que houve | O que fazer |
|---|---|---|
| 20003 | credencial inválida ou sem permissão | corrigir a configuração |
| 21211 | número de destino inválido | corrigir o cadastro |
| 21608 | destinatário não verificado na avaliação | verificar o número |
| 21610 | a pessoa pediu para não receber | parar de enviar |
| 30003 | aparelho fora de alcance | tentar mais tarde |
| 30007 | mensagem filtrada | rever o texto e o consentimento |
| 63015 | fora do sandbox | refazer o `join` |
| 63016 | fora da janela de 24 horas | usar modelo aprovado |
| 63024 | WhatsApp não aceita esse destinatário | usar outro canal |
| 11200 | o seu webhook não respondeu bem | corrigir a sua API |

São três atitudes. **Corrigir**, quando o pedido está errado e repetir não adianta. **Esperar**, quando a causa passa sozinha. **Desistir**, quando a pessoa não quer ou não pode receber. Um programa que repete tudo sem distinguir irrita quem pediu para sair e aumenta a conta.

Para qualquer outro código, consulte o [dicionário de erros](https://www.twilio.com/docs/api/errors).

## Um resumo das falhas

Este script agrupa as falhas do último dia por código. Use-o no projeto `estudo-twilio`:

```js
// falhas.js
import { cliente } from './cliente.js';

const UM_DIA = 24 * 60 * 60 * 1000;
const mensagens = await cliente.messages.list({
  dateSentAfter: new Date(Date.now() - UM_DIA),
  limit: 500, // sem limite, a consulta percorre o histórico inteiro
});

const falhas = mensagens.filter((m) => ['failed', 'undelivered'].includes(m.status));
const porCodigo = Object.groupBy(falhas, (m) => m.errorCode ?? 'sem código');

console.log(`${falhas.length} falhas em ${mensagens.length} mensagens`);
for (const [codigo, itens] of Object.entries(porCodigo)) {
  console.log(`${codigo}: ${itens.length} (exemplo: ${itens[0].sid})`);
}
```

```text
3 falhas em 42 mensagens
30003: 1 (exemplo: SM2b…)
63016: 2 (exemplo: SM9f…)
```

Repare que o script imprime o SID, e não o telefone. Com o SID você encontra tudo no console, e o log não acumula dados pessoais.

## O que forma o custo

Os valores mudam, então o que vale aprender é a conta:

- **Quantidade.** No WhatsApp, cada mensagem conta. No SMS, conta cada **parte**: um texto de 300 caracteres comuns ocupa duas.
- **Direção.** Receber também pode ser cobrado.
- **País de destino.** O mesmo SMS tem preços bem diferentes de um país para outro.
- **Taxa de terceiros.** Operadoras, no SMS, e a Meta, no WhatsApp, conforme a categoria.
- **Mensalidade.** Um número alugado custa todo mês, com ou sem uso.
- **Outros produtos.** O Studio tem preço próprio, somado ao das mensagens que ele envia.

Consulte sempre a [página oficial de preços](https://www.twilio.com/pt-br/pricing). Se colocar um valor em um documento, escreva ao lado a data da consulta e a moeda.

Sobre o texto do SMS: um caractere fora do alfabeto básico derruba o limite de 160 para 70 por mensagem. Aspas curvas, copiadas de um editor de texto, bastam para dobrar a conta.

## Alerta de consumo

Um laço com defeito ou uma chave vazada gasta em minutos o que seria de um mês. O **Usage Trigger** avisa quando o consumo passa de um limite. No console, procure a área de cobrança e uso (**Usage and Spend**, **Usage Triggers**) e crie um com:

- **o que medir**: valor gasto, quantidade ou uso, em um produto ou no total;
- **período**: diário, para perceber no mesmo dia;
- **limite**: um pouco acima do seu dia mais movimentado;
- **aviso**: e-mail ou webhook.

O alerta só avisa e **não interrompe** nada. Os dados também podem demorar um pouco a entrar na conta. A trava de verdade fica no seu código: um máximo de mensagens por execução e por pessoa.

Existem ainda os **alarmes** (*Alarms*), que observam erros em vez de dinheiro. Um aumento repentino do 11200, por exemplo, indica que a sua API caiu. Quem cria e recebe esses avisos em uma conta da empresa é decisão do mentor.

## Erros comuns

**Abrir um chamado sem o SID.** É a primeira coisa que o suporte pede.

**Investigar pelo horário errado.** Os registros da API usam UTC, três horas à frente de Brasília. Uma mensagem das 22h aparece no dia seguinte.

**Tratar `sent` como entregue em um relatório.** O número fica bonito e errado. Conte `delivered` e `read`.

**Descobrir o gasto pela fatura.** Crie o alerta antes do primeiro envio em produção.

## O que levar daqui

- Siga a mensagem do seu log até o aparelho e pare onde ela sumiu.
- O código de erro decide entre corrigir, esperar e desistir.
- Guarde o SID de cada mensagem.
- Preço se consulta na página oficial, com data.
- O alerta avisa, e o limite no código impede.
