---
titulo: Aplicar a cada, filtros e limites
resumo: Entender quanto custa percorrer uma lista e escolher entre laço, filtro na origem e operações de dados.
nivel: intermediario
tipo: aula
duracaoMin: 55
objetivos:
  - Calcular quantas ações um laço consome
  - Interpretar um filtro OData e prever quais itens ele devolve
  - Escolher entre laço, Filtrar matriz e Selecionar
  - Explicar o efeito da Contagem superior, da paginação e da concorrência
videos:
  - youtubeId: "kyVR3MPhVUs"
    titulo: "Power Automate - #01 - CRIANDO UM FLUXO AGENDADO PARA ANIVERSARIANTES DO MÊS"
    canal: "Renato Romão"
    idioma: pt
    duracaoSeg: 882
    descricao: "Fluxo agendado que busca itens de uma lista e percorre cada um com Aplicar a cada, estrutura parecida com a do exemplo da aula. É de 2022 e mostra o designer antigo."
referencias:
  - titulo: Obter itens e Obter arquivos em detalhe
    url: https://learn.microsoft.com/pt-br/sharepoint/dev/business-apps/power-automate/guidance/working-with-get-items-and-get-files
    descricao: Filtros OData, ordenação, quantidade de itens e paginação.
    tipo: documentacao
  - titulo: Operações de dados
    url: https://learn.microsoft.com/pt-br/power-automate/data-operations
    descricao: Compor, Selecionar, Filtrar matriz, Unir e as tabelas em HTML e CSV.
    tipo: documentacao
  - titulo: Limites de fluxos
    url: https://learn.microsoft.com/pt-br/power-automate/limits-and-config
    descricao: Números atuais de itens por laço, paginação, ações por dia e outros.
    tipo: documentacao
  - titulo: Solução de problemas de fluxos de execução lenta
    url: https://learn.microsoft.com/pt-br/training/modules/troubleshoot-slow-flows/
    descricao: Módulo curto em português do Microsoft Learn. Leia a unidade "Reprojetar seu fluxo", que trata de laços e filtros, e responda ao teste no fim.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Um laço **Aplicar a cada** tem 3 ações e percorre 200 itens. Quantas ações ele consome, contando o próprio laço?"
    opcoes:
      - texto: "4"
        explicacao: "Essa é a quantidade de caixas no desenho. As ações de dentro se repetem a cada item."
      - texto: "203"
        explicacao: "Você somou itens e ações. Cada item passa por todas as ações do laço."
      - texto: "601"
        correta: true
        explicacao: "São 200 voltas com 3 ações, ou 600, mais o próprio laço."
      - texto: "201"
        explicacao: "Isso valeria para um laço com uma única ação dentro."
  - tipo: quiz
    enunciado: "A lista tem 3.000 itens, e 40 estão com Status `Aberta`. O fluxo avisa o responsável de cada um desses 40. Qual desenho consome menos?"
    opcoes:
      - texto: "**Obter itens** com o filtro `Status eq 'Aberta'` e um laço sobre o que voltou."
        correta: true
        explicacao: "O SharePoint entrega apenas os 40 itens. Menos dados trafegam, e o laço dá 40 voltas."
      - texto: "**Obter itens** sem filtro, e uma **Condição** sobre o Status dentro do laço."
        explicacao: "São 3.000 voltas com pelo menos uma ação cada. O resultado sai certo, com um custo enorme."
      - texto: "**Obter itens** sem filtro, seguido de **Filtrar matriz** antes do laço."
        explicacao: "Já evita as voltas inúteis, mas ainda busca 3.000 itens para jogar 2.960 fora."
      - texto: "**Obter itens** sem filtro, com o laço em concorrência 50."
        explicacao: "A concorrência encurta o tempo, mas a quantidade de voltas e de ações é a mesma."
  - tipo: quiz
    enunciado: |
      A lista tem estes itens:

      | ID | Status | Data |
      |---|---|---|
      | 1 | Aberta | 2026-12-01 |
      | 2 | Em análise | 2026-12-02 |
      | 3 | Aberta | 2026-12-10 |
      | 4 | Aberta | 2026-12-15 |

      Quais voltam com o filtro `Status eq 'Aberta' and Data lt '2026-12-10'`?
    opcoes:
      - texto: "1 e 3"
        explicacao: "`lt` quer dizer \"menor que\". Verifique o que acontece quando as datas são iguais."
      - texto: "Só o 1"
        correta: true
        explicacao: "É o único com Status `Aberta` e data anterior a 10/12. O 3 tem exatamente a data do limite, e `lt` não inclui a igualdade."
      - texto: "1 e 2"
        explicacao: "Os dois têm data anterior, mas o `and` exige as duas condições."
      - texto: "3 e 4"
        explicacao: "Esse seria o resultado com `ge`, que significa \"maior ou igual\"."
  - tipo: quiz
    enunciado: "Um relatório mostra 100 solicitações, e a lista tem 450. A ação **Obter itens** está com as opções padrão, e nenhuma etapa falhou. Qual é a causa mais provável?"
    opcoes:
      - texto: "A conexão só tem permissão para ver 100 itens."
        explicacao: "Permissão até poderia esconder itens, mas o número redondo aponta para outra coisa."
      - texto: "A licença do Microsoft 365 limita cada consulta a 100 itens."
        explicacao: "A licença muda o limite da paginação e do laço. Aqui a causa é igual para todas as licenças."
      - texto: "O laço parou sozinho ao chegar no item 100."
        explicacao: "Um laço percorre tudo o que recebe. A pergunta é quantos itens ele recebeu."
      - texto: "A **Contagem superior** não foi preenchida."
        correta: true
        explicacao: "Sem ela, a ação devolve 100 itens. O fluxo não acusa erro, por isso a falta passa despercebida."
  - tipo: quiz
    enunciado: "É preciso enviar **um único** e-mail com uma tabela de solicitações abertas, só com as colunas Título e Data. Os itens já vieram filtrados. Qual sequência resolve?"
    opcoes:
      - texto: "**Selecionar** as duas colunas, **Criar tabela HTML** e enviar o e-mail."
        correta: true
        explicacao: "Cada ação trabalha sobre a lista inteira e conta uma vez, para qualquer quantidade de itens."
      - texto: "**Aplicar a cada** com **Enviar um email (V2)** dentro."
        explicacao: "Assim sai um e-mail por item. O pedido é um e-mail só."
      - texto: "**Filtrar matriz** pelas duas colunas e enviar o e-mail."
        explicacao: "Filtrar matriz escolhe linhas. A tarefa aqui é escolher colunas e montar uma tabela."
      - texto: "**Aplicar a cada** somando texto em uma variável, e o e-mail depois do laço."
        explicacao: "Chega ao resultado, mas gasta pelo menos uma ação por item sem necessidade."
  - tipo: quiz
    enunciado: "Um laço com concorrência 20 usa **Definir variável** e, na ação seguinte, lê essa variável para montar o e-mail. Alguns e-mails saem com dados de outra pessoa. Por quê?"
    opcoes:
      - texto: "A concorrência máxima é 10, e o excesso mistura os dados."
        explicacao: "A concorrência aceita de 1 a 50. O número está dentro do permitido."
      - texto: "Faltou inicializar a variável dentro do laço, uma vez por volta."
        explicacao: "Isso nem é permitido. A inicialização fica no nível principal do fluxo."
      - texto: "A variável é uma só, e as voltas simultâneas a sobrescrevem."
        correta: true
        explicacao: "Uma volta grava, e outra lê antes da hora. Uma ação **Compor** dentro do laço evita isso, porque cada volta tem a sua."
      - texto: "O Outlook trocou a ordem de entrega das mensagens."
        explicacao: "A ordem de entrega não mudaria o conteúdo de cada mensagem."
---

O fluxo que resume as solicitações abertas funcionava com 30 itens. Com 3.000, leva uma hora, para no meio e às vezes manda dados incompletos. O desenho era o problema desde o começo, e o volume só o revelou.

## O que o laço faz e quanto custa

**Aplicar a cada** (Apply to each) repete um conjunto de ações para cada item de uma lista:

```text
Obter itens (3 itens: Ana, Bruno, Carla)
Aplicar a cada
  1. Compor "Texto"
  2. Enviar um email (V2)
```

São três voltas. Na primeira, "item atual" é o da Ana, na segunda, o do Bruno, e assim por diante. Saem três e-mails.

Cada ação executada conta em um limite diário, que depende da licença. A conta de um laço é:

```text
itens x ações dentro do laço + 1 (o próprio laço)

3 itens     x 2 ações + 1 = 7
10 itens    x 2 ações + 1 = 21
3.000 itens x 2 ações + 1 = 6.001
```

No perfil de licença mais baixo, que inclui o Microsoft 365, a documentação informa hoje um limite de 10.000 por dia. O último laço, executado duas vezes no mesmo dia, já não cabe. Nesse perfil, um único laço também não percorre mais de 5.000 itens.

Por isso, a pergunta que importa é quantos itens precisam mesmo chegar até ele.

## Filtrar na origem com OData

**OData** é um padrão para escrever filtros em consultas. Na ação **Obter itens** (Get items), o campo **Filtrar Consulta** recebe esse filtro, e o SharePoint devolve só o que interessa:

```text
Status eq 'Aberta'
```

Os operadores são siglas em inglês:

| Operador | Significado |
|---|---|
| `eq`, `ne` | igual, diferente |
| `gt`, `ge` | maior, maior ou igual |
| `lt`, `le` | menor, menor ou igual |
| `and`, `or` | e, ou |
| `startswith(Title, 'A')` | começa com |

Texto e data vão entre aspas simples, e número vai sem. Para uma coluna de pesquisa, a coluna da lista de origem vem depois da barra: `Area/Title eq 'TI'`.

O filtro usa o **nome interno** da coluna, definido na criação, que não muda quando ela é renomeada. "Título", por exemplo, é `Title`. Espaços e acentos viram códigos, como `_x0020_` para o espaço. Quando um filtro que parece certo dá erro de coluna inexistente, o nome interno é o primeiro suspeito.

## Os 100 itens que ninguém avisa

A ação **Obter itens** devolve, por padrão, só 100 itens. Não há erro nem alerta, e o relatório sai incompleto. O campo **Contagem superior** (Top Count) aumenta esse número até 5.000.

Acima disso entra a **paginação**, em que a ação busca várias páginas até um limite definido. Ela faz diferença até com filtro: em listas com mais de 5.000 itens, sem paginação, a consulta pode voltar vazia quando nenhum item correspondente está entre os primeiros 5.000. No perfil mais baixo, o limite da paginação também é 5.000.

## Transformar sem laço

Três ações trabalham sobre a lista inteira e contam como uma só cada:

- **Filtrar matriz** (Filter array) reduz as linhas. Matriz é o nome técnico de uma lista de valores.
- **Selecionar** (Select) mantém as linhas e escolhe as colunas.
- **Criar tabela HTML** (Create HTML table) transforma o resultado em tabela para e-mail.

Veja a mesma lista passando pelas duas primeiras. A entrada:

| Title | Status | Data |
|---|---|---|
| Trocar monitor | Aberta | 2026-12-01 |
| Comprar cadeiras | Em análise | 2026-12-02 |
| Acesso ao relatório | Aberta | 2026-12-10 |

Depois de **Filtrar matriz**, com Status igual a `Aberta`, sobram duas linhas e as três colunas. Depois de **Selecionar**, com Título e Data formatada:

| Título | Data |
|---|---|
| Trocar monitor | 01/12/2026 |
| Acesso ao relatório | 10/12/2026 |

Um e-mail com essa tabela custa as mesmas poucas ações com 2 linhas ou com 2.000.

O laço continua necessário quando cada item pede uma **ação própria em outro serviço**, como atualizar o registro ou avisar uma pessoa diferente:

| A tarefa | Precisa de laço? |
|---|---|
| Um e-mail com a lista toda | Não |
| Contar quantas estão abertas | Não: `length()` conta os itens |
| Um e-mail para cada solicitante | Sim |
| Mudar o status de cada item | Sim |

Se a lista vier vazia, o laço dá zero voltas e não gera erro.

## Concorrência: várias voltas ao mesmo tempo

Por padrão, as voltas acontecem em ordem, uma depois da outra. A **concorrência** permite de 1 a 50 ao mesmo tempo. Ela reduz a espera, e não a quantidade de ações. Também aumenta a chance de esbarrar no limite do conector, que no SharePoint é de 600 chamadas por minuto por conexão.

Ela só serve quando as voltas não dependem umas das outras. Uma variável é única para o fluxo todo, e voltas simultâneas gravam por cima:

```text
Volta 1 (Ana)    Definir variável nome = "Ana"
Volta 2 (Bruno)  Definir variável nome = "Bruno"
Volta 1 (Ana)    Enviar e-mail para Ana, com o texto "Olá, Bruno"
```

Com uma **Compor** dentro do laço, cada volta tem a própria saída, e a mistura não acontece.

## Confusões comuns

**Condição como primeira ação do laço.** Quase sempre, é sinal de que o filtro deveria estar em **Obter itens**.

**Laço dentro de laço.** 100 itens com 100 voltas internas dão 10.000 voltas. Um filtro costuma eliminar o laço de dentro.

**"Filtrar matriz e o filtro OData são a mesma coisa."** O resultado pode ser igual, mas o lugar muda. O OData filtra no SharePoint, antes de os dados virem. Filtrar matriz trabalha sobre o que já veio, inclusive sobre os 100 itens do padrão.

## O que levar daqui

- O custo de um laço é itens vezes ações, mais um.
- Filtre na origem, com OData, antes de pensar em laço.
- **Obter itens** devolve 100 itens por padrão, sem avisar.
- **Selecionar**, **Filtrar matriz** e **Criar tabela HTML** contam uma ação cada, para qualquer tamanho de lista.
- Concorrência acelera voltas independentes e não combina com variáveis.
