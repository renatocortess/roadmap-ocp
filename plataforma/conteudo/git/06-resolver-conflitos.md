---
titulo: Resolver conflitos com calma
resumo: Criar um conflito de propósito, ler as marcações do Git e decidir o que fica, sem perder o trabalho de ninguém.
nivel: intermediario
tipo: aula
duracaoMin: 80
objetivos:
  - Explicar por que um conflito acontece e quando o Git resolve sozinho
  - Ler as marcações de conflito e dizer de onde veio cada lado
  - Resolver um conflito no editor, testar e concluir o merge
  - Cancelar um merge e voltar ao estado anterior
videos:
  - youtubeId: "_LOLnJJG1-c"
    titulo: "Resolvendo conflitos em merge | Git Essencial - 09"
    canal: "Brazilian Dev"
    idioma: pt
    duracaoSeg: 874
    descricao: "Dedicado a conflitos de merge, o centro desta aula. Assista antes de criar o seu próprio conflito. É de 2021."
  - youtubeId: "JxoEqHDZvP8"
    titulo: "Como Resolver Conflitos no Git Usando o VS Code: Passo a Passo (Parte 2) - ep#11"
    canal: "Universo Tech"
    idioma: pt
    duracaoSeg: 683
    descricao: "Mostra a resolução dentro do VS Code, em 2025. Útil para reconhecer os botões que aparecem sobre o conflito."
referencias:
  - titulo: Resolver um conflito de merge pela linha de comando
    url: https://docs.github.com/pt/pull-requests/how-tos/merge-and-close-pull-requests/resolving-a-merge-conflict-using-the-command-line
    descricao: Os dois casos mais comuns, linhas concorrentes e arquivo removido.
    tipo: documentacao
  - titulo: Resolver conflitos no VS Code
    url: https://code.visualstudio.com/docs/sourcecontrol/merge-conflicts
    descricao: Botões, editor de merge de três painéis e como cancelar. Em inglês.
    tipo: documentacao
  - titulo: Manual do git merge
    url: https://git-scm.com/docs/git-merge/pt_BR
    descricao: Como os conflitos são apresentados e como concluir ou cancelar.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Ana alterou a linha 3 de `consulta.sql`, e Bruno criou o arquivo `novo.sql`, cada um no seu branch. O que acontece no merge?"
    opcoes:
      - texto: "O Git junta os dois sem perguntar nada."
        correta: true
        explicacao: "As mudanças estão em arquivos diferentes. O conflito só surge quando os dois lados mexem no mesmo trecho, ou quando um altera o arquivo que o outro apagou."
      - texto: "Dá conflito, porque os dois branches mudaram."
        explicacao: "Os dois lados terem mudado não basta. É preciso que tenham mudado o mesmo trecho."
      - texto: "O Git fica com a mudança mais recente."
        explicacao: "O Git não decide pela data. Quando não há disputa, ele mantém as duas mudanças."
  - tipo: quiz
    enunciado: "Você está no `main` e rodou `git merge limite-de-linhas`. No arquivo em conflito, o que está entre `<<<<<<< HEAD` e `=======`?"
    opcoes:
      - texto: "A versão de `limite-de-linhas`."
        explicacao: "Essa fica na parte de baixo, entre `=======` e `>>>>>>> limite-de-linhas`."
      - texto: "A versão original, de antes das duas mudanças."
        explicacao: "A versão original não aparece no formato padrão. O arquivo mostra só os dois lados em disputa."
      - texto: "A versão do branch em que você está, o `main`."
        correta: true
        explicacao: "HEAD é o branch atual. No VS Code, esse lado aparece como Current Change."
  - tipo: quiz
    enunciado: "No meio de um conflito, você percebe que precisa falar com um colega antes de decidir. Como voltar ao estado anterior ao merge?"
    opcoes:
      - texto: "`git commit -m \"depois eu vejo\"`"
        explicacao: "Isso pode gravar o arquivo com as marcações dentro, e o código para de funcionar."
      - texto: "`git merge --abort`"
        correta: true
        explicacao: "Cancela o merge e devolve os arquivos ao estado anterior. Você pode tentar de novo quando quiser."
      - texto: "Apagar as marcações e deixar um dos lados."
        explicacao: "Isso é resolver o conflito às pressas, com risco de jogar fora o trabalho do colega."
  - tipo: pratico
    enunciado: |
      Crie um segundo conflito, agora em um texto, e resolva **aproveitando os dois lados**.

      Em `equipe.md`, grave no `main` a linha `Responsável: Ana`. No branch `troca-responsavel`, mude para `Responsável: Bruno`. No `main`, mude para `Responsável: Ana (Operações)`. Faça o merge do branch no `main`.

      O resultado certo é `Responsáveis: Ana (Operações) e Bruno`. Está pronto quando o arquivo tiver essa linha, sem nenhuma marcação, e o `git status` disser que não há nada a gravar.
    solucao: |
      ```bash
      git switch main
      echo "Responsável: Ana" > equipe.md
      git add equipe.md
      git commit -m "Registra a responsável"

      git switch -c troca-responsavel
      echo "Responsável: Bruno" > equipe.md
      git commit -am "Troca o responsável para Bruno"

      git switch main
      echo "Responsável: Ana (Operações)" > equipe.md
      git commit -am "Informa a área da responsável"

      git merge troca-responsavel
      ```

      O Git avisa `CONFLICT (content): Merge conflict in equipe.md`. O arquivo fica assim:

      ```text
      <<<<<<< HEAD
      Responsável: Ana (Operações)
      =======
      Responsável: Bruno
      >>>>>>> troca-responsavel
      ```

      Apague as cinco linhas e escreva a que vale:

      ```text
      Responsáveis: Ana (Operações) e Bruno
      ```

      ```bash
      git diff --check
      git add equipe.md
      git commit
      git status
      git branch -d troca-responsavel
      ```

      O `git diff --check` avisa se sobrou alguma marcação. O `git commit` sem mensagem abre o editor com um texto pronto: salve e feche.

      Nenhum dos botões do editor daria esse resultado sozinho. "Aceitar os dois" deixaria duas linhas, uma embaixo da outra. A decisão é sua, e não da ferramenta.
---

A palavra assusta, mas um conflito é só uma pergunta. Duas pessoas mudaram o mesmo trecho, e o Git não sabe qual versão vale. Em vez de escolher por conta própria e apagar o trabalho de alguém, ele para e pergunta.

## Quando o Git pergunta

No merge, o Git compara os dois branches com o último commit que eles têm em comum. Se só um lado mudou um trecho, ele aplica a mudança. Se os dois mudaram trechos diferentes, ele aplica as duas. O conflito aparece em dois casos:

- os dois lados alteraram **as mesmas linhas**, ou linhas vizinhas;
- um lado **alterou** um arquivo que o outro **apagou**.

Ou seja, conflito não quer dizer que alguém errou.

## Criar um conflito de propósito

Treinar com um conflito seu é a melhor forma de perder o medo. No `estudos-da-stack`, crie `relatorio.sql` no `main`:

```sql
SELECT TOP 10 Titulo, Status
FROM Solicitacoes
ORDER BY Data DESC;
```

```bash
git switch main
git add relatorio.sql
git commit -m "Adiciona relatório de solicitações"
git switch -c limite-de-linhas
```

No branch novo, troque `TOP 10` por `TOP 50` e grave:

```bash
git commit -am "Aumenta o relatório para 50 linhas"
```

O `-a` prepara os arquivos que o Git já acompanha, e assim você pula o `git add`. Agora volte ao `main` e mude **a mesma linha** de outro jeito, acrescentando a coluna `Data`:

```bash
git switch main
```

```sql
SELECT TOP 10 Titulo, Status, Data
```

```bash
git commit -am "Mostra a data no relatório"
git merge limite-de-linhas
```

```text
Auto-merging relatorio.sql
CONFLICT (content): Merge conflict in relatorio.sql
Automatic merge failed; fix conflicts and then commit the result.
```

O merge está em pausa. Nada foi perdido: as duas versões estão gravadas, cada uma no seu branch.

## Ler as marcações

Comece pelo `git status`. Ele lista os arquivos em conflito como `both modified`. Abra o `relatorio.sql`:

```text
<<<<<<< HEAD
SELECT TOP 10 Titulo, Status, Data
=======
SELECT TOP 50 Titulo, Status
>>>>>>> limite-de-linhas
FROM Solicitacoes
ORDER BY Data DESC;
```

| Marcação | Significado |
|---|---|
| `<<<<<<< HEAD` | Começa a versão do branch atual, aqui o `main` |
| `=======` | Separa os dois lados |
| `>>>>>>> limite-de-linhas` | Termina a versão do branch que está chegando |

O que está fora das marcações já foi resolvido pelo Git.

## Decidir, limpar e concluir

**1. Entenda a intenção de cada lado.** Um queria mais linhas, o outro queria a data. As duas mudanças fazem sentido juntas. Se você não souber por que o outro lado mudou, veja as mensagens dos commits ou pergunte ao autor.

**2. Escreva a versão final e apague as três marcações:**

```sql
SELECT TOP 50 Titulo, Status, Data
FROM Solicitacoes
ORDER BY Data DESC;
```

**3. Teste.** Rode a consulta ou o programa. O Git confere o texto, e não se o código funciona.

**4. Avise ao Git que resolveu e conclua:**

```bash
git diff --check
git add relatorio.sql
git commit
```

O `git diff --check` acusa marcações esquecidas. O `git add` marca o conflito como resolvido. O `git commit` abre o editor com uma mensagem pronta: salve e feche. Versões recentes do Git sugerem `git merge --continue` nesse ponto, com o mesmo efeito.

**5. Veja o resultado** com `git log --oneline --graph`. As duas linhas se encontram no commit de merge.

## Resolver no VS Code

O VS Code mostra os dois lados coloridos e põe botões sobre o conflito:

- **Accept Current Change** fica com o branch atual.
- **Accept Incoming Change** fica com o que está chegando.
- **Accept Both Changes** mantém os dois, um embaixo do outro.

No nosso exemplo, nenhum deles resolve. Aceitar um lado perde a outra mudança, e aceitar os dois deixa duas linhas `SELECT`, o que é um erro de sintaxe. Os botões servem quando um lado está inteiramente certo. Nos outros casos, edite o texto.

Para conflitos maiores, **Resolve in Merge Editor** abre os dois lados e o resultado em painéis separados. Ao clicar em **Complete Merge**, o arquivo fica preparado, mas ainda falta o commit.

## Desistir sem estragar nada

Se você se perdeu, volte ao começo:

```bash
git merge --abort
```

Os arquivos voltam ao estado de antes do merge. Para que isso funcione bem, comece sempre com tudo gravado: faça um commit do que estiver pendente antes de rodar `git merge`.

## Conflito em um pull request

Quando o GitHub avisa que o branch tem conflitos com a base, traga o `main` para o seu branch, resolva no computador e envie:

```bash
git switch minha-tarefa
git fetch origin
git merge origin/main
# resolva, teste, git add e git commit
git push
```

Repare que a direção se inverteu: agora o HEAD é o seu branch, e o lado que chega é o `main`. O pull request se atualiza com o push.

Em conflitos simples, o GitHub também oferece **Resolve conflicts** na própria página. É prático, mas você não consegue testar ali.

## Erros comuns

- **Gravar o arquivo com as marcações dentro.** Rode `git diff --check` antes do `git add`.
- **Aceitar o seu lado sempre.** O merge conclui, e o trabalho do colega desaparece sem aviso.
- **Não testar depois.** Dois trechos corretos podem não funcionar juntos.
- **Deixar o branch envelhecer.** Traga o `main` com frequência. Vários conflitos pequenos são mais fáceis do que um grande.

## O que levar daqui

- Conflito é o Git pedindo uma decisão, e não um defeito.
- Acima do `=======` está o branch atual. Abaixo, o que está chegando.
- Resolver é escrever a versão certa, que muitas vezes combina os dois lados.
- Limpe as marcações, teste, `git add` e `git commit`.
- `git merge --abort` desfaz a tentativa.
