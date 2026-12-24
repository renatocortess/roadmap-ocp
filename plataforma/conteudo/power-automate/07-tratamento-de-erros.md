---
titulo: Tratamento de erros com Try e Catch
resumo: Prever o que roda depois de uma falha, entender o padrão Try e Catch e reconhecer um aviso de erro que ajuda de verdade.
nivel: intermediario
tipo: aula
duracaoMin: 45
objetivos:
  - Prever quais etapas rodam e quais são ignoradas depois de uma falha
  - Explicar como escopos e Executar após formam o padrão Try e Catch
  - Interpretar o retorno da função result para achar a etapa que falhou
  - Reconhecer quando uma política de repetição ajuda
videos:
  - youtubeId: "-ZFDrh6IXUs"
    titulo: "MANIPULAÇÃO DE ERRO: CONFIGURANDO EXECUTAR APÓS E AÇÃO TERMINAR NO POWER AUTOMATE"
    canal: "Automatizei Geral"
    idioma: pt
    duracaoSeg: 649
    descricao: "Mostra Executar após e a ação Terminar, que a documentação chama de Encerrar. São as duas peças que a aula combina com escopos. É de 2024 e tem pouco alcance, mas trata exatamente do assunto."
referencias:
  - titulo: Tratamento robusto de erros
    url: https://learn.microsoft.com/pt-br/power-automate/guidance/coding-guidelines/error-handling
    descricao: Executar após, escopos, repetição, Encerrar e registro de erros.
    tipo: documentacao
  - titulo: Usar e criar escopos
    url: https://learn.microsoft.com/pt-br/power-automate/guidance/coding-guidelines/create-scopes
    descricao: Para que servem os escopos e quando evitar.
    tipo: documentacao
  - titulo: Erros e exceções nos Aplicativos Lógicos
    url: https://learn.microsoft.com/pt-br/azure/logic-apps/error-exception-handling
    descricao: Explicação detalhada de status, políticas de repetição e função result, válida para as mesmas ações.
    tipo: documentacao
  - titulo: Implementar lógica resiliente de fluxo na nuvem
    url: https://learn.microsoft.com/pt-br/training/modules/implement-resilient-cloud-flows/
    descricao: Módulo em português do Microsoft Learn. Leia as unidades sobre tratamento de erros e políticas de repetição e responda à avaliação no fim, que traz casos de Try, Catch e erro 503.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: |
      Este fluxo tem a configuração padrão em todas as etapas, menos no Catch:

      ```text
      1. Escopo Try
      2. Escopo Catch            executar após: Try falhou ou atingiu o tempo limite
      3. Enviar um email (V2)    "Resumo do dia"   (executar após: Catch com êxito)
      ```

      Em um dia sem nenhum problema, o que acontece com o e-mail da etapa 3?
    opcoes:
      - texto: "É enviado, porque nada falhou no fluxo."
        explicacao: "Nada falhou, mas a etapa 3 não observa o fluxo todo. Veja qual etapa ela observa e com que status essa etapa terminou."
      - texto: "Não é enviado, porque o Catch foi ignorado."
        correta: true
        explicacao: "Com o Try bem-sucedido, o Catch não roda e fica como ignorado. A etapa 3 exige que ele termine com êxito, então também é ignorada."
      - texto: "É enviado duas vezes, uma depois do Try e outra depois do Catch."
        explicacao: "Cada etapa roda no máximo uma vez por execução, e só quando a condição dela é atendida."
      - texto: "Não é enviado, e a execução termina com falha."
        explicacao: "A primeira metade está certa. Mas uma etapa ignorada, sem nenhuma falha antes, não faz a execução falhar."
  - tipo: quiz
    enunciado: "O Catch trata a falha e envia o aviso. No histórico, a execução aparece como **Com êxito**. O que faz ela aparecer como falha, sem perder o aviso?"
    opcoes:
      - texto: "Desmarcar \"falhou\" no **Executar após** do Catch."
        explicacao: "Assim o Catch deixaria de rodar na falha, e o aviso se perderia."
      - texto: "Colocar o Catch dentro do Try."
        explicacao: "O Catch precisa ficar depois do Try para reagir ao resultado dele."
      - texto: "Aumentar as tentativas da ação que falhou."
        explicacao: "Isso muda a chance de a ação dar certo, e não a forma como um erro tratado aparece no histórico."
      - texto: "Terminar o Catch com **Encerrar**, status Falha."
        correta: true
        explicacao: "Como o erro foi tratado, a plataforma considera que o fluxo terminou bem. Encerrar com Falha mantém o histórico honesto."
  - tipo: quiz
    enunciado: "Qual destas falhas uma política de repetição tem chance de resolver?"
    opcoes:
      - texto: "Erro 503: o serviço ficou indisponível por alguns segundos."
        correta: true
        explicacao: "É uma falha passageira. Uma nova tentativa pouco depois tende a funcionar."
      - texto: "Erro 404: o item foi excluído da lista."
        explicacao: "O item não vai voltar. Tentar de novo só atrasa o aviso."
      - texto: "Erro 403: a conta não tem permissão na lista."
        explicacao: "A permissão não muda sozinha entre uma tentativa e outra."
      - texto: "Erro 400: a data foi enviada em formato inválido."
        explicacao: "O mesmo dado inválido seria enviado em todas as tentativas."
  - tipo: quiz
    enunciado: |
      O Try tem quatro etapas. `result('Try')` devolveu, de forma resumida:

      ```json
      [
        { "name": "Obter_item",     "status": "Succeeded" },
        { "name": "Verificar_area", "status": "Failed" },
        { "name": "Atualizar_item", "status": "Skipped" },
        { "name": "Enviar_email",   "status": "Skipped" }
      ]
      ```

      `Verificar_area` é uma **Condição**, com duas ações dentro. O que se pode afirmar?
    opcoes:
      - texto: "A pergunta da Condição deu falso, e por isso ela falhou."
        explicacao: "Resposta falsa não é falha: a execução só segue pelo outro caminho. Aqui o status é `Failed`."
      - texto: "Três etapas falharam, e a investigação deve começar pela última."
        explicacao: "`Skipped` quer dizer ignorada. Conte de novo quantas têm status de falha."
      - texto: "A falha está na Condição ou em algo dentro dela, e o retorno não diz em qual ação."
        correta: true
        explicacao: "`result` mostra só o primeiro nível do escopo. O que aconteceu dentro da Condição aparece ao abrir a execução."
      - texto: "`Obter_item` devolveu um item vazio, o que causou a falha seguinte."
        explicacao: "Pode acontecer, mas nada no retorno mostra isso. Ele só diz que essa etapa teve êxito."
  - tipo: quiz
    enunciado: "Depois de uma alteração, a equipe passou a receber um alerta de falha em **todas** as execuções, inclusive nas que deram certo. O que provavelmente mudou?"
    opcoes:
      - texto: "O status \"com êxito\" ficou marcado no **Executar após** do Catch."
        correta: true
        explicacao: "Com esse status marcado, o Catch roda também quando o Try dá certo, e o aviso sai sempre."
      - texto: "A ação **Encerrar** foi retirada do fim do Catch."
        explicacao: "Sem ela, falhas tratadas apareceriam como êxito no histórico. Ela não decide quando o Catch roda."
      - texto: "A política de repetição foi trocada para intervalo exponencial."
        explicacao: "Isso altera a espera entre tentativas de uma ação, e não gera avisos por si só."
      - texto: "O status \"atingiu o tempo limite\" foi desmarcado no Catch."
        explicacao: "Isso faria o Catch rodar menos vezes, e não mais."
  - tipo: quiz
    enunciado: "Qual destes avisos mais ajuda quem vai resolver o problema?"
    opcoes:
      - texto: "\"Urgente: o fluxo falhou. Verificar o quanto antes.\""
        explicacao: "Transmite pressa, mas não diz qual fluxo, qual etapa nem por onde começar."
      - texto: "\"Falha em Aprovação de solicitações, etapa Atualizar_item, pedido 42.\" (com o link da execução)"
        correta: true
        explicacao: "Diz qual fluxo, qual etapa e qual item, e leva direto às entradas e saídas daquela execução."
      - texto: "\"Ocorreu um erro 404. Consulte a documentação do conector do SharePoint para mais detalhes sobre este código.\""
        explicacao: "O código é uma pista, mas falta saber onde aconteceu e com qual item."
---

O fluxo de aprovação parou na terça porque uma conexão expirou. A equipe descobriu na sexta, quando um colega perguntou do pedido dele. Falhas vão acontecer: serviços caem, permissões mudam, itens são excluídos. O que dá para controlar é o tempo entre a falha e alguém saber dela.

## Cada ação termina com um status

Uma ação termina de quatro formas: **com êxito**, **com falha**, **ignorada** ou **com tempo limite atingido**. Por padrão, a próxima só roda se a anterior teve êxito. Quando uma falha, as seguintes são ignoradas, e a execução termina em falha:

| Etapa | Status |
|---|---|
| Obter_item | Com êxito |
| Atualizar_item | **Com falha** |
| Enviar_email | Ignorada |
| Registrar_log | Ignorada |

A configuração **Executar após** (Run after) muda isso. Ela define em quais status da etapa anterior a ação deve rodar. Se `Registrar_log` aceitasse também "ignorada", rodaria mesmo nesse caso.

## Try e Catch com escopos

Tratar o erro de cada ação separadamente seria trabalhoso. O **Escopo** (Scope) agrupa ações e recebe um status próprio. Se algo dentro dele falha e não é tratado ali, o escopo inteiro falha.

Com dois escopos se monta um padrão conhecido em programação:

```text
Escopo Try                      o trabalho principal
  Obter_item
  Atualizar_item
  Enviar_email
Escopo Catch                    executar após: Try falhou OU atingiu o tempo limite
  Descobrir a etapa que falhou
  Avisar a equipe
  Encerrar (status: Falha)
```

**Try** significa "tentar", e **Catch**, "capturar". Os nomes são convenção: para o Power Automate, são dois escopos comuns. O que faz o segundo reagir a erros é o **Executar após**.

| | Try | Catch | Execução |
|---|---|---|---|
| Tudo deu certo | Com êxito | Ignorado | Com êxito |
| `Atualizar_item` falhou | Com falha | Roda | Com falha, por causa do Encerrar |

No dia bom, o Catch aparece como ignorado, e é isso mesmo que se espera. Cuidado apenas com o que vem **depois** dele. Uma etapa que roda "após o Catch com êxito" será ignorada em todos os dias bons.

## Por que encerrar com falha um erro já tratado

A ação **Encerrar** (Terminate) para o fluxo e define o status final. Parece estranho usá-la quando tudo já deu errado, mas compare:

- **Sem Encerrar**: o Try falhou, o Catch rodou com êxito, e a plataforma considera que o erro foi tratado. O histórico mostra "Com êxito".
- **Com Encerrar, status Falha**: o aviso sai do mesmo jeito, e o histórico mostra "Com falha".

No primeiro caso, quem olha a lista de execuções não vê nada de errado, embora a solicitação não tenha sido atualizada.

## Descobrir qual etapa falhou

A função `result('Try')` devolve uma lista com o resultado de cada ação do escopo. De forma resumida:

```json
[
  { "name": "Obter_item",     "status": "Succeeded" },
  { "name": "Atualizar_item", "status": "Failed" },
  { "name": "Enviar_email",   "status": "Skipped" }
]
```

`Succeeded` é com êxito, `Failed` é com falha, `Skipped` é ignorada e `TimedOut` é tempo limite atingido. Uma ação **Filtrar matriz** sobre essa lista, guardando `Failed` e `TimedOut`, deixa só o que interessa: `Atualizar_item`.

A função só enxerga o **primeiro nível** do escopo. Se a falha aconteceu em uma ação dentro de uma Condição, a lista mostra a Condição com `Failed`, e não a ação interna. O detalhe fica na execução, e é por isso que o aviso deve trazer o link dela.

Para o link e o nome do fluxo existe a função `workflow()`, que devolve dados do próprio fluxo, como nome, ambiente e identificador da execução. Juntando as peças, o aviso no Teams fica assim:

```text
concat('Falha no fluxo ', workflow()?['tags']?['flowDisplayName'], '. Etapa: ', first(body('Etapas_com_falha'))?['name'], '. Detalhes: ', outputs('Link_da_execucao'))

→ Falha no fluxo Aprovação de solicitações. Etapa: Atualizar_item. Detalhes: https://make.powerautomate.com/...
```

`Etapas_com_falha` é a ação que filtrou a lista, e `Link_da_execucao` é uma **Compor** que montou o endereço. Quem recebe esse texto sabe onde clicar. Um "o fluxo falhou" obrigaria a investigar do zero.

## Repetir quando a falha é passageira

Muitas falhas somem sozinhas em segundos. Para elas existe a **política de repetição** (Retry policy), em que a própria ação tenta de novo antes de desistir. O Power Automate já repete algumas vezes por padrão.

| Código | Repetir ajuda? | Por quê |
|---|---|---|
| 408, 429, família 500 | Sim | Demora, excesso de chamadas ou serviço instável. Passa com o tempo |
| 400, 404 | Não | O pedido está errado ou o item não existe. A resposta será a mesma |
| 401, 403 | Não | Falta acesso. Alguém precisa corrigir |

O intervalo **exponencial**, em que a espera cresce a cada tentativa, dá tempo ao serviço para se recuperar. Cada nova tentativa também conta como ação no limite diário.

## Avisar a pessoa certa

- **Um canal da equipe**, e não uma pessoa, que pode estar de férias.
- **Qual fluxo, qual etapa e qual item**, com o link.
- **Só o que exige ação da equipe.** Um dado inválido que o usuário mesmo pode corrigir pede uma mensagem para ele. Avisos demais deixam de ser lidos.

## Confusões comuns

**Deixar "com êxito" marcado no Catch.** Ele passa a rodar sempre, e chegam alertas de falha em execuções boas.

**Engolir o erro.** Marcar "falhou" no **Executar após** só para o fluxo seguir em frente esconde o problema. Isso faz sentido quando existe um plano B de verdade, como um aprovador reserva.

**Pôr muita coisa no Catch.** Se o próprio aviso der erro, ninguém fica sabendo. Um Catch curto tem menos chance de falhar.

**Conferir só o caminho feliz.** Um Catch que nunca rodou é uma suposição. A pergunta a fazer em uma revisão é: "o que acontece se esta etapa falhar?".

## O que levar daqui

- Por padrão, uma falha faz as etapas seguintes serem ignoradas.
- O Catch roda quando o Try falha ou estoura o tempo, por causa do **Executar após**.
- `result('Try')` aponta a etapa do primeiro nível, e `workflow()` traz os dados para o link.
- **Encerrar** com Falha mantém o histórico verdadeiro.
- Repetição ajuda em falha passageira, e não em erro de dado ou de permissão.
