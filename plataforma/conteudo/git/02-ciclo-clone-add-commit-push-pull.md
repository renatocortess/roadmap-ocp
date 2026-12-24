---
titulo: "O ciclo do dia a dia: clone, add, commit, push e pull"
resumo: Acompanhar uma mudança desde a edição do arquivo até o GitHub e prever o que cada comando faz com ela.
nivel: basico
tipo: aula
duracaoMin: 70
objetivos:
  - Reconhecer em qual das áreas do Git está uma mudança, lendo o git status
  - Prever o que entra em um commit
  - Avaliar se uma mensagem de commit ajuda quem vai ler
  - Explicar o que push e pull trocam com o servidor
  - Interpretar um push recusado
videos:
  - youtubeId: "v8-4rI0cJXE"
    titulo: "🌎 Curso GIT e GITHUB - Comandos básicos (init status add commit log) - #3"
    canal: "Professor José de Assis"
    idioma: pt
    duracaoSeg: 728
    descricao: "Foca nos comandos que agem só no computador: init, status, add, commit e log. Bom para fixar as três áreas antes de pensar no GitHub. É de 2019."
  - youtubeId: "UBAX-13g8OM"
    titulo: "COMO USAR GIT E GITHUB NA PRÁTICA! - desde o primeiro commit até o pull request! 2/2"
    canal: "Rafaella Ballerini"
    idioma: pt
    duracaoSeg: 2605
    descricao: "Percorre o caminho inteiro, do primeiro commit ao pull request. Assista agora até o push e volte ao restante quando chegar às aulas de branches e pull requests. É de 2021, e o visual do GitHub mudou."
referencias:
  - titulo: Pro Git - Gravando alterações no repositório
    url: https://git-scm.com/book/pt-br/v2/Fundamentos-do-Git-Gravando-Altera%C3%A7%C3%B5es-no-Reposit%C3%B3rio
    descricao: Explica os estados de um arquivo, o git status e a área de preparação.
    tipo: documentacao
  - titulo: Pro Git - Trabalhando com repositórios remotos
    url: https://git-scm.com/book/pt-br/v2/Fundamentos-do-Git-Trabalhando-com-Reposit%C3%B3rios-Remotos
    descricao: O que é o origin e o que fetch, pull e push fazem com ele.
    tipo: documentacao
  - titulo: Pro Git - Contribuindo com um projeto
    url: https://git-scm.com/book/pt-br/v2/Git-Distribu%C3%ADdo-Contribuindo-com-um-Projeto
    descricao: Traz as recomendações para escrever boas mensagens de commit.
    tipo: documentacao
  - titulo: Learn Git Branching - Push e Pull
    url: https://learngitbranching.js.org/?locale=pt_BR
    descricao: Simulador visual em português, no navegador e sem cadastro. Na aba de repositórios remotos, faça os níveis de clonagem, fetch, pull e push para ver os commits indo de um lado para o outro.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Ana preparou `consulta.sql` com `git add` e depois editou o arquivo de novo. Se ela fizer o commit agora, o que entra nele?"
    opcoes:
      - texto: "A versão mais recente, porque o Git acompanha o arquivo depois do add."
        explicacao: "O Git não atualiza sozinho o que já foi preparado. Pense no que o add copia, e em que momento."
      - texto: "A versão que existia no momento do `git add`."
        correta: true
        explicacao: "O add prepara o conteúdo daquele instante. Para levar a segunda edição, seria preciso preparar o arquivo outra vez."
      - texto: "Nada, porque a nova edição cancela o add."
        explicacao: "O que foi preparado continua lá. O `git status` mostraria o arquivo nas duas listas."
      - texto: "As duas versões, em dois commits seguidos."
        explicacao: "Cada `git commit` grava um commit só, com o que está na área de preparação."
  - tipo: quiz
    enunciado: |
      O `git status` de Bruno mostra isto:

      ```text
      Changes to be committed:
      	new file:   consulta.sql

      Changes not staged for commit:
      	modified:   README.md

      Untracked files:
      	rascunho.txt
      ```

      Ele faz `git commit -m "Adiciona consulta"`. O que entra no commit?
    opcoes:
      - texto: "`consulta.sql` e `README.md`"
        explicacao: "O `README.md` foi alterado, mas ainda não passou por uma das etapas. Veja o título da lista em que ele está."
      - texto: "Os três arquivos"
        explicacao: "O commit não varre a pasta. Ele leva só o que foi escolhido antes."
      - texto: "Só `rascunho.txt`, que é o único arquivo novo para o Git"
        explicacao: "\"Untracked\" quer dizer que o Git viu o arquivo e ainda não o acompanha."
      - texto: "Só `consulta.sql`"
        correta: true
        explicacao: "É o único em \"Changes to be committed\", a área de preparação. Os outros dois continuam na pasta, sem entrar na versão gravada."
  - tipo: quiz
    enunciado: "Um commit corrige o relatório, que deixava de fora os pedidos do dia 1º. Qual mensagem ajuda mais quem ler o histórico daqui a seis meses?"
    opcoes:
      - texto: "`Ajustes no relatório pedidos pela área`"
        explicacao: "Conta quem pediu, mas não o que mudou. Será preciso abrir o commit para descobrir."
      - texto: "`Altera a linha 14 de relatorio.sql, trocando > por >=`"
        explicacao: "Repete o que o Git já mostra nas linhas alteradas e não conta o efeito da mudança."
      - texto: "`Inclui o primeiro dia do mês no relatório`"
        correta: true
        explicacao: "Curta e focada no efeito. Quem lê entende a mudança sem abrir o arquivo."
  - tipo: quiz
    enunciado: "Bruno recebeu `! [rejected]` no `git push`, com o aviso de que o servidor tem trabalho que ele não tem. O que explica a situação e a saída segura?"
    opcoes:
      - texto: "Um colega enviou commits antes. Trazer esses commits com `git pull` e enviar de novo."
        correta: true
        explicacao: "O servidor recusou porque aceitar apagaria commits que Bruno não conhece. Com os dois trabalhos juntos, o envio é aceito."
      - texto: "O servidor está com uma versão velha. Enviar com `git push --force` para atualizar."
        explicacao: "O `--force` troca o histórico do servidor pelo seu. Pense no que aconteceria com o commit que já está lá."
      - texto: "O commit de Bruno saiu com defeito. Apagar a pasta e clonar outra vez."
        explicacao: "Não há defeito no commit, e apagar a pasta jogaria fora o que ainda não foi enviado."
      - texto: "Bruno não tem permissão de escrita. Pedir acesso ao dono do repositório."
        explicacao: "Falta de permissão gera outra mensagem. Esta fala de trabalho que existe no servidor e não existe na máquina dele."
  - tipo: quiz
    enunciado: |
      Carla diz que terminou a correção, mas o time não a encontra no GitHub. No computador dela, o `git status` mostra:

      ```text
      On branch main
      Your branch is ahead of 'origin/main' by 1 commit.

      nothing to commit, working tree clean
      ```

      O que falta?
    opcoes:
      - texto: "Salvar o arquivo no editor."
        explicacao: "\"Working tree clean\" diz que não há nada pendente na pasta. A mudança já passou dessa etapa."
      - texto: "Fazer o `git commit`."
        explicacao: "O commit existe. É dele que a mensagem fala em \"by 1 commit\"."
      - texto: "Fazer o `git push`."
        correta: true
        explicacao: "\"Ahead by 1 commit\" significa que há um commit gravado no computador que o servidor ainda não recebeu."
      - texto: "Fazer o `git pull`."
        explicacao: "O pull traz o que está no servidor. O trabalho que falta aparecer está do outro lado."
  - tipo: quiz
    enunciado: "Ana editou `relatorio.sql`, ainda não preparou nada e quer comparar com a versão do último commit, **sem perder a edição**. Qual comando serve?"
    opcoes:
      - texto: "`git restore relatorio.sql`"
        explicacao: "Esse comando devolve o arquivo ao estado anterior e descarta a edição, sem volta."
      - texto: "`git diff`"
        correta: true
        explicacao: "Ele só mostra as linhas que saíram e as que entraram. Não altera nada."
      - texto: "`git log`"
        explicacao: "Ele lista os commits já gravados. A edição de Ana ainda não está em nenhum."
      - texto: "`git pull`"
        explicacao: "Ele busca commits no servidor. A comparação que ela quer é toda local."
---

Salvar o arquivo não grava nada no Git. Alguém decide quais mudanças formam uma versão e quando ela vai para o servidor. Quem não entende essas etapas vive com duas dúvidas: "por que o meu arquivo não entrou no commit?" e "por que o time não vê o que eu fiz?".

## As três áreas do Git, e uma quarta fora do computador

Uma mudança passa por três lugares na sua máquina antes de chegar ao GitHub:

| Área | O que tem nela | Como a mudança chega |
|---|---|---|
| Árvore de trabalho | Os arquivos da pasta, como você os vê | Você edita e salva |
| Área de preparação (staging) | O que vai entrar no próximo commit | `git add` |
| Repositório local | Os commits já gravados | `git commit` |

O quarto lugar é o **repositório remoto**, a cópia que fica no GitHub. O Git dá a ele o apelido de `origin`.

```text
 pasta ──git add──> preparação ──git commit──> repositório local ──git push──> GitHub
                                                     ^                           │
                                                     └────────── git pull ───────┘
```

A área de preparação parece uma etapa inútil no começo. Ela existe para você escolher. Se alguém mexeu em cinco arquivos por dois motivos diferentes, pode gravar dois commits, cada um com o seu assunto.

O caminho começa com o `git clone`, que copia um repositório do GitHub para o computador. Ele traz os arquivos e a história inteira, e já deixa o `origin` apontando para o endereço de onde veio.

## Ler o git status

O `git status` responde onde está cada mudança. Ele só informa, sem alterar nada. Acompanhe um arquivo novo, `consulta.sql`, passando pelas etapas.

**1. O arquivo foi criado.** O Git viu, mas ainda não o acompanha. É isso que significa "untracked":

```text
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	consulta.sql
```

**2. Depois de `git add consulta.sql`.** O arquivo está na preparação e entra no próximo commit:

```text
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	new file:   consulta.sql
```

**3. O arquivo foi editado outra vez, sem novo add.** Agora ele aparece em duas listas:

```text
Changes to be committed:
	new file:   consulta.sql

Changes not staged for commit:
	modified:   consulta.sql
```

Não é erro. O `git add` copia o conteúdo **daquele momento**. A primeira lista tem a versão preparada, e a segunda avisa que existe uma edição mais nova que ficou de fora. Um commit feito agora leva a versão antiga.

**4. Depois de preparar de novo e gravar com `git commit`:**

```text
Your branch is ahead of 'origin/main' by 1 commit.
  (use "git push" to publish your local commits)

nothing to commit, working tree clean
```

"Working tree clean" diz que a pasta está igual ao último commit. "Ahead by 1 commit" diz que o servidor ainda não tem esse commit. Depois do `git push`, a frase muda para `Your branch is up to date with 'origin/main'`.

Dois comandos ajudam a conferir o conteúdo, e não só os nomes: `git diff` mostra o que mudou e ainda não foi preparado, e `git diff --staged` mostra exatamente o que vai entrar no commit.

## Push envia, pull recebe

O `git push` envia ao GitHub os commits que só existem no seu computador. O `git pull` faz o contrário, em dois passos: baixa os commits novos (`git fetch`) e junta com os seus (`git merge`). Quem só quer saber o que chegou, sem juntar nada, usa o `git fetch` sozinho.

Agora o caso que assusta. Ana e Bruno partem do commit `B`. Ana envia o commit `C`. Bruno, sem saber, grava o `D`:

```text
GitHub:  A───B───C      C é da Ana
Bruno:   A───B───D      D é do Bruno
```

Quando Bruno tenta enviar, o servidor recusa:

```text
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to 'origin'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally.
```

A mensagem é uma proteção. Se o GitHub aceitasse o histórico de Bruno, que não tem o `C`, o trabalho de Ana sumiria. A saída é trazer o `C` com `git pull`, juntar os dois e enviar de novo. O histórico fica assim:

```text
*   M  Junta o trabalho dos dois
|\
| * C  Ana: corrige o README
* | D  Bruno: adiciona a consulta
|/
* B
* A
```

Existe também o `git push --force`, que manda o servidor aceitar o seu histórico no lugar do dele. Neste caso, ele apagaria o `C`. É por isso que a resposta a um push recusado é o pull, e não a força.

Um detalhe das versões recentes: quando os dois lados têm commits novos, o `git pull` pode parar e pedir que se escolha a forma de juntar, por merge ou por rebase. O merge cria o commit `M` do desenho. O rebase reaplica o `D` depois do `C`, em linha reta. Cada time define a sua.

## Mensagens de commit que ajudam

A mensagem é para quem vai investigar um problema daqui a seis meses, e pode ser você. Compare três versões para o mesmo commit:

| Mensagem | O que quem lê descobre |
|---|---|
| `Ajustes` | Nada. Precisa abrir o commit |
| `Muda a linha 14 de relatorio.sql` | O que o Git já mostra nas linhas alteradas |
| `Corrige filtro de data do relatório` | O efeito da mudança |

Três regras bastam:

- **Primeira linha curta**, com cerca de 50 caracteres, dizendo o que o commit faz.
- **Um assunto por commit.** Se a mensagem precisa de "e também", provavelmente são dois commits.
- **O motivo, quando não for óbvio**, depois de uma linha em branco. As linhas alteradas o Git mostra. O porquê, só o autor sabe.

Commits pequenos têm outra vantagem: se um deles causar problema, dá para desfazer só ele, sem levar junto o que estava certo.

## Confusões comuns

- **"Fiz o commit, então está no GitHub."** O commit fica no computador até o push. O sinal é o "ahead" no `git status`.
- **"`git add .` é o jeito normal de preparar."** O ponto prepara tudo o que mudou na pasta, inclusive arquivos temporários e até senhas. Preparar pelo nome obriga a pensar no que entra.
- **"`nothing to commit` quer dizer que o Git perdeu a edição."** Quase sempre o arquivo não foi salvo no editor, ou o terminal está em outra pasta.
- **"`git restore` serve para ver como era."** Ele descarta as mudanças não preparadas do arquivo, e não há como desfazer. Para comparar, existe o `git diff`. Já o `git restore --staged` é diferente: só tira o arquivo da preparação e mantém a edição.

## O que levar daqui

- A mudança vai da pasta para a preparação (`add`), daí para o repositório local (`commit`) e só então para o GitHub (`push`).
- O `add` guarda o conteúdo daquele momento. O commit leva só o que foi preparado.
- O `git status` diz onde está cada mudança. "Ahead" quer dizer commits que o servidor não tem.
- Push recusado significa que há trabalho de outra pessoa no servidor. Primeiro se recebe, depois se envia.
- A mensagem do commit conta o efeito e o motivo, que as linhas alteradas não contam.
