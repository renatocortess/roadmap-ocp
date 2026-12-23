---
titulo: Chamar o Power Automate a partir do app
resumo: Tirar trabalho pesado do app, chamar um fluxo com parâmetros e tratar a resposta ou a falha.
nivel: avancado
tipo: aula
duracaoMin: 110
objetivos:
  - Decidir o que fica no app e o que vai para um fluxo
  - Criar um fluxo com o gatilho Power Apps (V2) e devolver uma resposta
  - Chamar o fluxo com Run e tratar sucesso e falha
  - Desenhar um fluxo que responde dentro do limite de 120 segundos
videos:
  - youtubeId: "gN3lo5ZyM7U"
    titulo: "NOVIDADE   Power Apps V2   COMPARTILHE FLUXOS AUTOMATICAMENTE COM USUARIOS DO APP E CRIE PARAMETROS"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 828
    descricao: "Mostra o gatilho Power Apps (V2), a criação de parâmetros e o compartilhamento do fluxo com quem usa o app."
  - youtubeId: "OP3ackY_J6E"
    titulo: "How to Get Response from Power Automate Back to Power Apps | Power Apps Response Tutorial"
    canal: "PowerApp Wizard"
    idioma: en
    duracaoSeg: 899
    descricao: "Em inglês, de novembro de 2025. Cobre a resposta do fluxo de volta ao app, parte que o primeiro vídeo não aprofunda."
referencias:
  - titulo: Usar o painel do Power Automate
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/working-with-flows
    descricao: Criar, adicionar, editar e atualizar fluxos sem sair do estúdio.
    tipo: documentacao
  - titulo: Usar respostas assíncronas
    url: https://learn.microsoft.com/pt-br/power-automate/guidance/coding-guidelines/asychronous-flow-pattern
    descricao: O limite de 120 segundos e como lidar com processos demorados.
    tipo: documentacao
  - titulo: Limites de fluxos automatizados, agendados e instantâneos
    url: https://learn.microsoft.com/pt-br/power-automate/limits-and-config
    descricao: Tabela de limites, inclusive o tempo de solicitações síncronas.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Qual tarefa faz mais sentido passar do app para um fluxo?"
    opcoes:
      - texto: "Mostrar em vermelho as solicitações com mais de sete dias."
        explicacao: "É uma regra de exibição. Uma fórmula na galeria resolve na hora, sem esperar a rede."
      - texto: "Gerar um arquivo com todas as solicitações abertas e enviar por e-mail."
        correta: true
        explicacao: "É demorado, envolve outros serviços e deve continuar mesmo se a pessoa fechar o app."
      - texto: "Impedir o envio quando o título está vazio."
        explicacao: "A validação precisa ser imediata. Chamar um fluxo só para isso deixa a tela lenta."
  - tipo: quiz
    enunciado: "O fluxo leva quatro minutos para montar o arquivo, e o app mostra erro de tempo esgotado. Qual é a correção mais adequada?"
    opcoes:
      - texto: "Aumentar o tempo limite nas configurações do app."
        explicacao: "O limite de 120 segundos é do serviço, e não há ajuste no app."
      - texto: "Chamar o fluxo de novo quando der erro."
        explicacao: "A primeira execução continua rodando. A pessoa receberia dois arquivos."
      - texto: "Responder ao app logo no início e deixar o trabalho demorado depois da resposta."
        correta: true
        explicacao: "As ações depois da resposta continuam além do limite. O app avisa que o pedido foi aceito, e o resultado chega por e-mail."
  - tipo: quiz
    enunciado: "Você acrescentou um parâmetro ao fluxo no portal do Power Automate, e o app diz que o número de argumentos está errado. O que falta?"
    opcoes:
      - texto: "Atualizar o fluxo no painel do Power Automate do estúdio e publicar o app."
        correta: true
        explicacao: "O app guarda uma cópia da definição do fluxo. Mudanças feitas fora do estúdio só chegam depois de **Atualizar**."
      - texto: "Trocar o gatilho V2 pelo antigo."
        explicacao: "O V2 é o gatilho que tem parâmetros definidos por você. Voltar ao antigo só traria perdas."
      - texto: "Compartilhar o fluxo com você mesmo."
        explicacao: "Você já é dono do fluxo. A mensagem fala da assinatura desatualizada, e não de permissão."
  - tipo: pratico
    enunciado: |
      Altere o fluxo do exemplo para devolver também um campo `mensagem` (texto). Quando não houver nenhuma solicitação no status escolhido, o fluxo não deve enviar e-mail, e o app deve mostrar um aviso, em vez de uma mensagem de sucesso.

      Está pronto quando você testar três casos: status com itens, status sem itens e fluxo desligado.
    solucao: |
      No fluxo, depois de **Obter itens**, adicione uma **Condição** com esta expressão igual a `0`:

      ```text
      length(outputs('Obter_itens')?['body/value'])
      ```

      - **Sim**: Responder a um Power App ou fluxo, com `quantidade` igual a `0` e `mensagem` igual a `Nenhuma solicitação neste status`.
      - **Não**: criar a tabela, responder com a quantidade e `mensagem` igual a `O arquivo chega por e-mail`, e então enviar.

      As duas respostas precisam ter os mesmos campos, com os mesmos tipos. No portal, atualize o fluxo no app. O trecho final do botão fica assim:

      ```powerfx
      If(
          IsError(locResposta);
          Notify("O fluxo não respondeu. Tente mais tarde."; NotificationType.Error);
          locResposta.quantidade = 0;
          Notify(locResposta.mensagem; NotificationType.Warning);
          Notify(locResposta.mensagem; NotificationType.Success)
      )
      ```

      Para o terceiro caso, desligue o fluxo no portal, toque no botão e confira a mensagem de erro. Ligue de novo no fim.
---

O gestor pede um botão que envie por e-mail um arquivo com todas as solicitações de um status. Dá para tentar isso no app, mas ele teria que baixar os registros no celular, montar o arquivo e ficar aberto até o fim. Esse é o tipo de trabalho que pertence a um **fluxo do Power Automate**, que roda na nuvem.

## O que fica no app e o que vai para o fluxo

O app cuida da conversa com a pessoa. O fluxo cuida do que é demorado, envolve outros serviços ou precisa terminar mesmo com o app fechado.

| Fica no app | Vai para o fluxo |
|---|---|
| Validar campos | Gerar arquivos |
| Filtrar e exibir | Enviar e-mails e mensagens |
| Gravar um item simples | Aprovações |
| Mudar cor e visibilidade | Processar muitos itens |

Uma gravação simples não precisa de fluxo. `Patch` é mais rápido, e o erro volta direto para a tela.

## Exemplo: exportar solicitações por status

O fluxo recebe um status, conta os itens, responde ao app e envia um arquivo CSV. Não é o fluxo de aprovação: esse você vai criar no módulo Power Automate.

### No fluxo

No estúdio, abra o painel **Power Automate**, na lateral, e escolha **Criar novo fluxo > Criar do zero**. Dê o nome `ExportarSolicitacoes`, sem espaços, porque ele vai aparecer na fórmula.

1. **Gatilho Power Apps (V2)**. Adicione uma entrada do tipo **Texto** chamada `Status`. O V2 é preferível ao gatilho antigo, porque você define nome e tipo de cada parâmetro.
2. **Obter itens**, do SharePoint, na lista "Solicitações". Preencha a **Contagem superior** com `5000`, para não receber só os primeiros itens. Em **Filtrar Consulta**, escreva `Status eq ''` e insira o parâmetro `Status` entre as aspas.
3. **Criar tabela CSV**, a partir do `value` de **Obter itens**. Escolha colunas personalizadas: título, status e data.
4. **Responder a um Power App ou fluxo**. Adicione uma saída do tipo **Número** chamada `quantidade`, com a expressão:

```text
length(outputs('Obter_itens')?['body/value'])
```

5. **Enviar um email (V2)**, do Outlook, com a tabela em anexo e um destinatário fixo, como a caixa de testes que o mentor indicar.

A ordem dos dois últimos passos é proposital. O app recebe a resposta e libera a tela, enquanto o e-mail sai em seguida.

O destinatário fica fixo no fluxo por segurança. O que o app envia a um fluxo trafega pela rede e pode ser alterado por alguém mal-intencionado. Se o endereço viesse do app, o fluxo teria que conferir se ele é permitido antes de enviar.

### No app

Salve o fluxo e confirme que ele aparece em **No seu aplicativo**, no painel. Em `telaLista`, crie um botão "Exportar", com este `OnSelect`:

```powerfx
UpdateContext({locExportando: true});;
UpdateContext({locResposta: ExportarSolicitacoes.Run(drpStatus.Selected.Value)});;
UpdateContext({locExportando: false});;
If(
    IsError(locResposta);
    Notify("O fluxo não respondeu. Tente mais tarde."; NotificationType.Error);
    Notify(
        $"{locResposta.quantidade} solicitações a caminho por e-mail";
        NotificationType.Success
    )
)
```

`Run` recebe os parâmetros na ordem em que estão no gatilho. O retorno é um registro com as saídas do fluxo. Se o nome da saída não aparecer no preenchimento automático, tente em minúsculas.

`locExportando` desativa o botão durante a espera e pode mostrar um texto como "Exportando...". No `DisplayMode`:

```powerfx
If(
    locExportando || drpStatus.Selected.Value = "Todas";
    DisplayMode.Disabled;
    DisplayMode.Edit
)
```

Teste com o status `Aberta`. Depois abra o histórico de execuções do fluxo e confira o valor recebido no gatilho. Quando algo falha, é lá que está o motivo real, e não no app.

## O limite de 120 segundos

O app espera a resposta por no máximo 120 segundos. Passou disso, ele recebe um erro, mesmo que o fluxo termine bem depois. Há duas saídas:

- **Responder cedo**: valide, responda "recebido" e continue o trabalho. O resultado chega por e-mail ou fica gravado em uma lista.
- **Não esperar**: retire a ação de resposta. O app dispara e segue, mas não fica sabendo se deu certo.

Uma aprovação, por exemplo, pode levar dias. Ela nunca cabe em uma chamada que espera. O app grava a solicitação, o fluxo cuida da aprovação e atualiza o Status, e o app mostra o Status.

## Permissão e licença

Quem usa o app executa o fluxo com as conexões exigidas por ele. Teste com uma segunda conta antes de liberar: o que funciona para quem criou pode falhar para os demais por falta de acesso à lista ou ao conector.

Um conector premium dentro do fluxo, como HTTP ou SQL Server, exige licença premium dos usuários do app, mesmo que o portal mostre o app como padrão.

## Erros comuns

**Fluxo alterado fora do estúdio.** O app usa a definição antiga. No painel, abra os três pontos do fluxo, escolha **Atualizar** e publique o app.

**Resposta só em um caminho da condição.** Se o fluxo termina por um caminho sem resposta, o app acusa erro. Coloque uma ação de resposta em cada ramo, com as mesmas saídas.

**Um fluxo por linha da galeria.** `ForAll` com `Run` dispara dezenas de execuções. Envie uma lista de uma vez, ou deixe o fluxo buscar os itens.

**Mostrar sucesso sem verificar.** Sem `IsError`, a tela comemora uma falha.

## O que levar daqui

- O app conversa, e o fluxo faz o trabalho demorado.
- Use o gatilho Power Apps (V2) e a ação de resposta em todos os caminhos.
- `Run` recebe parâmetros em ordem e devolve um registro.
- A resposta precisa sair em até 120 segundos. O que demora vem depois dela.
- Não confie no que chega do app sem conferir.
