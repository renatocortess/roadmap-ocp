---
titulo: Conteúdo dinâmico e expressões
resumo: Usar valores de etapas anteriores, transformá-los com expressões e mostrar datas no horário de Brasília.
nivel: basico
tipo: aula
duracaoMin: 110
objetivos:
  - Diferenciar conteúdo dinâmico de expressão
  - Escrever expressões com concat, if e coalesce
  - Converter uma data de UTC para o horário de Brasília e formatá-la
  - Evitar que um valor nulo quebre uma expressão
videos:
  - youtubeId: "qlIqL4P1Ah8"
    titulo: "Power Automate: Convertendo Time Zone UTC"
    canal: "SR. ROBÔ"
    idioma: pt
    duracaoSeg: 240
    descricao: "Em quatro minutos, converte uma data em UTC para o horário de Brasília. É curto, de 2022 e com pouco alcance, mas mostra exatamente a conversão usada na aula."
  - youtubeId: "dmD_nymb5nM"
    titulo: "Como unir dois ou mais texto no Power Automate"
    canal: "Anete Rodrigues"
    idioma: pt
    duracaoSeg: 240
    descricao: "Usa a função concat para juntar textos, passo a passo. É de 2023 e também curto. Veja antes de montar a mensagem de confirmação."
referencias:
  - titulo: Referência de funções em expressões
    url: https://learn.microsoft.com/pt-br/azure/logic-apps/expression-functions-reference
    descricao: Lista completa das funções, com sintaxe e exemplos. Vale para o Power Automate.
    tipo: documentacao
  - titulo: Converter fuso horário
    url: https://learn.microsoft.com/pt-br/power-automate/convert-time-zone
    descricao: As duas formas de converter, por ação e por expressão.
    tipo: documentacao
  - titulo: Personalizar valores de data e hora
    url: https://learn.microsoft.com/pt-br/power-automate/date-time-values
    descricao: Uso de formatDateTime no designer, com os formatos mais usados.
    tipo: documentacao
  - titulo: Nomes de fuso horário do Windows
    url: https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/default-time-zones
    descricao: Tabela em inglês com os nomes que a expressão aceita. A versão em português traduz os nomes, e os traduzidos não funcionam.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Uma solicitação foi criada às 22h30 de 23/12 em Brasília. O e-mail do fluxo mostra 24/12, 01:30. Por quê?"
    opcoes:
      - texto: "O valor está em UTC e foi formatado sem conversão de fuso."
        correta: true
        explicacao: "UTC está três horas à frente de Brasília, então 22h30 vira 01h30 do dia seguinte. `formatDateTime` muda a aparência, e não o fuso."
      - texto: "O fluxo demorou três horas para disparar."
        explicacao: "A data exibida é a de criação do item. O atraso do gatilho não altera esse valor."
      - texto: "O formato usou `HH` no lugar de `hh`."
        explicacao: "`HH` mostra 24 horas e `hh` mostra 12. A troca não mudaria o dia."
  - tipo: quiz
    enunciado: "O campo Comentário veio como texto vazio (`''`). O que devolve `coalesce(<Comentário>, 'Sem comentário')`?"
    opcoes:
      - texto: "`Sem comentário`"
        explicacao: "Isso aconteceria se o valor fosse nulo. Texto vazio não é nulo para o `coalesce`."
      - texto: "Um erro, porque o primeiro valor é inválido."
        explicacao: "Texto vazio é um valor válido. A função aceita qualquer tipo."
      - texto: "Texto vazio."
        correta: true
        explicacao: "`coalesce` devolve o primeiro valor que não é nulo, e `''` não é nulo. Para cobrir os dois casos, use `if(empty(...), ..., ...)`."
  - tipo: quiz
    enunciado: "Qual expressão mostra a hora atual de Brasília?"
    opcoes:
      - texto: "`formatDateTime(utcNow(), 'HH:mm', 'pt-br')`"
        explicacao: "O terceiro parâmetro é o idioma, que muda nomes de meses e dias. O horário continua em UTC."
      - texto: "`convertTimeZone(utcNow(), 'UTC', 'E. South America Standard Time', 'HH:mm')`"
        correta: true
        explicacao: "Informa a origem, o destino e o formato. O nome do fuso é o do Windows, em inglês."
      - texto: "`convertTimeZone(utcNow(), 'E. South America Standard Time', 'UTC', 'HH:mm')`"
        explicacao: "Os fusos estão invertidos. Aqui você soma três horas ao valor em vez de subtrair."
      - texto: "`convertTimeZone(utcNow(), 'UTC', 'Brasília', 'HH:mm')`"
        explicacao: "`Brasília` não é um nome de fuso reconhecido. A expressão falha."
  - tipo: pratico
    enunciado: |
      Crie um fluxo instantâneo com uma entrada de texto **opcional** chamada `Nome`. Em uma ação **Compor**, gere uma frase como esta:

      ```text
      Olá, Ana. Hoje é quarta-feira, 23/12/2026, 15:40.
      ```

      Se o nome não for preenchido, a frase deve começar com `Olá, colega.` Está pronto quando os dois casos funcionarem e a hora for a do seu relógio, considerando o horário de Brasília.
    solucao: |
      ```text
      concat(
        'Olá, ',
        if(empty(triggerBody()?['text']), 'colega', triggerBody()?['text']),
        '. Hoje é ',
        formatDateTime(convertTimeZone(utcNow(), 'UTC', 'E. South America Standard Time'), 'dddd, dd/MM/yyyy, HH:mm', 'pt-br'),
        '.'
      )
      ```

      `text` é o nome interno da primeira entrada de texto do gatilho. Se o seu for diferente, use o conteúdo dinâmico dentro do editor de expressão.

      `empty` cobre tanto o nulo quanto o texto vazio, o que o `coalesce` não faria. A conversão de fuso vem primeiro, e o `formatDateTime` por fora existe por causa do idioma: `convertTimeZone` aceita formato, mas não aceita localidade.
---

O e-mail do seu fluxo saiu assim: "Solicitação criada em 2026-12-24T01:30:00Z". Quem recebeu não entendeu o formato, e a data ainda parece errada, porque a pessoa criou o item na noite do dia 23. Os dados estão certos. Falta transformá-los em algo que se leia.

## Conteúdo dinâmico traz o valor, expressão transforma

**Conteúdo dinâmico** é o valor que uma etapa anterior produziu: o título do item, o e-mail do solicitante, o ID. Você escolhe na lista, pelo ícone de raio.

**Expressão** é uma fórmula que calcula ou transforma valores. Você a escreve pelo ícone **fx**, no mesmo campo.

Os dois têm a mesma natureza. Quando você escolhe **Título** no gatilho, o designer grava por baixo uma expressão:

```text
triggerOutputs()?['body/Title']
```

Saber disso ajuda a ler expressões prontas:

- `triggerOutputs()` são as saídas do gatilho.
- `outputs('Obter_item')` são as saídas da ação chamada "Obter item". Espaços viram sublinhado.
- `?['body/Title']` pega um campo. O `?` diz para devolver nulo se o campo não existir, em vez de parar com erro.

Dentro do editor de expressão, você pode alternar para o conteúdo dinâmico e inserir o campo sem decorar o caminho.

## As regras de escrita

Textos vão entre aspas simples: `'Aberta'`. Aspas duplas dão erro. Se o texto contém uma aspa simples, dobre-a. Separe os parâmetros com vírgula, e não com ponto e vírgula, como no Excel em português. Os nomes das funções ficam em inglês mesmo com o portal em português.

## Juntar, decidir e proteger

**concat** junta textos:

```text
concat('Solicitação ', triggerOutputs()?['body/ID'], ' recebida')
```

**if** escolhe entre dois valores. O primeiro parâmetro é a pergunta:

```text
if(equals(triggerOutputs()?['body/Status/Value'], 'Aberta'), 'Aguardando', 'Em andamento')
```

**coalesce** devolve o primeiro valor que não é nulo, o que serve para dar um padrão:

```text
coalesce(triggerOutputs()?['body/Solicitante/DisplayName'], 'Sem solicitante')
```

Texto vazio não é nulo. Se o campo pode vir vazio, combine `if` com `empty`:

```text
if(empty(triggerOutputs()?['body/Title']), 'Sem título', triggerOutputs()?['body/Title'])
```

## Datas: converter o fuso e depois formatar

O Power Automate trabalha em **UTC**, o horário de referência mundial. Brasília está três horas atrás. A letra `Z` no fim de `2026-12-24T01:30:00Z` indica UTC.

**utcNow** devolve o momento atual em UTC. **formatDateTime** muda a aparência:

```text
formatDateTime('2026-12-24T01:30:00Z', 'dd/MM/yyyy HH:mm')
```

O resultado é `24/12/2026 01:30`. Bonito, e ainda errado para quem está no Brasil. **convertTimeZone** corrige:

```text
convertTimeZone('2026-12-24T01:30:00Z', 'UTC', 'E. South America Standard Time', 'dd/MM/yyyy HH:mm')
```

Agora sai `23/12/2026 22:30`. `E. South America Standard Time` é o nome que o Windows dá ao horário de Brasília. Para quem está em Manaus, o nome é `SA Western Standard Time`.

No formato, maiúsculas importam: `MM` é mês e `mm` é minuto; `HH` vai de 0 a 23 e `hh` vai de 1 a 12.

Se preferir não escrever a expressão, existe a ação **Converter fuso horário** (Convert time zone), em que você escolhe os fusos em uma lista.

## Exemplo completo: a mensagem de confirmação

Abra o fluxo `Estudo - Nova solicitação`, da aula 1.

1. Adicione uma ação **Compor** e mude o nome dela para `Criada_em`. Renomear antes de usar evita expressões cheias de nomes genéricos.
2. Em entradas, use **fx** e escreva:

```text
convertTimeZone(triggerOutputs()?['body/Created'], 'UTC', 'E. South America Standard Time', 'dd/MM/yyyy HH:mm')
```

3. Adicione outra **Compor**, chamada `Mensagem`:

```text
concat('A solicitação "', triggerOutputs()?['body/Title'], '" foi aberta em ', outputs('Criada_em'), '.')
```

4. Salve, crie um item na lista e abra a execução. Confira a saída de cada **Compor**.

Usar uma **Compor** por parte do cálculo permite ver o resultado intermediário no histórico. Uma expressão gigante que falha não diz em qual pedaço falhou.

## Erros comuns

**Converter uma data que não tem hora.** A coluna Data da lista guarda só o dia, por exemplo `2026-12-23`. Se você aplicar a conversão, ela é lida como meia-noite em UTC e vira 22/12 às 21h. Para colunas só de data, use apenas `formatDateTime`.

**Converter duas vezes.** Se um valor já passou por `convertTimeZone`, ele não está mais em UTC. Guarde as datas em UTC e converta só na hora de mostrar.

**Expressão digitada como texto.** Se o e-mail chega com `concat(...)` escrito, ela foi digitada no campo. Apague e insira pelo **fx**.

**Renomear a ação depois.** Expressões escritas à mão citam o nome da ação. Após renomear, confira se elas acompanharam.

## O que levar daqui

- Conteúdo dinâmico busca o valor, e expressão o transforma.
- O `?` antes do campo evita erro quando ele não existe.
- `coalesce` trata nulo. Para texto vazio, use `empty`.
- Datas vêm em UTC: converta com `convertTimeZone` e o nome do fuso em inglês.
- Divida cálculos longos em ações **Compor**, que ficam visíveis no histórico.
