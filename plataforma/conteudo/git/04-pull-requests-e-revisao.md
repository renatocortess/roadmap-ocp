---
titulo: Pull requests e revisão de código
resumo: Entender o caminho de uma mudança até o branch principal, o papel de quem revisa e as três formas de merge do GitHub.
nivel: intermediario
tipo: aula
duracaoMin: 70
objetivos:
  - Explicar para que serve um pull request e como ele acompanha o branch
  - Avaliar se uma descrição e um comentário ajudam a revisão
  - Escolher entre comentar, aprovar e pedir alterações
  - Comparar as três formas de merge oferecidas pelo GitHub
videos:
  - youtubeId: "IMerCpaT_zM"
    titulo: "COMO FAZER UM PULL REQUEST - Git e GitHub #04"
    canal: "Gustavo Caetano"
    idioma: pt
    duracaoSeg: 1188
    descricao: "Dedicado ao pull request, na sequência do vídeo de branches da aula anterior. É de 2022, e a tela do GitHub mudou um pouco desde então."
  - youtubeId: "xM-bZSDGjzA"
    titulo: "Como Fazer um Pull-Request no GitHub (E Como Aceitar)"
    canal: "SD Inovações"
    idioma: pt
    duracaoSeg: 285
    descricao: "Vídeo curto, de 2024, que mostra os dois lados: quem abre o pull request e quem aceita. Bom para ver as telas citadas no texto."
  - youtubeId: "jq4AxdaCID0"
    titulo: "Como fazer um bom CODE REVIEW"
    canal: "Eder TV"
    idioma: pt
    duracaoSeg: 645
    descricao: "Fala da revisão em si, e não dos botões. Complementa a seção sobre comentários que ajudam."
referencias:
  - titulo: Fluxo do GitHub
    url: https://docs.github.com/pt/get-started/using-github/github-flow
    descricao: O fluxo completo em uma página, do branch ao merge.
    tipo: documentacao
  - titulo: Ajudar outras pessoas a revisar suas alterações
    url: https://docs.github.com/pt/pull-requests/concepts/helping-others-review-your-changes
    descricao: Recomendações para pull requests pequenos, claros e fáceis de revisar.
    tipo: documentacao
  - titulo: Revisões de pull requests
    url: https://docs.github.com/pt/pull-requests/reference/pull-request-reviews
    descricao: O que significa cada tipo de decisão em uma revisão.
    tipo: documentacao
  - titulo: Fusão de pull requests
    url: https://docs.github.com/pt/pull-requests/reference/pull-request-merges
    descricao: Compara merge commit, squash e rebase e diz quando escolher cada um.
    tipo: documentacao
  - titulo: Microsoft Learn - Solicitações de pull no GitHub
    url: https://learn.microsoft.com/pt-br/training/modules/manage-changes-pull-requests-github/
    descricao: Módulo curto em português, com uma avaliação no fim. Leia "O que são solicitações de pull?" e faça a avaliação. O exercício do meio é opcional e exige uma conta no GitHub.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Ana pediu uma correção no pull request de Bruno. Como a correção chega ao pull request?"
    opcoes:
      - texto: "Bruno fecha este pull request e abre outro, com a versão corrigida."
        explicacao: "Isso separa a conversa em dois lugares, e Ana perde o contexto do que já viu."
      - texto: "Bruno faz um commit no mesmo branch e envia com `git push`."
        correta: true
        explicacao: "O pull request acompanha o branch. O commit novo aparece nele sozinho, ao lado dos comentários."
      - texto: "Bruno corrige direto no `main` e avisa a revisora."
        explicacao: "A correção entraria sem revisão, que é justamente o que o pull request evita."
      - texto: "Ana corrige no `main` depois do merge."
        explicacao: "O erro já teria chegado a todos. A revisão existe para resolver antes."
  - tipo: quiz
    enunciado: "Ana marcou **Request changes** no pull request de Bruno. Isso impede o merge?"
    opcoes:
      - texto: "Só se o repositório tiver uma regra que exija revisão aprovada."
        correta: true
        explicacao: "O bloqueio vem da regra configurada no branch. Sem ela, o pedido fica registrado, mas o botão de merge continua disponível."
      - texto: "Sim, em qualquer repositório, até Ana aprovar."
        explicacao: "Um repositório recém-criado não tem esse bloqueio. Pense em quem define as exigências."
      - texto: "Não, porque a revisão é apenas uma opinião registrada."
        explicacao: "Em muitos times o merge fica mesmo travado. Falta considerar o que o administrador pode configurar."
  - tipo: quiz
    enunciado: |
      O branch de Bruno tinha três commits: `D`, `E` e `F`. Depois do merge no GitHub, o histórico do `main` ficou assim:

      ```text
      * G  Adiciona consulta por área (#12)
      * C  Corrige o README
      * B  Cria o relatório
      ```

      Qual forma de merge foi usada?
    opcoes:
      - texto: "Create a merge commit"
        explicacao: "Nesse caso, `D`, `E` e `F` também estariam no histórico, junto com o commit de merge."
      - texto: "Rebase and merge"
        explicacao: "Essa opção também dá uma linha reta, mas conta quantos commits do branch entrariam nela."
      - texto: "Squash and merge"
        correta: true
        explicacao: "O conteúdo dos três commits virou um só, `G`. O histórico fica com uma linha por pull request."
  - tipo: quiz
    enunciado: "Carla mudou 2 arquivos, mas o pull request dela para o `main` mostra 14, com alterações que são de Bruno. Qual é a causa mais provável?"
    opcoes:
      - texto: "Bruno revisou o pull request e acrescentou arquivos."
        explicacao: "Revisar gera comentários. Eles não aparecem como arquivos alterados."
      - texto: "O GitHub mostra na revisão todos os arquivos do repositório, e não só os alterados."
        explicacao: "A aba de arquivos mostra só o que difere entre os dois branches."
      - texto: "Carla fez commits demais para uma mudança pequena."
        explicacao: "A quantidade de commits não traz alterações de outra pessoa."
      - texto: "O branch dela nasceu do branch de Bruno, que ainda não entrou no `main`."
        correta: true
        explicacao: "Tudo o que o branch tem e o `main` não tem aparece na comparação, inclusive os commits herdados. Por isso se parte do `main` atualizado."
  - tipo: quiz
    enunciado: "A consulta de Bruno descarta linhas em que `Data` é nula. Qual comentário de revisão ajuda mais?"
    opcoes:
      - texto: "\"Isso está errado, dá uma olhada de novo.\""
        explicacao: "Aponta que há um problema, mas não diz qual nem onde. Bruno terá de adivinhar."
      - texto: "\"Se `Data` vier nula, o pedido some do relatório. Podemos tratar esse caso?\""
        correta: true
        explicacao: "Diz a situação, o efeito e abre espaço para a solução. Fala do código, e não da pessoa."
      - texto: "\"Você sempre esquece dos nulos.\""
        explicacao: "Fala da pessoa. Bruno fica na defensiva e continua sem saber qual é o efeito no relatório."
      - texto: "\"Eu teria escrito essa consulta de outro jeito.\""
        explicacao: "É uma preferência, sem motivo nem consequência. Não ajuda a decidir se a mudança pode entrar."
  - tipo: quiz
    enunciado: "A descrição do pull request diz \"lista as solicitações recusadas\", mas o código filtra `Status = 'Aprovada'`. Qual decisão a revisão deve registrar?"
    opcoes:
      - texto: "Approve, com um comentário pedindo para corrigir depois do merge."
        explicacao: "Aprovar diz que pode entrar como está. O relatório chegaria errado a quem usa."
      - texto: "Comment, porque é só uma dúvida."
        explicacao: "Essa opção serve para perguntas e sugestões sem posição sobre o merge. Aqui existe um defeito claro."
      - texto: "Request changes, porque há algo a corrigir antes do merge."
        correta: true
        explicacao: "O código não faz o que a descrição promete. É o caso de deixar registrado que precisa mudar antes de entrar."
---

O branch está pronto. Se o merge for direto no `main`, um erro que ninguém viu chega a todos. O **pull request** (PR) abre um espaço entre "terminei" e "entrou": alguém propõe a mudança, outra pessoa lê, as duas conversam, e só então ela é juntada.

## O caminho de uma mudança até o main

1. O autor cria um branch, faz commits e envia com `git push`.
2. No GitHub, abre um pull request do branch para o `main`.
3. Outra pessoa revisa, comenta e pede ajustes.
4. O autor corrige no mesmo branch. O PR se atualiza sozinho.
5. Com a aprovação, alguém faz o merge e apaga o branch.

O nome vem daí: pede-se (*request*) que o `main` puxe (*pull*) os commits.

Todo PR compara dois branches. A **base** é quem recebe, em geral o `main`. O **compare** é quem traz a mudança. O GitHub mostra a diferença entre os dois na aba **Files changed**, linha por linha:

```diff
 SELECT Titulo, Status, Data
 FROM Solicitacoes
-ORDER BY Titulo;
+ORDER BY Data DESC;
```

A comparação explica um susto comum: o PR aparece com arquivos que o autor nem tocou. Isso acontece quando o branch nasceu de outro branch, que ainda não entrou no `main`. Tudo o que vem a mais aparece na diferença, inclusive o trabalho herdado. É por isso que um branch novo parte do `main` atualizado.

Existe também o **rascunho** (draft): um PR aberto para mostrar o trabalho no meio do caminho e pedir opinião. Ele não pode ser juntado até o autor marcar que está pronto.

## Uma descrição que dispensa adivinhação

Quem revisa não sabe o que o autor estava pensando. Compare duas descrições para a mudança acima:

```text
Título: Ajustes
Descrição: (vazia)
```

```text
Título: Mostra as solicitações mais recentes primeiro

O que muda: a consulta passa a ordenar pela data, da mais nova para a mais antiga.
Por quê: a equipe precisava rolar a lista até o fim para achar as novas.
Como testar: conferir se a coluna Data sai em ordem decrescente.
```

Com a primeira, o revisor lê o código e tenta deduzir a intenção. Com a segunda, ele confere se o código faz o que foi prometido. São trabalhos bem diferentes.

Outros hábitos que melhoram a revisão:

- **Reler o próprio PR antes de pedir a revisão.** É comum achar um comentário esquecido ou um arquivo que não devia estar ali.
- **Manter pequeno.** Uma mudança de 50 linhas recebe uma leitura atenta. Uma de 800 recebe um "ok".
- **Um assunto por PR.** Se surgiu outra correção no meio, ela merece outro branch.
- **Apontar a dúvida.** Um comentário do autor na linha direciona a atenção de quem lê.

## Três decisões possíveis ao revisar

Ao terminar a leitura, quem revisa escolhe uma:

| Opção | O que comunica |
|---|---|
| Comment | Tenho perguntas ou sugestões, sem decidir se pode entrar |
| Approve | Pode entrar como está |
| Request changes | Há algo que precisa ser corrigido antes |

Procura-se primeiro o que causa problema. O código faz o que a descrição promete? E se vier um valor nulo? Tem alguma senha no meio? Estilo vem depois.

O pedido de alterações nem sempre trava o merge. O bloqueio só existe quando o repositório tem uma **regra de proteção** no branch, que exige revisão aprovada. Sem a regra, o pedido fica registrado, e a decisão é das pessoas. Muitos times protegem o `main` exatamente por isso.

Uma pessoa não aprova o próprio PR. O GitHub só aceita aprovação de outra.

### Comentários que ajudam

Um bom comentário fala do código, diz o efeito e abre a conversa:

| Em vez de | Prefira |
|---|---|
| "Está errado." | "Se `Data` vier nula, essa linha some do relatório. Podemos tratar?" |
| "Você não testou isso?" | "Com a lista vazia, o que aparece aqui?" |
| "Troca o nome." | "`x` não diz o que guarda. Que tal `totalAbertas`?" |

Do outro lado, quem recebe os comentários lê todos antes de mexer, corrige com novos commits **no mesmo branch** e responde a cada um: o que mudou, ou por que prefere manter. Discordar é normal, desde que com um argumento. Depois, pede nova revisão, para que a outra pessoa saiba que é a vez dela.

## As três formas de merge

Suponha um branch com três commits, `D`, `E` e `F`, e um `main` parado no `C`. O GitHub oferece três caminhos:

```text
Create a merge commit     A──B──C───────────M      entram D, E, F e o commit de merge M
                                 \         /
                                  D──E──F

Squash and merge          A──B──C──G               G tem o conteúdo de D, E e F

Rebase and merge          A──B──C──D'──E'──F'      os três, em linha reta, sem commit de merge
```

| Opção | Commits novos no `main` | Combina com |
|---|---|---|
| Create a merge commit | 4 | Times que querem o histórico completo |
| Squash and merge | 1 | PR com muitos commits pequenos, do tipo "corrige digitação" |
| Rebase and merge | 3 | Commits já bem organizados, em histórico linear |

Repare que a primeira opção cria o `M` mesmo com o `main` parado, situação em que o `git merge` do computador faria um fast-forward. O GitHub deixa a marca do merge de propósito.

As marcas em `D'`, `E'` e `F'` indicam commits refeitos: o conteúdo é o mesmo, mas o identificador muda. O squash também cria um commit diferente dos originais. Por isso, depois dele, o `git branch -d` pode recusar com `not fully merged`, mesmo com o trabalho já no `main`: o Git procura os commits originais e não acha.

O time costuma escolher uma forma e manter. Qual é a adotada, e quem faz o merge, depende da empresa. Confirme com o mentor.

## Confusões comuns

- **"O PR é uma cópia do meu código no momento em que abri."** Ele acompanha o branch. Cada `push` atualiza a proposta.
- **"PR é do Git."** O Git só conhece branches e commits. Pull request, revisão e aprovação são do GitHub.
- **"Aprovado quer dizer juntado."** São dois passos. Um PR aprovado pode ficar dias parado até alguém fazer o merge.
- **"Vou continuar no mesmo branch na próxima tarefa."** Depois do merge, ele cumpriu o papel. A próxima tarefa parte do `main` atualizado, em outro branch.
- **"Revisar é achar erro."** Também é entender. Se quem revisa não entendeu um trecho, quem vier depois também não vai entender.

## O que levar daqui

- O pull request propõe a mudança e guarda a conversa sobre ela antes de entrar no `main`.
- Ele acompanha o branch: correções entram com novos commits no mesmo lugar.
- A descrição responde a três perguntas: o que muda, por que e como testar.
- Comment pergunta, Approve libera, Request changes pede correção. O bloqueio depende da regra do repositório.
- Merge commit preserva tudo, squash resume em um commit, rebase enfileira os commits.
