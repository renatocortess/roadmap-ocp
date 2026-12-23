---
titulo: "Delegação: o aviso amarelo"
resumo: Entender por que um filtro pode esconder registros sem dar erro e escrever consultas que o SharePoint executa por inteiro.
nivel: intermediario
tipo: aula
duracaoMin: 100
objetivos:
  - Explicar o que acontece quando uma consulta não é delegada
  - Prever se um filtro é delegável no SharePoint pelo tipo de coluna e pelo operador
  - Reescrever um filtro não delegável em uma forma delegável
  - Testar a delegação reduzindo o limite de linhas
videos:
  - youtubeId: "n3D4s4AlfbI"
    titulo: "ENTENDA DE VEZ O QUE É DELEGAÇÃO NO POWER APPS!"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 1208
    descricao: "Mostra o efeito da delegação com SQL Server, SharePoint e Dataverse lado a lado. É de 2023, quando o limite máximo de linhas ainda era 2.000."
  - youtubeId: "F1A8AmQa3Ho"
    titulo: "POWER APPS - ENTENDENDO DE VEZ O CONCEITO DA DELEGAÇÃO"
    canal: "Daniel Petrin - Mundo Power"
    idioma: pt
    duracaoSeg: 1817
    descricao: "Outra explicação do mesmo conceito, com mais tempo para os exemplos. Assista se o primeiro vídeo deixou dúvidas."
referencias:
  - titulo: Noções básicas de delegação em um aplicativo de tela
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/delegation-overview
    descricao: O conceito, as funções delegáveis e o limite de linhas.
    tipo: documentacao
  - titulo: Funções e operações delegáveis para SharePoint
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/connections/connection-sharepoint-online
    descricao: A tabela por tipo de coluna, com as notas sobre ID, pessoa e campos em branco.
    tipo: documentacao
  - titulo: Funções Filter, Search e LookUp
    url: https://learn.microsoft.com/pt-br/power-platform/power-fx/reference/function-filter-lookup
    descricao: Sintaxe e exemplos das três funções de busca.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "A lista tem 3.000 solicitações e o limite de linhas do app é 500. Um filtro **não delegável** procura títulos que contêm \"nota\". O que a galeria mostra?"
    opcoes:
      - texto: "Uma mensagem de erro, porque a lista passa do limite."
        explicacao: "Não há erro para quem usa o app. O aviso só aparece para quem está editando."
      - texto: "As 500 primeiras solicitações que contêm \"nota\"."
        explicacao: "A ordem é outra: primeiro o app baixa 500 registros quaisquer, e só depois procura o texto neles."
      - texto: "Só as que contêm \"nota\" entre os 500 primeiros registros da lista."
        correta: true
        explicacao: "O app traz os primeiros 500 e filtra no aparelho. Um item na posição 501 nunca é examinado, e nada avisa a pessoa."
  - tipo: quiz
    enunciado: "Qual destes filtros o SharePoint executa por inteiro?"
    opcoes:
      - texto: "`Filter(Solicitações; StartsWith(Título; txtBusca.Text))`"
        correta: true
        explicacao: "`StartsWith` sobre coluna de texto é delegável no SharePoint."
      - texto: "`Filter(Solicitações; txtBusca.Text in Título)`"
        explicacao: "A busca por trecho com `in` não está entre as operações delegáveis do SharePoint. No SQL Server ela seria."
      - texto: "`Filter(Solicitações; Status.Value <> \"Recusada\")`"
        explicacao: "Para texto, o SharePoint só delega a igualdade. Liste os status desejados com `=` e `||`."
      - texto: "`Filter(Solicitações; Lower(Título) = \"notebook\")`"
        explicacao: "`Lower` aplicada à coluna exige calcular linha por linha, e isso não é delegável."
  - tipo: quiz
    enunciado: "Você aumentou o limite de linhas para o máximo e o aviso amarelo continua. O que isso indica?"
    opcoes:
      - texto: "É preciso publicar o app para o aviso desaparecer."
        explicacao: "O aviso fala da fórmula, e não da versão publicada."
      - texto: "O limite só vale para o Dataverse."
        explicacao: "Ele vale para qualquer fonte, sempre que a consulta não é delegada."
      - texto: "A consulta continua sem delegação. Só aumentou a quantidade de registros baixados."
        correta: true
        explicacao: "O limite adia o problema e deixa o app mais lento. A correção é mudar a fórmula para algo que a fonte execute."
  - tipo: pratico
    enunciado: |
      Reescreva cada filtro para que o SharePoint o execute por inteiro. Se não der, explique qual concessão você faria.

      1. Solicitações que ainda não terminaram: `Filter(Solicitações; Status.Value <> "Aprovada" && Status.Value <> "Recusada")`
      2. Solicitações do ano de 2026: `Filter(Solicitações; Year(Data) = 2026)`
      3. Solicitações sem data: `Filter(Solicitações; IsBlank(Data))`
      4. Título que contém o texto digitado: `Filter(Solicitações; txtBusca.Text in Título)`

      Está pronto quando nenhuma das fórmulas novas mostrar o aviso no estúdio.
    solucao: |
      1. Troque a exclusão por uma lista do que você quer:

      ```powerfx
      Filter(Solicitações; Status.Value = "Aberta" || Status.Value = "Em análise")
      ```

      2. Compare a coluna com um intervalo, em vez de aplicar uma função nela:

      ```powerfx
      Filter(Solicitações; Data >= Date(2026; 1; 1) && Data < Date(2027; 1; 1))
      ```

      3. Compare com `Blank()`:

      ```powerfx
      Filter(Solicitações; Data = Blank())
      ```

      4. Não há equivalente delegável para "contém" no SharePoint. A concessão usual é buscar pelo começo do título:

      ```powerfx
      Filter(Solicitações; StartsWith(Título; txtBusca.Text))
      ```

      Outra saída para o item 4 é reduzir antes com um filtro delegável e procurar o trecho no resultado. Isso só é correto se o primeiro filtro devolver sempre menos registros que o limite de linhas.
  - tipo: pratico
    enunciado: |
      Faça a lista "Solicitações" ter pelo menos 5 itens e prove que a delegação importa:

      1. Em **Configurações > Geral**, mude o limite de linhas de dados para `1`.
      2. Crie duas galerias: uma com `txtBusca.Text in Título` e outra com `StartsWith(Título; txtBusca.Text)`.
      3. Busque o começo do título do último item da lista.

      Está pronto quando você conseguir explicar a diferença entre as duas galerias. No fim, devolva o limite ao valor original.
    solucao: |
      A galeria com `in` só examina o primeiro item. Se o texto não está nele, ela fica vazia. A galeria com `StartsWith` encontra o item, porque quem procura é o SharePoint.

      É o mesmo defeito que apareceria em produção com milhares de itens, só que visível com cinco. Por isso, a documentação recomenda testar com o limite em 1.
---

O app foi testado com 40 solicitações e tudo funcionou. Seis meses depois, a lista tem 3.000, e alguém reclama que uma solicitação "sumiu" da busca. Ela está na lista. O app é que nunca olhou para ela, e não avisou ninguém. O estúdio tinha avisado você, com um triângulo amarelo.

## Quem faz o filtro: a fonte ou o aparelho

Quando a galeria pede `Filter(Solicitações; Status.Value = "Aberta")`, há dois caminhos:

- **Com delegação**: o Power Apps traduz a fórmula e manda a pergunta para o SharePoint. Ele procura na lista inteira e devolve só as linhas certas, em páginas, conforme a pessoa rola a tela.
- **Sem delegação**: o Power Apps não consegue traduzir algum pedaço. Então baixa os primeiros registros, até o **limite de linhas de dados**, e filtra no aparelho.

O segundo caminho dá um resultado parcial com aparência de completo. Basta uma parte não delegável para que a consulta inteira deixe de ser delegada.

O aviso é um triângulo amarelo no controle e um sublinhado azul na parte problemática da fórmula. Ele só aparece no estúdio. Quem usa o app não vê nada.

## O limite de linhas

O padrão é **500** registros. Você altera em **Configurações > Geral > Limite de linhas de dados**. Hoje a documentação em inglês informa máximo de 10.000. Parte das páginas em português e muitos vídeos ainda citam 2.000, o máximo antigo. Confira o valor aceito no seu próprio app.

Aumentar o número não torna a consulta delegável. Só muda o ponto em que ela começa a errar, e o app passa a baixar mais dados no celular de cada pessoa.

## O que o SharePoint delega

Cada fonte entende um conjunto de operações. No SharePoint, depende do tipo da coluna:

| Operação | Texto | Número | Data | Escolha, pesquisa, pessoa |
|---|---|---|---|---|
| `=` | Sim | Sim | Sim | Sim, em um campo como `.Value` |
| `<` `<=` `<>` `>` `>=` | Não | Sim | Sim | Depende do tipo do campo |
| `StartsWith` | Sim | Não se aplica | Não se aplica | Não em campos de escolha e pesquisa |
| `Filter`, `LookUp` | Sim | Sim | Sim | Sim |
| `Sort` | Sim | Sim | Sim | Não |
| `IsBlank` | Não | Não | Não | Não |

Algumas regras que completam a tabela:

- `And` (`&&`) e `Or` (`||`) são delegados. `Not` não é.
- `Search` e a busca por trecho com `in` não são delegadas ao SharePoint.
- A coluna **ID** só aceita `=`.
- Em coluna de pessoa, só `Email` e `DisplayName`.
- Funções aplicadas à coluna, como `Year(Data)` ou `Lower(Título)`, exigem calcular linha por linha e não são delegadas.
- Colunas de sistema, em geral, não são delegadas.

Aplicar uma função a um valor seu não atrapalha, desde que ela não dependa da linha. Se precisar de `Trim(txtBusca.Text)`, a coluna continua livre do lado esquerdo da comparação.

## Exemplo: lista com busca e filtro por status

Em `telaLista`, insira um campo de texto `txtBusca` e uma lista suspensa `drpStatus`, com `Items`:

```powerfx
["Todas"; "Aberta"; "Em análise"; "Aprovada"; "Recusada"]
```

A primeira ideia para `Items` da galeria costuma ser esta:

```powerfx
Filter(
    Solicitações;
    txtBusca.Text in Título;
    drpStatus.Selected.Value = "Todas" || Status.Value = drpStatus.Selected.Value
)
```

O estúdio marca o `in`. Além dele, misturar a opção "Todas" dentro da condição complica a tradução. Separe os dois casos fora do `Filter`:

```powerfx
If(
    drpStatus.Selected.Value = "Todas";
    Sort(
        Filter(Solicitações; StartsWith(Título; txtBusca.Text));
        Data;
        SortOrder.Descending
    );
    Sort(
        Filter(
            Solicitações;
            StartsWith(Título; txtBusca.Text);
            Status.Value = drpStatus.Selected.Value
        );
        Data;
        SortOrder.Descending
    )
)
```

Aqui o `If` escolhe entre duas consultas, e cada uma é delegável por inteiro. O `Sort` fica dentro de cada ramo, junto do filtro que ele ordena. Com a busca vazia, `StartsWith` é verdadeiro para qualquer título.

A pessoa perdeu a busca pelo meio do título. É uma concessão consciente: melhor uma busca mais simples que encontra tudo do que uma flexível que esconde itens. Avise no texto de dica do campo: "Buscar pelo começo do título".

## Erros comuns

**Ignorar o aviso porque o teste passou.** Com poucos registros, delegado e não delegado dão o mesmo resultado. Reduza o limite para 1 e teste de novo.

**Confiar na ausência do aviso.** Se você guarda a lista em uma coleção com `ClearCollect`, ou em uma variável com `Set`, os dados são cortados no limite e nenhum aviso aparece. O mesmo vale para `With`.

**Contar com `CountRows`.** Sobre uma lista grande do SharePoint, a contagem também para no limite. Um painel que mostra exatamente 500 merece desconfiança.

**Aceitar o aviso sem registrar o motivo.** Há casos legítimos, como a lista "Áreas", com dez itens que não vão crescer. Deixe um comentário na fórmula dizendo isso.

## O que levar daqui

- Delegar é deixar a fonte filtrar. Sem isso, o app só olha os primeiros registros.
- O resultado parcial não dá erro. O aviso amarelo é a única pista, e nem sempre aparece.
- No SharePoint, prefira `=`, `StartsWith`, intervalos de data e a coluna sem função.
- Aumentar o limite de linhas adia o problema.
- Teste com o limite em 1 antes de publicar.
