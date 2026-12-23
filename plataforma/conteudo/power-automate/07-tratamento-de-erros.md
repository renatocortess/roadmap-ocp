---
titulo: Tratamento de erros com Try e Catch
resumo: Agrupar ações em escopos, reagir a falhas com Executar após e avisar quem cuida do fluxo com informação útil.
nivel: intermediario
tipo: aula
duracaoMin: 115
objetivos:
  - Montar os escopos Try e Catch com a configuração Executar após
  - Identificar a etapa que falhou usando a função result
  - Enviar um aviso com o link da execução
  - Decidir quando uma política de repetição ajuda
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
exercicios:
  - tipo: quiz
    enunciado: "O escopo Catch trata a falha e envia o aviso. No histórico, a execução aparece como **Com êxito**. Como fazer ela aparecer como falha?"
    opcoes:
      - texto: "Desmarcar \"falhou\" no **Executar após** do Catch."
        explicacao: "Assim o Catch deixaria de rodar na falha, e você perderia o aviso."
      - texto: "Colocar o Catch dentro do Try."
        explicacao: "O Catch precisa ficar depois do Try para reagir ao resultado dele."
      - texto: "Terminar o Catch com a ação **Encerrar**, status Falha."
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
    enunciado: "O Try contém uma **Condição**, e a falha ocorre em uma ação dentro dela. O que `result('Try')` mostra?"
    opcoes:
      - texto: "A ação interna que falhou, com a mensagem original."
        explicacao: "A função não desce nos níveis internos. Você verá apenas o que está logo abaixo do Try."
      - texto: "A própria Condição, com status de falha."
        correta: true
        explicacao: "`result` devolve só as ações de primeiro nível do escopo. Para chegar ao detalhe, abra a execução pelo link do aviso."
      - texto: "Uma lista vazia."
        explicacao: "A Condição está no primeiro nível e aparece no resultado, com o status que herdou da ação interna."
  - tipo: pratico
    enunciado: |
      Em um fluxo instantâneo, monte Try e Catch. No Try, use **Obter item** na lista "Solicitações", com um ID que venha da entrada do gatilho.

      Execute com um ID que existe e com `999999`. Está pronto quando:

      - com o ID válido, a execução terminar com êxito e nenhum aviso sair;
      - com o inválido, você receber uma mensagem com o nome da etapa e um link que abre aquela execução, e o histórico mostrar falha.
    solucao: |
      1. **Escopo** `Try`, com **Obter item** e o ID da entrada.
      2. **Escopo** `Catch`, com **Executar após** marcado em "falhou" e "atingiu o tempo limite", e "com êxito" desmarcado.
      3. Dentro do Catch: **Filtrar matriz**, **Compor** com o link, a mensagem no Teams e **Encerrar** com status Falha, como no exemplo da aula.

      No caso válido, o Catch aparece como ignorado, o que é o esperado. No inválido, a etapa citada deve ser `Obter_item`.

      Se o link abrir uma página de erro, compare-o com o endereço de uma execução aberta à mão no navegador. As partes que mudam são o ambiente, o fluxo e a execução.
---

O fluxo de aprovação parou na terça porque uma conexão expirou. Você descobriu na sexta, quando um colega perguntou do pedido dele. Falhas vão acontecer: serviços caem, permissões mudam, itens são excluídos. O que você controla é o tempo entre a falha e alguém saber dela.

## Cada ação termina com um status

Uma ação termina de quatro formas: **com êxito**, **com falha**, **ignorada** ou **com tempo limite atingido**. Por padrão, a próxima só roda se a anterior teve êxito. Quando uma falha, todas as seguintes são ignoradas e a execução termina em falha.

A configuração **Executar após** (Run after) muda isso. Em telas antigas, ela se chama "Configurar execução após". Nas **Configurações** de uma ação, você marca em quais status da anterior ela deve rodar.

## Try e Catch com escopos

Configurar **Executar após** em cada ação seria trabalhoso. O **Escopo** (Scope) resolve: ele agrupa ações e recebe um status próprio. Se algo dentro dele falha e não é tratado, o escopo inteiro falha.

Com dois escopos você monta um padrão comum em programação:

- **Try** (tentar): o trabalho principal.
- **Catch** (capturar): roda só se o Try falhar.

Os nomes são convenção. Para o Power Automate, são dois escopos comuns.

## Exemplo completo: avisar com informação útil

Um aviso que diz "o fluxo falhou" obriga a pessoa a investigar do zero. O nosso vai dizer qual etapa falhou e trazer o link da execução.

1. Crie um fluxo instantâneo chamado `Estudo - Erros`.
2. Adicione um **Escopo** e renomeie para `Try`. Dentro dele, adicione **Obter item** (Get item), da lista "Solicitações", com ID `999999`. Ele não existe, então vai falhar.
3. Abaixo do Try, fora dele, adicione outro **Escopo**, chamado `Catch`.
4. Nas **Configurações** do Catch, em **Executar após**, abra `Try`. Marque "falhou" e "atingiu o tempo limite", e só depois desmarque "com êxito". Um status precisa estar sempre marcado.
5. Dentro do Catch, adicione **Filtrar matriz**, com o nome `Etapas_com_falha`. Na origem, use a expressão:

```text
result('Try')
```

6. No modo avançado do filtro, escreva:

```text
@or(equals(item()?['status'], 'Failed'), equals(item()?['status'], 'TimedOut'))
```

7. Adicione **Compor**, com o nome `Link_da_execucao`:

```text
concat('https://make.powerautomate.com/environments/', workflow()?['tags']?['environmentName'], '/flows/', workflow()?['tags']?['logicAppName'], '/runs/', workflow()?['run']?['name'])
```

8. Adicione **Postar mensagem em um chat ou canal** (Post message in a chat or channel), do Teams. Escolha **Postar como** bot de fluxo e **Postar em** chat com bot de fluxo. No destinatário, use o seu e-mail. Na mensagem:

```text
concat('Falha no fluxo ', workflow()?['tags']?['flowDisplayName'], '. Etapa: ', first(body('Etapas_com_falha'))?['name'], '. Detalhes: ', outputs('Link_da_execucao'))
```

9. Por último, adicione **Encerrar** (Terminate), com status **Falha** e uma mensagem curta.

A função `result('Try')` devolve uma lista com o resultado de cada ação do primeiro nível do escopo. O filtro guarda só as que deram problema. Já `workflow()` traz os dados do próprio fluxo, e com eles se monta o link.

O **Encerrar** no fim parece estranho, já que tudo deu errado mesmo. Sem ele, a execução apareceria como bem-sucedida, porque o erro foi tratado. Quem olhasse o histórico não veria nada.

## Repetir quando a falha é passageira

Muitas falhas somem sozinhas em segundos. Para elas existe a **política de repetição** (Retry policy), nas **Configurações** da ação, em **Rede**. O Power Automate já repete por padrão, e quantas vezes depende da licença: duas no perfil mais baixo.

Você pode definir a sua. Prefira o intervalo **exponencial**, em que a espera cresce a cada tentativa e dá tempo ao serviço para se recuperar.

A repetição serve para códigos 408, 429 e os da família 500. Os erros 400, 401, 403 e 404 indicam algo errado no pedido ou no acesso, e insistir não muda o resultado. Cada nova tentativa também conta como ação no limite diário.

## Avisar a pessoa certa

O Power Automate envia e-mails ao proprietário sobre algumas falhas comuns. Não dependa só disso: o proprietário pode estar de férias.

- Avise um **canal da equipe**, e não uma pessoa. O conector do Teams não publica em canais privados.
- Diga qual fluxo, qual etapa e qual item, e inclua o link.
- Para falhas que exigem acompanhamento, grave também uma linha em uma lista de erros no SharePoint.

Avisos demais deixam de ser lidos. Um item com dado inválido, que o usuário mesmo pode corrigir, pede uma mensagem para ele, e não um alerta para a equipe.

## Erros comuns

**Deixar "com êxito" marcado no Catch.** Ele passa a rodar sempre, e você recebe alertas de falha em execuções boas.

**Catch que falha.** Se o próprio aviso der erro, ninguém fica sabendo. Mantenha o Catch curto, com o mínimo de ações.

**Inicializar variável dentro do Try.** Não é permitido. As inicializações ficam antes dele.

**Engolir o erro.** Marcar "falhou" em **Executar após** só para o fluxo seguir em frente esconde o problema. Faça isso quando existir um plano B de verdade, como um aprovador reserva.

**Testar só o caminho feliz.** Provoque a falha antes de publicar, com um ID inexistente. No designer, a guia **Teste** da ação permite também simular um resultado estático.

## O que levar daqui

- Por padrão, uma falha faz as ações seguintes serem ignoradas.
- O escopo Catch roda quando o Try falha ou estoura o tempo, por causa do **Executar após**.
- `result('Try')` aponta a etapa, e `workflow()` fornece os dados do link.
- **Encerrar** com Falha mantém o histórico verdadeiro.
- Repetição ajuda em falha passageira, e não em erro de dado ou de permissão.
