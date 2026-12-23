---
titulo: Gatilhos e histórico de execução
resumo: Escolher o que dispara um fluxo, impedir disparos desnecessários com condições de gatilho e ler o histórico de execução.
nivel: basico
tipo: aula
duracaoMin: 105
objetivos:
  - Escolher entre gatilho automatizado, instantâneo e agendado de acordo com a situação
  - Criar um fluxo que dispara quando um item entra na lista "Solicitações"
  - Escrever uma condição de gatilho que evita execuções desnecessárias
  - Localizar no histórico as entradas e as saídas de cada etapa
videos:
  - youtubeId: "CDMdlD8G8u0"
    titulo: "Como Criar seu Primeiro Fluxo no Power Automate (Tutorial Completo)"
    canal: "Leonardo Stellfeld"
    idioma: pt
    duracaoSeg: 1740
    descricao: "Monta um primeiro fluxo do começo ao fim, gravado em 2026. Assista antes de fazer o exemplo da aula, para se acostumar com a tela."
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
    descricao: Passo a passo das condições de gatilho, com exemplos de expressões.
    tipo: documentacao
  - titulo: Executar fluxos em um agendamento
    url: https://learn.microsoft.com/pt-br/power-automate/run-scheduled-tasks
    descricao: Campos do gatilho Recorrência, com hora de início e fuso horário.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Toda segunda-feira, às 8h, a equipe quer receber a lista de solicitações abertas. Qual gatilho usar?"
    opcoes:
      - texto: "**Quando um item é criado**, na lista \"Solicitações\"."
        explicacao: "Esse gatilho reage a cada item novo. A equipe receberia uma mensagem por solicitação, em qualquer dia."
      - texto: "**Acionar um fluxo manualmente**."
        explicacao: "Funcionaria só se alguém lembrasse de apertar o botão toda segunda. A tarefa tem hora marcada, então o relógio deve disparar."
      - texto: "**Recorrência**."
        correta: true
        explicacao: "O que dispara é o horário, e não um evento na lista. A Recorrência aceita frequência semanal, dia, hora e fuso."
  - tipo: quiz
    enunciado: "Um item foi criado com Status `Em análise`. O gatilho tem a condição `@equals(triggerOutputs()?['body/Status/Value'], 'Aberta')`. O que aparece no histórico?"
    opcoes:
      - texto: "Nenhuma execução desse item, porque o fluxo não chegou a disparar."
        correta: true
        explicacao: "A condição é avaliada antes de a execução começar. Se ela é falsa, não há execução e nenhuma ação é consumida."
      - texto: "Uma execução com falha no gatilho."
        explicacao: "Condição falsa não é erro. O gatilho funcionou e decidiu não disparar."
      - texto: "Uma execução com êxito e com todas as ações ignoradas."
        explicacao: "Isso acontece com uma ação Condição dentro do fluxo. A condição de gatilho atua antes e nem inicia a execução."
  - tipo: quiz
    enunciado: "Você criou um item na lista e, 30 segundos depois, o fluxo ainda não rodou. Qual é a primeira hipótese?"
    opcoes:
      - texto: "O fluxo foi excluído pelo limite de tempo."
        explicacao: "Fluxos não são excluídos por demorar a disparar. Nada na situação indica isso."
      - texto: "O gatilho verifica a lista em intervalos, e a próxima verificação ainda não aconteceu."
        correta: true
        explicacao: "O gatilho do SharePoint consulta a lista periodicamente, e pode levar alguns minutos. Espere antes de mexer no fluxo."
      - texto: "O item precisa ser modificado para o gatilho **Quando um item é criado** perceber."
        explicacao: "Esse gatilho reage à criação. Modificar o item não ajuda."
  - tipo: pratico
    enunciado: |
      Crie um fluxo que dispara quando um item é criado na lista "Solicitações", mas só se o Status for `Aberta`. A única ação deve ser **Compor**, com o título do item.

      Crie dois itens de teste: um com Status `Aberta` e outro com `Em análise`. Está pronto quando o histórico mostrar uma execução para o primeiro e nenhuma para o segundo.
    solucao: |
      1. Gatilho **Quando um item é criado**, com o endereço do site e a lista "Solicitações".
      2. Com o gatilho selecionado, abra **Configurações** e adicione em **Condições de disparo**:

      ```text
      @equals(triggerOutputs()?['body/Status/Value'], 'Aberta')
      ```

      3. Adicione **Compor** e escolha **Título** no conteúdo dinâmico.
      4. Salve e crie os dois itens. Espere alguns minutos.

      A coluna Status é do tipo escolha, então o valor vem dentro de um objeto. Por isso a expressão termina em `/Value`. Se nenhum dos dois disparar, confira se o texto `Aberta` está idêntico ao da lista. Se os dois dispararem, a condição não foi salva.
---

Alguém preenche a lista "Solicitações" às 9h, e a pessoa que aprova só descobre às 16h, quando resolve olhar. O trabalho estava parado porque ninguém avisou. O Power Automate resolve isso com **fluxos**: sequências de etapas que rodam sozinhas quando algo acontece.

## Gatilho é o evento, ação é o que vem depois

Um fluxo tem um **gatilho** (trigger), que diz quando começar, e uma ou mais **ações**, que dizem o que fazer. Cada vez que o gatilho dispara nasce uma **execução**, com os próprios dados. Dez itens criados geram dez execuções independentes.

Existem três tipos de fluxo, conforme o que o inicia:

| Tipo | O que dispara | Exemplo |
|---|---|---|
| Automatizado | Um evento em um serviço | **Quando um item é criado** (When an item is created) |
| Instantâneo | Uma pessoa, com um botão | **Acionar um fluxo manualmente** (Manually trigger a flow) |
| Agendado | O relógio | **Recorrência** (Recurrence) |

Para escolher, pergunte quem sabe que chegou a hora. Se é um sistema, use o automatizado. Se é uma pessoa, o instantâneo. Se é o calendário, o agendado.

## Criar um fluxo que reage à lista

Você vai precisar da lista "Solicitações", criada no módulo SharePoint.

1. Entre em `https://make.powerautomate.com` e confira o ambiente no topo da página. Um ambiente é um espaço separado que guarda fluxos e aplicativos. Confirme com o mentor qual usar para estudo.
2. Abra **Criar** e escolha o fluxo da nuvem automatizado.
3. Dê o nome `Estudo - Nova solicitação`. Procure o gatilho **Quando um item é criado**, do SharePoint, e crie o fluxo.
4. Selecione o gatilho no designer. No painel que abre, preencha **Endereço do Site** e **Nome da Lista**.
5. Abaixo do gatilho, selecione **+** e adicione a ação **Compor** (Compose), que apenas guarda um valor.
6. No campo de entradas, digite `/` ou use o ícone de raio, e escolha **Título**. Isso é **conteúdo dinâmico**: um valor que vem de uma etapa anterior.
7. Selecione **Salvar**.

Crie um item na lista e aguarde. O gatilho do SharePoint não é imediato: ele consulta a lista de tempos em tempos. O intervalo depende da licença. Pela documentação atual, é de até 15 minutos na gratuita e de até 5 minutos nos planos do Microsoft 365.

## Impedir disparos com condições de gatilho

Um fluxo que dispara para todos os itens e só depois decide que não havia o que fazer gasta execuções e polui o histórico. A **condição de gatilho** faz essa checagem antes.

Selecione o gatilho, abra **Configurações** e procure **Condições de disparo** (Trigger conditions). Adicione:

```text
@equals(triggerOutputs()?['body/Status/Value'], 'Aberta')
```

Leia assim: dispare somente se o valor de Status, na saída do gatilho, for igual a `Aberta`. O `@` no começo é obrigatório. Se você adicionar várias condições, todas precisam ser verdadeiras. Para aceitar uma ou outra, junte as duas:

```text
@or(equals(triggerOutputs()?['body/Status/Value'], 'Aberta'), equals(triggerOutputs()?['body/Status/Value'], 'Em análise'))
```

Se a expressão parecer difícil, há um atalho: monte a regra na ação **Filtrar matriz** (Filter array), abra o modo avançado, copie a expressão gerada e apague a ação.

## Agendar com hora e fuso certos

Na **Recorrência**, defina o intervalo e a frequência. Para rodar toda segunda às 8h, use intervalo 1, frequência semana, o dia e a hora. Preencha também o **Fuso horário**, escolhendo Brasília. Sem ele, a hora pode ser lida em UTC, o horário de referência mundial, que está três horas à frente do de Brasília.

Preencha a **Hora de início** se o fluxo não deve rodar assim que for salvo. O disparo pode variar alguns segundos, então não conte com precisão de relógio.

## Ler o histórico de execução

Em **Meus fluxos**, abra o fluxo. A página mostra o histórico de execuções de 28 dias. Selecione uma delas para ver cada etapa, com o tempo gasto, as **entradas** e as **saídas**.

Esse é o seu principal instrumento de investigação. Antes de mudar qualquer coisa, abra a execução e responda:

- O fluxo disparou? Se não há execução, o problema está no gatilho.
- Qual foi a primeira etapa com falha? As seguintes só foram ignoradas por causa dela.
- O que entrou nessa etapa era o que você esperava?

## Erros comuns

**Usar "criado ou modificado" e atualizar o mesmo item.** O fluxo altera o item, a alteração dispara o fluxo de novo, e ele entra em laço infinito. Use **Quando um item é criado**, ou uma condição de gatilho que fique falsa depois da atualização.

**Esperar um disparo por item, sem repetição.** A entrega é "pelo menos uma vez": em casos raros o mesmo evento chega duas vezes. Pense no que acontece se o fluxo rodar de novo para o mesmo item.

**Trocar o nome de um status na lista.** A condição compara texto. Se `Aberta` virar `Nova`, o fluxo para de disparar sem mostrar erro.

**Mudar o controle de simultaneidade do gatilho sem precisar.** Depois de ligado, ele só volta ao normal recriando o gatilho. Deixe o padrão.

## O que levar daqui

- O gatilho define quando o fluxo começa, e cada disparo é uma execução separada.
- Evento pede fluxo automatizado, pessoa pede instantâneo e relógio pede agendado.
- A condição de gatilho evita execuções inúteis. Condição falsa não deixa registro como erro.
- O disparo do SharePoint pode levar minutos.
- Diante de um problema, comece pelo histórico: entradas e saídas da primeira etapa que falhou.
