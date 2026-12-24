---
titulo: SharePoint como fonte do Power Apps
resumo: Entender por que um aplicativo pode esconder registros sem avisar e como ler fórmulas sobre colunas de escolha, pessoa e pesquisa.
nivel: intermediario
tipo: aula
duracaoMin: 65
objetivos:
  - Explicar o que é delegação e por que ela afeta o resultado, e não só a velocidade
  - Reconhecer fórmulas delegáveis e não delegáveis para o SharePoint
  - Escolher o campo certo ao ler colunas de escolha, pessoa e pesquisa
  - Diagnosticar um aplicativo que está perdendo registros
videos:
  - youtubeId: "n3D4s4AlfbI"
    titulo: "ENTENDA DE VEZ O QUE É DELEGAÇÃO NO POWER APPS!"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 1208
    descricao: "Explica a delegação e o aviso com exemplos em listas do SharePoint, SQL Server e Dataverse. Assista à parte do SharePoint primeiro. É de 2023, e o limite máximo de linhas aumentou desde então."
  - youtubeId: "JM69L_n2wsw"
    titulo: "Power App: Com buscar itens do SharePoint do tipo Escolha (choice) na Galeria - Search e AddColumns"
    canal: "Rudimar | Microsoft MVP"
    idioma: pt
    duracaoSeg: 570
    descricao: "Mostra por que uma coluna de escolha exige um cuidado extra na busca. Repare no tamanho da lista usada: Search não é delegável no SharePoint."
referencias:
  - titulo: Conectar-se ao SharePoint a partir de um aplicativo de tela
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/connections/connection-sharepoint-online
    descricao: Traz a tabela do que é delegável por tipo de coluna. Guarde este endereço.
    tipo: documentacao
  - titulo: Noções básicas sobre delegação
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/delegation-overview
    descricao: O conceito, os avisos e o efeito no resultado. A versão em português ainda cita 2.000 como limite máximo de linhas; a versão em inglês já traz 10.000.
    tipo: documentacao
  - titulo: Microsoft Learn - Limites de delegação em um aplicativo
    url: https://learn.microsoft.com/pt-br/training/modules/work-with-data-source-limits-powerapps-canvas-app/
    descricao: Módulo curto de leitura em português, sem exercício de montagem, com uma avaliação no fim. Bom para testar o que você entendeu de delegação.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "A lista tem 3.000 itens, e o limite de linhas de dados está em 500. Uma fórmula **não delegável** procura um pedido que está na posição 2.800. O que o usuário vê?"
    opcoes:
      - texto: "O pedido, só que mais devagar."
        explicacao: "O aplicativo não continua buscando depois do que baixou. Pense em quais registros chegam até ele."
      - texto: "Uma mensagem dizendo que a lista é grande demais."
        explicacao: "Não há mensagem para quem usa. É isso que torna o problema perigoso."
      - texto: "Nenhum resultado, como se o pedido não existisse."
        correta: true
        explicacao: "O pedido está fora dos 500 registros baixados. O aviso aparece para quem edita o aplicativo, e não para quem usa."
      - texto: "Os 500 primeiros itens, sem nenhum filtro."
        explicacao: "O filtro é aplicado, no aparelho. A questão é sobre quais registros ele age."
  - tipo: quiz
    enunciado: "Qual fórmula mostra o texto do Status em um rótulo da galeria?"
    opcoes:
      - texto: "`ThisItem.Status`"
        explicacao: "Status é um registro, e o rótulo espera um texto. Falta dizer qual campo do registro mostrar."
      - texto: "`ThisItem.Status.Value`"
        correta: true
        explicacao: "Uma escolha é um registro, e o texto fica no campo `Value`."
      - texto: "`ThisItem.Status.DisplayName`"
        explicacao: "Esse campo existe em outro tipo de coluna. Veja a tabela dos três tipos."
      - texto: "`ThisItem.Status.Email`"
        explicacao: "Uma situação não tem e-mail. Esse campo pertence a colunas que guardam contas."
  - tipo: quiz
    enunciado: "O aplicativo deve listar os pedidos ainda não encerrados. Qual filtro é delegável para o SharePoint?"
    opcoes:
      - texto: "`Status.Value = \"Aberta\" || Status.Value = \"Em análise\"`"
        correta: true
        explicacao: "Igualdade em texto é delegável, e condições unidas por Ou também são."
      - texto: "`Status.Value <> \"Aprovada\" && Status.Value <> \"Recusada\"`"
        explicacao: "O campo `Value` é um texto. Veja na tabela o que acontece com `<>` em texto."
      - texto: "`!(Status.Value = \"Aprovada\" || Status.Value = \"Recusada\")`"
        explicacao: "O `!` é o Not. Confira se ele está entre as operações que o SharePoint aceita."
  - tipo: quiz
    enunciado: "Para testar um aplicativo, Carla baixou o limite de linhas de dados para 1. A tela \"Abertas\", que deveria mostrar 8 pedidos, passou a mostrar 1. O que isso revela?"
    opcoes:
      - texto: "Que a lista tem um único pedido aberto."
        explicacao: "O enunciado diz que são 8. A diferença veio do que Carla mudou no teste."
      - texto: "Que falta um índice na coluna Status."
        explicacao: "A falta de índice causa erro em listas grandes. Ela não reage ao limite de linhas do aplicativo."
      - texto: "Que Carla não tem permissão para ler os outros 7."
        explicacao: "As permissões não mudaram com o teste. Antes dele, os 8 apareciam."
      - texto: "Que a fórmula dessa tela não é delegada."
        correta: true
        explicacao: "Uma fórmula delegada traria os 8, porque o SharePoint faria o filtro. Só a não delegada fica presa ao limite de linhas."
  - tipo: quiz
    enunciado: "O filtro `Filter('Solicitações', IsBlank(Data))` mostra o aviso de delegação. Qual troca o torna delegável e ainda encontra os pedidos sem data?"
    opcoes:
      - texto: "`Filter('Solicitações', Not(Data > Today()))`"
        explicacao: "`Not` não é delegado ao SharePoint, e a pergunta também mudou."
      - texto: "`Filter('Solicitações', Data = Blank())`"
        correta: true
        explicacao: "O SharePoint aceita a igualdade com `Blank()`, embora não aceite a função `IsBlank`. É a troca sugerida na documentação."
      - texto: "`ClearCollect(colPedidos, 'Solicitações')`, com o `IsBlank` na coleção"
        explicacao: "A cópia para a coleção também para no limite de linhas. O problema fica escondido, e não resolvido."
  - tipo: quiz
    enunciado: "Uma tela do aplicativo falha com a mensagem `exceeds the list view threshold`. A fórmula é delegável, e a lista tem 20.000 itens. Onde está a solução?"
    opcoes:
      - texto: "Aumentar o limite de linhas de dados do aplicativo."
        explicacao: "Esse limite age sobre fórmulas não delegáveis e não gera essa mensagem. Veja de quem ela é."
      - texto: "Trocar `Filter` por `Search`."
        explicacao: "`Search` não é delegável no SharePoint. O erro sumiria, e registros também."
      - texto: "Começar o filtro por uma coluna indexada que traga poucos itens."
        correta: true
        explicacao: "A mensagem é do SharePoint. O filtro chegou até ele, e lá vale o limite de 5.000 itens por consulta."
      - texto: "Dar permissão de proprietário a quem usa o aplicativo."
        explicacao: "O limite vale para a consulta, seja quem for a pessoa. E esse acesso é muito maior que o necessário."
---

O aplicativo passou em todos os testes. Três meses depois, a Carla procura um pedido e ele não aparece, embora esteja na lista. Ninguém mudou nada. O que mudou foi o tamanho da lista, e o aplicativo só estava olhando para o começo dela.

Esta aula mostra o que saber sobre a **lista** quando ela alimenta um aplicativo. O Power Apps tem um módulo próprio, então aqui as fórmulas aparecem para serem lidas.

## A lista é a fonte, e o aplicativo é a tela

Um aplicativo do Power Apps não guarda os pedidos. Ele lê e grava na lista, que é a sua **fonte de dados**. Quem usa o aplicativo acessa a lista com a **própria conta**. Sem permissão na lista, a pessoa abre o aplicativo e não vê os dados. Esconder um botão na tela também não protege nada: o que vale é a permissão da lista.

## Delegação: quem faz o filtro

Imagine pedir ao arquivista "os contratos de 2026". Ele procura e traz só esses. Agora imagine que ele não entenda o pedido: ele entrega as primeiras 500 pastas da estante, e você procura nelas. Se o contrato estiver na pasta 501, você não vai achar.

**Delegação** é o Power Apps passar o trabalho para a fonte de dados. Veja a mesma busca, em uma lista de 3.000 pedidos com 40 abertos:

| | Fórmula delegável | Fórmula não delegável |
|---|---|---|
| Quem filtra | O SharePoint | O aparelho de quem usa |
| Sobre quais registros | Os 3.000 | Os primeiros 500 |
| O que aparece | Os 40 abertos | Só os abertos que estiverem entre os 500 |
| Aviso para quem usa | Não precisa | Nenhum |

A última linha é o perigo. O resultado parcial tem cara de completo. Quem vê um alerta é só quem edita o aplicativo: um triângulo amarelo e um sublinhado azul na fórmula.

O número de registros baixados é o **limite de linhas de dados** do aplicativo. São 500 por padrão, e hoje a documentação informa um máximo de 10.000. Páginas e vídeos mais antigos falam em 2.000, o máximo anterior. Aumentar não corrige a fórmula. Só muda o ponto em que ela começa a errar, e obriga cada pessoa a baixar mais dados.

### O que o SharePoint aceita

| Operação | Texto | Número | Data | Escolha, pessoa e pesquisa |
|---|---|---|---|---|
| `=` | Sim | Sim | Sim | Sim, pelo campo interno |
| `<`, `>`, `<>` | Não | Sim | Sim | Depende do campo interno |
| `StartsWith` | Sim | Não se aplica | Não se aplica | Não em escolha e pesquisa |
| `Sort`, `SortByColumns` | Sim | Sim | Sim | Não |
| `IsBlank` | Não | Não se aplica | Não se aplica | Não |

Outros pontos da documentação:

- Condições unidas por `And` (`&&`) e `Or` (`||`) são delegadas. `Not` (`!`) não é.
- `Search` não aparece na tabela do SharePoint, embora seja delegável em outras fontes.
- A coluna **ID** só aceita `=`. Um filtro como `ID > 100` não é delegado.
- Se **uma** parte da fórmula não for delegável, nenhuma parte é.

A tabela muda com o tempo, e a página do conector, nas referências, é a versão que vale.

### Reescrever sem mudar a pergunta

Muitas fórmulas não delegáveis têm uma versão equivalente que é:

| Pergunta | Não delegável | Delegável |
|---|---|---|
| Quais ainda não foram encerrados? | `Status.Value <> "Aprovada" && Status.Value <> "Recusada"` | `Status.Value = "Aberta" \|\| Status.Value = "Em análise"` |
| Quais estão sem data? | `IsBlank(Data)` | `Data = Blank()` |
| Qual título tem este texto? | `Search('Solicitações', txtBusca.Text, 'Título')` | `Filter('Solicitações', StartsWith('Título', txtBusca.Text))` |

A última linha tem um preço: `StartsWith` acha só o que **começa** com o texto digitado. É uma decisão a tomar com quem usa, e não só um detalhe técnico.

## Colunas que são registros

Texto, número e data são valores simples. Escolha, pessoa e pesquisa são **registros**: um conjunto de campos dentro de uma coluna. Por dentro, um item se parece com isto:

```json
{
  "Título": "Comprar cadeira",
  "Status": { "Value": "Aberta" },
  "Área": { "Id": 1, "Value": "Operações" },
  "Solicitante": { "DisplayName": "Ana Souza", "Email": "ana@exemplo.com" }
}
```

Para mostrar ou comparar, é preciso dizer qual campo:

| Coluna | Tipo | Campo com o texto |
|---|---|---|
| Status | Escolha | `ThisItem.Status.Value` |
| Área | Pesquisa | `ThisItem.'Área'.Value` |
| Solicitante | Pessoa | `ThisItem.Solicitante.DisplayName` |

Daí vem o erro mais comum de quem começa:

```powerfx
// Errado: compara um registro com um texto
Filter('Solicitações', Status = "Aberta")

// Certo: compara o texto que está dentro do registro
Filter('Solicitações', Status.Value = "Aberta")
```

Nomes com acento ou espaço ficam entre aspas simples, como `'Área'`. Para gravar vale a mesma lógica: o Status é enviado como `{ Value: "Aberta" }`, um registro, e não como um texto solto.

### Os pedidos de quem está usando

Na coluna de pessoa, só `Email` e `DisplayName` são delegáveis. O e-mail é o mais seguro, porque nomes se repetem:

```powerfx
// Guardado uma vez, quando o aplicativo abre
Set(varEmail, User().Email)

// Usado no filtro da tela
Filter(
    'Solicitações',
    Solicitante.Email = varEmail && Status.Value = "Aberta"
)
```

A variável é um valor fixo para todos os registros. O SharePoint recebe um pedido simples, com duas igualdades unidas por E, e filtra a lista inteira. Um cuidado: em algumas empresas, o e-mail da pessoa é diferente do nome usado para entrar, e o filtro volta vazio.

## Descobrir se o aplicativo perde dados

Com dez itens de teste, uma fórmula não delegável funciona, porque dez cabem em 500. Por isso o erro só aparece meses depois. A documentação sugere um truque: baixar o limite de linhas de dados para **1** durante o teste.

| Tela | Deveria mostrar | Com o limite em 1 | Conclusão |
|---|---|---|---|
| Minhas abertas | 4 | 4 | Delegada |
| Busca por texto | 6 | 1 | Não delegada, perde registros |

O que é delegado não se abala, porque quem filtra é o SharePoint. O que não é fica preso a um registro e se denuncia.

## Dois limites, dois sintomas

A delegação entrega o filtro ao SharePoint, e lá vale o limite de 5.000 da aula anterior. Um aplicativo pode esbarrar nos dois:

| Limite | De quem | Sintoma | Como evitar |
|---|---|---|---|
| 500 por padrão, até 10.000 | Power Apps | Resultado incompleto, sem erro | Fórmula delegável |
| 5.000 | SharePoint | Erro de limite de exibição | Primeiro filtro em coluna indexada |

O desenho da lista ajuda nos dois casos: colunas de um valor só, pesquisas apenas onde são necessárias e índices nas colunas dos filtros.

## Confusões comuns

- **"Não delegável quer dizer lento."** Quer dizer possivelmente errado. A tela responde rápido, com dados faltando.
- **"Copio a lista para uma coleção e resolvo."** `ClearCollect` também para no limite de linhas, e uma coleção não mostra aviso.
- **"Testei e funcionou."** Com poucos itens, tudo funciona. O teste que vale é o do limite em 1.
- **"O triângulo amarelo é só um lembrete."** Ele avisa que o resultado pode vir incompleto. Só dá para ignorar com certeza de que a lista ficará pequena.

## O que levar daqui

- Fórmula não delegável devolve resultado incompleto, sem avisar quem usa.
- No SharePoint, são seguros o `=`, o `StartsWith` em texto e as condições unidas por `And` e `Or`.
- Escolha e pesquisa têm `.Value`. Pessoa tem `.DisplayName` e `.Email`.
- O limite de linhas em 1 revela o que não é delegado.
- Resultado faltando aponta para a delegação. Erro de limite aponta para o índice.
