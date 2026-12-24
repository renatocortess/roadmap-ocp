---
titulo: Resolver conflitos com calma
resumo: Entender por que um conflito acontece, ler as marcações do Git e decidir o que fica, sem perder o trabalho de ninguém.
nivel: intermediario
tipo: aula
duracaoMin: 65
objetivos:
  - Prever se um merge vai gerar conflito
  - Ler as marcações de conflito e dizer de onde veio cada lado
  - Escolher a versão final que respeita a intenção dos dois lados
  - Explicar o que o Git confere e o que ele não confere em um merge
  - Reconhecer quando vale cancelar o merge
videos:
  - youtubeId: "_LOLnJJG1-c"
    titulo: "Resolvendo conflitos em merge | Git Essencial - 09"
    canal: "Brazilian Dev"
    idioma: pt
    duracaoSeg: 874
    descricao: "Dedicado a conflitos de merge, o centro desta aula. Mostra um conflito do começo ao fim. É de 2021."
  - youtubeId: "JxoEqHDZvP8"
    titulo: "Como Resolver Conflitos no Git Usando o VS Code: Passo a Passo (Parte 2) - ep#11"
    canal: "Universo Tech"
    idioma: pt
    duracaoSeg: 683
    descricao: "Mostra a resolução dentro do VS Code, em 2025. Útil para reconhecer os botões que aparecem sobre o conflito, citados no texto."
referencias:
  - titulo: Resolver um conflito de merge pela linha de comando
    url: https://docs.github.com/pt/pull-requests/how-tos/merge-and-close-pull-requests/resolving-a-merge-conflict-using-the-command-line
    descricao: Os dois casos mais comuns, linhas concorrentes e arquivo removido.
    tipo: documentacao
  - titulo: Resolver conflitos no VS Code
    url: https://code.visualstudio.com/docs/sourcecontrol/merge-conflicts
    descricao: Os botões, o editor de merge de três painéis e como cancelar. Em inglês.
    tipo: documentacao
  - titulo: Manual do git merge
    url: https://git-scm.com/docs/git-merge/pt_BR
    descricao: Como os conflitos são apresentados e como concluir ou cancelar.
    tipo: documentacao
  - titulo: Microsoft Learn - Conflitos de mesclagem no GitHub
    url: https://learn.microsoft.com/pt-br/training/modules/resolve-merge-conflicts-github/
    descricao: Módulo curto em português, com uma avaliação no fim. Leia "O que são conflitos de mesclagem?" e faça a avaliação. O exercício do meio é opcional e exige uma conta no GitHub.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Ana alterou a linha 3 de `consulta.sql`, e Bruno criou o arquivo `novo.sql`, cada um no seu branch. O que acontece no merge?"
    opcoes:
      - texto: "O Git junta os dois sem perguntar nada."
        correta: true
        explicacao: "As mudanças estão em arquivos diferentes. O conflito só surge quando os dois lados mexem no mesmo trecho, ou quando um altera o arquivo que o outro apagou."
      - texto: "Dá conflito, porque os dois branches mudaram."
        explicacao: "Os dois lados terem mudado não basta. Falta olhar onde cada um mexeu."
      - texto: "O Git fica com a mudança mais recente e descarta a outra."
        explicacao: "O Git não decide pela data, e descartar trabalho em silêncio é o que ele evita."
      - texto: "Dá conflito só se os commits tiverem sido feitos no mesmo dia."
        explicacao: "A data dos commits não entra na conta. O que importa é o conteúdo alterado."
  - tipo: quiz
    enunciado: "O branch atual é o `main`, e alguém rodou `git merge limite-de-linhas`. No arquivo em conflito, o que está entre `<<<<<<< HEAD` e `=======`?"
    opcoes:
      - texto: "A versão de `limite-de-linhas`"
        explicacao: "Essa fica na outra metade. Veja o nome escrito em cada marcação."
      - texto: "A versão original, de antes das duas mudanças"
        explicacao: "A versão original não aparece no formato padrão. O arquivo mostra só os lados em disputa."
      - texto: "A versão do branch atual, o `main`"
        correta: true
        explicacao: "HEAD indica o branch em que se está. No VS Code, esse lado aparece como Current Change."
      - texto: "A versão que o Git sugere como certa"
        explicacao: "O Git não sugere vencedor. Se soubesse qual é a certa, não teria parado."
  - tipo: quiz
    enunciado: "No meio de um conflito, Carla percebe que precisa falar com o autor da outra mudança antes de decidir. Qual comando devolve os arquivos ao estado anterior ao merge?"
    opcoes:
      - texto: "`git commit -am \"depois eu vejo\"`"
        explicacao: "Isso gravaria o arquivo com as marcações dentro, e o código pararia de funcionar."
      - texto: "`git merge --abort`"
        correta: true
        explicacao: "Cancela o merge em andamento. Os dois branches continuam intactos, e dá para tentar de novo depois da conversa."
      - texto: "`git branch -d limite-de-linhas`"
        explicacao: "Isso trata do nome do outro branch, e não do merge que está em pausa."
      - texto: "`git add .`"
        explicacao: "Isso diria ao Git que o conflito está resolvido, o oposto do que Carla quer."
  - tipo: quiz
    enunciado: |
      Ana queria incluir a data. Bruno queria aumentar o limite. O merge parou aqui:

      ```text
      <<<<<<< HEAD
      SELECT TOP 10 Titulo, Status, Data
      =======
      SELECT TOP 50 Titulo, Status
      >>>>>>> limite-de-linhas
      FROM Solicitacoes;
      ```

      Qual resultado respeita as duas intenções?
    opcoes:
      - texto: "`SELECT TOP 10 Titulo, Status, Data FROM Solicitacoes;`"
        explicacao: "Mantém a coluna nova, mas uma das duas mudanças se perdeu. Confira o que Bruno queria."
      - texto: "`SELECT TOP 50 Titulo, Status FROM Solicitacoes;`"
        explicacao: "Mantém o limite novo, mas uma das duas mudanças se perdeu. Confira o que Ana queria."
      - texto: "`SELECT TOP 60 Titulo, Status, Data FROM Solicitacoes;`"
        explicacao: "Ninguém pediu 60. Um lado tinha o valor antigo, e o outro, o novo. Não é uma soma."
      - texto: "`SELECT TOP 50 Titulo, Status, Data FROM Solicitacoes;`"
        correta: true
        explicacao: "Traz o limite de Bruno e a coluna de Ana. Nenhum dos lados, sozinho, tinha essa linha."
  - tipo: quiz
    enunciado: "Em um branch, Ana renomeou a função `calcular` para `calcularTotal`. Em outro, Bruno criou um arquivo que chama `calcular`. O merge terminou sem conflito, e o programa quebrou. Por quê?"
    opcoes:
      - texto: "O Git resolveu o conflito sozinho e escolheu o lado errado."
        explicacao: "Não houve disputa de linhas, então nada foi escolhido. As duas mudanças entraram inteiras."
      - texto: "O Git compara texto, e não verifica se as partes funcionam juntas."
        correta: true
        explicacao: "Cada mudança estava em um arquivo diferente, e as duas eram válidas sozinhas. Só um teste mostra que o conjunto falha."
      - texto: "Faltou apagar as marcações `<<<<<<<` do arquivo de Bruno."
        explicacao: "Marcações só aparecem quando há conflito, e este merge não teve nenhum."
      - texto: "O merge foi feito na direção errada."
        explicacao: "Nas duas direções o conteúdo final seria o mesmo, com a função renomeada e a chamada antiga."
  - tipo: quiz
    enunciado: "Bruno está no branch `minha-tarefa` e traz as novidades com `git merge origin/main`. Surge um conflito. O que está **abaixo** do `=======`?"
    opcoes:
      - texto: "O que veio do `main`"
        correta: true
        explicacao: "Abaixo fica o lado que está chegando. Como o branch atual é `minha-tarefa`, quem chega é o `main`."
      - texto: "O trabalho de Bruno"
        explicacao: "O trabalho dele está no branch atual. Lembre de que lado fica o HEAD."
      - texto: "O último commit em comum entre os dois"
        explicacao: "O ponto comum serve para a comparação, mas não aparece no formato padrão das marcações."
      - texto: "A mudança mais nova das duas"
        explicacao: "A posição não depende da data. Ela depende de qual é o branch atual."
---

A palavra assusta, mas um conflito é só uma pergunta. Duas pessoas mudaram o mesmo trecho, e o Git não sabe qual versão vale. Em vez de escolher por conta própria e apagar o trabalho de alguém, ele para e pergunta.

## Quando o Git pergunta e quando resolve sozinho

No merge, o Git compara os dois branches com o último commit que eles têm em comum. Para cada trecho, ele olha quem mexeu:

| Ana (branch atual) | Bruno (branch que chega) | Resultado |
|---|---|---|
| Não mexeu | Alterou a linha 3 | Fica a mudança de Bruno |
| Alterou a linha 3 | Criou outro arquivo | Ficam as duas |
| Alterou a linha 3 | Fez a mesma alteração, igual | Fica uma só, sem pergunta |
| Alterou a linha 3 | Alterou a linha 3 de outro jeito | **Conflito** |
| Alterou o arquivo | Apagou o arquivo | **Conflito** |

Linhas vizinhas contam como o mesmo trecho. Se Ana muda a linha 3 e Bruno a linha 4, o Git também pergunta.

Conflito, portanto, não quer dizer que alguém errou. Quer dizer que há uma decisão a tomar, e que ela precisa de uma pessoa.

## Um conflito passo a passo

O `main` tinha este `relatorio.sql`:

```sql
SELECT TOP 10 Titulo, Status
FROM Solicitacoes
ORDER BY Data DESC;
```

Bruno, no branch `limite-de-linhas`, trocou `TOP 10` por `TOP 50`, porque o relatório cortava pedidos. Enquanto isso, no `main`, Ana acrescentou a coluna `Data`. Os dois mexeram na primeira linha. Ao trazer o branch de Bruno para o `main`, o Git responde:

```text
Auto-merging relatorio.sql
CONFLICT (content): Merge conflict in relatorio.sql
Automatic merge failed; fix conflicts and then commit the result.
```

O merge está em pausa. Nada foi perdido: as duas versões estão gravadas, cada uma no seu branch. O `git status` lista o arquivo como `both modified`, ou seja, alterado pelos dois.

## Ler as marcações

Por dentro, o arquivo ficou assim:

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

O que está fora das marcações já foi resolvido. As duas últimas linhas são iguais nos dois lados, e por isso não há o que perguntar.

As posições seguem uma regra fixa: **acima, onde você está; abaixo, o que chega**. Não é o mais velho e o mais novo, nem o seu e o do colega.

## Decidir é entender a intenção, e não escolher um lado

A pergunta útil não é "qual dos dois está certo?", e sim "o que cada um queria?". Ana queria mostrar a data. Bruno queria mais linhas. Uma mudança não exclui a outra, então a versão final reúne as duas:

```sql
SELECT TOP 50 Titulo, Status, Data
FROM Solicitacoes
ORDER BY Data DESC;
```

Repare que essa primeira linha não existia em nenhum dos lados. É por isso que os botões do editor não bastam. O VS Code oferece três, e este é o efeito de cada um aqui:

| Botão | O que ficaria | Problema |
|---|---|---|
| Accept Current Change | `TOP 10` com `Data` | Perde a mudança de Bruno |
| Accept Incoming Change | `TOP 50` sem `Data` | Perde a mudança de Ana |
| Accept Both Changes | As duas linhas `SELECT`, uma embaixo da outra | Erro de sintaxe |

Os botões servem quando um lado está inteiramente certo. Nos outros casos, a versão final é escrita.

Quando a intenção do outro lado não está clara, a mensagem do commit costuma explicar. Se não explicar, a melhor ferramenta é perguntar ao autor.

## Concluir: o que cada etapa garante

1. **As marcações saem do arquivo.** O Git não as remove. Se ficarem, viram parte do código. O `git diff --check` acusa as esquecidas, com a mensagem `leftover conflict marker`.
2. **O resultado é testado.** O Git junta texto. Ele não sabe se a consulta roda nem se o programa funciona.
3. **`git add` marca o arquivo como resolvido.** É um aviso seu ao Git. Ele aceita a sua palavra, sem conferir o conteúdo.
4. **`git commit` conclui o merge.** Nasce o merge commit, onde as duas linhas do histórico se encontram.

A segunda etapa é a mais esquecida, e vale até quando **não há** conflito. Imagine que Ana renomeou a coluna `Area` para `Setor` em um arquivo, e Bruno criou outro arquivo que ainda usa `Area`. O merge termina sem perguntas, porque são arquivos diferentes, e o relatório de Bruno quebra. Merge sem conflito quer dizer que os textos se encaixaram. Não quer dizer que está certo.

## Cancelar é uma opção honesta

Às vezes, no meio da resolução, falta informação ou a pessoa se perde entre os lados. O `git merge --abort` cancela o merge e devolve os arquivos ao estado de antes. Os dois branches continuam como estavam, e é possível recomeçar depois.

Para isso funcionar bem, o merge precisa ter começado sem nada pendente. Edições sem commit, feitas antes, podem não ser recuperadas.

Cancelar é melhor do que concluir às pressas aceitando um lado qualquer. Nesse caso o merge termina, e o trabalho de alguém desaparece sem aviso.

## Conflito em um pull request

Quando o GitHub avisa que o branch tem conflitos com a base, o caminho comum é trazer o `main` para o branch da tarefa, resolver ali e enviar:

```bash
git switch minha-tarefa
git fetch origin          # baixa as novidades, sem juntar
git merge origin/main     # traz o main para a tarefa
# resolver, testar, git add e git commit
git push                  # o pull request se atualiza
```

A direção se inverteu em relação ao primeiro exemplo. Agora o HEAD é `minha-tarefa`, e quem chega é o `main`. Então o seu trabalho está acima do `=======`, e o do time, abaixo. Quem decora "o de cima é o do main" escolhe o lado errado aqui.

A vantagem de resolver no branch da tarefa é que o `main` não passa por nenhum estado quebrado. Conflitos simples também podem ser resolvidos na página do GitHub, mas ali não dá para testar.

## Confusões comuns

- **"Conflito é erro de alguém."** É o Git se recusando a adivinhar. Em um time ativo, é rotina.
- **"Na dúvida, fico com o meu."** O merge conclui, e o trabalho do colega some sem aviso. Ele só vai notar dias depois.
- **"Rodei `git add`, então o Git aprovou a solução."** Ele só registrou que você a considera pronta.
- **"Melhor deixar para juntar tudo no fim."** Quanto mais o branch envelhece, mais trechos disputados se acumulam. Vários conflitos pequenos são mais fáceis do que um grande.

## O que levar daqui

- Há conflito quando os dois lados mudam o mesmo trecho de formas diferentes, ou quando um altera o que o outro apagou.
- Acima do `=======` está o branch atual. Abaixo, o que está chegando.
- Resolver é escrever a versão que respeita as duas intenções, e ela pode não existir em nenhum dos lados.
- O Git confere texto. Se o resultado funciona, só um teste diz.
- `git merge --abort` desfaz a tentativa quando falta informação para decidir.
