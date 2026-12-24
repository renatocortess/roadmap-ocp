---
titulo: "Delegação: o aviso amarelo"
resumo: Entender por que um filtro pode esconder registros sem dar erro e reconhecer as fórmulas que o SharePoint executa por inteiro.
nivel: intermediario
tipo: aula
duracaoMin: 70
objetivos:
  - Explicar o que acontece quando uma consulta não é delegada
  - Prever se um filtro é delegável no SharePoint pelo tipo de coluna e pelo operador
  - Reconhecer a forma delegável equivalente de um filtro
  - Diagnosticar um resultado parcial que parece completo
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
  - titulo: Microsoft Learn - Limites de delegação
    url: https://learn.microsoft.com/pt-br/training/modules/work-with-data-source-limits-powerapps-canvas-app/
    descricao: Módulo curto em português, no navegador, só de leitura. Termine na "Avaliação do módulo", com perguntas sobre delegação. Entrar com uma conta gratuita só é preciso para registrar o resultado.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "A lista tem 3.000 solicitações, e o limite de linhas do app é 500. Um filtro **não delegável** procura títulos que contêm \"nota\". O que a galeria mostra?"
    opcoes:
      - texto: "Uma mensagem de erro, porque a lista passa do limite."
        explicacao: "Quem usa o app não vê erro nenhum. O aviso só existe para quem edita."
      - texto: "As 500 primeiras solicitações que contêm \"nota\"."
        explicacao: "A ordem das operações é outra. Veja o que acontece antes: o corte ou a procura."
      - texto: "Só as que contêm \"nota\" entre os 500 primeiros registros."
        correta: true
        explicacao: "O app baixa os primeiros 500 e filtra no aparelho. Um item na posição 501 nunca é examinado, e nada avisa a pessoa."
      - texto: "Todas as que contêm \"nota\", só que mais devagar."
        explicacao: "A lentidão seria um problema menor. O que se perde aqui são registros."
  - tipo: quiz
    enunciado: "Título é uma coluna de texto e Status é uma coluna de escolha. Qual destes filtros o SharePoint executa por inteiro?"
    opcoes:
      - texto: "`Filter(Solicitações; StartsWith(Título; txtBusca.Text))`"
        correta: true
        explicacao: "`StartsWith` sobre uma coluna de texto está entre as operações delegáveis do SharePoint."
      - texto: "`Filter(Solicitações; txtBusca.Text in Título)`"
        explicacao: "Procurar um trecho em qualquer posição não é delegado ao SharePoint."
      - texto: "`Filter(Solicitações; Status.Value <> \"Recusada\")`"
        explicacao: "O campo `Value` é um texto. Confira na tabela quais comparações valem para texto."
      - texto: "`Filter(Solicitações; Lower(Título) = \"notebook\")`"
        explicacao: "Aplicar uma função à coluna obriga a calcular linha por linha, e isso não é delegado."
  - tipo: quiz
    enunciado: "O filtro `Filter(Solicitações; Year(Data) = 2026)` mostra o aviso de delegação. Qual fórmula devolve o mesmo resultado sem o aviso?"
    opcoes:
      - texto: "`Filter(Solicitações; Text(Data) = \"2026\")`"
        explicacao: "Continua aplicando uma função à coluna, e ainda compara a data inteira com um ano."
      - texto: "`Filter(Solicitações; Data = 2026)`"
        explicacao: "A coluna ficou livre, mas uma data não é igual a um número. O resultado não seria o mesmo."
      - texto: "`Filter(Solicitações; \"2026\" in Data)`"
        explicacao: "`in` procura um trecho de texto e não é delegado ao SharePoint."
      - texto: "`Filter(Solicitações; Data >= Date(2026; 1; 1) && Data < Date(2027; 1; 1))`"
        correta: true
        explicacao: "A coluna aparece sem função, comparada com dois valores fixos. Comparações de data e `&&` são delegadas."
  - tipo: quiz
    enunciado: "Você aumentou o limite de linhas para o máximo, e o aviso amarelo continua na galeria. O que isso indica?"
    opcoes:
      - texto: "Falta publicar o app para o aviso desaparecer."
        explicacao: "O aviso fala da fórmula, e não da versão publicada."
      - texto: "A consulta continua sem delegação, só que com mais registros baixados."
        correta: true
        explicacao: "O limite adia o erro e deixa o app mais pesado. A correção é mudar a fórmula para algo que a fonte execute."
      - texto: "O limite só vale para o Dataverse, e a lista é do SharePoint."
        explicacao: "Ele vale para qualquer fonte, sempre que a consulta não é delegada."
      - texto: "O aviso é antigo e pode ser ignorado a partir de agora."
        explicacao: "Ele descreve a fórmula atual. Pense no que acontece quando a lista passar do novo limite."
  - tipo: quiz
    enunciado: |
      A lista tem 3.000 itens, dos quais 200 estão com Status `Aberta`. O limite do app é 500.

      ```powerfx
      Filter(Solicitações; Status.Value = "Aberta" && "nota" in Título)
      ```

      A primeira condição é delegável, e a segunda não. Quais itens o app examina?
    opcoes:
      - texto: "Os 200 abertos, porque a primeira condição é delegada."
        explicacao: "Seria ótimo, mas a delegação não acontece por pedaços. Veja o que basta para perdê-la."
      - texto: "Os 3.000, porque a condição delegável garante a lista inteira."
        explicacao: "A lista inteira só é examinada quando toda a consulta é delegada."
      - texto: "Os 500 primeiros da lista, qualquer que seja o status."
        correta: true
        explicacao: "Uma parte não delegável impede a delegação da consulta toda. O app baixa os primeiros registros e aplica as duas condições neles."
      - texto: "Nenhum, porque misturar as duas condições dá erro."
        explicacao: "A mistura é aceita. O que muda é onde a consulta é executada."
  - tipo: quiz
    enunciado: "Um painel mostra \"500 solicitações registradas\" há três semanas, embora todo dia entrem pedidos novos. O rótulo usa `CountRows` sobre uma coleção copiada da lista. Qual é a explicação mais provável?"
    opcoes:
      - texto: "O SharePoint parou de aceitar itens ao chegar em 500."
        explicacao: "Os pedidos continuam entrando. O número está preso em outro lugar."
      - texto: "O rótulo precisa ser atualizado à mão todos os dias."
        explicacao: "Um rótulo recalcula sozinho. O problema está nos dados que ele conta."
      - texto: "Os pedidos novos estão indo para outra lista."
        explicacao: "É uma hipótese possível em geral, mas o número exato combina com outra causa vista na aula."
      - texto: "A cópia para no limite de linhas, e a contagem só vê essa parte."
        correta: true
        explicacao: "500 é o limite padrão. A coleção recebe os primeiros registros, e nada avisa quem olha o painel. Um número redondo e parado merece desconfiança."
---

O app foi testado com 40 solicitações, e tudo funcionou. Seis meses depois, a lista tem 3.000, e alguém reclama que uma solicitação "sumiu" da busca. Ela está na lista. O app é que nunca olhou para ela, e não avisou ninguém. Quem criou o app tinha recebido um aviso: um triângulo amarelo.

## Quem faz o filtro: a fonte ou o aparelho

Quando a galeria pede `Filter(Solicitações; Status.Value = "Aberta")`, há dois caminhos.

**Com delegação**, o Power Apps traduz a fórmula e manda a pergunta para o SharePoint. Ele procura na lista inteira e devolve só as linhas certas, em partes, conforme a pessoa rola a tela.

**Sem delegação**, algum pedaço da fórmula não tem tradução. O Power Apps então baixa os primeiros registros, até o **limite de linhas de dados**, e filtra no aparelho.

Compare os dois em uma lista de 3.000 itens, com o limite em 500. Existem 30 títulos com a palavra procurada, 4 deles entre os 500 primeiros:

| | Com delegação | Sem delegação |
|---|---|---|
| Quem procura | SharePoint | O aparelho |
| Itens examinados | 3.000 | 500 |
| Itens mostrados | 30 | 4 |
| Mensagem de erro | Nenhuma | Nenhuma |

A última linha é o perigo. O resultado parcial tem aparência de completo.

O aviso é um triângulo amarelo no controle e um sublinhado azul na parte problemática da fórmula. Ele só aparece para quem edita. E basta uma parte não delegável para que a consulta **inteira** deixe de ser delegada.

## O limite de linhas não resolve

O limite padrão é de 500 registros e pode ser aumentado nas configurações do app. A documentação em inglês informa hoje um máximo de 10.000. Parte das páginas em português e muitos vídeos ainda citam 2.000, o máximo antigo.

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

Algumas regras completam a tabela:

- `And` (`&&`) e `Or` (`||`) são delegados. `Not` não é.
- A busca por trecho, com `in` ou `Search`, não é delegada ao SharePoint.
- O campo `.Value` de uma coluna de escolha é texto. Nas comparações, valem as regras da coluna Texto.
- A coluna **ID** só aceita `=`.
- Em coluna de pessoa, só `Email` e `DisplayName`.
- Uma função aplicada à coluna, como `Year(Data)` ou `Lower(Título)`, exige calcular linha por linha e não é delegada.

A última regra tem um outro lado. Uma função aplicada a um valor **seu** não atrapalha, porque o resultado é o mesmo para todas as linhas. `Date(2026; 1; 1)` e `Trim(txtBusca.Text)` são calculados antes, e o SharePoint recebe só o valor pronto.

## Reescrever um filtro

Com essas regras, muitos filtros têm uma forma equivalente que é delegada:

| Pergunta | Não delega | Delega |
|---|---|---|
| Ainda não terminaram | `Status.Value <> "Aprovada" && Status.Value <> "Recusada"` | `Status.Value = "Aberta" \|\| Status.Value = "Em análise"` |
| São de 2026 | `Year(Data) = 2026` | `Data >= Date(2026; 1; 1) && Data < Date(2027; 1; 1)` |
| Estão sem data | `IsBlank(Data)` | `Data = Blank()` |
| Título contém o texto | `txtBusca.Text in Título` | não há equivalente |

Os padrões se repetem: liste o que você quer em vez do que não quer, e deixe a coluna sozinha de um lado da comparação.

Para a última linha, a saída usual é buscar pelo começo do título, com `StartsWith`. A pessoa perde a busca pelo meio. É uma concessão consciente: melhor uma busca simples que encontra tudo do que uma flexível que esconde itens.

## Exemplo: busca e filtro de status juntos

A tela tem um campo `txtBusca` e uma lista suspensa `drpStatus`, com as opções "Todas", "Aberta", "Em análise", "Aprovada" e "Recusada". Esta é a fórmula de `Items` da galeria:

```powerfx
If(
    drpStatus.Selected.Value = "Todas";
    Filter(Solicitações; StartsWith(Título; txtBusca.Text));
    Filter(
        Solicitações;
        StartsWith(Título; txtBusca.Text);
        Status.Value = drpStatus.Selected.Value
    )
)
```

O `If` fica **fora** e escolhe entre duas consultas, cada uma delegável por inteiro. Dentro do `Filter`, várias condições separadas por `;` valem juntas, como um `&&`.

Com os itens "Trocar monitor" (Aberta), "Trocar teclado" (Aprovada) e "Comprar cadeiras" (Aberta), o resultado é:

| Busca | Status | A galeria mostra |
|---|---|---|
| vazia | Todas | Os três |
| `tro` | Todas | Trocar monitor, Trocar teclado |
| `tro` | Aberta | Trocar monitor |
| `monitor` | Todas | Nada, porque nenhum título começa assim |

Com a busca vazia, `StartsWith` é verdadeiro para qualquer título, e por isso nada some. Ele também não diferencia maiúsculas de minúsculas no SharePoint.

## Confusões comuns

**"Testei e funcionou."** Com poucos registros, os dois caminhos dão o mesmo resultado. Quem testa costuma baixar o limite para 1: se a busca ainda encontra o último item da lista, quem procurou foi a fonte.

**"Não tem aviso, então está certo."** Copiar a lista para uma coleção ou guardá-la em uma variável corta os dados no limite, e o aviso pode nem aparecer. Um painel que mostra exatamente 500 merece desconfiança.

**"Todo aviso é um defeito."** Há casos aceitáveis, como a lista "Áreas", com dez itens que não vão crescer. O que não se faz é ignorar sem saber o motivo.

## O que levar daqui

- Delegar é deixar a fonte filtrar. Sem isso, o app só olha os primeiros registros.
- O resultado parcial não dá erro. O aviso amarelo é a única pista, e nem sempre aparece.
- Uma parte não delegável tira a delegação da consulta inteira.
- No SharePoint, prefira `=`, `StartsWith`, intervalos de data e a coluna sem função.
- Aumentar o limite de linhas adia o problema.
