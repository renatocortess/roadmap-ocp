---
titulo: "Branches e merge: trabalhar sem atrapalhar ninguém"
resumo: Criar um branch para cada tarefa, alternar entre eles com segurança e juntar o resultado ao principal.
nivel: basico
tipo: aula
duracaoMin: 80
objetivos:
  - Explicar o que é um branch e o que o HEAD indica
  - Criar um branch para uma tarefa e alternar entre ele e o main
  - Juntar um branch ao main e reconhecer um fast-forward e um merge commit
  - Publicar um branch no GitHub e apagar os que já foram juntados
videos:
  - youtubeId: "gcOhd8rvBOc"
    titulo: "GIT BRANCH E GIT MERGE - Git e GitHub #03"
    canal: "Gustavo Caetano"
    idioma: pt
    duracaoSeg: 1024
    descricao: "Trata só de branch e merge, o assunto desta aula, e indica o jogo Learn Git Branching para praticar. É de 2022."
  - youtubeId: "NR9jc5ODvuM"
    titulo: "Github: Criando um Branch e  fazendo um Merge"
    canal: "Michelli Brito"
    idioma: pt
    duracaoSeg: 625
    descricao: "Cria um branch e faz o merge em um projeto com GitHub. É de 2018 e chama o branch principal de master. Leia main onde ela disser master."
referencias:
  - titulo: Pro Git - Branches em poucas palavras
    url: https://git-scm.com/book/pt-br/v2/Ramifica%C3%A7%C3%A3o-Branching-no-Git-Branches-em-Poucas-Palavras
    descricao: Mostra, com desenhos, que um branch é um ponteiro para um commit.
    tipo: documentacao
  - titulo: Pro Git - Ramificação e mesclagem básicas
    url: https://git-scm.com/book/pt-br/v2/Ramifica%C3%A7%C3%A3o-Branching-no-Git-Ramifica%C3%A7%C3%A3o-Branching-e-Mesclagem-Merging-B%C3%A1sicas
    descricao: Um caso completo com uma correção urgente no meio do trabalho.
    tipo: documentacao
  - titulo: Manual do git switch
    url: https://git-scm.com/docs/git-switch
    descricao: Todas as opções do comando que cria e alterna branches. Em inglês.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Você está no `main`, cria um branch com `git switch -c ajuste-titulo` e faz um commit. O que acontece com o `main`?"
    opcoes:
      - texto: "Avança junto, porque o branch nasceu dele."
        explicacao: "Só avança o branch em que você está. Os dois apontavam para o mesmo commit, e agora só o novo andou."
      - texto: "Fica bloqueado até você fazer o merge."
        explicacao: "Um branch não trava o outro. Outras pessoas podem continuar gravando no `main`."
      - texto: "Continua no commit em que estava."
        correta: true
        explicacao: "O commit move apenas o branch atual, indicado pelo HEAD. O `main` só muda quando alguém faz merge ou commit nele."
  - tipo: quiz
    enunciado: "Para levar o trabalho de `ajuste-titulo` para o `main`, qual sequência está certa?"
    opcoes:
      - texto: "`git switch main` e depois `git merge ajuste-titulo`"
        correta: true
        explicacao: "O merge traz outro branch para dentro do atual. Por isso, primeiro você vai para o branch que deve receber."
      - texto: "`git switch ajuste-titulo` e depois `git merge main`"
        explicacao: "Isso faz o contrário: traz o `main` para dentro do seu branch. É útil para se atualizar, mas não entrega o trabalho."
      - texto: "`git switch main` e depois `git branch -d ajuste-titulo`"
        explicacao: "Esse comando apaga o branch. Como ele ainda não foi juntado, o Git avisa e recusa."
  - tipo: pratico
    enunciado: |
      Simule uma tarefa interrompida por uma correção urgente:

      1. crie o branch `nova-consulta` e grave nele um commit com um arquivo novo;
      2. volte ao `main`, crie o branch `corrige-readme` e grave uma correção no `README.md`;
      3. junte `corrige-readme` ao `main` e, em seguida, junte `nova-consulta`;
      4. apague os dois branches.

      Está pronto quando o `git log --oneline --graph` mostrar os dois trabalhos no `main` e o `git branch` não listar mais nenhum dos dois branches. Anote qual dos merges foi fast-forward e explique por quê.
    solucao: |
      ```bash
      git switch -c nova-consulta
      # crie o arquivo abertas.sql
      git add abertas.sql
      git commit -m "Adiciona consulta de solicitações abertas"

      git switch main
      git switch -c corrige-readme
      # corrija o README.md
      git add README.md
      git commit -m "Corrige descrição no README"

      git switch main
      git merge corrige-readme
      git merge nova-consulta

      git branch -d corrige-readme nova-consulta
      git log --oneline --graph
      git branch
      ```

      O merge de `corrige-readme` é **fast-forward**: o `main` não tinha andado desde a criação do branch, então bastou avançar o ponteiro.

      O merge de `nova-consulta` cria um **merge commit**: o `main` já tinha avançado com a correção, e havia commits diferentes dos dois lados. O Git abre o editor com uma mensagem pronta. Salve e feche.

      Não houve conflito porque cada branch mexeu em um arquivo diferente.
---

Você está no meio de uma mudança grande, com o projeto quebrado, e chega um pedido urgente de correção. Se tudo acontece no mesmo lugar, a correção sai misturada com o trabalho pela metade. Com branches, cada tarefa tem a sua linha própria, e o principal continua funcionando.

## Um branch é um ponteiro

Cada commit conhece o commit anterior, e isso forma uma corrente. Um **branch** é só um nome que aponta para um commit dessa corrente. Quando você grava um commit novo, o nome avança.

Por isso criar um branch é instantâneo: o Git não copia os arquivos, apenas cria mais um nome.

O **HEAD** indica em qual branch você está agora. É ele que avança quando você faz um commit. O branch principal costuma se chamar `main` e, na maioria dos times, guarda a versão que funciona.

## Uma tarefa, um branch

Vamos trabalhar em uma consulta nova sem tocar no `main`. Comece sempre de um `main` atualizado:

```bash
git switch main
git pull
git switch -c consulta-por-area
```

O `-c` vem de *create*: cria o branch e já muda para ele. Sem o `-c`, o comando só muda para um branch que já existe.

Em tutoriais mais antigos você vai ver `git checkout -b`. O efeito é o mesmo. O `git switch` é mais novo e faz só isso, então é mais difícil errar.

Crie o arquivo `por-area.sql` e grave:

```sql
SELECT Area, COUNT(*) AS Quantidade
FROM Solicitacoes
GROUP BY Area;
```

```bash
git add por-area.sql
git commit -m "Adiciona contagem de solicitações por área"
```

Agora volte ao principal e olhe a pasta:

```bash
git switch main
```

O arquivo `por-area.sql` sumiu da pasta. Ele não foi perdido: está gravado no outro branch. Ao alternar, o Git deixa os arquivos como estão no branch de destino. Rode `git switch consulta-por-area`, e ele reaparece.

Para nomear branches, use palavras curtas separadas por hífen que digam a tarefa, como `corrige-filtro-data`. Alguns times usam um prefixo, como `feature/` ou `fix/`. Confirme com o mentor.

## Merge: juntar o trabalho

O **merge** traz os commits de outro branch para o branch em que você está. Portanto, vá primeiro para quem vai receber:

```bash
git switch main
git merge consulta-por-area
```

O resultado depende do que aconteceu no `main` enquanto isso.

### Fast-forward: o main ficou parado

Se ninguém gravou nada no `main`, basta avançar o ponteiro até o último commit do seu branch. A saída mostra `Fast-forward`, e o histórico fica em linha reta.

### Merge commit: os dois lados andaram

Se o `main` recebeu outros commits, o Git compara três versões: a sua, a do `main` e o último commit em comum. Depois grava um commit que une as duas linhas. A saída mostra `Merge made by the 'ort' strategy.`

Nos dois casos, veja o desenho do histórico:

```bash
git log --oneline --graph --all
```

Quando os dois lados alteram a mesma linha, o Git para e pede a sua decisão. É um conflito, e a aula 6 é inteira sobre isso.

## Publicar o branch e fazer a limpeza

Um branch criado no seu computador não existe no GitHub até você enviar. No primeiro push, diga para onde ele vai:

```bash
git switch -c melhora-readme
# edite o README.md, prepare e faça o commit
git push -u origin melhora-readme
```

O `-u` liga o seu branch ao do servidor. Nos próximos envios, basta `git push`. Publicar também serve de cópia de segurança: se o computador quebrar, o trabalho está no GitHub.

Depois do merge, o branch cumpriu o papel e pode sair:

```bash
git branch -d consulta-por-area
```

Os commits continuam no `main`, porque você apagou só o nome. Se o trabalho ainda não foi juntado, o Git avisa que o branch `is not fully merged` e recusa. Leia esse aviso antes de forçar com `-D` maiúsculo.

Neste módulo você faz o merge no próprio computador para entender o mecanismo. No time, o caminho comum é outro: publicar o branch e pedir a entrada no `main` por um pull request, assunto da próxima aula.

Para treinar vendo os ponteiros se moverem, use o [Learn Git Branching](https://learngitbranching.js.org/?locale=pt_BR), um jogo no navegador com versão em português.

## Erros comuns

- **Fazer o commit no `main` sem perceber.** Rode `git status` antes: a primeira linha diz o branch atual. Se ainda não gravou, `git switch -c nome-da-tarefa` leva as mudanças junto para o branch novo.
- **O Git recusa trocar de branch.** Há mudanças não gravadas que seriam sobrescritas. Faça um commit no branch atual e tente de novo.
- **Merge na direção errada.** O merge traz para o branch **atual**. Confira onde você está antes.
- **`has no upstream branch` no push.** É o primeiro envio desse branch. Use `git push -u origin nome-do-branch`.
- **Um branch que dura semanas.** Quanto mais tempo separado, maior a chance de conflito. Prefira tarefas pequenas e junte logo.

## O que levar daqui

- Um branch é um nome que aponta para um commit. Criar um custa quase nada.
- Uma tarefa, um branch. O `main` fica sempre em condição de uso.
- `git merge` traz o outro branch para dentro do atual, então vá antes para quem recebe.
- Fast-forward acontece quando só um lado andou. Se os dois andaram, nasce um merge commit.
- Depois do merge, apague o branch. Os commits ficam.
