---
titulo: Conteúdo dinâmico e expressões
resumo: Ler expressões, prever o resultado delas e entender por que datas aparecem três horas adiantadas.
nivel: basico
tipo: aula
duracaoMin: 55
objetivos:
  - Diferenciar conteúdo dinâmico de expressão
  - Prever o resultado de expressões com concat, if, empty e coalesce
  - Explicar a diferença entre converter o fuso e formatar uma data
  - Reconhecer o que faz uma expressão falhar
videos:
  - youtubeId: "qlIqL4P1Ah8"
    titulo: "Power Automate: Convertendo Time Zone UTC"
    canal: "SR. ROBÔ"
    idioma: pt
    duracaoSeg: 240
    descricao: "Em quatro minutos, converte uma data em UTC para o horário de Brasília. É curto, de 2022 e com pouco alcance, mas mostra exatamente a conversão explicada na aula."
  - youtubeId: "dmD_nymb5nM"
    titulo: "Como unir dois ou mais texto no Power Automate"
    canal: "Anete Rodrigues"
    idioma: pt
    duracaoSeg: 240
    descricao: "Usa a função concat para juntar textos, passo a passo. É de 2023 e também curto. Serve para ver onde a expressão é escrita na tela."
referencias:
  - titulo: Referência de funções em expressões
    url: https://learn.microsoft.com/pt-br/azure/logic-apps/expression-functions-reference
    descricao: Lista completa das funções, com sintaxe, exemplos e o resultado de cada um. Vale para o Power Automate.
    tipo: documentacao
  - titulo: Converter fuso horário
    url: https://learn.microsoft.com/pt-br/power-automate/convert-time-zone
    descricao: As duas formas de converter, por ação e por expressão.
    tipo: documentacao
  - titulo: Personalizar valores de data e hora
    url: https://learn.microsoft.com/pt-br/power-automate/date-time-values
    descricao: Uso de formatDateTime, com os formatos mais usados.
    tipo: documentacao
  - titulo: Introdução às expressões no Power Automate
    url: https://learn.microsoft.com/pt-br/training/modules/introduction-expressions/
    descricao: Módulo em português do Microsoft Learn. As unidades "Tipos de funções" e "Escrever expressões complexas" trazem exemplos para ler, e o teste no fim pede para reconhecer a sintaxe certa.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Uma solicitação foi criada às 22h30 de 23/12, em Brasília. O e-mail do fluxo mostra 24/12, 01:30. Por quê?"
    opcoes:
      - texto: "O fluxo demorou três horas para disparar."
        explicacao: "A data exibida é a de criação do item. O atraso do gatilho não altera esse valor."
      - texto: "O valor está em UTC e foi formatado sem conversão de fuso."
        correta: true
        explicacao: "UTC está três horas à frente de Brasília, então 22h30 vira 01h30 do dia seguinte. `formatDateTime` muda a aparência, e não o fuso."
      - texto: "O formato usou `HH` no lugar de `hh`."
        explicacao: "`HH` mostra 24 horas e `hh` mostra 12. A troca não mudaria o dia."
      - texto: "O SharePoint gravou a data errada."
        explicacao: "O instante gravado está certo. Pense em qual relógio ele foi escrito."
  - tipo: quiz
    enunciado: |
      O gatilho trouxe `Title` = `''` (texto vazio) e `Comentario` = nulo. Quais são os resultados?

      ```text
      A: coalesce(triggerOutputs()?['body/Title'], 'Sem título')
      B: coalesce(triggerOutputs()?['body/Comentario'], 'Sem comentário')
      ```
    opcoes:
      - texto: "A: `Sem título`. B: `Sem comentário`."
        explicacao: "Um dos dois está certo. Releia o que o `coalesce` considera ausente."
      - texto: "A: `Sem título`. B: erro, porque o valor é nulo."
        explicacao: "Lidar com nulo é justamente a função do `coalesce`. E o caso A também merece outra olhada."
      - texto: "A: texto vazio. B: nulo."
        explicacao: "Em B, o primeiro valor é nulo, e a função passa para o seguinte."
      - texto: "A: texto vazio. B: `Sem comentário`."
        correta: true
        explicacao: "`coalesce` devolve o primeiro valor que não é nulo, e texto vazio não é nulo. Para cobrir os dois casos, a saída é `if` com `empty`."
  - tipo: quiz
    enunciado: "Qual expressão mostra a hora atual de Brasília?"
    opcoes:
      - texto: "`formatDateTime(utcNow(), 'HH:mm', 'pt-br')`"
        explicacao: "O terceiro parâmetro é o idioma, que muda nomes de meses e dias. O horário continua em UTC."
      - texto: "`convertTimeZone(utcNow(), 'E. South America Standard Time', 'UTC', 'HH:mm')`"
        explicacao: "Os fusos estão invertidos. Assim, três horas são somadas em vez de subtraídas."
      - texto: "`convertTimeZone(utcNow(), 'UTC', 'E. South America Standard Time', 'HH:mm')`"
        correta: true
        explicacao: "A ordem é valor, fuso de origem, fuso de destino e formato. O nome do fuso é o do Windows, em inglês."
      - texto: "`convertTimeZone(utcNow(), 'UTC', 'Brasília', 'HH:mm')`"
        explicacao: "`Brasília` não é um nome de fuso reconhecido. A expressão falha."
  - tipo: quiz
    enunciado: |
      Em um fluxo, o item tem `Title` = `Trocar monitor` e Status = `Em análise`. O que esta expressão devolve?

      ```text
      concat(
        triggerOutputs()?['body/Title'],
        ': ',
        if(equals(triggerOutputs()?['body/Status/Value'], 'Aberta'), 'aguardando', 'em andamento')
      )
      ```
    opcoes:
      - texto: "`Trocar monitor: em andamento`"
        correta: true
        explicacao: "A comparação é falsa, porque o Status não é `Aberta`. O `if` devolve o terceiro parâmetro, e o `concat` junta tudo."
      - texto: "`Trocar monitor: aguardando`"
        explicacao: "Esse é o valor devolvido quando a pergunta do `if` é verdadeira. Compare o Status do item com o texto da expressão."
      - texto: "`Trocar monitor: Em análise`"
        explicacao: "O Status entra só na comparação. Quem aparece no texto é um dos dois valores escritos no `if`."
      - texto: "`Trocar monitor: false`"
        explicacao: "O resultado da comparação fica dentro do `if`. Ele escolhe um dos valores, mas não é exibido."
  - tipo: quiz
    enunciado: "O corpo do e-mail chegou assim: `concat('Olá, ', triggerOutputs()?['body/Title'])`. O que aconteceu?"
    opcoes:
      - texto: "O campo `Title` estava vazio naquele item."
        explicacao: "Com o título vazio, sairia só `Olá, `. Aqui aparece o próprio código."
      - texto: "A expressão foi digitada como texto comum, e não como expressão."
        correta: true
        explicacao: "O Power Automate só calcula o que foi inserido pelo editor de expressões. O que é digitado direto no campo sai do jeito que está."
      - texto: "Faltou usar aspas duplas nos textos."
        explicacao: "É o contrário: textos em expressões usam aspas simples, como aqui."
      - texto: "O Outlook não consegue exibir o resultado de funções."
        explicacao: "O Outlook recebe só o resultado final, em texto. O cálculo deveria ter acontecido antes, no fluxo."
  - tipo: quiz
    enunciado: "A coluna Data guarda só o dia, `2026-12-23`. Um fluxo aplica `convertTimeZone`, de UTC para Brasília, com o formato `dd/MM/yyyy`. O que aparece?"
    opcoes:
      - texto: "`23/12/2026`, porque sem hora não há o que converter."
        explicacao: "A função precisa de um instante, e assume uma hora quando ela não é informada. Pense em qual."
      - texto: "`24/12/2026`, porque a conversão soma três horas."
        explicacao: "Brasília está atrás de UTC, então a conversão de UTC para Brasília subtrai."
      - texto: "`22/12/2026`, porque a data é lida como meia-noite em UTC."
        correta: true
        explicacao: "Meia-noite de 23/12 em UTC são 21h de 22/12 em Brasília. Para colunas só de data, basta `formatDateTime`."
---

O e-mail do fluxo saiu assim: "Solicitação criada em 2026-12-24T01:30:00Z". Quem recebeu não entendeu o formato, e a data ainda parece errada, porque a pessoa criou o item na noite do dia 23. Os dados estão certos. Falta transformá-los em algo que se leia.

## Conteúdo dinâmico traz o valor, expressão transforma

**Conteúdo dinâmico** é o valor que uma etapa anterior produziu: o título do item, o e-mail do solicitante, o ID. Na tela, ele é escolhido em uma lista.

**Expressão** é uma fórmula que calcula ou transforma valores, como as de uma planilha.

Os dois têm a mesma natureza. Quando alguém escolhe **Título** no gatilho, o Power Automate grava por baixo uma expressão:

```text
triggerOutputs()?['body/Title']
```

Saber disso ajuda a ler expressões prontas:

- `triggerOutputs()` são as saídas do gatilho.
- `outputs('Obter_item')` são as saídas da ação chamada "Obter item". Espaços viram sublinhado.
- `?['body/Title']` pega um campo. O `?` diz para devolver nulo se o campo não existir, em vez de parar com erro.

## As regras de escrita

Textos vão entre aspas simples: `'Aberta'`. Aspas duplas dão erro. Os parâmetros são separados por vírgula, e não por ponto e vírgula, como no Excel em português. Os nomes das funções ficam em inglês mesmo com o portal em português.

Expressões se leem de dentro para fora, como em matemática. Primeiro resolva a função mais interna, depois a que está em volta dela.

## Juntar, decidir e proteger

Os exemplos abaixo usam um item com estes valores:

| Campo | Valor |
|---|---|
| ID | 42 |
| Title | `Trocar monitor` |
| Status/Value | `Aberta` |
| Solicitante/DisplayName | nulo |

**concat** junta textos, e **if** escolhe entre dois valores. O primeiro parâmetro do `if` é a pergunta, o segundo é o valor para "sim" e o terceiro, para "não". **equals** compara e responde verdadeiro ou falso:

```text
concat('Solicitação ', triggerOutputs()?['body/ID'], ' recebida')
→ Solicitação 42 recebida

if(equals(triggerOutputs()?['body/Status/Value'], 'Aberta'), 'Aguardando', 'Em andamento')
→ Aguardando
```

**coalesce** devolve o primeiro valor que não é nulo. Serve para dar um padrão quando o campo pode faltar:

```text
coalesce(triggerOutputs()?['body/Solicitante/DisplayName'], 'Sem solicitante')
→ Sem solicitante
```

**empty** responde se o valor está vazio, e aceita tanto nulo quanto texto sem nenhum caractere. A diferença entre os dois é a armadilha mais comum desta aula:

| Valor do campo | `coalesce(campo, 'padrão')` | `if(empty(campo), 'padrão', campo)` |
|---|---|---|
| `Ana` | `Ana` | `Ana` |
| nulo | `padrão` | `padrão` |
| `''` (texto vazio) | texto vazio | `padrão` |

Um campo de texto apagado à mão pode chegar vazio em vez de nulo. Nesse caso, só a segunda forma coloca o valor padrão.

## Datas: converter o fuso e depois formatar

O Power Automate trabalha em **UTC**, o horário de referência mundial. Brasília está três horas atrás. A letra `Z` no fim de `2026-12-24T01:30:00Z` indica UTC.

São duas operações diferentes. **Formatar** muda a aparência. **Converter** muda o relógio de referência. Veja as duas sobre o mesmo instante:

```text
formatDateTime('2026-12-24T01:30:00Z', 'dd/MM/yyyy HH:mm')
→ 24/12/2026 01:30

convertTimeZone('2026-12-24T01:30:00Z', 'UTC', 'E. South America Standard Time', 'dd/MM/yyyy HH:mm')
→ 23/12/2026 22:30
```

A primeira ficou bonita e continua errada para quem está no Brasil. A segunda está certa. `E. South America Standard Time` é o nome que o Windows dá ao horário de Brasília, e a expressão só aceita esses nomes em inglês. A função **utcNow** devolve o momento atual, também em UTC.

No formato, maiúsculas importam: `MM` é mês e `mm` é minuto. `HH` vai de 0 a 23, e `hh` vai de 1 a 12.

## Uma mensagem montada em duas etapas

```text
Gatilho: Quando um item é criado
  1. Compor "Criada_em"
     convertTimeZone(triggerOutputs()?['body/Created'], 'UTC', 'E. South America Standard Time', 'dd/MM/yyyy HH:mm')
  2. Compor "Mensagem"
     concat('A solicitação "', triggerOutputs()?['body/Title'], '" foi aberta em ', outputs('Criada_em'), '.')
```

A ação **Compor** (Compose) só calcula e guarda um valor. No histórico, a execução mostra:

| Etapa | Saída |
|---|---|
| Criada_em | `23/12/2026 22:30` |
| Mensagem | `A solicitação "Trocar monitor" foi aberta em 23/12/2026 22:30.` |

Daria para escrever tudo em uma expressão só. A vantagem de separar é o diagnóstico: cada resultado intermediário fica visível. Uma expressão gigante que falha não diz em qual pedaço falhou.

## Confusões comuns

**Converter uma data que não tem hora.** Uma coluna só de data guarda `2026-12-23`. Ao converter, ela é lida como meia-noite em UTC e vira 21h do dia 22. Para esse tipo de coluna, use apenas `formatDateTime`.

**Converter duas vezes.** Um valor que já passou por `convertTimeZone` não está mais em UTC. Converter de novo tira mais três horas. O costume seguro é guardar em UTC e converter só na hora de mostrar.

**Expressão digitada como texto.** Se o e-mail chega com `concat(...)` escrito, ela foi digitada no campo comum, e não no editor de expressões. O fluxo não acusa erro, porque para ele aquilo é só texto.

**Achar que o idioma muda a hora.** `formatDateTime` aceita um idioma, como `'pt-br'`. Ele traduz "Wednesday" para "quarta-feira", e o relógio continua o mesmo.

## O que levar daqui

- Conteúdo dinâmico busca o valor, e expressão o transforma. Leia expressões de dentro para fora.
- O `?` antes do campo evita erro quando ele não existe.
- `coalesce` trata nulo. Para tratar também texto vazio, a combinação é `if` com `empty`.
- Formatar muda a aparência, e converter muda o fuso. Datas vêm em UTC.
- Cálculos divididos em ações **Compor** ficam visíveis no histórico.
