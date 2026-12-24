---
titulo: Chamar o Power Automate a partir do app
resumo: Decidir o que sai do app para um fluxo, acompanhar a ida e a volta de uma chamada e prever o que a pessoa vê quando algo falha ou demora.
nivel: avancado
tipo: aula
duracaoMin: 65
objetivos:
  - Decidir o que fica no app e o que vai para um fluxo
  - Explicar o caminho dos parâmetros e da resposta em uma chamada com Run
  - Prever o que o app mostra em caso de sucesso, falha e demora
  - Reconhecer os riscos de licença e de segurança de um fluxo chamado pelo app
videos:
  - youtubeId: "gN3lo5ZyM7U"
    titulo: "NOVIDADE   Power Apps V2   COMPARTILHE FLUXOS AUTOMATICAMENTE COM USUARIOS DO APP E CRIE PARAMETROS"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 828
    descricao: "Mostra o gatilho Power Apps (V2), os parâmetros e o compartilhamento do fluxo com quem usa o app. Bom para ver o lado do fluxo, que no texto aparece resumido."
  - youtubeId: "OP3ackY_J6E"
    titulo: "How to Get Response from Power Automate Back to Power Apps | Power Apps Response Tutorial"
    canal: "PowerApp Wizard"
    idioma: en
    duracaoSeg: 899
    descricao: "Em inglês, de novembro de 2025. Mostra a resposta do fluxo voltando ao app, parte que o primeiro vídeo não aprofunda."
referencias:
  - titulo: Usar o painel do Power Automate
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/working-with-flows
    descricao: Como um fluxo é ligado a um app e o que acontece quando ele muda.
    tipo: documentacao
  - titulo: Usar respostas assíncronas
    url: https://learn.microsoft.com/pt-br/power-automate/guidance/coding-guidelines/asychronous-flow-pattern
    descricao: O limite de 120 segundos e como lidar com processos demorados.
    tipo: documentacao
  - titulo: Limites de fluxos automatizados, agendados e instantâneos
    url: https://learn.microsoft.com/pt-br/power-automate/limits-and-config
    descricao: Tabela de limites, inclusive o tempo de solicitações síncronas.
    tipo: documentacao
  - titulo: Microsoft Learn - Conectar-se a outros dados em um aplicativo de tela
    url: https://learn.microsoft.com/pt-br/training/modules/connect-to-other-data-in-powerapps-canvas-app/
    descricao: Módulo em português, no navegador, só de leitura. A unidade "O Power Automate é um complemento do Power Apps" reforça esta aula, e a "Avaliação do módulo" traz perguntas sobre a divisão entre os dois. Entrar com uma conta gratuita só é preciso para registrar o resultado.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Qual destas tarefas faz mais sentido passar do app para um fluxo?"
    opcoes:
      - texto: "Mostrar em vermelho as solicitações com mais de sete dias."
        explicacao: "É uma regra de exibição. Uma fórmula na galeria resolve na hora, sem esperar a rede."
      - texto: "Impedir o envio quando o título está vazio."
        explicacao: "A validação precisa ser imediata. Uma chamada só para isso deixaria a tela lenta."
      - texto: "Gravar o novo status quando alguém toca em Recusar."
        explicacao: "É uma gravação de um campo em um item. O app faz isso direto, e o erro volta para a tela."
      - texto: "Gerar um arquivo com todas as solicitações e enviar por e-mail."
        correta: true
        explicacao: "É demorado, envolve outros serviços e deve terminar mesmo se a pessoa fechar o app."
  - tipo: quiz
    enunciado: |
      O botão Exportar tem esta fórmula, e o fluxo respondeu `{ "quantidade": 0 }`. O que a pessoa vê?

      ```powerfx
      If(
          IsError(locResposta);
          Notify("O fluxo não respondeu. Tente mais tarde."; NotificationType.Error);
          Notify(
              $"{locResposta.quantidade} solicitações a caminho por e-mail";
              NotificationType.Success
          )
      )
      ```
    opcoes:
      - texto: "\"O fluxo não respondeu. Tente mais tarde.\""
        explicacao: "`IsError` procura uma falha na chamada. O fluxo respondeu, só que com zero."
      - texto: "\"0 solicitações a caminho por e-mail\", como mensagem de sucesso."
        correta: true
        explicacao: "A chamada funcionou, então o `If` segue para o último argumento. A fórmula não prevê o caso sem itens, e um teste de `quantidade = 0` melhoraria a mensagem."
      - texto: "Nenhuma mensagem, porque zero conta como vazio."
        explicacao: "Zero é um número como outro qualquer. A interpolação o transforma em texto."
      - texto: "As duas mensagens, primeiro o erro e depois o sucesso."
        explicacao: "O `If` executa um dos caminhos, e não os dois."
  - tipo: quiz
    enunciado: "O fluxo leva quatro minutos para montar o arquivo, só responde no fim, e o app mostra erro de tempo esgotado. Qual é a correção mais adequada?"
    opcoes:
      - texto: "Responder ao app logo no início e montar o arquivo depois da resposta."
        correta: true
        explicacao: "As ações depois da resposta podem passar do limite. O app avisa que o pedido foi aceito, e o resultado chega por e-mail."
      - texto: "Aumentar para cinco minutos o tempo de espera do app."
        explicacao: "O limite é do serviço, e não uma opção do app."
      - texto: "Chamar o fluxo de novo quando o erro aparecer."
        explicacao: "A primeira execução continua rodando. Pense em quantos arquivos a pessoa receberia."
      - texto: "Trocar a mensagem de erro por uma de sucesso."
        explicacao: "O sintoma sumiria, e as falhas de verdade também passariam por sucesso."
  - tipo: quiz
    enunciado: "O fluxo de exportação funciona para status com itens. Para um status sem nenhum item, o app sempre acusa erro, embora o histórico do fluxo mostre a execução como concluída. Qual é a causa mais provável?"
    opcoes:
      - texto: "O SharePoint devolve erro quando um filtro não encontra nada."
        explicacao: "Uma busca vazia é um resultado normal. Além disso, a execução aparece como concluída."
      - texto: "O app não consegue enviar um status sem itens como parâmetro."
        explicacao: "O parâmetro é só o texto do status. O app não sabe quantos itens existem."
      - texto: "O caminho da condição sem itens termina sem uma ação de resposta."
        correta: true
        explicacao: "O fluxo acabou, mas ninguém respondeu ao app. Cada caminho precisa da sua resposta, com as mesmas saídas."
      - texto: "A execução passou de 120 segundos por não encontrar itens."
        explicacao: "Sem itens, há menos trabalho a fazer. E o erro acontece sempre no mesmo caso."
  - tipo: quiz
    enunciado: "Alguém sugere que o app envie ao fluxo o endereço de e-mail que vai receber o arquivo. Qual é o principal risco?"
    opcoes:
      - texto: "O gatilho do fluxo só aceita números como parâmetro."
        explicacao: "Ele aceita texto. O problema está em confiar no texto que chega."
      - texto: "O valor pode ser alterado no caminho, e os dados iriam para outra pessoa."
        correta: true
        explicacao: "O que sai do app não merece confiança automática. O destinatário deve ser fixo no fluxo, ou conferido em uma lista de permitidos."
      - texto: "O app passaria a ser classificado como premium."
        explicacao: "A classe depende dos conectores, e não dos parâmetros enviados."
      - texto: "O envio demoraria mais do que com um destinatário fixo."
        explicacao: "Um parâmetro a mais não muda o tempo de forma perceptível."
  - tipo: quiz
    enunciado: "Um fluxo ganhou um segundo parâmetro no portal do Power Automate. Agora o app diz que o número de argumentos está errado. O que explica isso?"
    opcoes:
      - texto: "`Run` aceita só um parâmetro por chamada."
        explicacao: "`Run` recebe quantos parâmetros o gatilho tiver, na mesma ordem."
      - texto: "Quem alterou o fluxo tirou a permissão de quem usa o app."
        explicacao: "Falta de permissão geraria outra mensagem. Esta fala da quantidade de valores."
      - texto: "O histórico do fluxo está cheio, e a versão nova não foi gravada."
        explicacao: "O histórico registra execuções. Ele não interfere na definição do fluxo."
      - texto: "O app guarda a definição antiga do fluxo até ela ser atualizada no editor."
        correta: true
        explicacao: "O app e o fluxo são peças separadas. Mudanças no fluxo só valem no app depois de atualizar a referência, ajustar a chamada e publicar."
---

O gestor pede um botão que envie por e-mail um arquivo com todas as solicitações de um status. Dá para tentar isso no app, mas ele teria que baixar os registros no celular, montar o arquivo e ficar aberto até o fim. Esse é o tipo de trabalho que pertence a um **fluxo do Power Automate**, uma sequência de ações que roda na nuvem.

## O que fica no app e o que vai para o fluxo

O app cuida da conversa com a pessoa. O fluxo cuida do que é demorado, envolve outros serviços ou precisa terminar mesmo com o app fechado.

| Fica no app | Vai para o fluxo |
|---|---|
| Validar campos | Gerar arquivos |
| Filtrar e exibir | Enviar e-mails e mensagens |
| Gravar um item simples | Aprovações |
| Mudar cor e visibilidade | Processar muitos itens |

Uma gravação simples não precisa de fluxo. `Patch` é mais rápido, e o erro volta direto para a tela.

## A ida e a volta de uma chamada

Um fluxo chamado pelo app tem duas pontas. O **gatilho** recebe os parâmetros, e a **ação de resposta** devolve o resultado. No meio fica o trabalho. Este é o fluxo `ExportarSolicitacoes`:

| Passo | O que faz | Exemplo |
|---|---|---|
| 1. Gatilho Power Apps (V2) | Recebe o status escolhido | `Aberta` |
| 2. Obter itens | Busca na lista do SharePoint | 12 itens |
| 3. Responder ao app | Devolve a quantidade | `{ "quantidade": 12 }` |
| 4. Criar tabela CSV | Monta o arquivo | 12 linhas |
| 5. Enviar e-mail | Manda para uma caixa fixa do time | 1 mensagem |

A ordem é proposital. A resposta sai no passo 3, assim que a quantidade é conhecida, e o app libera a tela. Os passos 4 e 5 continuam na nuvem, sem ninguém esperando.

No app, o botão Exportar chama o fluxo pelo nome, com `Run`:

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

Leia por partes:

1. `locExportando` vira `true`. Outra fórmula usa essa variável para desativar o botão durante a espera.
2. `Run` envia os parâmetros **na ordem do gatilho** e espera. O retorno é um registro com as saídas do fluxo, guardado em `locResposta`.
3. A variável volta a `false`, e o botão é liberado.
4. `IsError` pergunta se a chamada falhou, e o `If` escolhe a mensagem.

| Situação | `IsError` | O que a pessoa vê |
|---|---|---|
| O fluxo respondeu 12 | falso | "12 solicitações a caminho por e-mail" |
| O fluxo está desligado | verdadeiro | "O fluxo não respondeu. Tente mais tarde." |
| O fluxo respondeu 0 | falso | "0 solicitações a caminho por e-mail" |

A última linha mostra um limite da fórmula. A chamada deu certo, mas a mensagem não ajuda. `IsError` detecta falha técnica, e não um resultado sem utilidade. Um teste de `locResposta.quantidade = 0` cobriria esse caso.

## O limite de 120 segundos

O app espera a resposta por no máximo 120 segundos. Depois disso, ele recebe um erro, mesmo que o fluxo termine bem mais tarde. Compare dois desenhos para um trabalho de quatro minutos:

| | Responder no fim | Responder no começo |
|---|---|---|
| Aos 5 segundos | O app espera | O app mostra "pedido recebido" |
| Aos 120 segundos | O app mostra erro | A pessoa já está em outra tela |
| Aos 4 minutos | O e-mail chega mesmo assim | O e-mail chega |

No primeiro desenho, a pessoa viu um erro e recebeu o arquivo. É provável que ela tenha tocado de novo e receba dois.

Uma aprovação leva o problema ao extremo, porque pode durar dias. Ela nunca cabe em uma chamada que espera. O app grava a solicitação, o fluxo cuida da aprovação e atualiza o Status, e o app só mostra o Status.

## Licença e segurança

**Licença.** Um conector premium dentro do fluxo, como HTTP ou SQL Server, exige licença premium de quem usa o app, mesmo que o app apareça como padrão.

**Permissão.** O fluxo que funciona para quem criou pode falhar para os outros, por falta de acesso à lista ou ao conector. O teste que vale é com uma segunda conta.

**Confiança.** O que o app envia trafega pela rede e pode ser alterado por alguém mal-intencionado. Por isso o destinatário do e-mail fica fixo no fluxo. Se o endereço viesse do app, o fluxo teria que conferir se ele é permitido antes de enviar os dados.

## Confusões comuns

**"O fluxo terminou bem, então o app recebeu a resposta."** Só se o caminho percorrido tinha uma ação de resposta. Quando há uma condição, cada ramo precisa da sua, com as mesmas saídas.

**"Mudei o fluxo, o app já está com a versão nova."** O app guarda a definição que conheceu: parâmetros e saídas. Se o fluxo ganha um parâmetro, a chamada antiga passa a dar erro até a referência ser atualizada no editor e o app ser publicado.

**"Vou chamar o fluxo para cada linha da galeria."** Cinquenta linhas viram cinquenta execuções. É melhor uma chamada só, e o fluxo busca os itens.

**"O app deu erro, então vou procurar o motivo nele."** O app só sabe que a resposta não veio. O motivo está no histórico de execuções do fluxo, que mostra o passo que falhou e os valores recebidos.

## O que levar daqui

- O app conversa, e o fluxo faz o trabalho demorado.
- `Run` envia parâmetros em ordem e devolve um registro.
- `IsError` separa a chamada que falhou da que respondeu. Uma resposta com zero ainda é resposta.
- A resposta precisa sair em até 120 segundos, em todos os caminhos.
- O fluxo não deve confiar no que chega do app sem conferir.
