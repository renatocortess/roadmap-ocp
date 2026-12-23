---
titulo: SharePoint como fonte do Power Apps
resumo: Conectar uma lista a um aplicativo, lidar com colunas que são registros e escrever filtros que não perdem dados.
nivel: intermediario
tipo: aula
duracaoMin: 80
objetivos:
  - Explicar o que é delegação e por que ela afeta o resultado, e não só a velocidade
  - Reconhecer fórmulas delegáveis e não delegáveis para o SharePoint
  - Ler e comparar colunas de escolha, pessoa e pesquisa em uma fórmula
  - Testar se um aplicativo está perdendo registros
videos:
  - youtubeId: "n3D4s4AlfbI"
    titulo: "ENTENDA DE VEZ O QUE É DELEGAÇÃO NO POWER APPS!"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 1208
    descricao: "Explica a delegação e o aviso com exemplos em listas do SharePoint, SQL Server e Dataverse. É de 2023. Assista à parte do SharePoint primeiro."
  - youtubeId: "JM69L_n2wsw"
    titulo: "Power App: Com buscar itens do SharePoint do tipo Escolha (choice) na Galeria - Search e AddColumns"
    canal: "Rudimar | Microsoft MVP"
    idioma: pt
    duracaoSeg: 570
    descricao: "Mostra por que uma coluna de escolha exige um cuidado extra na busca. Preste atenção ao tamanho da lista: Search não é delegável no SharePoint."
referencias:
  - titulo: Conectar-se ao SharePoint a partir de um aplicativo de tela
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/connections/connection-sharepoint-online
    descricao: Traz a tabela do que é delegável por tipo de coluna. Guarde este endereço.
    tipo: documentacao
  - titulo: Noções básicas sobre delegação
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/delegation-overview
    descricao: O conceito, os limites de 500 e 2.000 registros e os avisos.
    tipo: documentacao
  - titulo: Função Choices
    url: https://learn.microsoft.com/pt-br/power-platform/power-fx/reference/function-choices
    descricao: Como obter as opções de uma coluna para preencher uma lista suspensa.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "A lista tem 3.000 itens, e o limite de linhas de dados está em 500. Uma fórmula **não delegável** procura um pedido que está na posição 2.800. O que o usuário vê?"
    opcoes:
      - texto: "O pedido, só que mais devagar."
        explicacao: "O aplicativo não continua buscando. Ele baixa só os primeiros 500 e procura apenas neles."
      - texto: "Uma mensagem de erro na tela."
        explicacao: "Não há erro para o usuário. É isso que torna o problema perigoso: o resultado parece completo."
      - texto: "Nenhum resultado, como se o pedido não existisse."
        correta: true
        explicacao: "O pedido está fora dos 500 registros baixados. O aviso aparece para quem edita o aplicativo, e não para quem usa."
  - tipo: quiz
    enunciado: "Qual fórmula mostra o texto do Status em um rótulo da galeria?"
    opcoes:
      - texto: "`ThisItem.Status`"
        explicacao: "Status é um registro, e o rótulo espera um texto. O Power Apps acusa erro de tipo."
      - texto: "`ThisItem.Status.Value`"
        correta: true
        explicacao: "Escolha é um registro, e o texto fica no campo Value."
      - texto: "`ThisItem.Status.DisplayName`"
        explicacao: "DisplayName existe em colunas de pessoa. Em escolha, o campo é Value."
  - tipo: quiz
    enunciado: "Você quer os pedidos que ainda não foram encerrados. Qual filtro é delegável para o SharePoint?"
    opcoes:
      - texto: "`Status.Value = \"Aberta\" || Status.Value = \"Em análise\"`"
        correta: true
        explicacao: "Igualdade em texto é delegável, e condições unidas por Ou também são."
      - texto: "`Status.Value <> \"Aprovada\" && Status.Value <> \"Recusada\"`"
        explicacao: "O diferente não é delegável para texto no SharePoint, e o campo Value é um texto."
      - texto: "`!(Status.Value = \"Aprovada\" || Status.Value = \"Recusada\")`"
        explicacao: "A documentação diz que expressões com Not não são delegadas ao SharePoint."
  - tipo: pratico
    enunciado: |
      Para cada fórmula sobre a lista `Solicitações`, diga se é delegável e, se não for, reescreva.

      ```powerfx
      // 1
      Filter('Solicitações', StartsWith('Título', txtBusca.Text))

      // 2
      Search('Solicitações', txtBusca.Text, 'Título')

      // 3
      Filter('Solicitações', IsBlank(Data))

      // 4
      SortByColumns('Solicitações', "Status", SortOrder.Ascending)
      ```

      Use a tabela da documentação do conector. Está pronto quando cada resposta citar a linha da tabela que a justifica.
    solucao: |
      1. **Delegável.** A tabela marca `StartsWith` como sim para texto.
      2. **Não delegável para o SharePoint.** `Search` não aparece na tabela do conector, embora seja delegável em outras fontes. Troque por `StartsWith`, se buscar pelo começo do título atender:

         ```powerfx
         Filter('Solicitações', StartsWith('Título', txtBusca.Text))
         ```

      3. **Não delegável.** `IsBlank` não é delegada. A forma recomendada é comparar com `Blank()`:

         ```powerfx
         Filter('Solicitações', Data = Blank())
         ```

      4. **Não delegável.** `Sort` e `SortByColumns` não funcionam com colunas complexas, e Status é uma delas. Ordene por uma coluna simples:

         ```powerfx
         SortByColumns('Solicitações', "Data", SortOrder.Descending)
         ```

      Se a ordem por situação for mesmo necessária, filtre primeiro com uma condição delegável que traga poucos itens.
---

O aplicativo passou em todos os testes. Três meses depois, a Carla procura um pedido e ele não aparece, embora esteja na lista. Ninguém mudou nada. O que mudou foi o tamanho da lista, e o aplicativo só estava olhando para o começo dela.

Esta aula mostra o que saber sobre a **lista** antes de montar um aplicativo. O Power Apps em si tem um módulo próprio, então aqui basta entender as fórmulas, sem precisar construir telas.

## Conectar a lista

O caminho mais curto está na própria lista: **Integrar > Power Apps > Criar um aplicativo**. O Power Apps gera um aplicativo que lista, mostra e edita os itens.

Para usar a lista em um aplicativo que já existe, abra **Dados > Adicionar dados > SharePoint**, escolha o site e marque a lista.

Quem usa o aplicativo acessa a lista com a **própria conta**. Sem permissão na lista, a pessoa abre o aplicativo e não vê os dados.

## Delegação: quem faz o filtro

Imagine pedir ao arquivista "os contratos de 2026". Ele procura e traz só esses. Agora imagine que ele não entenda o pedido: ele entrega as primeiras 500 pastas da estante, e você procura nelas. Se o contrato estiver na pasta 501, você não vai achar.

**Delegação** é o Power Apps passar o trabalho para a fonte de dados. Quando a fórmula é delegável, o SharePoint filtra a lista inteira e devolve só o resultado. Quando não é, o Power Apps baixa os primeiros registros e filtra no aparelho.

São **500 registros** por padrão. Em **Configurações > Geral**, o limite de linhas de dados pode subir até **2.000**. Aumentar só adia o problema.

O editor avisa com um triângulo amarelo e um sublinhado azul. Trate esse aviso como um erro, a menos que você tenha certeza de que a lista será sempre pequena.

### O que o SharePoint aceita

| Operação | Texto | Número | Data | Escolha, pessoa e pesquisa |
|---|---|---|---|---|
| `=` | Sim | Sim | Sim | Sim, pelo campo interno |
| `<`, `>`, `<>` | Não | Sim | Sim | Depende do campo interno |
| `StartsWith` | Sim | Não se aplica | Não se aplica | Não em escolha e pesquisa |
| `Sort`, `SortByColumns` | Sim | Sim | Sim | Não |
| `IsBlank` | Não | Não se aplica | Não se aplica | Não |

Outros pontos da documentação:

- Condições unidas por `And` e `Or` são delegadas. `Not` não é.
- A coluna **ID** só aceita `=`. Um filtro como `ID > 100` não é delegado.
- Se **uma** parte da fórmula não for delegável, nenhuma parte é.

A tabela muda com o tempo. Consulte a página do conector antes de decidir.

## Colunas que são registros

Texto, número e data são valores simples. Escolha, pessoa e pesquisa são **registros**: um conjunto de campos dentro de uma coluna. O Power Apps chama esses tipos de complexos.

| Coluna | Tipo | O que você quer mostrar |
|---|---|---|
| Status | Escolha | `ThisItem.Status.Value` |
| Área | Pesquisa | `ThisItem.'Área'.Value` |
| Solicitante | Pessoa | `ThisItem.Solicitante.DisplayName` |

A pesquisa tem também o campo `Id`, com o número do item na lista de origem. A pessoa tem também `Email`.

Daí vem o erro mais comum de quem começa: comparar o registro com um texto.

```powerfx
// Errado: compara um registro com um texto
Filter('Solicitações', Status = "Aberta")

// Certo: compara o texto que está dentro do registro
Filter('Solicitações', Status.Value = "Aberta")
```

Nomes com acento ou espaço ficam entre aspas simples, como `'Área'`.

### Os pedidos de quem está usando

Na coluna de pessoa, só `Email` e `DisplayName` são delegáveis. Prefira o e-mail, porque nomes se repetem. Guarde o e-mail em uma variável quando o aplicativo abrir, na propriedade `OnStart`:

```powerfx
Set(varEmail, User().Email)
```

E use a variável no filtro:

```powerfx
Filter(
    'Solicitações',
    Solicitante.Email = varEmail && Status.Value = "Aberta"
)
```

A variável é um valor fixo para todos os registros, então o SharePoint recebe um pedido simples: e-mail igual a este e situação igual a esta.

Em algumas empresas, o e-mail da pessoa é diferente do nome usado para entrar. Se o filtro voltar vazio, mostre `varEmail` em um rótulo e compare com o `Email` de um item.

### Gravar também exige um registro

Para gravar uma escolha, envie um registro com o campo `Value`:

```powerfx
Patch(
    'Solicitações',
    Defaults('Solicitações'),
    {
        'Título': "Comprar cadeira",
        Status: { Value: "Aberta" }
    }
)
```

Para oferecer as opções em uma lista suspensa, use `Choices('Solicitações'.Status)`. Se alguém acrescentar uma opção na lista, ela aparece no aplicativo sem mudar a fórmula.

## Descobrir se o aplicativo perde dados

Com dez itens de teste, uma fórmula não delegável funciona. Por isso o erro só aparece meses depois. A documentação sugere um truque: em **Configurações > Geral**, mude o limite de linhas de dados para **1**.

Tudo que não for delegável passa a trazer um único registro. Se uma tela que deveria mostrar oito pedidos mostrar um, você achou o problema. Corrija a fórmula e depois volte o limite ao valor original.

## Preparar a lista para o aplicativo

- Prefira colunas de **um valor só**. As de seleção múltipla são mais difíceis de filtrar e gravar.
- Evite colunas de pesquisa que você não precisa. Cada uma aumenta o trabalho da consulta.
- Crie índices em Status e Data. A delegação passa o filtro ao SharePoint, e lá vale o limite de 5.000 da aula anterior.

São dois limites, com duas soluções:

| Limite | De quem | Como evitar |
|---|---|---|
| 500 a 2.000 | Power Apps | Fórmula delegável |
| 5.000 | SharePoint | Primeiro filtro em coluna indexada |

## Erros comuns

- **Ignorar o triângulo amarelo.** Ele avisa que o resultado pode vir incompleto.
- **Copiar a lista inteira para uma coleção.** `ClearCollect` não é delegável e também para no limite. E uma coleção não mostra aviso.
- **Comparar um registro com um texto.** Use `.Value`, `.DisplayName` ou `.Email`.
- **Testar só com poucos itens.** Use o limite 1 antes de publicar.

## O que levar daqui

- Fórmula não delegável não fica lenta: ela devolve resultado incompleto, sem avisar o usuário.
- No SharePoint, prefira `=`, `StartsWith` e condições unidas por `And` e `Or`.
- Escolha e pesquisa têm `.Value`. Pessoa tem `.DisplayName` e `.Email`.
- Coloque o limite de linhas em 1 para encontrar problemas de delegação.
