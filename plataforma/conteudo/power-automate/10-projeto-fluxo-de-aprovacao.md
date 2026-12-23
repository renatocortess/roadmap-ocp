---
titulo: "Projeto: fluxo de aprovação das solicitações"
resumo: Construir o fluxo que envia cada nova solicitação ao gestor, atualiza o status, avisa o solicitante no Teams e reporta falhas.
nivel: avancado
tipo: projeto
duracaoMin: 300
objetivos:
  - Construir um fluxo de aprovação completo sobre a lista "Solicitações"
  - Tratar aprovação, recusa, falta de resposta e falta de gestor cadastrado
  - Notificar quem cuida do fluxo quando algo falhar
  - Ligar o app do Power Apps ao fluxo sem duplicar aprovações
videos:
  - youtubeId: "y2MHisFflTk"
    titulo: "Como criar um fluxo de Aprovações no Power Automate e Sharepoint  - Tutorial Completo passo a passo"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 1805
    descricao: "Aprovação de itens de uma lista do SharePoint, do gatilho ao resultado. É de 2021 e usa o designer antigo: aproveite a sequência das etapas e siga os nomes da aula."
referencias:
  - titulo: Criar e testar um fluxo de aprovação
    url: https://learn.microsoft.com/pt-br/power-automate/modern-approvals
    descricao: Tutorial oficial com lista do SharePoint, condição e atualização do item.
    tipo: documentacao
  - titulo: Enviar mensagem no Teams
    url: https://learn.microsoft.com/pt-br/power-automate/teams/send-a-message-in-teams
    descricao: Combinações de Postar como e Postar em, inclusive direto para uma pessoa.
    tipo: documentacao
  - titulo: Conector Usuários do Office 365
    url: https://learn.microsoft.com/pt-br/connectors/office365users/
    descricao: Ação Obter gerente (V2) e o erro quando não há gerente cadastrado.
    tipo: documentacao
  - titulo: Usar fluxos no Power Apps
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/working-with-flows
    descricao: Como adicionar um fluxo ao app pelo painel do Power Automate.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O app chama o fluxo com `Run()` ao salvar, e o fluxo também tem uma cópia com o gatilho **Quando um item é criado**. O que o gestor recebe?"
    opcoes:
      - texto: "Um pedido, porque o Power Automate descarta repetições."
        explicacao: "Os dois fluxos são independentes. Nenhum sabe da existência do outro."
      - texto: "Dois pedidos para a mesma solicitação."
        correta: true
        explicacao: "Um nasce da chamada do app, e outro da criação do item. As respostas podem até se contradizer. Escolha um caminho só."
      - texto: "Nenhum, porque os dois gatilhos entram em conflito."
        explicacao: "Gatilhos de fluxos diferentes não se bloqueiam."
  - tipo: quiz
    enunciado: "Por que este fluxo usa **Quando um item é criado**, e não **Quando um item é criado ou modificado**?"
    opcoes:
      - texto: "Porque o segundo gatilho exige licença premium."
        explicacao: "Os dois são do conector SharePoint, que é padrão."
      - texto: "Porque o segundo não informa o Status do item."
        explicacao: "Os dois devolvem as colunas do item, inclusive o Status."
      - texto: "Porque o próprio fluxo altera o item, e isso o dispararia de novo."
        correta: true
        explicacao: "Mudar o Status para `Em análise` conta como modificação. Sem uma condição de gatilho, o fluxo entraria em laço."
---

O app do módulo Power Apps já cadastra solicitações, e a lista do SharePoint já as guarda. Falta o que faz o processo andar: alguém precisa decidir, e quem pediu precisa saber. Neste projeto você constrói essa parte e fecha o ciclo.

## Cenário

A equipe usa a lista "Solicitações", com Título, Solicitante, Status, Data e Área. Cada pedido novo entra como `Aberta`. Hoje, a Carla abre a lista de manhã, manda mensagens para cada gestor e atualiza os status à mão. O fluxo vai assumir esse trabalho:

1. Um item é criado, e o Status passa para `Em análise`.
2. O gestor do solicitante recebe um pedido de aprovação.
3. Conforme a resposta, o Status vira `Aprovada` ou `Recusada`.
4. O solicitante recebe o resultado no Teams, com o comentário do gestor.
5. Se ninguém responder no prazo, ou se algo falhar, quem cuida do fluxo é avisado.

Use nomes e dados fictícios nos testes, como Ana, Bruno e Carla.

## O que entregar

- O fluxo `Solicitações - Aprovação`, dentro de uma solução, com variáveis de ambiente para o site e a lista. Se você não tiver ambiente com soluções, combine com o mentor e registre isso no README.
- O arquivo zip da solução exportada.
- O app do Power Apps ligado ao fluxo, conforme a etapa 6.
- Um `README.md` com o desenho do fluxo, as decisões tomadas, os testes e uma captura de tela de cada um.

Antes de versionar o zip e as capturas, confira se não há e-mails, endereços internos ou nomes reais. Na dúvida, pergunte ao mentor onde guardá-los.

## Caminho sugerido

### Etapa 1: gatilho e estrutura

Crie o fluxo com **Quando um item é criado** e a condição de gatilho:

```text
@equals(triggerOutputs()?['body/Status/Value'], 'Aberta')
```

Adicione dois escopos, `Try` e `Catch`. As etapas 2 a 4 ficam dentro do Try.

### Etapa 2: descobrir quem aprova

Use **Obter gerente (V2)** (Get manager (V2)), do conector Usuários do Office 365, com o e-mail do solicitante. Renomeie para `Obter_gerente`:

```text
triggerOutputs()?['body/Solicitante/Email']
```

A ação falha quando a pessoa não tem gerente cadastrado. Por isso, adicione em seguida uma **Compor** chamada `Aprovador`, com **Executar após** marcado em "com êxito" e "falhou":

```text
coalesce(outputs('Obter_gerente')?['body/mail'], 'aprovador.reserva@contoso.com')
```

Troque o endereço por uma variável de ambiente ou pelo seu e-mail de teste. Quem é o aprovador reserva de verdade depende da empresa.

### Etapa 3: marcar e pedir a aprovação

1. Adicione **Atualizar item** (Update item), do SharePoint, com o ID e o título vindos do gatilho e o Status `Em análise`.
2. Adicione **Iniciar e aguardar uma aprovação**, com o nome `Pedir_aprovacao`, o tipo "Responder primeiro" e a saída de `Aprovador` em **Atribuído a**.
3. Em **Detalhes**, informe solicitante, área e data. Em **Link do item**, use o link que o gatilho fornece.
4. Defina o tempo limite. Use `PT5M` nos testes e o prazo combinado na versão final.

### Etapa 4: agir conforme a resposta

Adicione um **Switch** que rode "com êxito" e quando "atingiu o tempo limite", com a expressão:

```text
coalesce(outputs('Pedir_aprovacao')?['body/outcome'], 'Sem resposta')
```

| Caso | Ações |
|---|---|
| `Approve` | **Atualizar item** com `Aprovada`; avisar o solicitante |
| `Reject` | **Atualizar item** com `Recusada`; avisar o solicitante, com o comentário |
| `Sem resposta` | Manter `Em análise`; avisar quem cuida do fluxo |
| Padrão | Avisar quem cuida do fluxo, com o valor recebido |

Para avisar, use **Postar mensagem em um chat ou canal**: postar como bot de fluxo, em chat com bot de fluxo, com o e-mail do solicitante no destinatário.

### Etapa 5: capturar falhas

Monte o Catch como na aula 7: executar quando o Try falhar ou estourar o tempo, filtrar `result('Try')`, montar o link, avisar e **Encerrar** com Falha. Inclua o ID da solicitação na mensagem.

Para testar, coloque um ID inexistente no primeiro **Atualizar item**. Depois desfaça.

### Etapa 6: voltar ao app

No módulo Power Apps, o app foi entregue sem disparar fluxo nenhum. Há duas formas de ligar os dois.

**Opção A: o gatilho da lista.** O app salva o item na lista, e isso já dispara o fluxo. O app não precisa de alteração. Funciona também para itens criados direto no SharePoint. Em troca, o disparo pode levar alguns minutos.

**Opção B: o app chama o fluxo.** O fluxo usa o gatilho **Power Apps (V2)** e recebe o ID. No app, você adiciona o fluxo pelo painel do Power Automate e o chama depois de salvar:

```powerfx
AprovarSolicitacao.Run(frmNova.LastSubmit.ID)
```

Aqui, `AprovarSolicitacao` é o nome do fluxo e `frmNova` é o formulário do app. O início é imediato, e o fluxo pode devolver um valor à tela. Em troca, itens criados fora do app ficam sem aprovação, e cada usuário precisa de acesso às conexões que o fluxo usa.

**Recomendação: use a opção A.** Uma aprovação leva horas, então alguns minutos no início não fazem diferença, e nenhum pedido escapa, venha de onde vier. Guarde a opção B para quando a tela precisar de uma resposta na hora. Nunca use as duas juntas, porque o gestor receberia pedidos em dobro.

Com a opção A, a ligação consiste em conferir e comunicar:

1. No formulário de nova solicitação, confirme que o Status inicial é `Aberta`. Com outro valor, a condição de gatilho barra o item.
2. Na mensagem de sucesso do app, diga que o pedido foi enviado para aprovação.
3. Na tela de detalhe, mostre o Status e ofereça um botão de atualizar, com `Refresh('Solicitações')`. O app não percebe sozinho o que o fluxo mudou.
4. Crie uma solicitação pelo app e acompanhe até o fim.

## Critérios de avaliação

| Critério | Como conferir |
|---|---|
| Dispara só para itens com Status `Aberta` | Um item criado como `Em análise` não gera execução |
| Aprovação atualiza e avisa | Status `Aprovada` na lista e mensagem recebida no Teams |
| Recusa leva o motivo | Status `Recusada`, e a mensagem traz o comentário |
| Falta de resposta tem destino | Com `PT5M`, o aviso chega e o Status segue `Em análise` |
| Falta de gerente não derruba o fluxo | O pedido chega ao aprovador reserva |
| Falha é reportada | O aviso traz a etapa, o ID e um link que abre a execução, e o histórico mostra falha |
| O app e o fluxo funcionam juntos | Um pedido criado no app gera uma única aprovação |
| Nada fixo que mude de ambiente | Site e lista vêm de variáveis de ambiente |
| Legível para outra pessoa | Ações com nomes que dizem o que fazem |

## Como entregar

1. Crie a branch `projeto/power-automate` no seu repositório de estudos.
2. Adicione o README e os arquivos liberados pelo mentor.
3. Faça commits pequenos, com mensagens que digam o que mudou. Por exemplo: `Adiciona aviso de aprovação sem resposta`.
4. Abra um pull request para o mentor. Na descrição, cole a tabela de critérios com o resultado de cada um e conte o que ficou de fora.
5. Compartilhe o fluxo com o mentor, para que ele possa abrir o histórico de execuções.

Na revisão, espere perguntas sobre o porquê das escolhas: o prazo da aprovação, o aprovador reserva e quem recebe os alertas. Se alguma resposta for "não sei", anote no README como pergunta em aberto para a área.
