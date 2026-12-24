---
titulo: "Estudo de caso: duas mudanças no mesmo relatório"
resumo: Analisar uma semana de trabalho em um repositório, com uma correção urgente, uma senha exposta e um conflito, e entender cada decisão do time.
nivel: intermediario
tipo: projeto
duracaoMin: 75
objetivos:
  - Reconstruir o que aconteceu em um projeto lendo o histórico
  - Justificar a separação de tarefas em branches e pull requests
  - Prever o efeito de resolver um conflito de formas diferentes
  - Avaliar a reação do time a um segredo exposto
  - Comparar o histórico que cada forma de merge deixaria
referencias:
  - titulo: Fluxo do GitHub
    url: https://docs.github.com/pt/get-started/using-github/github-flow
    descricao: O fluxo de branch, pull request e merge que o time do caso segue.
    tipo: documentacao
  - titulo: Remover dados confidenciais de um repositório
    url: https://docs.github.com/pt/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository
    descricao: Explica por que a credencial é trocada primeiro e onde um commit continua visível depois de sair do branch.
    tipo: documentacao
  - titulo: Sobre READMEs
    url: https://docs.github.com/pt/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes
    descricao: O que um README costuma responder para quem chega ao projeto.
    tipo: documentacao
  - titulo: W3Schools - Git Quiz
    url: https://www.w3schools.com/git/git_quiz.asp
    descricao: Teste de 25 perguntas em inglês, sem cadastro, sobre os comandos do módulo. Bom para revisar depois do estudo de caso.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Bruno criou o `corrige-status` a partir do `main`, e não a partir do `mostra-area`. O que teria acontecido no segundo caso?"
    opcoes:
      - texto: "O Git recusaria, porque só o `main` pode dar origem a branches."
        explicacao: "Um branch pode nascer de qualquer commit. O problema seria outro, e só apareceria no pull request."
      - texto: "A correção sairia mais rápida, sem passar por revisão."
        explicacao: "A origem do branch não muda a regra de revisão do repositório."
      - texto: "O pull request da correção levaria junto o trabalho inacabado de Ana."
        correta: true
        explicacao: "Tudo o que o branch tem e o `main` não tem entra na comparação. A correção urgente só entraria junto com a tarefa dela, ou teria de esperar por ela."
      - texto: "Ana perderia os commits dela quando Bruno fizesse o merge."
        explicacao: "Merge junta commits, sem apagar os do outro branch. O risco era entrar coisa demais, e não de menos."
  - tipo: quiz
    enunciado: "Quando a correção de Bruno ficou pronta, o `main` continuava em `d8947a5`. Se o merge fosse feito com `git merge` no computador, qual seria o resultado?"
    opcoes:
      - texto: "Um fast-forward, sem commit novo."
        correta: true
        explicacao: "Só o branch de Bruno tinha andado. Bastaria avançar o `main` até o commit dele."
      - texto: "Um merge commit unindo o `main` e o `corrige-status`."
        explicacao: "Esse commit nasce quando os dois lados têm commits próprios. Veja se o `main` tinha algum."
      - texto: "Um conflito na linha do `WHERE`."
        explicacao: "O `main` não tinha mudado essa linha desde a criação do branch. A disputa aparece depois, com outro branch."
      - texto: "Um squash dos commits de Bruno."
        explicacao: "O squash precisa ser pedido. O `git merge` comum não resume commits."
  - tipo: quiz
    enunciado: "A senha entrou no commit de Ana depois de um `git add .`. Qual hábito teria mostrado o problema **antes** do commit?"
    opcoes:
      - texto: "Escrever uma mensagem de commit mais detalhada."
        explicacao: "A mensagem descreve o que a pessoa acha que gravou. Ela não mostra o que foi preparado."
      - texto: "Ler a saída do `git diff --staged`."
        correta: true
        explicacao: "Ele mostra, linha por linha, o que vai entrar. A senha e o script esquecido estariam na tela."
      - texto: "Fazer um `git pull` antes de preparar."
        explicacao: "O pull traz o trabalho dos outros. O problema estava no que Ana ia gravar."
      - texto: "Usar `git push` logo em seguida, para o GitHub conferir."
        explicacao: "O push vem depois do commit e já expõe a senha. Além disso, a verificação pode não reconhecer uma senha comum."
  - tipo: quiz
    enunciado: "O repositório tinha um `.gitignore` com `.env` desde o primeiro commit. Por que ele não evitou o vazamento?"
    opcoes:
      - texto: "Porque o `.gitignore` só vale para o `main`."
        explicacao: "Ele vale em qualquer branch em que o arquivo exista, e o de Ana nasceu do `main`."
      - texto: "Porque Ana deveria ter atualizado o arquivo com `git pull`."
        explicacao: "O `.gitignore` já estava no branch dela desde o começo."
      - texto: "Porque o `git add .` desliga as regras do `.gitignore`."
        explicacao: "O `git add .` respeita as regras. Pense em qual arquivo estava a senha."
      - texto: "Porque a senha estava escrita em um arquivo de código, que nenhuma regra exclui."
        correta: true
        explicacao: "O `.gitignore` decide por nome de arquivo, e não olha o conteúdo. `scripts/enviar.js` é um arquivo legítimo do projeto."
  - tipo: quiz
    enunciado: "Por que o time trocou a senha **antes** de tirar o script do branch?"
    opcoes:
      - texto: "Porque o Git não deixa apagar um arquivo que contém senha."
        explicacao: "O Git não sabe o que é uma senha e deixa apagar qualquer arquivo."
      - texto: "Porque, até a troca, qualquer cópia daquele commit ainda dava acesso ao servidor."
        correta: true
        explicacao: "Tirar o arquivo só muda a versão atual. O commit antigo continua legível, e a troca é o que o torna inútil."
      - texto: "Porque a troca da senha apaga o valor antigo do histórico."
        explicacao: "O texto antigo continua lá. O que muda é o que ele consegue abrir."
      - texto: "Porque o GitHub só aceitaria o novo commit de Ana depois que a senha antiga fosse trocada."
        explicacao: "O GitHub não confere se uma senha está ativa. A ordem tem a ver com o tempo de exposição."
  - tipo: quiz
    enunciado: "Ao resolver o conflito no `mostra-area`, suponha que Ana clicasse em **Accept Current Change**. Com os dados do caso, o que o relatório mostraria?"
    opcoes:
      - texto: "Três linhas, com a coluna Area"
        explicacao: "Esse é o resultado da versão que juntou os dois lados. Veja qual `WHERE` fica ao aceitar só o branch atual."
      - texto: "Três linhas, sem a coluna Area"
        explicacao: "A coluna está na primeira linha da consulta, que o Git já tinha resolvido. O conflito era só no `WHERE`."
      - texto: "Duas linhas, com a coluna Area"
        correta: true
        explicacao: "O branch atual tinha `Status = N'Aberta'`. \"Trocar monitor\", que está em análise, voltaria a sumir, e a correção de Bruno se perderia sem aviso."
      - texto: "Nenhuma linha"
        explicacao: "Isso acontecia com o filtro original, `Aberto`, que Ana também já tinha corrigido."
  - tipo: quiz
    enunciado: "O PR #8 entrou com **Squash and merge**. Se o time tivesse usado **Create a merge commit**, o que seria diferente no histórico do `main`?"
    opcoes:
      - texto: "O commit com a senha antiga também estaria nele."
        correta: true
        explicacao: "Essa opção leva os commits do branch um a um, inclusive o que tinha o script. O squash levou só o conteúdo final."
      - texto: "A coluna Area não apareceria no relatório."
        explicacao: "O conteúdo final é o mesmo nas três formas de merge. O que muda são os commits."
      - texto: "O commit de Bruno sairia do histórico."
        explicacao: "O commit dele já estava no `main`, e nenhuma forma de merge o remove."
      - texto: "O conflito teria de ser resolvido outra vez."
        explicacao: "Ele já estava resolvido no branch, antes do merge. A escolha do botão não reabre a disputa."
  - tipo: quiz
    enunciado: "Carla marcou **Request changes** no PR #8, e o botão de merge ficou bloqueado. O que causou o bloqueio?"
    opcoes:
      - texto: "O pedido de alterações, que trava o merge em qualquer repositório."
        explicacao: "Sozinho, o pedido só registra a opinião de quem revisou. Procure no caso o que o time configurou."
      - texto: "O GitHub, que encontrou a senha no código."
        explicacao: "No caso, quem encontrou a senha foi uma pessoa, lendo as linhas alteradas."
      - texto: "O conflito com o `main`, que só existe quando alguém pede alterações."
        explicacao: "Conflito vem do conteúdo dos branches e não depende da decisão de quem revisa."
      - texto: "A regra do `main`, que exige uma revisão aprovada."
        correta: true
        explicacao: "O time protegeu o branch. Com essa regra, o PR só entra depois da aprovação."
  - tipo: quiz
    enunciado: "Na sexta, com o PR #8 já juntado, Bruno abre `relatorio.sql` no `main` do computador dele e não vê a coluna Area. O que explica?"
    opcoes:
      - texto: "O squash descartou a coluna ao resumir os commits."
        explicacao: "O squash preserva o conteúdo final. A coluna está no `main` do GitHub."
      - texto: "O `main` local ainda não recebeu o que entrou no GitHub."
        correta: true
        explicacao: "O merge aconteceu no servidor. O repositório de Bruno só muda quando ele traz os commits com `git pull`."
      - texto: "Só Ana vê a coluna, porque a mudança é dela."
        explicacao: "Depois do merge, a mudança faz parte do projeto. Não existe versão por pessoa."
      - texto: "Bruno precisa apagar o branch `mostra-area` antes."
        explicacao: "Esse branch não interfere no que o `main` dele mostra."
---

Este é um caso já resolvido. O time de Dados mantém um relatório de solicitações para a área de Operações, e em uma semana aconteceu quase tudo o que o módulo explicou: uma correção urgente no meio de outra tarefa, uma senha no lugar errado e um conflito. Leia prestando atenção no **motivo** de cada decisão. As perguntas partem dele.

## O repositório e as regras do time

```text
relatorio-solicitacoes/
  README.md          o que é o projeto e como usar
  .gitignore         .env, *.log e extrações em saida/
  .env.example       nomes das variáveis, sem valores
  relatorio.sql      a consulta que alimenta o relatório
```

O README responde a quatro perguntas de quem chega: o que o projeto faz, quem usa, quais variáveis ele espera e com quem falar. O `.gitignore` entrou no primeiro commit, antes de qualquer outro arquivo, para que nada indevido chegasse a ser acompanhado.

As regras são três: uma tarefa por branch, todo merge no `main` passa por pull request, e o `main` tem uma **proteção** que exige uma revisão aprovada.

O `relatorio.sql` começou a semana assim:

```sql
SELECT Titulo, Status
FROM dbo.Solicitacoes
WHERE Status = N'Aberto';
```

Os dados do caso têm quatro solicitações:

| Titulo | Status | Area |
|---|---|---|
| Comprar cadeira | Aberta | Operações |
| Trocar monitor | Em análise | TI |
| Renovar licença | Aprovada | TI |
| Revisar contrato | Aberta | Financeiro |

## Segunda e terça: duas tarefas ao mesmo tempo

**O pedido planejado.** Operações quer ver a área de cada solicitação. Ana cria o branch `mostra-area`, acrescenta a coluna e, de passagem, nota que o filtro usa `Aberto`, um status que não existe. Ela troca por `Aberta`.

**O pedido urgente.** Na terça, Operações liga: o relatório está vazio. A causa é o mesmo filtro. Bruno atende, e na conversa descobre mais: os pedidos em análise também precisam aparecer. Ele cria o `corrige-status` **a partir do `main`** e muda a linha do filtro:

```diff
-WHERE Status = N'Aberto';
+WHERE Status IN (N'Aberta', N'Em análise');
```

O PR #7 tem uma linha alterada e uma descrição curta. Carla revisa em minutos, e a correção entra no mesmo dia. O histórico fica assim:

```text
* 71b6f49 Corrige o filtro de status (#7)          main
| * a46b552 Mostra a área no relatório             mostra-area
|/
* d8947a5 Adiciona o relatório de solicitações
* 37cfda3 Cria o repositório com README e .gitignore
```

O relatório passa a mostrar três linhas: "Comprar cadeira", "Trocar monitor" e "Revisar contrato".

## Quarta: a senha no lugar errado

Ana estava experimentando um script que envia o relatório por e-mail, e escreveu a senha do servidor direto no código, "só para testar". No fim do dia usou `git add .`, fez o commit `c19e7d0` e abriu o PR #8.

Carla abriu a aba **Files changed** e encontrou um arquivo que a descrição não mencionava:

```diff
+// scripts/enviar.js
+const servidor = 'correio.exemplo.com';
+const senha = 'inverno2026';
```

O `.gitignore` não ajudou, porque ele decide pelo **nome do arquivo**, e um `.js` é um arquivo comum do projeto. O GitHub também não bloqueou: a senha é uma palavra qualquer, sem o formato de um token conhecido.

O time reagiu nesta ordem:

1. Carla ligou para Ana na hora, em vez de escrever a senha em um comentário.
2. A responsável pelo servidor de e-mail **trocou a senha** e verificou os acessos daquele dia.
3. Carla marcou **Request changes**, com o motivo.
4. Ana retirou o script do branch, no commit `e52b8aa`. Ele voltou na semana seguinte, em outro PR, lendo a senha de uma variável de ambiente.

O histórico não foi reescrito. A senha antiga já não abria nada, e uma reescrita mudaria os commits de todos para esconder um texto inútil.

## Quinta: o conflito

Faltava atualizar o branch de Ana, que nasceu antes da correção de Bruno. No `mostra-area`, ela trouxe o `main` com `git merge main`, e o Git parou:

```text
SELECT Titulo, Status, Area
FROM dbo.Solicitacoes
<<<<<<< HEAD
WHERE Status = N'Aberta';
=======
WHERE Status IN (N'Aberta', N'Em análise');
>>>>>>> main
```

A primeira linha, com a coluna `Area`, está fora das marcações. Só Ana tinha mexido nela, e o Git resolveu sozinho. A disputa ficou no `WHERE`, que os dois alteraram.

Ana leu a mensagem do commit de Bruno e entendeu que o filtro dele cobria o dela e mais um caso. Aqui, o lado que chega estava inteiramente certo:

```sql
SELECT Titulo, Status, Area
FROM dbo.Solicitacoes
WHERE Status IN (N'Aberta', N'Em análise');
```

Antes de gravar, ela conferiu o resultado com os dados:

| Titulo | Status | Area |
|---|---|---|
| Comprar cadeira | Aberta | Operações |
| Trocar monitor | Em análise | TI |
| Revisar contrato | Aberta | Financeiro |

Três linhas, como no relatório de terça, agora com a área. Se faltasse alguma, a resolução teria desfeito a correção de Bruno.

Carla aprovou, e o PR entrou com **Squash and merge**. O branch tinha quatro commits: a coluna, o script, a retirada do script e a junção com o `main`. No `main`, viraram um:

```text
* 8913dd8 Mostra a área no relatório (#8)
* 71b6f49 Corrige o filtro de status (#7)
* d8947a5 Adiciona o relatório de solicitações
* 37cfda3 Cria o repositório com README e .gitignore
```

## As decisões, com a alternativa descartada

| Decisão | Alternativa | Por que foi descartada |
|---|---|---|
| Correção em branch próprio, a partir do `main` | Corrigir dentro do `mostra-area` | A urgência ficaria presa a um trabalho incompleto |
| Trocar a senha primeiro | Limpar o histórico primeiro | A senha continuaria valendo durante a limpeza |
| Script de envio em outro PR | Consertar e manter no PR #8 | São dois assuntos, e a descrição só falava de um |
| Resolver o conflito no branch da tarefa | Resolver depois, no `main` | O `main` passaria por um estado não testado |
| Squash no PR #8 | Merge commit | Os passos intermediários não ajudam quem lê, e um deles tinha a senha |

Uma ressalva sobre a última linha: o squash deixou a senha fora do histórico do `main`, mas não a apagou. O commit antigo continua acessível pela página do pull request e nos clones de quem baixou o branch. O que protegeu o time foi a troca.

## O que o time mudou depois

- Ana passou a preparar arquivos pelo nome e a ler o `git diff --staged` antes de cada commit.
- O modelo de descrição do PR ganhou a linha "arquivos que não são desta tarefa: nenhum".
- Branches com mais de dois dias passaram a receber o `main` com frequência, para que os conflitos apareçam cedo e pequenos.

## Conceitos do módulo que o caso usou

- **Commit** guarda autor, data, mensagem e linhas alteradas. Foi a mensagem de Bruno que explicou a intenção durante o conflito.
- **Preparação** decide o que entra na versão. O `git add .` tirou essa escolha das mãos de Ana.
- **Branch** isola tarefas. A correção saiu em um dia porque não dependia da outra.
- **Pull request** pôs uma segunda pessoa na frente do código. A senha foi vista por quem leu a diferença.
- **Conflito** foi uma pergunta com resposta clara, depois de entendida a intenção dos dois lados.
- **Push e pull** trocam commits com o servidor. Um merge feito no GitHub só chega ao computador de cada um com o pull.
