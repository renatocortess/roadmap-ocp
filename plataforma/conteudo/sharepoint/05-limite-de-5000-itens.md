---
titulo: O limite de 5.000 itens
resumo: Entender o que o limite de exibição de lista bloqueia, como índices e filtros evitam o erro e por que vale pensar nisso antes de a lista crescer.
nivel: intermediario
tipo: aula
duracaoMin: 60
objetivos:
  - Diferenciar o limite de exibição da capacidade total de uma lista
  - Explicar o que um índice faz e quando ele não ajuda
  - Prever se uma exibição vai funcionar em uma lista grande
  - Escolher índices e filtros adequados antes de a lista crescer
videos:
  - youtubeId: "FtBSTYHTYCE"
    titulo: "PowerApps e SharePoint - Lista com 5k itens apresentando erro"
    canal: "Saulo Oliveira"
    idioma: pt
    duracaoSeg: 379
    descricao: "Mostra o erro que aparece em um aplicativo quando a lista passa de 5 mil itens. É de 2025 e ajuda a reconhecer o problema fora do SharePoint."
  - youtubeId: "_WtIYtE-8u4"
    titulo: "SharePoint List View Threshold: How to Overcome the 5000 Limit"
    canal: "SPGuides"
    idioma: en
    duracaoSeg: 762
    descricao: "Em inglês. Explica o limite e como lidar com ele no SharePoint Online. A parte sobre aumentar o limite vale só para servidores próprios, e não para o Microsoft 365."
referencias:
  - titulo: Limite de exibição para listas e bibliotecas grandes
    url: https://support.microsoft.com/pt-br/sharepoint/lists/data-and-lists/list-view-threshold-for-large-lists-and-libraries
    descricao: O que é o limite, por que ele existe e os números oficiais.
    tipo: documentacao
  - titulo: Adicionar um índice a uma coluna de lista ou biblioteca
    url: https://support.microsoft.com/pt-br/sharepoint/data-and-lists/add-an-index-to-a-list-or-library-column
    descricao: Os tipos de coluna que aceitam índice e o aviso sobre colunas de pesquisa.
    tipo: documentacao
  - titulo: Usar filtragem para modificar uma exibição
    url: https://support.microsoft.com/pt-br/sharepoint/data-and-lists/use-filtering-to-modify-a-sharepoint-view
    descricao: Como a ordem dos filtros e os operadores E e OU afetam listas grandes.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Uma lista chegou a 5.001 itens. O que acontece?"
    opcoes:
      - texto: "Ela para de aceitar itens novos."
        explicacao: "O limite não é de armazenamento. Compare os dois números da primeira tabela da aula."
      - texto: "Os itens mais antigos vão para a lixeira."
        explicacao: "Nada é apagado. Os dados continuam lá, mesmo quando uma exibição dá erro."
      - texto: "Consultas que precisem percorrer mais de 5.000 itens podem ser bloqueadas."
        correta: true
        explicacao: "O limite vale para cada operação. Exibições com um bom filtro em coluna indexada continuam funcionando."
      - texto: "A lista fica só para leitura até que um administrador aumente o limite de itens."
        explicacao: "A lista continua aceitando alterações, e no Microsoft 365 esse limite não pode ser aumentado."
  - tipo: quiz
    enunciado: "A lista tem 40.000 itens. Só Status tem índice, e 600 itens estão com `Aberta`. Qual filtro tem mais chance de ser bloqueado?"
    opcoes:
      - texto: "Status é igual a `Aberta` **OU** Observação é igual a `urgente`"
        correta: true
        explicacao: "Com OU, o banco precisa percorrer a lista inteira para achar os urgentes, já que Observação não tem índice."
      - texto: "Status é igual a `Aberta` **E** Observação é igual a `urgente`"
        explicacao: "O índice reduz a busca a 600 itens, e a segunda condição é avaliada só sobre eles."
      - texto: "Status é igual a `Aberta`"
        explicacao: "O índice leva direto aos 600 itens, bem abaixo do limite."
  - tipo: quiz
    enunciado: "Área é uma coluna de pesquisa. O time cria um índice nela e passa a filtrar só por Área, para fugir do limite. Funciona?"
    opcoes:
      - texto: "Sim, porque qualquer coluna com índice resolve."
        explicacao: "Ter índice é necessário, mas o tipo da coluna também conta."
      - texto: "Não, porque o índice em coluna de pesquisa não evita o limite."
        correta: true
        explicacao: "A documentação avisa isso. O primeiro filtro precisa ser outro, como Data ou Status, com Área ligada por E."
      - texto: "Não, porque colunas de pesquisa não aceitam índice."
        explicacao: "Elas aceitam, e o desempenho pode melhorar. O problema é outro."
      - texto: "Sim, desde que a lista \"Áreas\" tenha menos de 5.000 itens."
        explicacao: "O tamanho da lista de origem não muda a consulta feita em \"Solicitações\"."
  - tipo: quiz
    enunciado: |
      "Solicitações" tem 18.000 itens, e Status e Data têm índice:

      | Status | Itens |
      |---|---|
      | Aprovada | 14.000 |
      | Recusada | 3.200 |
      | Aberta | 500 |
      | Em análise | 300 |

      Entram cerca de 400 itens por mês. Qual exibição **não** deve funcionar?
    opcoes:
      - texto: "Status é igual a `Recusada`"
        explicacao: "A coluna tem índice, e 3.200 itens ficam abaixo do limite."
      - texto: "Data é maior ou igual a `[Hoje]-90`"
        explicacao: "Noventa dias trazem cerca de 1.200 itens, por uma coluna indexada."
      - texto: "Data é maior ou igual a `[Hoje]-90` **E** Status é igual a `Aprovada`"
        explicacao: "A data já reduz a busca a cerca de 1.200 itens. O Status é avaliado só sobre eles."
      - texto: "Status é igual a `Aprovada`"
        correta: true
        explicacao: "Há índice, mas ele leva a 14.000 itens. Ter índice não basta: o primeiro corte precisa ficar abaixo de 5.000."
  - tipo: quiz
    enunciado: "Uma exibição filtrada por uma coluna indexada trazia 5.600 itens e dava erro. O time excluiu 1.000 deles, e o erro continuou. Qual é a causa mais provável?"
    opcoes:
      - texto: "O índice deixou de valer e precisa ser recriado depois de cada exclusão."
        explicacao: "O índice é atualizado a cada mudança, sem ninguém pedir."
      - texto: "Os itens excluídos ainda estão na lixeira e contam no cálculo."
        correta: true
        explicacao: "Eles só saem do banco quando saem da lixeira. Até lá, o filtro continua encontrando 5.600."
      - texto: "O limite caiu, porque a lista já o ultrapassou uma vez."
        explicacao: "O valor é o mesmo. Não existe punição por ter passado dele."
      - texto: "A exclusão só vale para quem apagou os itens."
        explicacao: "A exclusão vale para todos. Pense em para onde os itens foram."
  - tipo: quiz
    enunciado: "Uma lista nova vai receber 400 itens por mês, e o time vai trabalhar com os pedidos recentes. Qual preparação evita o problema?"
    opcoes:
      - texto: "Índice em Data e uma exibição padrão que mostre só os últimos meses."
        correta: true
        explicacao: "O filtro por período traz uma quantidade parecida o ano todo, mesmo quando a lista passar de 5.000, o que aconteceria em pouco mais de um ano."
      - texto: "Índice em todas as colunas, sem mexer nas exibições."
        explicacao: "Um índice só ajuda quando a exibição filtra por ele. Além disso, cada um pesa na gravação."
      - texto: "Uma exibição padrão com todos os itens, dividida em páginas de 30 para não pesar."
        explicacao: "A página limita o que aparece. A exibição continua pedindo a lista inteira, sem um filtro que a reduza."
      - texto: "Pedir ao administrador um limite maior antes de começar."
        explicacao: "No Microsoft 365 esse valor não muda, nem para o administrador."
---

A lista funcionou por dois anos. Em uma segunda-feira, a tela mostra que o número de itens excede o limite de exibição de lista, que é de 5.000 itens. Nenhum dado foi perdido. O que falhou foi a forma de perguntar, e isso dá para prever.

## O que o limite bloqueia

O **limite de exibição de lista** (list view threshold) é o número máximo de itens que uma operação pode percorrer no banco de dados de uma só vez. São 5.000, por padrão.

Dois números costumam ser confundidos:

| Limite | Valor |
|---|---|
| Itens que uma lista pode guardar | 30 milhões |
| Itens que uma consulta pode percorrer | 5.000 |

Portanto, uma lista com 100.000 itens é possível. O que não dá é pedir uma visão que obrigue o banco a olhar todos eles.

Repare na palavra **percorrer**. O que conta não é só o que aparece na tela, e sim quantos itens o banco precisa examinar para chegar à resposta. Uma busca que devolve um único item pode ser bloqueada, se for preciso ler a lista inteira para encontrá-lo.

O motivo é proteger quem usa o mesmo banco. O SharePoint guarda as listas no SQL Server. Acima de uns 5.000 registros, o SQL Server tende a travar a tabela inteira enquanto lê, e as outras pessoas ficam esperando.

No Microsoft 365, esse limite **não pode ser aumentado**, nem pelo administrador. Tutoriais que ensinam a mudar o valor tratam de servidores instalados na empresa.

## O índice é o atalho

Um **índice** é uma estrutura auxiliar, já ordenada, que diz onde está cada valor. Funciona como o índice de um livro: em vez de ler tudo, você vai direto à página.

Imagine uma lista com 18.000 itens, dos quais 500 estão abertos:

| Filtro `Status é igual a Aberta` | Itens percorridos | Resultado |
|---|---|---|
| Sem índice em Status | 18.000 | Bloqueado |
| Com índice em Status | 500 | Funciona |

Cada lista aceita até 20 índices. Usar todos não é boa ideia, porque cada um precisa ser atualizado a cada item gravado. Os úteis são os das colunas que aparecem nos filtros.

| Aceitam índice | Não aceitam |
|---|---|
| Linha única de texto, número, moeda, data, Sim/Não | Várias linhas de texto |
| Escolha e pessoa com um só valor | Escolha e pessoa com vários valores |
| Pesquisa, com a ressalva da próxima seção | Coluna calculada |

O SharePoint também cria alguns índices sozinho. Isso ajuda, mas ele não conhece os planos do time.

## O filtro precisa aproveitar o índice

Ter o índice não basta. Quatro regras decidem se a consulta passa:

**1. O primeiro filtro é em coluna indexada e traz menos de 5.000 itens.** É ele que reduz a busca.

**2. Os outros entram com E.** Cada condição corta mais um pedaço do que já foi reduzido.

**3. O OU desfaz a vantagem.** Se um dos lados não tem índice, o banco volta a percorrer a lista inteira.

**4. Coluna de pesquisa não serve de primeiro filtro.** Ela aceita índice, e a velocidade pode melhorar, mas a documentação avisa que isso não evita o limite. O mesmo vale para colunas de pessoa, que por dentro funcionam como pesquisa.

Veja as regras na lista de 18.000 itens, com esta distribuição: 14.000 `Aprovada`, 3.200 `Recusada`, 500 `Aberta` e 300 `Em análise`. Status e Data têm índice. Entram 400 itens por mês.

| Filtro | Primeiro corte | Funciona? |
|---|---|---|
| Status = `Aberta` | 500 | Sim |
| Status = `Aprovada` | 14.000 | Não. O índice existe, mas traz demais |
| Título = `Comprar cadeira` | Nenhum, sem índice | Não. Percorre 18.000 |
| Status = `Aberta` OU Título = `Comprar cadeira` | Nenhum que sirva | Não. O lado do Título percorre tudo |
| Data >= `[Hoje]-90` E Status = `Aprovada` | Cerca de 1.200 | Sim |

A última linha é o conserto da segunda. Um filtro por período é o mais seguro, porque a quantidade não cresce com o tempo. Já `Status é igual a Aprovada` funciona no primeiro ano e quebra quando as aprovadas passam de 5.000. É o tipo de erro que aparece sem ninguém ter mudado nada.

## Pensar nisso enquanto a lista é pequena

A conta é simples. Com 400 itens por mês, os 5.000 chegam em 12 meses e meio. O que costuma ser decidido no começo:

- **Quais índices.** Criá-los com a lista pequena é rápido. No Microsoft 365 também dá para criar depois, mas a operação demora mais.
- **Qual é a exibição padrão.** Ela abre primeiro, então precisa ser filtrada, com os itens recentes.
- **O destino dos itens antigos.** Uma opção é levar os encerrados para uma lista de arquivo a cada ano.

Se a lista deve passar de dezenas de milhares de itens, tem muitas relações ou alimenta relatórios pesados, um banco de dados pode ser o lugar certo desde o início. É uma conversa para ter com o mentor.

## O limite aparece fora do SharePoint

Aplicativos e fluxos consultam a mesma lista e esbarram no mesmo limite. Um filtro do Power Automate por uma coluna sem índice pode falhar com esta mensagem:

```text
The attempted operation is prohibited because it exceeds the list view threshold
```

Em português: a operação foi impedida porque excede o limite de exibição de lista. Não importa de onde veio a consulta. A solução é a mesma, um filtro que comece por uma coluna indexada.

O Power Apps tem ainda outro limite, com outra causa e outro sintoma. É o assunto da próxima aula. Este aqui dá **erro**. O outro devolve um resultado incompleto, sem avisar.

## Confusões comuns

- **"A lista está cheia."** Ela aceita milhões de itens. O limite é da consulta.
- **"Vou apagar itens para resolver."** Perde-se histórico, e os itens na lixeira **continuam contando** até ela ser esvaziada.
- **"Criei o índice, e nada mudou."** Ele só ajuda quando a exibição filtra por aquela coluna.
- **"O filtro devolve poucos itens, então passa."** O que conta é quantos foram percorridos para chegar a eles.
- **"Pastas resolvem."** Elas reduzem o que cada tela mostra, mas dificultam as buscas que atravessam pastas.

## O que levar daqui

- Uma lista guarda até 30 milhões de itens. Uma consulta percorre até 5.000.
- No Microsoft 365, o limite não muda. O que muda é a consulta.
- O filtro começa por uma coluna indexada que traga poucos itens, e o restante entra com E.
- Índice em coluna de pesquisa ou de pessoa não evita o limite.
- Um filtro por período continua funcionando quando a lista cresce.
