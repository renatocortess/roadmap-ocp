---
titulo: "O ciclo do dia a dia: clone, add, commit, push e pull"
resumo: Trazer um repositório para o computador, gravar mudanças em commits claros e trocá-las com o GitHub.
nivel: basico
tipo: aula
duracaoMin: 90
objetivos:
  - Clonar um repositório do GitHub
  - Dizer em qual das três áreas do Git está uma mudança, lendo o git status
  - Gravar commits pequenos, com mensagens que explicam a mudança
  - Enviar commits com push e receber os dos colegas com pull
  - Resolver um push recusado sem perder trabalho
videos:
  - youtubeId: "v8-4rI0cJXE"
    titulo: "🌎 Curso GIT e GITHUB - Comandos básicos (init status add commit log) - #3"
    canal: "Professor José de Assis"
    idioma: pt
    duracaoSeg: 728
    descricao: "Foca nos comandos que rodam só no seu computador: init, status, add, commit e log. Bom para fixar as três áreas antes de falar com o GitHub. É de 2019."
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
  - titulo: Clonar um repositório
    url: https://docs.github.com/pt/repositories/creating-and-managing-repositories/cloning-a-repository
    descricao: Passo a passo do GitHub para copiar o endereço e clonar.
    tipo: documentacao
  - titulo: Pro Git - Contribuindo com um projeto
    url: https://git-scm.com/book/pt-br/v2/Git-Distribu%C3%ADdo-Contribuindo-com-um-Projeto
    descricao: Traz as recomendações para escrever boas mensagens de commit.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Você rodou `git add consulta.sql` e depois editou o arquivo de novo. Se fizer o commit agora, o que entra nele?"
    opcoes:
      - texto: "A versão mais recente, porque o Git acompanha o arquivo depois do add."
        explicacao: "O add copia o conteúdo daquele momento. O Git não atualiza a cópia preparada sozinho."
      - texto: "A versão que existia no momento do `git add`."
        correta: true
        explicacao: "O add prepara o conteúdo daquele instante. Para levar a segunda edição, rode `git add` outra vez antes do commit."
      - texto: "Nada, porque a edição cancela o add."
        explicacao: "O que foi preparado continua lá. O `git status` mostra o arquivo nas duas listas: preparado e modificado."
  - tipo: quiz
    enunciado: "Qual é a melhor mensagem para um commit que corrige o filtro de data de um relatório?"
    opcoes:
      - texto: "`Ajustes`"
        explicacao: "Não diz o que foi ajustado. Daqui a um mês, será preciso abrir o commit para descobrir."
      - texto: "`Altera a linha 14 de relatorio.sql, trocando o sinal de maior por maior ou igual`"
        explicacao: "Repete o que o Git já mostra nas diferenças e não conta o efeito da mudança."
      - texto: "`Inclui o primeiro dia do mês no relatório`"
        correta: true
        explicacao: "Curta, no presente e focada no efeito. Quem lê o histórico entende a mudança sem abrir o arquivo."
  - tipo: quiz
    enunciado: "O `git push` voltou com `! [rejected]` e a dica de que o servidor tem trabalho que você não tem. O que fazer?"
    opcoes:
      - texto: "Rodar `git pull`, conferir o resultado e repetir o `git push`."
        correta: true
        explicacao: "Alguém enviou commits antes de você. O pull traz esses commits e junta com os seus. Depois disso, o push é aceito."
      - texto: "Rodar `git push --force` para o servidor aceitar."
        explicacao: "Isso substitui o histórico do servidor pelo seu e pode apagar o trabalho do colega."
      - texto: "Apagar a pasta e clonar o repositório de novo."
        explicacao: "Você perderia os commits que ainda não foram enviados."
  - tipo: pratico
    enunciado: |
      No repositório `estudos-da-stack`, grave **dois commits separados**:

      1. um arquivo `anotacoes/git.md` com três comandos que você aprendeu;
      2. uma linha nova no `README.md` dizendo sobre o que é o repositório.

      Edite os dois arquivos antes de fazer o primeiro commit. Está pronto quando o `git log --oneline` mostrar os dois commits, cada um com um só arquivo, e a página do repositório no GitHub mostrar as mudanças.
    solucao: |
      Com os dois arquivos já editados:

      ```bash
      git status
      git add anotacoes/git.md
      git commit -m "Adiciona anotações sobre comandos do Git"
      git add README.md
      git commit -m "Descreve o objetivo do repositório"
      git log --oneline --stat -2
      git push
      ```

      A área de preparação é o que permite isso: os dois arquivos estavam modificados, mas cada commit levou só o que você preparou. Um `git add .` no começo teria colocado tudo no mesmo commit.

      O `--stat` lista os arquivos de cada commit. Confira se aparece um arquivo em cada um.

      Se os dois foram para o mesmo commit, não há problema para o exercício: faça outra mudança em cada arquivo e tente de novo.
---

Salvar o arquivo não grava nada no Git. É você quem decide quais mudanças formam uma versão e quando ela vai para o servidor. Essa decisão acontece em um ciclo curto, que você vai repetir várias vezes por dia: editar, preparar, gravar e enviar.

## As três áreas do Git

Uma mudança passa por três lugares no seu computador antes de chegar ao GitHub:

| Área | O que tem nela | Como a mudança chega |
|---|---|---|
| Árvore de trabalho | Os arquivos da pasta, como você os vê | Você edita e salva |
| Área de preparação (staging) | O que vai entrar no próximo commit | `git add` |
| Repositório local | Os commits já gravados | `git commit` |

O quarto lugar é o **repositório remoto**, a cópia no GitHub. O Git dá a ele o apelido de `origin`. O `git push` envia seus commits para lá, e o `git pull` traz os dos colegas.

A área de preparação costuma parecer uma etapa inútil. Ela existe para você escolher: se mexeu em cinco arquivos por dois motivos diferentes, pode gravar dois commits, cada um com o seu assunto.

## Criar o repositório e clonar

No GitHub, clique em **+ > New repository**. Use o nome `estudos-da-stack`, escolha **Private**, ligue a opção **Add README** e confirme em **Create repository**.

Na página do repositório, clique em **Code** e copie o endereço. Use a aba HTTPS ou SSH, conforme o caminho da aula anterior. No terminal:

```bash
cd ~/Documents
git clone https://github.com/SEU-USUARIO/estudos-da-stack.git
cd estudos-da-stack
```

O `clone` baixa os arquivos e a história inteira, e já deixa o `origin` configurado. Como o repositório é privado, o Git precisa saber quem você é: se estiver usando HTTPS, a janela de login se abre aqui.

## Um ciclo completo, passo a passo

Crie um arquivo `consulta.sql` com o conteúdo:

```sql
SELECT Titulo, Status
FROM Solicitacoes;
```

**1. Veja a situação.** O `git status` é o comando que você mais vai usar. Ele não altera nada.

```bash
git status
```

```text
On branch main
Your branch is up to date with 'origin/main'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	consulta.sql

nothing added to commit but untracked files present (use "git add" to track)
```

"Untracked" quer dizer que o Git viu o arquivo, mas ainda não o acompanha. Note que a mensagem sugere o próximo comando.

**2. Prepare a mudança.**

```bash
git add consulta.sql
git status
```

O arquivo passa para a lista `Changes to be committed`. Se preparou por engano, `git restore --staged consulta.sql` tira da lista sem mexer no conteúdo.

**3. Confira e grave.** O `git diff --staged` mostra exatamente o que vai entrar.

```bash
git diff --staged
git commit -m "Adiciona consulta de solicitações por status"
```

O commit está gravado, mas só no seu computador. O `git status` agora avisa:

```text
Your branch is ahead of 'origin/main' by 1 commit.
  (use "git push" to publish your local commits)
```

**4. Envie.**

```bash
git push
```

Atualize a página do repositório no GitHub. O arquivo está lá, com a sua mensagem ao lado.

## Receber o trabalho dos outros

Antes de começar o dia, e antes de enviar, traga o que mudou:

```bash
git pull
```

O `pull` faz duas coisas: baixa os commits novos (`git fetch`) e junta com os seus (`git merge`). Quando você só quer olhar o que chegou, sem juntar, use `git fetch` sozinho.

Para simular um colega, edite o `README.md` pelo site do GitHub, no ícone de lápis, e confirme o commit por lá. Depois rode `git pull` no computador e abra o arquivo: a edição chegou.

Se você e um colega enviarem ao mesmo tempo, quem chega depois recebe `! [rejected]`. O Git está protegendo o trabalho que já está no servidor. Rode `git pull` e depois `git push`.

## Mensagens de commit que ajudam

A mensagem é para quem vai investigar um problema daqui a seis meses, e pode ser você. Três regras bastam:

- **Primeira linha curta**, com cerca de 50 caracteres, dizendo o que o commit faz: `Corrige filtro de data do relatório`.
- **Um assunto por commit.** Se você precisa de "e também" na mensagem, provavelmente são dois commits.
- **O motivo, quando não for óbvio**, depois de uma linha em branco. As linhas alteradas o Git já mostra. O porquê, só você sabe.

Para escrever uma mensagem com mais de uma linha, rode `git commit` sem `-m`. O editor se abre. Escreva, salve e feche. Alguns times seguem um padrão próprio, então confirme com o mentor.

## Erros comuns

- **`git add .` sem olhar.** Leva junto arquivos temporários e até senhas. Rode `git status` antes e prepare pelo nome quando tiver dúvida.
- **Achar que o commit já está no GitHub.** Sem `git push`, ele existe só na sua máquina.
- **`nothing to commit, working tree clean` depois de editar.** O arquivo não foi salvo no editor, ou você está em outra pasta.
- **`not a git repository`.** O terminal está fora do repositório. Entre na pasta com `cd`.
- **Usar `git restore arquivo` para "ver como era".** Esse comando descarta as mudanças não gravadas do arquivo, e não há como desfazer. Para comparar, use `git diff`.

## O que levar daqui

- A mudança vai da árvore de trabalho para a preparação (`add`), daí para o repositório local (`commit`) e só então para o GitHub (`push`).
- `git status` diz onde você está e sugere o próximo passo. Na dúvida, comece por ele.
- O `add` guarda o conteúdo daquele momento. Editou de novo, prepare de novo.
- Commits pequenos, com um assunto cada, são mais fáceis de revisar e de desfazer.
- Push recusado se resolve com `git pull`, e não com `--force`.
