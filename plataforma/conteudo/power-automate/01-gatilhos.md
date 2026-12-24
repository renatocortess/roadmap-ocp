---
titulo: Gatilhos e histórico de execução
resumo: Entender o que dispara um fluxo, prever quando ele dispara ou não e ler o histórico para saber o que aconteceu.
nivel: basico
tipo: aula
duracaoMin: 65
objetivos:
  - Escolher entre gatilho automatizado, instantâneo e agendado de acordo com a situação
  - Prever quantas execuções um conjunto de eventos gera
  - Explicar o que uma condição de gatilho evita
  - Localizar no histórico a etapa que causou uma falha
videos:
  - youtubeId: "CDMdlD8G8u0"
    titulo: "Como Criar seu Primeiro Fluxo no Power Automate (Tutorial Completo)"
    canal: "Leonardo Stellfeld"
    idioma: pt
    duracaoSeg: 1740
    descricao: "Mostra um fluxo sendo montado do começo ao fim, gravado em 2026. Assista para ver na tela o gatilho e as ações descritos na aula. Não é preciso repetir os passos."
  - youtubeId: "IuKTOibSPpA"
    titulo: "CONDIÇÕES DE GATILHO NO POWER AUTOMATE - QUANDO UM ITEM FOR APENAS MODIFICADO NO SHAREPOINT LIST"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 1000
    descricao: "Usa condições de gatilho em uma lista do SharePoint para separar criação de modificação. É de 2023 e mostra o designer antigo, mas a expressão é escrita da mesma forma."
referencias:
  - titulo: Introdução aos gatilhos
    url: https://learn.microsoft.com/pt-br/power-automate/triggers-introduction
    descricao: Tipos de gatilho, intervalo de verificação por licença e problemas frequentes.
    tipo: documentacao
  - titulo: Personalizar gatilhos com condições
    url: https://learn.microsoft.com/pt-br/power-automate/customize-triggers
    descricao: Como as condições reduzem execuções, com exemplos de expressões.
    tipo: documentacao
  - titulo: Executar fluxos em um agendamento
    url: https://learn.microsoft.com/pt-br/power-automate/run-scheduled-tasks
    descricao: O que significa cada campo do gatilho Recorrência, com hora de início e fuso horário.
    tipo: documentacao
  - titulo: Identificar componentes do Microsoft Power Automate
    url: https://learn.microsoft.com/pt-br/training/modules/identify-microsoft-power-automate-components/
    descricao: Módulo em português do Microsoft Learn, para ler no navegador. Leia as unidades sobre gatilhos e ações e responda à verificação de conhecimento no fim.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Toda segunda-feira, às 8h, a equipe quer receber a lista de solicitações abertas. Qual gatilho atende?"
    opcoes:
      - texto: "**Quando um item é criado**, na lista \"Solicitações\"."
        explicacao: "Esse gatilho reage a cada item novo. A equipe receberia uma mensagem por solicitação, em qualquer dia."
      - texto: "**Quando um item é criado ou modificado**, com uma condição sobre o dia."
        explicacao: "Se ninguém mexer na lista na segunda-feira às 8h, nada dispara. Pense em quem sabe que chegou a hora."
      - texto: "**Recorrência**, com frequência semanal."
        correta: true
        explicacao: "O que dispara é o horário, e não um evento na lista. A Recorrência aceita dia, hora e fuso."
      - texto: "**Acionar um fluxo manualmente**, com um botão para a equipe."
        explicacao: "Funcionaria só se alguém lembrasse de apertar o botão toda segunda. A tarefa tem hora marcada."
  - tipo: quiz
    enunciado: |
      Um fluxo usa **Quando um item é criado**, com esta condição de gatilho:

      ```text
      @equals(triggerOutputs()?['body/Status/Value'], 'Aberta')
      ```

      Em um dia, acontece o seguinte na lista:

      | Hora | Evento |
      |---|---|
      | 9h | Ana cria um item com Status `Aberta` |
      | 10h | Bruno cria um item com Status `Em análise` |
      | 11h | Carla cria um item com Status `Aberta` |
      | 14h | Bruno muda o item das 10h para `Aberta` |

      Quantas execuções aparecem no histórico?
    opcoes:
      - texto: "4, uma para cada evento."
        explicacao: "Nem todo evento da lista interessa a este gatilho, e a condição ainda descarta uma parte."
      - texto: "2, as das 9h e das 11h."
        correta: true
        explicacao: "O item das 10h não passa na condição. A mudança das 14h é uma modificação, e este gatilho só reage à criação."
      - texto: "3, as das 9h, das 11h e das 14h."
        explicacao: "Às 14h o Status ficou `Aberta`, mas olhe que tipo de evento este gatilho observa."
      - texto: "3, sendo a das 10h marcada como falha."
        explicacao: "Uma condição falsa não é erro. Releia o que fica registrado quando ela não é atendida."
  - tipo: quiz
    enunciado: "Um item acabou de ser criado na lista e, 30 segundos depois, o fluxo ainda não rodou. Qual é a hipótese mais provável?"
    opcoes:
      - texto: "O gatilho verifica a lista em intervalos, e a próxima verificação ainda não aconteceu."
        correta: true
        explicacao: "O gatilho do SharePoint consulta a lista de tempos em tempos, e isso pode levar alguns minutos."
      - texto: "O item precisa ser modificado uma vez para que o gatilho de criação o perceba."
        explicacao: "O gatilho observa a criação. Modificar o item não ajuda."
      - texto: "O fluxo foi desligado por exceder o limite de tempo da execução."
        explicacao: "Ainda não houve execução, então não há tempo de execução para exceder."
  - tipo: quiz
    enunciado: |
      Este é o histórico de uma execução:

      | Etapa | Status |
      |---|---|
      | Quando um item é criado | Com êxito |
      | Obter_gerente | Com êxito |
      | Atualizar_item | Com falha |
      | Enviar_email | Ignorada |
      | Registrar_log | Ignorada |

      Por onde começar a investigação?
    opcoes:
      - texto: "Por `Registrar_log`, porque a última etapa mostra o resultado final."
        explicacao: "Ela nem chegou a rodar. Pergunte por que foi ignorada."
      - texto: "Por `Enviar_email`, porque foi o e-mail que ninguém recebeu."
        explicacao: "O e-mail que falta é o sintoma. A etapa foi ignorada por causa de algo anterior."
      - texto: "Pelo gatilho, porque tudo depende dos dados que ele traz."
        explicacao: "O gatilho teve êxito e o fluxo avançou depois dele. Pode ser útil olhar mais tarde, mas há uma pista mais direta."
      - texto: "Por `Atualizar_item`, comparando as entradas com o que se esperava."
        correta: true
        explicacao: "É a primeira falha. As etapas seguintes só foram ignoradas por causa dela, e as entradas mostram o que ela recebeu."
  - tipo: quiz
    enunciado: "Um fluxo usa **Quando um item é criado ou modificado**, sem condição de gatilho. A única ação dele grava a data da última verificação no próprio item. O que acontece depois da primeira edição?"
    opcoes:
      - texto: "Ele roda uma vez, porque ignora as mudanças feitas pelo próprio fluxo."
        explicacao: "O gatilho não faz essa distinção. Para a lista, uma mudança é uma mudança."
      - texto: "Ele falha, porque um fluxo não pode alterar o item que o disparou."
        explicacao: "Pode, sim. O problema aparece justamente porque a alteração dá certo."
      - texto: "Ele dispara de novo a cada gravação, sem parar."
        correta: true
        explicacao: "A gravação conta como modificação e dispara outra execução, que grava outra vez. A saída é usar o gatilho de criação ou uma condição que fique falsa depois da gravação."
  - tipo: quiz
    enunciado: "Um fluxo funcionava bem e parou de rodar há dois dias. Itens novos continuam chegando, e o histórico desses dias está vazio, sem nenhuma falha. A condição de gatilho compara o Status com `Aberta`. Qual causa combina com esses sinais?"
    opcoes:
      - texto: "A ação de e-mail do fluxo perdeu a permissão."
        explicacao: "Nesse caso haveria uma execução com falha na etapa do e-mail. Aqui não há execução nenhuma."
      - texto: "O status inicial da lista passou a se chamar `Nova`."
        correta: true
        explicacao: "A condição compara texto. Com outro nome, ela é falsa para todos os itens, e condição falsa não deixa registro."
      - texto: "A segunda ação do fluxo recebe um valor vazio."
        explicacao: "Isso só apareceria depois do disparo, dentro de uma execução. Veja o que falta no histórico."
      - texto: "Os itens estão sendo criados rápido demais para o fluxo."
        explicacao: "Cada item gera a própria execução. Um volume maior deixaria mais registros, e não nenhum."
---

Alguém preenche a lista "Solicitações" às 9h, e a pessoa que aprova só descobre às 16h, quando resolve olhar. O trabalho ficou parado porque ninguém avisou. O Power Automate resolve isso com **fluxos**: sequências de etapas que rodam sozinhas quando algo acontece.

## Gatilho é o evento, ação é o que vem depois

Um fluxo tem um **gatilho** (trigger), que diz quando começar, e uma ou mais **ações**, que dizem o que fazer. Neste módulo, os fluxos aparecem como um mapa, lido de cima para baixo:

```text
Gatilho: Quando um item é criado (lista Solicitações)
  1. Compor "Resumo"        monta o texto "Novo pedido: <título>"
  2. Enviar um email (V2)   manda o texto para quem aprova
```

Cada vez que o gatilho dispara nasce uma **execução**, com os próprios dados. Dez itens criados geram dez execuções independentes. Se a terceira falhar, as outras nove não são afetadas.

Existem três tipos de fluxo, conforme o que o inicia:

| Tipo | O que dispara | Exemplo de gatilho |
|---|---|---|
| Automatizado | Um evento em um serviço | **Quando um item é criado** (When an item is created) |
| Instantâneo | Uma pessoa, com um botão | **Acionar um fluxo manualmente** (Manually trigger a flow) |
| Agendado | O relógio | **Recorrência** (Recurrence) |

Para escolher, pergunte quem sabe que chegou a hora. Se é um sistema, use o automatizado. Se é uma pessoa, o instantâneo. Se é o calendário, o agendado.

O gatilho agendado tem um detalhe que engana: o fuso. "Toda segunda às 8h" só significa 8h em Brasília se o fuso estiver definido. Sem ele, a hora pode ser lida em UTC, o horário de referência mundial, que está três horas à frente. O fluxo rodaria às 5h da manhã.

## O que o gatilho entrega

O gatilho não só inicia o fluxo: ele traz os dados do evento. Quando a Ana cria o item 42, a saída do gatilho se parece com isto, de forma resumida:

```json
{
  "ID": 42,
  "Title": "Trocar monitor",
  "Status": { "Value": "Aberta" },
  "Created": "2026-12-23T12:05:00Z"
}
```

São esses valores que as ações seguintes usam. Repare no Status: a coluna é do tipo escolha, então o texto vem um nível abaixo, em `Value`.

## Disparar não é imediato

O gatilho do SharePoint consulta a lista de tempos em tempos e pergunta se há novidade. O intervalo depende da licença. Pela documentação, é de até 15 minutos na gratuita e de até 5 minutos nos planos do Microsoft 365. Por isso, um item recém-criado sem execução ainda não é um problema.

A entrega é "pelo menos uma vez". Em casos raros, o mesmo evento chega duas vezes. Vale pensar no que aconteceria se o fluxo rodasse de novo para o mesmo item.

## Condição de gatilho: decidir antes de começar

Um fluxo que dispara para todos os itens e só depois descobre que não havia o que fazer gasta execuções e polui o histórico. A **condição de gatilho** (trigger condition) faz essa checagem antes:

```text
@equals(triggerOutputs()?['body/Status/Value'], 'Aberta')
```

Leia assim: dispare somente se o valor de Status, na saída do gatilho, for igual a `Aberta`. Compare o efeito com o de uma decisão tomada dentro do fluxo:

| Item criado | Com condição de gatilho | Com uma decisão dentro do fluxo |
|---|---|---|
| Status `Aberta` | Uma execução com êxito | Uma execução com êxito |
| Status `Em análise` | Nenhuma execução, nenhum registro | Uma execução com êxito, que não fez nada |

Se houver várias condições, todas precisam ser verdadeiras. Para aceitar uma ou outra, as duas entram na mesma expressão, com `or`:

```text
@or(equals(triggerOutputs()?['body/Status/Value'], 'Aberta'), equals(triggerOutputs()?['body/Status/Value'], 'Em análise'))
```

## Ler o histórico de execução

O Power Automate guarda as execuções recentes de cada fluxo. Abrir uma delas mostra as etapas, o status, o tempo gasto, as **entradas** (o que a etapa recebeu) e as **saídas** (o que ela devolveu). Veja a execução do item 42:

| Etapa | Status | Entrada | Saída |
|---|---|---|---|
| Quando um item é criado | Com êxito | Lista Solicitações | Item 42, "Trocar monitor" |
| Resumo | Com êxito | `Novo pedido: Trocar monitor` | `Novo pedido: Trocar monitor` |
| Enviar um email (V2) | Com falha | Para: *(vazio)* | Erro: destinatário obrigatório |

O e-mail falhou, mas o serviço de e-mail está bem. A entrada mostra que o campo **Para** chegou vazio, então a pergunta certa é de onde deveria vir esse endereço.

Três perguntas organizam qualquer investigação:

1. **Existe execução?** Se não existe, o problema está no gatilho ou na condição dele.
2. **Qual foi a primeira etapa com falha?** As seguintes só foram ignoradas por causa dela.
3. **A entrada dessa etapa era a esperada?** Se não era, o defeito está antes dela.

## Confusões comuns

**Usar "criado ou modificado" e alterar o mesmo item.** O fluxo muda o item, a mudança dispara o fluxo de novo, e ele entra em laço. O gatilho de criação evita isso. Outra saída é uma condição que fique falsa depois da alteração.

**Achar que condição falsa aparece como erro.** O gatilho funcionou e decidiu não disparar. Não há execução e não há registro. É por isso que um histórico vazio também é uma informação.

**Renomear um status na lista e esquecer o fluxo.** A condição compara texto. Se `Aberta` virar `Nova`, o fluxo para de disparar em silêncio.

**Culpar a última etapa.** Quem lê de baixo para cima encontra uma fila de etapas ignoradas. A causa está na primeira falha.

## O que levar daqui

- O gatilho define quando o fluxo começa, e cada disparo é uma execução separada, com os próprios dados.
- Evento pede fluxo automatizado, pessoa pede instantâneo e relógio pede agendado.
- A condição de gatilho evita execuções inúteis, e uma condição falsa não deixa registro.
- O disparo do SharePoint pode levar minutos.
- No histórico, procure a primeira falha e compare a entrada dela com o esperado.
