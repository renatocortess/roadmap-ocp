---
titulo: Variáveis, condições e Switch
resumo: Dar caminhos diferentes a um fluxo com Condição e Switch, e saber quando uma ação Compor substitui uma variável.
nivel: basico
tipo: aula
duracaoMin: 100
objetivos:
  - Montar uma Condição com mais de um critério
  - Escolher entre Condição e Switch
  - Usar variáveis quando o valor muda e Compor quando não muda
  - Testar os valores de fronteira de uma regra
videos:
  - youtubeId: "cmpMcXxNh7Y"
    titulo: "Variáveis no Power Automate: Guia para Iniciantes"
    canal: "SIMÃO"
    idioma: pt
    duracaoSeg: 949
    descricao: "Explica os tipos de variável e as ações de inicializar e definir, de 2024. Assista antes do exemplo e repare em quais casos uma ação Compor bastaria."
referencias:
  - titulo: Usar expressões em condições
    url: https://learn.microsoft.com/pt-br/power-automate/use-expressions-in-conditions
    descricao: Exemplos com and, or, equals, greater e empty.
    tipo: documentacao
  - titulo: Adicionar uma condição
    url: https://learn.microsoft.com/pt-br/power-automate/add-condition
    descricao: Passo a passo da ação Condição no designer.
    tipo: documentacao
  - titulo: Criar e usar variáveis
    url: https://learn.microsoft.com/pt-br/power-automate/create-variable-store-values
    descricao: Tipos de variável, inicialização, incremento e cuidados com laços.
    tipo: documentacao
  - titulo: Ação Switch
    url: https://learn.microsoft.com/pt-br/azure/logic-apps/logic-apps-control-flow-switch-statement
    descricao: Como os casos e o caso padrão funcionam. A página é dos Aplicativos Lógicos, que usam a mesma ação.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Você precisa do nome completo do solicitante em três ações. O valor é calculado uma vez e não muda. O que usar?"
    opcoes:
      - texto: "Uma variável, inicializada no começo e atualizada antes de cada uso."
        explicacao: "Atualizar um valor que não muda só acrescenta ações. Variável compensa quando o valor muda durante a execução."
      - texto: "Uma ação **Compor**."
        correta: true
        explicacao: "Ela calcula uma vez, e as outras ações leem a saída. Não há inicialização nem risco de alguém alterar o valor no meio."
      - texto: "A mesma expressão copiada nas três ações."
        explicacao: "Funciona, mas uma correção precisaria ser feita em três lugares."
  - tipo: quiz
    enunciado: "O designer não deixa salvar um fluxo com **Inicializar variável** dentro de uma **Condição**. Como resolver?"
    opcoes:
      - texto: "Trocar o tipo da variável para texto."
        explicacao: "O tipo não influi. O problema é o lugar da ação."
      - texto: "Colocar a ação dentro de um **Escopo**, dentro da condição."
        explicacao: "Escopo também é um agrupamento. A inicialização só pode ficar no nível principal."
      - texto: "Mover a inicialização para antes da condição e usar **Definir variável** dentro dela."
        correta: true
        explicacao: "A variável nasce no nível principal do fluxo. Dentro dos caminhos, você só muda o valor."
  - tipo: quiz
    enunciado: "Uma regra diz: \"acima de 5 dias, prioridade alta\". Quais valores testar para pegar um erro na comparação?"
    opcoes:
      - texto: "4, 5 e 6"
        correta: true
        explicacao: "O erro típico é trocar \"maior que\" por \"maior ou igual\". Só o valor 5 revela a diferença, e os vizinhos confirmam os dois lados."
      - texto: "1, 50 e 100"
        explicacao: "Todos estão longe do limite. As duas versões da regra dariam o mesmo resultado."
      - texto: "6, 7 e 8, que são os casos de prioridade alta"
        explicacao: "Você testaria apenas um lado da regra, sem passar pelo limite."
  - tipo: pratico
    enunciado: |
      Crie um fluxo instantâneo com uma entrada de texto, `Status`. Ele deve produzir uma mensagem para quem pediu:

      - `Aberta`: "Recebemos seu pedido."
      - `Em análise`: "Seu pedido está com o gestor."
      - `Aprovada`: "Pedido aprovado."
      - `Recusada`: "Pedido recusado. Veja os comentários."
      - qualquer outro valor: "Status desconhecido:" seguido do valor recebido

      Está pronto quando os cinco casos, testados um a um, derem a mensagem certa em uma última ação **Compor**.
    solucao: |
      1. **Inicializar variável**: nome `mensagem`, tipo cadeia de caracteres, sem valor.
      2. **Switch** sobre a entrada `Status`.
      3. Quatro casos, cada um com **Definir variável** e o texto correspondente.
      4. No caso **Padrão**, **Definir variável** com:

      ```text
      concat('Status desconhecido: ', triggerBody()?['text'])
      ```

      5. Depois do Switch, **Compor** com `variables('mensagem')`.

      Aqui a variável se justifica: cada caminho grava um valor diferente, e a ação final lê o resultado sem saber por onde o fluxo passou. O caso Padrão é o que avisa quando alguém criar um status novo na lista.
---

Pedidos da área de TI vão para o Bruno, os do Financeiro vão para a Carla, e o que está parado há mais de cinco dias precisa de destaque. Um fluxo que faz sempre a mesma coisa não atende. Ele precisa decidir.

## Condição: uma pergunta, dois caminhos

A ação **Condição** (Condition) avalia uma pergunta e segue por **True** ou **False**. Em telas antigas, os caminhos se chamam "Se sim" e "Se não". Depois deles, o fluxo se junta de novo e continua.

Você monta a pergunta com um valor, um operador e outro valor. Dá para combinar linhas com **E**, quando todas precisam ser verdadeiras, ou com **Ou**, quando basta uma. Por exemplo: Status é igual a `Aberta` **E** dias em aberto é maior que 5.

Um caminho pode ficar vazio. Se só há o que fazer quando a resposta é sim, deixe o outro sem ações.

## Switch: um valor, vários caminhos

Para escolher entre quatro áreas, três condições encaixadas funcionam, mas ninguém consegue ler. O **Switch** (em algumas telas em português, **Alternar** ou **Comutador**) compara um único valor com uma lista de **casos**. Se nenhum combina, roda o caso **Padrão**.

| Situação | Use |
|---|---|
| Pergunta de sim ou não | Condição |
| Comparação de maior ou menor | Condição |
| Vários critérios juntos | Condição |
| Um valor com várias opções exatas | Switch |

O valor de cada caso é fixo e não se repete. O Power Automate aceita até 25 casos por Switch.

## Variável ou Compor

Uma **variável** guarda um valor que pode mudar durante a execução. Ela segue três passos:

1. **Inicializar variável** (Initialize variable): define nome, tipo e valor inicial. Precisa ficar no nível principal do fluxo, fora de condições, laços e escopos.
2. **Definir variável** (Set variable) ou **Incrementar variável** (Increment variable): mudam o valor, em qualquer lugar.
3. Leitura, pelo conteúdo dinâmico ou por `variables('nome')`.

A **Compor** guarda um resultado que não muda mais. Não precisa de inicialização e é lida pela saída.

A regra prática: se o valor é calculado uma vez, use **Compor**. Se ele muda em um laço ou depende do caminho seguido, use variável. Muitos fluxos iniciam cinco variáveis que nunca mudam, e cada uma é uma ação a mais, que conta no limite diário.

## Exemplo completo: triagem de solicitações

1. Crie um fluxo instantâneo chamado `Estudo - Triagem`. No gatilho, adicione uma entrada de texto `Área` e uma entrada numérica `Dias em aberto`.
2. Adicione **Inicializar variável**: nome `responsavel`, tipo cadeia de caracteres, valor `Ana`. Esse valor inicial é a resposta para quando nada mais se aplicar.
3. Adicione um **Switch** e escolha a entrada `Área`.
4. Crie o caso `TI`, com **Definir variável**: `responsavel` recebe `Bruno`.
5. Crie o caso `Financeiro`: `responsavel` recebe `Carla`.
6. Deixe o caso **Padrão** vazio. A variável continua com `Ana`.
7. Depois do Switch, adicione **Compor** com o nome `Prioridade`:

```text
if(greater(triggerBody()?['number'], 5), 'Alta', 'Normal')
```

8. Adicione **Compor** com o nome `Resumo`:

```text
concat('Responsável: ', variables('responsavel'), '. Prioridade: ', outputs('Prioridade'))
```

9. Salve e teste com `TI` e 6, `TI` e 5, `Financeiro` e 0, `Operações` e 10.

O responsável depende do caminho, então pede variável. A prioridade sai de uma conta única, então basta uma **Compor** com `if`. Repare que ela dispensou uma **Condição** inteira: quando a decisão só escolhe um valor, e não ações diferentes, uma expressão resolve.

Nos testes, `TI` com 5 deve dar prioridade `Normal`. É o **valor de fronteira**, o ponto em que a regra muda, e é onde mora a maior parte dos erros.

## Combinar critérios em uma expressão

As mesmas regras da **Condição** existem como funções, úteis em condições de gatilho e em `if`:

```text
and(equals(triggerOutputs()?['body/Status/Value'], 'Aberta'), not(empty(triggerOutputs()?['body/Title'])))
```

Leia de dentro para fora: o título não está vazio, e o status é `Aberta`. As funções mais usadas são `and`, `or`, `not`, `equals`, `greater`, `greaterOrEquals`, `less`, `lessOrEquals` e `empty`.

## Erros comuns

**Comparar número com texto.** O texto `'5'` e o número `5` são valores diferentes. Se a entrada vier como texto, converta com `int()` antes de comparar.

**Texto quase igual.** `aberta`, `Aberta ` com espaço no fim e `Aberta` não são iguais. Copie o valor da lista, em vez de digitar.

**Condições dentro de condições dentro de condições.** O limite do Power Automate é de 8 níveis, mas a leitura se perde bem antes. Use Switch, ou encerre cedo os casos que não interessam.

**Caso Padrão ignorado.** Quando alguém criar uma área nova, é ele que vai recebê-la. Decida o que fazer: um responsável geral, como no exemplo, ou um aviso.

## O que levar daqui

- Condição responde sim ou não. Switch escolhe entre valores exatos.
- **Compor** serve para o que não muda, e variável para o que muda.
- Variáveis são inicializadas no nível principal do fluxo.
- Se a decisão só escolhe um valor, `if` em uma expressão evita uma ramificação.
- Teste o valor do limite e seus vizinhos.
