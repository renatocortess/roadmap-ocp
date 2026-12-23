---
titulo: Aplicar a cada, filtros e limites
resumo: Percorrer listas com eficiência, filtrando na origem e trocando laços por operações de dados.
nivel: intermediario
tipo: aula
duracaoMin: 115
objetivos:
  - Filtrar itens do SharePoint na origem com uma consulta OData
  - Substituir laços por Filtrar matriz e Selecionar quando couber
  - Configurar paginação e concorrência sabendo o efeito de cada uma
  - Estimar quantas ações um laço consome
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
  - titulo: Execução paralela e concorrência
    url: https://learn.microsoft.com/pt-br/power-automate/guidance/coding-guidelines/implement-parallel-execution
    descricao: Quando a concorrência ajuda, com tempos medidos.
    tipo: documentacao
  - titulo: Limites de fluxos
    url: https://learn.microsoft.com/pt-br/power-automate/limits-and-config
    descricao: Números atuais de itens por laço, paginação, ações por dia e outros.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "A lista tem 3.000 itens, e 40 estão com Status `Aberta`. Qual desenho consome menos?"
    opcoes:
      - texto: "Obter todos os itens, percorrer com **Aplicar a cada** e testar o Status em uma **Condição**."
        explicacao: "São 3.000 voltas com pelo menos uma ação cada. O resultado sai certo, com um custo enorme."
      - texto: "Obter todos os itens e usar **Filtrar matriz** antes do laço."
        explicacao: "Já evita as voltas inúteis, mas ainda busca 3.000 itens para jogar 2.960 fora."
      - texto: "Obter com o filtro `Status eq 'Aberta'` e percorrer só o que voltou."
        correta: true
        explicacao: "O SharePoint entrega apenas os 40 itens. Menos dados trafegam e o laço dá 40 voltas."
  - tipo: quiz
    enunciado: "A ação **Obter itens**, com as opções padrão, devolveu 100 itens de uma lista com 450. O que houve?"
    opcoes:
      - texto: "100 é a quantidade padrão da ação, e é preciso aumentá-la."
        correta: true
        explicacao: "Defina a Contagem superior, que vai até 5.000. O fluxo não acusa erro, por isso a falta passa despercebida."
      - texto: "A conexão só tem permissão para ver 100 itens."
        explicacao: "Permissão até poderia esconder itens, mas o número redondo e igual ao padrão da ação aponta para a configuração."
      - texto: "A licença do Microsoft 365 limita cada consulta a 100."
        explicacao: "A licença muda o limite da paginação e do laço. O padrão de 100 vale para todos."
  - tipo: quiz
    enunciado: "Um laço com concorrência 20 usa **Definir variável** e, na ação seguinte, lê essa variável. Alguns e-mails saem com dados trocados. Por quê?"
    opcoes:
      - texto: "A concorrência máxima é 10, e o excesso corrompe dados."
        explicacao: "A concorrência aceita de 1 a 50. O número está dentro do permitido."
      - texto: "A variável é uma só para o fluxo, e as voltas simultâneas a sobrescrevem."
        correta: true
        explicacao: "Uma volta grava e outra lê antes da hora. Use **Compor** dentro do laço, ou desligue a concorrência."
      - texto: "Faltou inicializar a variável dentro do laço."
        explicacao: "Isso nem é permitido. A inicialização fica no nível principal do fluxo."
  - tipo: pratico
    enunciado: |
      Crie um fluxo que envia **um único e-mail** para você, com uma tabela das solicitações `Aberta` que têm mais de 3 dias. Colunas: Título, Solicitante e Data no formato `dd/MM/yyyy`. Se não houver nenhuma, não envie nada.

      Não use **Aplicar a cada**. Está pronto quando o e-mail bater com a lista filtrada à mão no SharePoint.
    solucao: |
      1. **Recorrência** diária, com fuso de Brasília.
      2. **Obter itens** na lista "Solicitações", com **Filtrar Consulta**:

      ```text
      Status eq 'Aberta' and Data lt '@{addDays(utcNow(), -3, 'yyyy-MM-dd')}'
      ```

      3. **Condição**: `length(outputs('Obter_itens')?['body/value'])` é maior que 0.
      4. No caminho True, **Selecionar** a partir de `value`, com três colunas:

      ```text
      Título       item()?['Title']
      Solicitante  item()?['Solicitante/DisplayName']
      Data         formatDateTime(item()?['Data'], 'dd/MM/yyyy')
      ```

      5. **Criar tabela HTML** com a saída do Selecionar.
      6. **Enviar um email (V2)** com a saída da tabela no corpo.

      São poucas ações, e o número não cresce com a lista. Se um item tiver a coluna Data vazia, ele não passa no filtro, então o `formatDateTime` não recebe nulo.
---

O fluxo que resume as solicitações abertas funcionava com 30 itens. Com 3.000, leva uma hora, para no meio e às vezes manda dados incompletos. O desenho era o problema desde o começo, e o volume só o revelou.

## O que o laço faz e quanto custa

**Aplicar a cada** (Apply to each) repete um conjunto de ações para cada item de uma lista. Se você escolhe um campo de **Obter itens** (Get items) dentro de outra ação, o designer costuma criar o laço sozinho, porque a saída tem vários itens.

Cada ação executada conta no limite diário da licença. Um laço com 2 ações sobre 10 itens consome 21: as 20 internas e o próprio laço. Sobre 3.000 itens, são 6.001. A documentação informa, hoje, 10.000 ações por dia no perfil mais baixo, que inclui o Microsoft 365, com mudança prevista a partir de abril de 2027 para 6.000 por usuário. Um fluxo desses, duas vezes por dia, já não cabe.

Nesse perfil, um único laço percorre no máximo 5.000 itens. Por isso, a pergunta que importa é quantos itens precisam mesmo chegar até ele.

## Filtrar na origem com OData

**OData** é um padrão para escrever filtros em consultas. Em **Obter itens**, o campo **Filtrar Consulta** (Filter Query) recebe esse filtro, e o SharePoint devolve só o que interessa:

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

Para uma coluna de pesquisa, cite a coluna da lista de origem depois da barra: `Area/Title eq 'TI'`.

Use sempre o **nome interno** da coluna, que é definido na criação e não muda quando ela é renomeada. "Título" é `Title`. Espaços e acentos viram códigos, como `_x0020_` para o espaço. Para descobrir, abra as configurações da lista, selecione a coluna e leia o fim do endereço da página, depois de `Field=`. A coluna Área, com acento, é candidata a ter um nome interno diferente do esperado.

Preencha também a **Contagem superior** (Top Count). Sem ela, a ação devolve só 100 itens, sem avisar. O máximo é 5.000.

## Transformar sem laço

Três ações trabalham sobre a lista inteira e contam como uma só cada:

- **Filtrar matriz** (Filter array): reduz a quantidade de itens. Matriz é o nome técnico de uma lista de valores. Útil quando o filtro não cabe em OData.
- **Selecionar** (Select): mantém a quantidade e muda o formato, escolhendo e renomeando campos.
- **Criar tabela HTML** (Create HTML table): transforma o resultado em tabela para e-mail.

Dentro delas, `item()` é o elemento atual. Filtrar matriz diferencia maiúsculas de minúsculas.

O laço continua necessário quando cada item pede uma ação própria em outro serviço, como atualizar o registro ou avisar uma pessoa diferente.

## Exemplo completo: lembrar cada solicitante

Vamos avisar quem tem pedido em análise. Cada pessoa recebe a sua mensagem, então o laço se justifica.

1. Crie um fluxo agendado, diário, no fuso de Brasília.
2. Adicione **Obter itens**, com a lista "Solicitações", a **Contagem superior** em 500 e o filtro:

```text
Status eq 'Em análise'
```

3. Adicione **Aplicar a cada**. No campo de entrada, escolha `value`, a lista de itens que voltou.
4. Dentro do laço, adicione **Compor** com o nome `Texto`:

```text
concat('O pedido "', item()?['Title'], '" ainda está em análise.')
```

5. Ainda dentro, adicione **Enviar um email (V2)**. Em **Para**, use **Solicitante Email**. No corpo, use a saída de `Texto`.
6. Para testar sem incomodar ninguém, coloque o seu endereço em **Para** e troque só no fim.

Se nada estiver em análise, o laço recebe uma lista vazia e dá zero voltas, sem erro.

## Paginação e concorrência

A **paginação**, nas configurações de **Obter itens**, faz a ação buscar várias páginas até um limite que você define. Ligue-a em listas com mais de 5.000 itens, mesmo com filtro: sem ela, a consulta pode voltar vazia quando nenhum item correspondente está entre os primeiros 5.000. No perfil mais baixo, o limite da paginação também é 5.000. E cada página extra conta como ação.

A **concorrência**, nas configurações do laço, permite várias voltas ao mesmo tempo, de 1 a 50. Por padrão ela é desligada, e os itens seguem em ordem. Ligue quando as voltas não dependem umas das outras. Comece com um valor baixo: números altos podem esbarrar no limite do conector, que no SharePoint é de 600 chamadas por minuto por conexão.

## Erros comuns

**Laço dentro de laço.** 100 itens com 100 voltas internas dão 10.000. Procure um filtro que elimine o laço de dentro.

**Condição como primeira ação do laço.** É sinal de que o filtro deveria estar em **Obter itens**.

**Aspas esquecidas no filtro.** Texto vai entre aspas simples: `Status eq 'Aberta'`. Número vai sem.

**Variável em laço com concorrência.** As voltas simultâneas gravam por cima umas das outras. Use **Compor** dentro do laço.

## O que levar daqui

- Filtre na origem, com OData, antes de pensar em laço.
- **Obter itens** devolve 100 itens por padrão. Ajuste a Contagem superior.
- **Selecionar**, **Filtrar matriz** e **Criar tabela HTML** contam uma ação cada, para qualquer tamanho de lista.
- Use o laço quando cada item exige uma ação própria.
- Concorrência acelera voltas independentes e não combina com variáveis.
