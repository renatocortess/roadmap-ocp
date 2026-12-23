---
titulo: O limite de 5.000 itens
resumo: Entender o que o limite de exibição de lista bloqueia e preparar índices e filtros antes de a lista crescer.
nivel: intermediario
tipo: aula
duracaoMin: 65
objetivos:
  - Diferenciar o limite de exibição da capacidade total de uma lista
  - Criar um índice em uma coluna usada nos filtros
  - Prever se uma exibição vai funcionar em uma lista grande
  - Planejar índices e exibições antes de a lista crescer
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
    descricao: Passo a passo e os tipos de coluna que aceitam índice.
    tipo: documentacao
  - titulo: Usar filtragem para modificar uma exibição
    url: https://support.microsoft.com/pt-br/sharepoint/data-and-lists/use-filtering-to-modify-a-sharepoint-view
    descricao: Como a ordem dos filtros e os operadores E e OU afetam listas grandes.
    tipo: documentacao
  - titulo: Limites do SharePoint
    url: https://learn.microsoft.com/pt-br/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits
    descricao: Capacidade de listas, permissões exclusivas e outros limites do serviço.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Uma lista chegou a 5.001 itens. O que acontece?"
    opcoes:
      - texto: "Ela para de aceitar itens novos."
        explicacao: "O limite não é de armazenamento. Uma lista pode ter até 30 milhões de itens."
      - texto: "Os itens mais antigos são apagados."
        explicacao: "Nada é apagado. Os dados continuam lá, mesmo quando uma exibição dá erro."
      - texto: "Consultas que precisem percorrer mais de 5.000 itens podem ser bloqueadas."
        correta: true
        explicacao: "O limite vale para cada operação. Exibições com filtro em coluna indexada, que tragam poucos itens, continuam funcionando."
  - tipo: quiz
    enunciado: "A lista tem 40.000 itens. Status tem índice, e 600 itens estão com `Aberta`. Qual filtro tem mais chance de ser bloqueado?"
    opcoes:
      - texto: "Status é igual a `Aberta` **OU** Observação é igual a `urgente`"
        correta: true
        explicacao: "Com OU, o banco precisa percorrer a lista inteira para achar os urgentes, já que Observação não tem índice. O índice do Status não ajuda."
      - texto: "Status é igual a `Aberta` **E** Observação é igual a `urgente`"
        explicacao: "O índice reduz a busca a 600 itens. A segunda condição é avaliada só sobre eles."
      - texto: "Status é igual a `Aberta`"
        explicacao: "O índice leva direto aos 600 itens, bem abaixo do limite."
  - tipo: quiz
    enunciado: "Área é uma coluna de pesquisa. Você cria um índice nela e filtra por Área para fugir do limite. Funciona?"
    opcoes:
      - texto: "Sim, qualquer coluna com índice resolve."
        explicacao: "A coluna de pesquisa aceita índice, e isso pode melhorar o desempenho, mas não evita o limite."
      - texto: "Não. A documentação avisa que o índice em coluna de pesquisa não evita o limite."
        correta: true
        explicacao: "Use outra coluna como primeiro filtro, como Data ou Status, e deixe Área como condição adicional, ligada por E."
      - texto: "Não, porque colunas de pesquisa não aceitam índice."
        explicacao: "Elas aceitam. O problema é que esse índice não serve para ficar abaixo do limite."
  - tipo: pratico
    enunciado: |
      A lista "Solicitações" chegou a 18.000 itens: 14.000 `Aprovada`, 3.200 `Recusada`, 500 `Aberta` e 300 `Em análise`. Entram cerca de 400 por mês. **Status** e **Data** têm índice, e as outras colunas não.

      Para cada exibição, diga se ela deve funcionar e por quê. Corrija as que não funcionam.

      1. Status é igual a `Aberta`
      2. Status é igual a `Aprovada`
      3. Título é igual a `Comprar cadeira`
      4. Status é igual a `Aberta` OU Título é igual a `Comprar cadeira`

      Está pronto quando toda exibição corrigida tiver um primeiro filtro indexado que traga menos de 5.000 itens.
    solucao: |
      1. **Funciona.** O índice de Status leva a 500 itens.
      2. **Não deve funcionar.** Há índice, mas ele devolve 14.000 itens. Ter índice não basta: o resultado precisa ficar abaixo do limite. Acrescente um filtro por data e coloque-o primeiro:

         ```text
         Data    é maior ou igual a  [Hoje]-90
         E
         Status  é igual a           Aprovada
         ```

         Com 400 itens por mês, 90 dias trazem cerca de 1.200.
      3. **Não deve funcionar.** Título não tem índice, então a consulta percorre os 18.000. Crie um índice em Título, ou filtre antes por Data.
      4. **Não deve funcionar.** O OU obriga a percorrer a lista inteira por causa do Título. Troque por duas exibições, ou por `Data E (Status OU Título)`, com Data limitando o período.

      Um cuidado extra: itens na lixeira ainda contam no cálculo. Depois de uma exclusão grande, um filtro que parecia seguro pode falhar até a lixeira ser esvaziada.
---

A lista funcionou por dois anos. Em uma segunda-feira, a tela mostra que o número de itens excede o limite de exibição de lista, que é de 5.000 itens. Nenhum dado foi perdido. O que falhou foi a forma de perguntar, e dá para evitar isso com poucos minutos de preparação.

## O que o limite bloqueia

O **limite de exibição de lista** (list view threshold) é o número máximo de itens que uma operação pode percorrer no banco de dados de uma só vez. São 5.000, por padrão.

Dois números que costumam ser confundidos:

| Limite | Valor |
|---|---|
| Itens que uma lista pode guardar | 30 milhões |
| Itens que uma consulta pode percorrer | 5.000 |

Portanto, uma lista com 100.000 itens é possível. O que não dá é pedir uma visão que obrigue o banco a olhar todos eles.

O motivo é proteger quem usa o mesmo banco. O SharePoint guarda as listas no SQL Server. Acima de uns 5.000 registros, o SQL Server tende a travar a tabela inteira enquanto lê, e as outras pessoas ficam esperando.

No Microsoft 365, esse limite **não pode ser aumentado**, nem pelo administrador. Tutoriais que ensinam a mudar o valor tratam de servidores instalados na empresa.

## O índice é o atalho

Um **índice** é uma tabela auxiliar, já ordenada, que diz onde está cada valor. Funciona como o índice de um livro: você vai direto à página, sem ler tudo.

Sem índice em Status, o banco lê a lista inteira para achar os pedidos abertos. Com índice, vai direto a eles.

Para criar:

1. Abra a lista e vá em **Configurações > Configurações da lista**.
2. Na seção **Colunas**, selecione **Colunas indexadas**.
3. Selecione **Criar um novo índice**.
4. Escolha a coluna principal, por exemplo Status, e selecione **Criar**.

Cada lista aceita até 20 índices. Não use todos: cada um precisa ser atualizado a cada item gravado. Indexe só as colunas que aparecem nos filtros.

Aceitam índice: linha única de texto, escolha com um só valor, número, moeda, data, Sim/Não, pessoa com um só valor e pesquisa. Não aceitam: várias linhas de texto, escolha ou pessoa com vários valores e coluna calculada.

O SharePoint também cria alguns índices sozinho. Isso ajuda, mas ele não conhece os seus planos. Crie você mesmo os que as suas exibições vão usar.

## O filtro precisa aproveitar o índice

Ter o índice não basta. Quatro regras:

**1. O primeiro filtro deve ser em coluna indexada e trazer menos de 5.000 itens.** É ele que reduz a busca.

**2. Junte os outros com E.** Cada condição corta mais um pedaço do que já foi reduzido.

**3. Desconfie do OU.** Se um dos lados não tem índice, o banco volta a percorrer a lista inteira.

**4. Não conte com a coluna de pesquisa.** Ela aceita índice, mas a documentação avisa que isso não evita o limite. Em "Solicitações", filtre por Data ou Status antes de Área.

Compare:

```text
Funciona:      Data >= [Hoje]-30   E   Área = TI
Pode falhar:   Área = TI           E   Prioridade = Alta
```

No primeiro, a data indexada deixa poucas centenas de itens, e a Área é avaliada só neles. No segundo, não há um primeiro corte que sirva.

Um filtro por período é o mais seguro, porque a quantidade não cresce com o tempo. Já o filtro `Status é igual a Aprovada` funciona no primeiro ano e quebra quando as aprovadas passam de 5.000.

## Preparar antes de crescer

Faça a conta no dia da criação. Se entram 400 itens por mês, os 5.000 chegam em pouco mais de um ano.

- Crie os índices com a lista pequena. No SharePoint do Microsoft 365, dá para criar depois, mas a operação fica mais demorada.
- Faça da exibição **padrão** uma exibição filtrada, com os itens recentes. É ela que abre primeiro.
- Combine com o time o que fazer com os itens antigos. Uma opção é mover os encerrados para uma lista de arquivo a cada ano.
- Use a experiência moderna do SharePoint. A documentação recomenda, porque ela lida melhor com listas grandes do que a clássica.

## O limite aparece fora do SharePoint

Aplicativos e fluxos consultam a mesma lista e esbarram no mesmo limite. Um filtro do Power Automate por uma coluna sem índice pode falhar com a mensagem em inglês `The attempted operation is prohibited because it exceeds the list view threshold`.

O Power Apps tem ainda outro limite, de 500 a 2.000 registros, com outra causa. A próxima aula trata dele. Não misture os dois ao investigar um erro.

Se a lista deve passar de dezenas de milhares de itens, tem muitas relações ou precisa de relatórios pesados, converse com o mentor sobre usar um banco de dados desde o início.

## Erros comuns

- **Achar que a lista está cheia.** O limite é da consulta.
- **Apagar itens para resolver.** Você perde histórico, e os itens na lixeira continuam contando.
- **Criar o índice e manter a exibição sem filtro.** O índice só ajuda quando a exibição filtra por ele.
- **Usar pastas como única saída.** Elas reduzem o que cada tela mostra, mas dificultam as buscas que atravessam pastas.

## O que levar daqui

- Uma lista guarda até 30 milhões de itens. Uma consulta percorre até 5.000.
- No Microsoft 365, o limite não muda. Mude a consulta.
- Comece o filtro por uma coluna indexada que traga poucos itens e una o restante com E.
- Índice em coluna de pesquisa não evita o limite.
- Crie índices e exibições filtradas enquanto a lista é pequena.
