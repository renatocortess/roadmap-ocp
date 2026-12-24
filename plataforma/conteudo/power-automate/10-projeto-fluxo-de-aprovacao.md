---
titulo: "Estudo de caso: aprovação das solicitações"
resumo: Analisar um fluxo de aprovação pronto, do gatilho ao tratamento de erros, com as decisões tomadas e os defeitos que apareceram no caminho.
nivel: avancado
tipo: projeto
duracaoMin: 75
objetivos:
  - Prever o caminho de uma solicitação em cada um dos finais possíveis
  - Justificar as escolhas de gatilho, aprovador reserva e prazo
  - Diagnosticar aprovações duplicadas e avisos que apontam a etapa errada
  - Avaliar o efeito de uma mudança no fluxo antes de fazê-la
videos:
  - youtubeId: "y2MHisFflTk"
    titulo: "Como criar um fluxo de Aprovações no Power Automate e Sharepoint  - Tutorial Completo passo a passo"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 1805
    descricao: "Opcional: mostra na tela uma aprovação de itens de uma lista do SharePoint, do gatilho ao resultado. É de 2021 e usa o designer antigo, então aproveite a sequência das etapas e compare com a solução deste caso."
referencias:
  - titulo: Criar e testar um fluxo de aprovação
    url: https://learn.microsoft.com/pt-br/power-automate/modern-approvals
    descricao: Tutorial oficial com lista do SharePoint, condição e atualização do item. Bom para comparar com a solução do caso.
    tipo: documentacao
  - titulo: Conector Usuários do Office 365
    url: https://learn.microsoft.com/pt-br/connectors/office365users/
    descricao: Ação Obter gerente (V2) e o erro quando não há gerente cadastrado.
    tipo: documentacao
  - titulo: Usar fluxos no Power Apps
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/working-with-flows
    descricao: Como um app chama um fluxo, a alternativa descartada neste caso.
    tipo: documentacao
  - titulo: Power Automate no Microsoft Learn
    url: https://learn.microsoft.com/pt-br/training/powerplatform/power-automate
    descricao: Página em português com os roteiros de estudo do Power Automate. Vários módulos terminam com um teste, úteis para revisar os assuntos do caso.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "A Ana não tem gerente cadastrado. O que acontece quando ela cria uma solicitação?"
    opcoes:
      - texto: "O fluxo para em `Obter_gerente`, e o Catch avisa a equipe."
        explicacao: "A falha dessa etapa foi prevista. Veja em quais status a etapa seguinte aceita rodar."
      - texto: "O pedido vai para o aprovador reserva, e o fluxo segue normalmente."
        correta: true
        explicacao: "`Aprovador` roda também quando `Obter_gerente` falha. O e-mail do gerente vem nulo, e o `coalesce` coloca o reserva no lugar."
      - texto: "O pedido é enviado sem destinatário e expira no prazo."
        explicacao: "O destinatário não fica vazio. A expressão de `Aprovador` cuida do valor nulo."
      - texto: "O status muda para `Recusada`, porque ninguém pode aprovar."
        explicacao: "Só uma resposta de recusa leva a esse status."
  - tipo: quiz
    enunciado: |
      Alguém simplifica o Switch, trocando a expressão por:

      ```text
      outputs('Pedir_aprovacao')?['body/outcome']
      ```

      O que muda quando o prazo vence sem resposta?
    opcoes:
      - texto: "Nada, porque o caso `Sem resposta` continua existindo no Switch."
        explicacao: "O caso existe, mas algum valor precisa combinar com ele. Veja de onde vinha esse texto."
      - texto: "O Switch passa a ser ignorado, e a execução termina com falha."
        explicacao: "O **Executar após** não foi alterado, então o Switch ainda roda depois do tempo limite."
      - texto: "O fluxo segue pelo caso `Reject`, porque não houve aprovação."
        explicacao: "O Switch compara textos exatos. Ausência de valor não é igual a `Reject`."
      - texto: "O valor fica nulo e cai no caso Padrão."
        correta: true
        explicacao: "Era o `coalesce` que transformava o nulo em `Sem resposta`. Sem ele, nenhum caso combina, e o aviso sai como valor inesperado."
  - tipo: quiz
    enunciado: "Uma pessoa troca o gatilho por **Quando um item é criado ou modificado** e, para simplificar, retira a condição de gatilho. Qual é o efeito?"
    opcoes:
      - texto: "O próprio fluxo se dispara ao mudar o Status, e o gestor recebe pedidos repetidos."
        correta: true
        explicacao: "A etapa que grava `Em análise` conta como modificação. Sem condição, cada execução inicia outra, com um novo pedido de aprovação."
      - texto: "O fluxo passa a exigir licença premium."
        explicacao: "Os dois gatilhos são do conector SharePoint, que é padrão."
      - texto: "Nenhum, porque o Power Automate ignora mudanças feitas por fluxos."
        explicacao: "Para a lista, uma mudança feita pelo fluxo é igual a qualquer outra."
      - texto: "Só os itens editados passam a ser aprovados, e os novos ficam de fora."
        explicacao: "O nome do gatilho inclui a criação. Os novos continuam disparando."
  - tipo: quiz
    enunciado: "Depois de uma mudança no app, cada solicitação criada nele gera dois pedidos de aprovação. As criadas direto no SharePoint geram um. Qual é a causa?"
    opcoes:
      - texto: "O gatilho do SharePoint entregou o mesmo evento duas vezes."
        explicacao: "Isso pode ocorrer em casos raros, mas não separaria o que veio do app do que veio da lista."
      - texto: "O gestor está cadastrado duas vezes no diretório."
        explicacao: "Nesse caso, a origem da solicitação não faria diferença."
      - texto: "O app salva o item e também chama um fluxo de aprovação."
        correta: true
        explicacao: "Um pedido nasce do gatilho da lista, e outro da chamada do app. A origem da solicitação é a pista que separa essa causa das outras."
      - texto: "O tempo limite está curto, e o pedido é reenviado."
        explicacao: "Não há reenvio automático, e o prazo valeria para as duas origens."
  - tipo: quiz
    enunciado: |
      Em uma execução com falha, o filtro sobre `result('Try')` deixou:

      ```json
      [
        { "name": "Obter_gerente",   "status": "Failed" },
        { "name": "Marcar_analise",  "status": "Failed" }
      ]
      ```

      Qual falha interrompeu o processo?
    opcoes:
      - texto: "`Obter_gerente`, porque aparece primeiro na lista."
        explicacao: "A posição não diz se a falha foi tratada. Verifique o que o fluxo faz logo depois dessa etapa."
      - texto: "`Marcar_analise`, porque a outra falha tem um plano B."
        correta: true
        explicacao: "Depois de `Obter_gerente`, o fluxo segue com o aprovador reserva. Já a falha ao gravar o status não tem tratamento e faz o Try falhar."
      - texto: "As duas juntas, porque o Try só falha quando mais de uma etapa falha."
        explicacao: "Uma única falha não tratada já basta para o escopo falhar."
      - texto: "Nenhuma, porque falhas dentro do Try são sempre tratadas pelo Catch."
        explicacao: "O Catch avisa sobre a falha, mas o trabalho do Try parou no meio."
  - tipo: quiz
    enunciado: "A área pede que as solicitações aprovadas sejam gravadas também no SQL Server, dentro deste fluxo. O que muda na licença?"
    opcoes:
      - texto: "Nada, porque o gatilho e a aprovação continuam padrão."
        explicacao: "Todas as etapas contam. Veja a classe do conector que está entrando."
      - texto: "Todos os que criam solicitações passam a precisar de licença premium."
        explicacao: "Isso valeria para um fluxo instantâneo. Observe o tipo do gatilho deste."
      - texto: "Os gestores passam a precisar de licença premium para responder."
        explicacao: "Responder a uma aprovação não é executar o fluxo."
      - texto: "O proprietário do fluxo, ou o próprio fluxo, passa a precisar de licença premium."
        correta: true
        explicacao: "O SQL Server é premium, e este fluxo é automatizado. Vale a licença do proprietário, ou uma licença Process atribuída ao fluxo."
  - tipo: quiz
    enunciado: "A Carla quer receber, toda segunda, **um** e-mail com a tabela das solicitações em análise. Qual desenho atende com menos ações?"
    opcoes:
      - texto: "Recorrência, **Obter itens** com filtro OData, **Selecionar**, **Criar tabela HTML** e um e-mail."
        correta: true
        explicacao: "O filtro traz só o necessário, e as operações de dados tratam a lista inteira de uma vez, sem laço."
      - texto: "Recorrência, **Obter itens** sem filtro e **Aplicar a cada** com uma **Condição** e um e-mail dentro."
        explicacao: "Sairia um e-mail por solicitação, e o laço passaria por todos os itens da lista."
      - texto: "Um e-mail a mais no fluxo de aprovação, logo depois de mudar o status."
        explicacao: "Isso avisa a cada solicitação, no momento em que ela chega, e não toda segunda."
      - texto: "Recorrência, **Obter itens** com filtro OData e **Aplicar a cada** acumulando linhas em uma variável."
        explicacao: "O resultado sai certo, mas cada item consome ações que as operações de dados dispensam."
  - tipo: quiz
    enunciado: "O endereço do aprovador reserva é diferente no teste e na produção. Onde ele deve ficar?"
    opcoes:
      - texto: "Escrito na expressão de `Aprovador`, e corrigido à mão depois de cada importação."
        explicacao: "Funciona até alguém esquecer. E a solução gerenciada não foi feita para ser editada no destino."
      - texto: "Em uma referência de conexão."
        explicacao: "Ela aponta para o acesso autenticado a um serviço. Aqui se trata de um texto."
      - texto: "Em uma variável de ambiente."
        correta: true
        explicacao: "É um valor que muda conforme o ambiente. O fluxo cita a variável e não precisa ser alterado."
      - texto: "Em uma variável do fluxo, inicializada na primeira etapa."
        explicacao: "O valor continuaria escrito dentro do fluxo, igual em todos os ambientes."
  - tipo: quiz
    enunciado: "Depois de aprovada, a solicitação precisa ser lançada em um programa de Windows que só tem tela. Onde encaixar essa parte?"
    opcoes:
      - texto: "Trocar o fluxo todo por um da área de trabalho, para manter tudo em um lugar só."
        explicacao: "Gatilho, aprovação e avisos já funcionam por conectores. Levá-los para a tela deixaria o processo mais frágil."
      - texto: "No caso `Approve`, chamando um fluxo da área de trabalho que só faz o lançamento."
        correta: true
        explicacao: "A nuvem continua com a decisão, os avisos e os erros. A área de trabalho recebe os dados e faz apenas o que depende da tela."
      - texto: "Antes de `Pedir_aprovacao`, para adiantar o trabalho enquanto o gestor decide."
        explicacao: "O lançamento seria feito também para o que ainda pode ser recusado."
      - texto: "No Catch, porque o programa antigo pode falhar."
        explicacao: "O Catch só roda quando algo dá errado. O lançamento faz parte do caminho normal."
---

O app já cadastra solicitações, e a lista do SharePoint já as guarda. Faltava o que faz o processo andar: alguém precisa decidir, e quem pediu precisa saber. Este caso mostra o fluxo que uma equipe montou para isso, por que ele ficou assim e o que deu errado antes de funcionar.

## O pedido

A equipe usa a lista "Solicitações", com Título, Solicitante, Status, Data e Área. Cada pedido entra como `Aberta`. A Carla abria a lista de manhã, mandava mensagens para cada gestor e atualizava os status à mão. O fluxo deveria assumir esse trabalho:

1. Um item é criado, e o Status passa para `Em análise`.
2. O gestor do solicitante recebe um pedido de aprovação.
3. Conforme a resposta, o Status vira `Aprovada` ou `Recusada`.
4. O solicitante recebe o resultado no Teams, com o comentário do gestor.
5. Se ninguém responder no prazo, ou se algo falhar, quem cuida do fluxo é avisado.

## A solução

```text
Gatilho: Quando um item é criado (lista Solicitações)
  condição: @equals(triggerOutputs()?['body/Status/Value'], 'Aberta')

Escopo Try
  1. Obter_gerente      Obter gerente (V2), com o e-mail do solicitante
  2. Aprovador          Compor   (executar após: êxito OU falha de Obter_gerente)
       coalesce(outputs('Obter_gerente')?['body/mail'], <variável Aprovador reserva>)
  3. Marcar_analise     Atualizar item: Status = "Em análise"
  4. Pedir_aprovacao    Iniciar e aguardar uma aprovação
       tipo: Responder primeiro     para: saída de Aprovador     tempo limite: P3D
  5. Switch             (executar após: êxito OU tempo limite)
       coalesce(outputs('Pedir_aprovacao')?['body/outcome'], 'Sem resposta')
         "Approve"       → Status = "Aprovada"; avisa o solicitante
         "Reject"        → Status = "Recusada"; avisa o solicitante, com o comentário
         "Sem resposta"  → mantém "Em análise"; avisa a equipe
         Padrão          → avisa a equipe, com o valor recebido

Escopo Catch            (executar após: Try falhou OU atingiu o tempo limite)
  6. Etapas_com_falha   Filtrar matriz sobre result('Try')
  7. Avisar a equipe    fluxo, etapa, ID da solicitação e link da execução
  8. Encerrar           status: Falha
```

Quatro solicitações, com o caminho de cada uma:

| Situação | Aprovador | Caso do Switch | Status final | Histórico |
|---|---|---|---|---|
| Gestor do Bruno aprova | Gestor do Bruno | `Approve` | `Aprovada` | Com êxito |
| Gestor do Bruno recusa | Gestor do Bruno | `Reject` | `Recusada` | Com êxito |
| Ana não tem gerente cadastrado, e o reserva aprova | Reserva | `Approve` | `Aprovada` | Com êxito |
| Ninguém responde em 3 dias | Gestor do Bruno | `Sem resposta` | `Em análise` | Com êxito |

A última linha termina com êxito porque o fluxo fez o que foi combinado para esse caso. Falta de resposta é um problema do processo, e não um erro do fluxo.

## As decisões e o que foi descartado

**Gatilho de criação, e não "criado ou modificado".** O fluxo altera o próprio item. Com o outro gatilho, toda a proteção contra repetição dependeria da condição de gatilho. Um pedido que voltasse para `Aberta` por engano também abriria uma segunda aprovação.

**A lista dispara o fluxo, e não o app.** Havia duas formas de ligar os dois:

| | Gatilho da lista | O app chama o fluxo |
|---|---|---|
| Início | Pode levar alguns minutos | Imediato |
| Itens criados direto no SharePoint | Passam pela aprovação | Ficam de fora |
| Muda algo no app? | Não | Sim |

Uma aprovação leva horas, então alguns minutos no começo não pesam. Perder pedidos pesaria. A chamada pelo app faria sentido se a tela precisasse de uma resposta na hora.

**Um aprovador reserva.** `Obter_gerente` falha quando a pessoa não tem gerente cadastrado. A alternativa era deixar o Catch avisar, mas isso transformaria uma situação comum em alerta. O plano B ficou dentro do fluxo, e quem é o reserva foi decisão da área.

**Prazo de três dias.** O limite de uma execução é de 30 dias. Esperar até lá deixaria pedidos esquecidos por um mês. O prazo também veio da área, e não de quem montou o fluxo.

**Valores fora do fluxo.** Site, lista e aprovador reserva são variáveis de ambiente. As contas entram por referências de conexão. O mesmo pacote vai do teste para a produção.

## O que deu errado no caminho

**Ninguém era avisado quando o prazo vencia.** Na primeira versão, o Switch tinha a configuração padrão. O tempo limite deixava `Pedir_aprovacao` com um status diferente de êxito, o Switch era ignorado, e a execução terminava em falha. O histórico mostrou a sequência: "tempo limite atingido" e, logo abaixo, "ignorada". A correção foi aceitar os dois status no **Executar após**.

**O aviso apontava a etapa errada.** Uma solicitação da Ana falhou ao gravar o status, mas a mensagem dizia `Obter_gerente`. A saída do filtro explicou:

```json
[
  { "name": "Obter_gerente",  "status": "Failed" },
  { "name": "Marcar_analise", "status": "Failed" }
]
```

As duas falharam de fato. A primeira já tinha um plano B, e a mensagem usava `first`, que pega só o primeiro item da lista. O filtro passou a desconsiderar `Obter_gerente`, porque a falha dela é esperada.

**Pedidos em dobro.** Um colega ligou o app a uma cópia do fluxo, sem saber que a lista já disparava o original. O gestor recebia dois pedidos e chegou a dar respostas diferentes. A pista foi a origem: só as solicitações feitas no app se repetiam. A cópia foi desligada.

## O que o caso usou do módulo

| Assunto | Onde aparece |
|---|---|
| Gatilho e condição | Só itens novos com Status `Aberta` geram execução |
| Conectores e licença | SharePoint, Teams, Aprovações e Usuários do Office 365: todos padrão |
| Expressões | `coalesce` no aprovador e no Resultado |
| Switch e Compor | Três finais previstos e um Padrão para surpresas |
| Laços | Nenhum: cada execução cuida de um item |
| Aprovações | "Responder primeiro", com prazo de três dias |
| Erros | Try, Catch e Encerrar com Falha |
| Ambientes | Variáveis e referências de conexão |
| Nuvem ou área de trabalho | Tudo na nuvem, porque todos os serviços têm conector |

## O que levar daqui

- Um bom fluxo responde "e se?" antes que aconteça: sem gerente, sem resposta, com falha.
- Falha esperada tem um plano B dentro do fluxo. Falha inesperada vai para o Catch.
- A origem do problema costuma aparecer quando se compara o que falhou com o que funcionou.
- Prazo, aprovador reserva e quem recebe alertas são decisões da área, e o fluxo só as executa.
