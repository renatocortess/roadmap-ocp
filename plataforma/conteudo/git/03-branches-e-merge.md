---
titulo: "Branches e merge: trabalhar sem atrapalhar ninguém"
resumo: Entender um branch como um nome que aponta para um commit e prever o histórico depois de cada merge.
nivel: basico
tipo: aula
duracaoMin: 65
objetivos:
  - Explicar o que é um branch e o que o HEAD indica
  - Prever qual branch avança depois de um commit ou de um merge
  - Diferenciar um fast-forward de um merge commit, lendo o histórico
  - Interpretar o que acontece ao publicar e ao apagar um branch
videos:
  - youtubeId: "gcOhd8rvBOc"
    titulo: "GIT BRANCH E GIT MERGE - Git e GitHub #03"
    canal: "Gustavo Caetano"
    idioma: pt
    duracaoSeg: 1024
    descricao: "Trata só de branch e merge, o assunto desta aula, e apresenta o jogo Learn Git Branching. É de 2022."
  - youtubeId: "NR9jc5ODvuM"
    titulo: "Github: Criando um Branch e  fazendo um Merge"
    canal: "Michelli Brito"
    idioma: pt
    duracaoSeg: 625
    descricao: "Mostra um branch e um merge em um projeto com GitHub. É de 2018 e chama o branch principal de master. Leia main onde ela disser master."
referencias:
  - titulo: Pro Git - Branches em poucas palavras
    url: https://git-scm.com/book/pt-br/v2/Ramifica%C3%A7%C3%A3o-Branching-no-Git-Branches-em-Poucas-Palavras
    descricao: Mostra, com desenhos, que um branch é um ponteiro para um commit.
    tipo: documentacao
  - titulo: Pro Git - Ramificação e mesclagem básicas
    url: https://git-scm.com/book/pt-br/v2/Ramifica%C3%A7%C3%A3o-Branching-no-Git-Ramifica%C3%A7%C3%A3o-Branching-e-Mesclagem-Merging-B%C3%A1sicas
    descricao: Um caso completo com uma correção urgente no meio do trabalho.
    tipo: documentacao
  - titulo: Learn Git Branching - Branches e Merge
    url: https://learngitbranching.js.org/?locale=pt_BR
    descricao: Jogo visual em português, no navegador e sem cadastro. Na sequência introdutória, faça os níveis "Branches no Git" e "Merge no Git" e veja os ponteiros se moverem.
    tipo: ferramenta
  - titulo: Visualizing Git
    url: https://git-school.github.io/visualizing-git/
    descricao: Um quadro livre, em inglês e sem cadastro, que desenha o histórico a cada comando digitado. Use para conferir os desenhos desta aula. Ele usa o git checkout, mais antigo, para trocar de branch.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Bruno está no `main`, cria um branch com `git switch -c ajuste-titulo` e faz um commit. O que acontece com o `main`?"
    opcoes:
      - texto: "Avança junto, porque o novo branch nasceu dele."
        explicacao: "Os dois apontavam para o mesmo commit, mas isso não os deixa amarrados. Veja quem o HEAD está indicando."
      - texto: "Fica bloqueado até o merge."
        explicacao: "Um branch não trava o outro. Outras pessoas podem continuar gravando no `main`."
      - texto: "Continua no commit em que estava."
        correta: true
        explicacao: "O commit move apenas o branch atual, indicado pelo HEAD. O `main` só muda quando alguém faz um commit ou um merge nele."
      - texto: "Recebe uma cópia do commit, com outro código."
        explicacao: "Criar um commit não gera cópias em outros branches. Nada chega ao `main` sem alguém pedir."
  - tipo: quiz
    enunciado: "O trabalho está em `ajuste-titulo` e precisa entrar no `main`. Qual sequência faz isso?"
    opcoes:
      - texto: "`git switch main`, depois `git merge ajuste-titulo`"
        correta: true
        explicacao: "O merge traz outro branch para dentro do atual. Por isso, quem deve receber precisa ser o branch atual."
      - texto: "`git switch ajuste-titulo`, depois `git merge main`"
        explicacao: "Isso atualiza o `ajuste-titulo` com o que há no `main`. Confira qual dos dois branches muda."
      - texto: "`git switch main`, depois `git branch -d ajuste-titulo`"
        explicacao: "Esse comando apaga o nome do branch. Como o trabalho ainda não foi juntado, o Git recusa."
      - texto: "`git switch -c main`, depois `git merge ajuste-titulo`"
        explicacao: "O `-c` serve para criar um branch, e o `main` já existe. O comando falha na primeira linha."
  - tipo: quiz
    enunciado: |
      Este é o histórico antes do merge:

      ```text
      main:          A───B
                          \
      nova-consulta:       C───D
      ```

      O branch atual é o `main`, e ninguém gravou nada nele depois do `B`. O que `git merge nova-consulta` faz?
    opcoes:
      - texto: "Cria um commit novo, `E`, que une `B` e `D`."
        explicacao: "Isso acontece quando os dois lados têm commits próprios. Veja se o `main` andou depois do ponto de partida."
      - texto: "Avança o `main` até o `D`, sem criar commit."
        correta: true
        explicacao: "É um fast-forward. Só um lado andou, e basta mover o ponteiro para o fim da linha."
      - texto: "Para e pede uma decisão, porque os branches são diferentes."
        explicacao: "Ser diferente não gera conflito. Aqui, o `main` não tem nenhuma alteração que dispute com a outra."
      - texto: "Copia `C` e `D` para o `main` e apaga o `nova-consulta`."
        explicacao: "O merge não copia commits nesse caso nem apaga branches. A limpeza é um comando separado."
  - tipo: quiz
    enunciado: "Carla gravou `por-area.sql` no branch `consulta-por-area`. Ao voltar para o `main`, o arquivo não está mais na pasta. O que houve?"
    opcoes:
      - texto: "O arquivo foi apagado, porque trocar de branch limpa a pasta."
        explicacao: "A pasta muda, mas nada gravado em commit se perde ao trocar de branch."
      - texto: "O commit falhou, e o arquivo só existia como rascunho."
        explicacao: "Um arquivo que o Git não acompanha continuaria na pasta depois da troca. O sumiço indica o contrário."
      - texto: "O arquivo foi enviado ao GitHub e saiu do computador."
        explicacao: "Trocar de branch não fala com o GitHub, e enviar commits não remove arquivos."
      - texto: "A pasta passou a mostrar o conteúdo do `main`, que não tem esse arquivo."
        correta: true
        explicacao: "Ao alternar, o Git deixa os arquivos como estão no branch de destino. O `por-area.sql` reaparece quando ela voltar."
  - tipo: quiz
    enunciado: |
      Ao apagar um branch, Ana recebe:

      ```text
      error: the branch 'relatorio-mensal' is not fully merged
      ```

      O que essa mensagem quer dizer?
    opcoes:
      - texto: "Há um conflito aberto que precisa ser resolvido."
        explicacao: "Conflito aparece durante um merge. Aqui, o comando era de apagar."
      - texto: "O branch tem commits que não estão no branch atual."
        correta: true
        explicacao: "Apagar o nome deixaria esses commits sem referência. O Git recusa para Ana conferir antes se o trabalho já foi juntado."
      - texto: "O branch ainda existe no GitHub e precisa sair de lá primeiro."
        explicacao: "As duas cópias são independentes. A mensagem fala de trabalho que não foi juntado."
      - texto: "Ana não tem permissão para apagar branches."
        explicacao: "Não há controle de permissão no repositório local. O motivo está na palavra \"merged\"."
  - tipo: quiz
    enunciado: "Bruno fez três commits no branch `melhora-readme`. Carla abre o repositório no GitHub e não encontra esse branch. Qual é a causa mais provável?"
    opcoes:
      - texto: "O branch só aparece depois do merge com o `main`."
        explicacao: "Branches aparecem no GitHub sem merge. É assim que se propõe uma mudança antes de juntar."
      - texto: "O GitHub mostra só o `main` para quem não é o autor."
        explicacao: "Quem tem acesso ao repositório vê todos os branches que estão lá."
      - texto: "Bruno ainda não enviou o branch com `git push`."
        correta: true
        explicacao: "Um branch criado no computador só existe nele até o primeiro envio, feito com `git push -u origin melhora-readme`."
---

Você está no meio de uma mudança grande, com o projeto quebrado, e chega um pedido urgente de correção. Se tudo acontece no mesmo lugar, a correção sai misturada com o trabalho pela metade. Com branches, cada tarefa tem a sua linha própria, e a versão principal continua funcionando.

## Um branch é um nome que aponta para um commit

Cada commit conhece o commit anterior, e isso forma uma corrente. Um **branch** é só um nome que aponta para um commit dessa corrente:

```text
A───B───C
        ^
        main
```

Quando alguém grava um commit novo, o nome avança para ele. Por isso criar um branch é instantâneo: o Git não copia os arquivos, apenas cria mais um nome.

O **HEAD** indica em qual branch você está agora. É esse branch que avança no próximo commit. Os outros ficam parados.

O branch principal costuma se chamar `main`. Na maioria dos times, ele guarda a versão que funciona, e por isso ninguém trabalha direto nele.

## O que muda a cada comando

Acompanhe uma tarefa: Carla vai acrescentar uma consulta. O `git switch -c consulta-por-area` cria o branch e já passa para ele. O `-c` vem de *create*. Sem ele, o comando só muda para um branch que já existe.

Logo depois de criar, os dois nomes apontam para o mesmo commit:

```text
A───B───C
        ^
        main, consulta-por-area (HEAD)
```

Carla grava o arquivo `por-area.sql`. Só o branch atual anda:

```text
A───B───C───────────D
        ^           ^
        main        consulta-por-area (HEAD)
```

Se ela voltar com `git switch main`, a pasta muda junto, e o `por-area.sql` some da tela. Ele não foi perdido. O Git deixa os arquivos como estão no branch de destino, e no `main` esse arquivo não existe. Com `git switch consulta-por-area`, ele reaparece.

Em tutoriais mais antigos você vai ver `git checkout -b` no lugar de `git switch -c`. O efeito é o mesmo.

## Merge: trazer o trabalho para o branch atual

O **merge** traz os commits de outro branch para o branch em que você está. A direção importa. Para levar o trabalho ao `main`, primeiro se vai para o `main`:

```bash
git switch main                # quem vai receber
git merge consulta-por-area    # de onde vem o trabalho
```

O resultado depende do que aconteceu no `main` enquanto isso.

### Fast-forward: só um lado andou

No desenho anterior, o `main` ficou parado no `C`. Basta avançar o nome até o `D`. Nenhum commit novo é criado, e o histórico fica em linha reta:

```text
Updating 2f5564d..815f9fa
Fast-forward
 por-area.sql | 1 +
```

```text
A───B───C───D
            ^
            main, consulta-por-area
```

### Merge commit: os dois lados andaram

Agora suponha que, durante a tarefa, alguém gravou a correção `E` no `main`. As linhas se separaram a partir do `C`:

```text
main:               ┌───E
            A───B───C
consulta-por-area:  └───D
```

Não dá para só avançar o nome, porque o `D` não contém o `E`. O Git compara as duas pontas com o último commit em comum, o `C`, e grava um commit que une as duas linhas. A saída mostra `Merge made by the 'ort' strategy.`, e o `git log --oneline --graph` desenha o encontro:

```text
*   7a12d76 Merge branch 'consulta-por-area'
|\
| * 815f9fa Adiciona contagem por área
* | 5f5d61e Corrige o README
|/
* 2f5564d Cria o relatório
```

Leia de baixo para cima: um ponto de partida comum, duas linhas separadas e um commit no topo com dois anteriores. Esse formato é a marca de um merge commit.

| | Fast-forward | Merge commit |
|---|---|---|
| Quando acontece | Só um lado tem commits novos | Os dois lados têm commits novos |
| Cria um commit | Não | Sim |
| Formato do histórico | Linha reta | Duas linhas que se encontram |

Se os dois lados alteraram o mesmo trecho, o Git para e pede uma decisão. É um conflito, e a aula 6 é inteira sobre isso.

## Publicar e apagar um branch

Um branch criado no computador não existe no GitHub até ser enviado. No primeiro envio, é preciso dizer para onde ele vai:

```bash
git push -u origin consulta-por-area
```

O `-u` liga o branch local ao do servidor. Nos envios seguintes, basta `git push`. Sem essa ligação, o Git avisa que o branch atual `has no upstream branch`. Enviar cedo também serve de cópia de segurança: se o computador quebrar, o trabalho está no GitHub.

Depois do merge, o branch cumpriu o papel. O `git branch -d consulta-por-area` apaga **o nome**, e não os commits, que agora fazem parte do `main`.

Se o trabalho ainda não foi juntado, o Git recusa com `is not fully merged`. Sem o nome, ninguém mais encontraria aqueles commits com facilidade. Existe o `-D`, maiúsculo, que apaga mesmo assim. Ele só faz sentido quando se tem certeza de que o conteúdo já está em outro lugar ou não interessa mais.

No dia a dia do time, o merge no `main` costuma acontecer no GitHub, por um pull request. O mecanismo é este mesmo, com uma revisão antes. É o assunto da próxima aula.

## Confusões comuns

- **"Criar um branch copia o projeto."** Ele cria um nome. Por isso dá para ter um por tarefa, sem peso.
- **"Merge junta os dois, então a ordem não importa."** Só o branch atual muda. Trazer o `main` para o seu branch atualiza você. Trazer o seu branch para o `main` entrega o trabalho.
- **"Comecei a editar no `main` por engano, vou ter de refazer."** Enquanto a mudança não virou commit, o `git switch -c nome-da-tarefa` leva a edição junto para o branch novo. A primeira linha do `git status` mostra o branch atual e evita o engano.
- **"O Git não me deixa trocar de branch, quebrou."** Há uma edição sem commit que seria sobrescrita. Ele recusa para não perder o seu trabalho.
- **"Um branch pode durar o projeto inteiro."** Quanto mais tempo separado, mais diferente do `main` ele fica, e mais conflitos aparecem no fim. Tarefas pequenas voltam rápido.

## O que levar daqui

- Um branch é um nome que aponta para um commit. O HEAD diz qual deles avança.
- Uma tarefa, um branch. O `main` fica em condição de uso.
- `git merge` traz o outro branch para dentro do atual.
- Fast-forward acontece quando só um lado andou. Se os dois andaram, nasce um merge commit.
- Apagar um branch já juntado remove o nome. Os commits ficam.
