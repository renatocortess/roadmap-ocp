---
titulo: Pull requests e revisão de código
resumo: Propor uma mudança no GitHub, pedir revisão, responder aos comentários e juntar ao branch principal.
nivel: intermediario
tipo: aula
duracaoMin: 80
objetivos:
  - Abrir um pull request com título e descrição que ajudem quem revisa
  - Atualizar um pull request depois de receber comentários
  - Revisar a mudança de um colega e escolher entre comentar, aprovar e pedir alterações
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
    descricao: "Vídeo curto, de 2024, que mostra os dois lados: quem abre o pull request e quem aceita. Bom para rever antes do exercício."
  - youtubeId: "jq4AxdaCID0"
    titulo: "Como fazer um bom CODE REVIEW"
    canal: "Eder TV"
    idioma: pt
    duracaoSeg: 645
    descricao: "Fala da revisão em si, e não dos botões. Assista antes de revisar o trabalho de um colega pela primeira vez."
referencias:
  - titulo: Fluxo do GitHub
    url: https://docs.github.com/pt/get-started/using-github/github-flow
    descricao: O fluxo completo em uma página, do branch ao merge.
    tipo: documentacao
  - titulo: Criar um pull request
    url: https://docs.github.com/pt/pull-requests/how-tos/create-pull-requests/creating-a-pull-request
    descricao: Passo a passo oficial, com a escolha dos branches e o modo rascunho.
    tipo: documentacao
  - titulo: Ajudar outras pessoas a revisar suas alterações
    url: https://docs.github.com/pt/pull-requests/concepts/helping-others-review-your-changes
    descricao: Recomendações para pull requests pequenos, claros e fáceis de revisar.
    tipo: documentacao
  - titulo: Revisões de pull requests
    url: https://docs.github.com/pt/pull-requests/reference/pull-request-reviews
    descricao: O que significa cada tipo de revisão e quando ela impede o merge.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O revisor pediu uma correção no seu pull request. Qual é o próximo passo?"
    opcoes:
      - texto: "Fechar este pull request e abrir outro com a versão corrigida."
        explicacao: "Isso separa a conversa em dois lugares, e o revisor perde o contexto do que já viu."
      - texto: "Fazer um commit no mesmo branch e dar `git push`."
        correta: true
        explicacao: "O pull request acompanha o branch. O commit novo aparece nele sozinho. Depois, responda ao comentário e peça nova revisão."
      - texto: "Fazer a correção direto no `main` e avisar o revisor."
        explicacao: "A mudança entraria sem revisão, que é justamente o que o pull request evita."
  - tipo: quiz
    enunciado: "Você marcou **Request changes** na revisão de um colega. Isso impede o merge?"
    opcoes:
      - texto: "Só se o repositório tiver uma regra que exija revisão aprovada."
        correta: true
        explicacao: "Sem proteção de branch ou ruleset exigindo revisão, o pedido fica registrado, mas o botão de merge continua disponível."
      - texto: "Sempre, até você aprovar."
        explicacao: "O bloqueio depende da configuração do repositório. Em um repositório recém-criado, não há regra nenhuma."
      - texto: "Nunca, porque a revisão é apenas uma opinião."
        explicacao: "Com uma regra de revisão obrigatória, o pedido de alterações bloqueia o merge."
  - tipo: quiz
    enunciado: "Seu branch tem 9 commits pequenos, vários do tipo \"corrige erro de digitação\". O time quer um único commit no `main`. Qual opção usar?"
    opcoes:
      - texto: "Create a merge commit"
        explicacao: "Mantém os 9 commits e ainda acrescenta um commit de merge."
      - texto: "Rebase and merge"
        explicacao: "Coloca os 9 commits, um a um, no fim do `main`, sem o commit de merge."
      - texto: "Squash and merge"
        correta: true
        explicacao: "Junta o conteúdo dos 9 commits em um só no `main`. O histórico fica com uma linha por pull request."
  - tipo: pratico
    enunciado: |
      Abra um pull request no `estudos-da-stack` com uma mudança pequena, revise o seu próprio código e faça uma correção depois de aberto.

      Está pronto quando:

      1. a descrição disser o que mudou, por quê e como testar;
      2. a aba **Files changed** tiver pelo menos um comentário seu em uma linha;
      3. houver um segundo commit no pull request, feito depois do comentário;
      4. o merge estiver feito e o branch, apagado no GitHub e no computador.
    solucao: |
      ```bash
      git switch main
      git pull
      git switch -c consulta-recusadas
      # crie recusadas.sql
      git add recusadas.sql
      git commit -m "Adiciona consulta de solicitações recusadas"
      git push -u origin consulta-recusadas
      ```

      No GitHub, clique em **Compare & pull request** e preencha. Uma descrição que atende ao pedido:

      ```text
      O que muda: nova consulta que lista as solicitações recusadas.
      Por quê: a área de Operações pede essa lista toda semana.
      Como testar: rodar recusadas.sql e conferir que só aparece o status Recusada.
      ```

      Em **Files changed**, passe o mouse sobre uma linha, clique no ícone azul e comente, por exemplo, que falta ordenar por data. Faça a correção:

      ```bash
      git add recusadas.sql
      git commit -m "Ordena recusadas por data"
      git push
      ```

      O commit aparece na conversa sem você fazer mais nada. Faça o merge, clique em **Delete branch** e atualize o computador:

      ```bash
      git switch main
      git pull
      git branch -d consulta-recusadas
      ```

      Se você usou **Squash and merge**, o `-d` pode recusar, porque o commit que entrou no `main` é outro. Confira que o conteúdo chegou ao `main` e use `git branch -D consulta-recusadas`.

      Você não consegue aprovar o próprio pull request. Isso é esperado: o GitHub só aceita aprovação de outra pessoa.
---

Seu branch está pronto. Se você fizer o merge direto no `main`, um erro que ninguém viu chega a todos. O **pull request** (PR) abre um espaço entre "terminei" e "entrou": você propõe a mudança, alguém lê, vocês conversam, e só então ela é juntada.

## O caminho até o main

1. Você cria um branch, faz commits e envia com `git push`.
2. No GitHub, abre um pull request do seu branch para o `main`.
3. Uma pessoa revisa, comenta e pede ajustes.
4. Você corrige no mesmo branch. O PR se atualiza sozinho.
5. Com a aprovação, alguém faz o merge e apaga o branch.

O nome vem daí: você pede (*request*) que o `main` puxe (*pull*) os seus commits.

## Abrir um pull request

Prepare uma mudança pequena:

```bash
git switch main
git pull
git switch -c ordena-por-data
# edite consulta.sql para ordenar por data
git add consulta.sql
git commit -m "Ordena solicitações pela mais recente"
git push -u origin ordena-por-data
```

Abra o repositório no GitHub. Um aviso amarelo oferece **Compare & pull request**. Se ele não aparecer, vá em **Pull requests > New pull request**.

Confira os dois branches no topo: **base** é quem recebe (`main`) e **compare** é o seu. Depois escreva o título e a descrição. Este modelo funciona bem:

```text
O que muda: a consulta passa a mostrar as solicitações mais recentes primeiro.
Por quê: a equipe precisava rolar a lista até o fim para achar as novas.
Como testar: rodar consulta.sql e conferir a coluna Data em ordem decrescente.
```

Se o trabalho ainda não terminou, mas você quer uma opinião, escolha **Create draft pull request**. O rascunho não pode ser juntado até você marcá-lo como pronto.

À direita, em **Reviewers**, escolha quem vai revisar. Para aparecer na lista, a pessoa precisa ter acesso ao repositório.

## Facilitar a vida de quem revisa

Quem revisa não sabe o que você estava pensando. Antes de pedir a revisão:

- **Leia o próprio PR** na aba **Files changed**. Você vai achar um comentário esquecido ou um arquivo que não devia estar ali.
- **Mantenha pequeno.** Uma mudança de 50 linhas recebe uma leitura atenta. Uma de 800 recebe um "ok".
- **Um assunto por PR.** Se aproveitou para corrigir outra coisa, abra outro branch.
- **Aponte onde você tem dúvida.** Um comentário seu na linha direciona a atenção.

## Revisar o trabalho de outra pessoa

Na aba **Files changed**, leia a descrição e depois as linhas alteradas. Passe o mouse sobre uma linha e clique no ícone azul para comentar. **Start a review** junta os comentários e envia de uma vez, o que evita uma notificação para cada um.

Ao terminar, clique em **Review changes** e escolha:

| Opção | Quando usar |
|---|---|
| Comment | Você tem perguntas ou sugestões, sem decidir se pode entrar |
| Approve | Pode entrar como está |
| Request changes | Há algo que precisa ser corrigido antes |

Procure primeiro o que causa problema: faz o que a descrição promete? E se vier um valor nulo? Tem alguma senha no meio? Estilo vem depois.

Comente o código, e não a pessoa, e diga o motivo. "Se `Data` vier nula, essa linha some do relatório. Podemos tratar?" ajuda mais do que "está errado". Quando a correção for simples, use a sugestão do GitHub: você escreve a linha nova, e o autor aplica com um clique.

## Responder à revisão

Leia todos os comentários antes de mexer. Faça as correções no mesmo branch, com `commit` e `push`, e responda a cada comentário: o que você mudou, ou por que prefere manter. Discordar é normal, desde que com um argumento.

Quando terminar, clique no ícone ao lado do nome do revisor para pedir nova revisão. Sem isso, a pessoa pode não saber que é a vez dela.

## Fazer o merge

O botão verde oferece três formas:

| Opção | O que acontece no `main` |
|---|---|
| Create a merge commit | Entram os seus commits e mais um commit de merge |
| Squash and merge | Os commits viram um só |
| Rebase and merge | Os commits entram um a um, sem commit de merge |

O time costuma escolher uma e manter. Muitos também protegem o `main`, com regras que exigem PR e aprovação. Confirme com o mentor qual é a prática e quem faz o merge.

Depois, apague o branch no GitHub e atualize o seu computador:

```bash
git switch main
git pull
git branch -d ordena-por-data
```

## Erros comuns

- **Abrir o PR com a base errada.** Confira **base** e **compare** antes de criar.
- **PR cheio de mudanças que não são suas.** O branch nasceu de outro branch, e não do `main` atualizado.
- **Título "Ajustes" e descrição vazia.** O revisor precisa adivinhar o objetivo, e a revisão demora.
- **Corrigir e não avisar.** Responda aos comentários e peça nova revisão.
- **Começar a próxima tarefa no branch antigo.** Volte ao `main`, rode `git pull` e crie outro.

## O que levar daqui

- O pull request acompanha o branch: cada `push` atualiza a proposta.
- A descrição responde a três perguntas: o que muda, por que e como testar.
- Seja o primeiro revisor do seu código.
- PRs pequenos recebem revisões melhores e mais rápidas.
- Depois do merge, apague o branch e atualize o seu `main`.
