---
titulo: Variáveis, condições e Switch
resumo: Prever o caminho que uma execução segue por condições e Switch, e saber quando uma ação Compor substitui uma variável.
nivel: basico
tipo: aula
duracaoMin: 45
objetivos:
  - Prever o caminho e o resultado de uma execução com condições e Switch
  - Escolher entre Condição e Switch
  - Diferenciar o uso de variável e de Compor
  - Reconhecer os valores de fronteira que revelam erro em uma regra
videos:
  - youtubeId: "cmpMcXxNh7Y"
    titulo: "Variáveis no Power Automate: Guia para Iniciantes"
    canal: "SIMÃO"
    idioma: pt
    duracaoSeg: 949
    descricao: "Explica os tipos de variável e as ações de inicializar e definir, de 2024. Ao assistir, repare em quais casos uma ação Compor bastaria."
referencias:
  - titulo: Usar expressões em condições
    url: https://learn.microsoft.com/pt-br/power-automate/use-expressions-in-conditions
    descricao: Exemplos com and, or, equals, greater e empty.
    tipo: documentacao
  - titulo: Criar e usar variáveis
    url: https://learn.microsoft.com/pt-br/power-automate/create-variable-store-values
    descricao: Tipos de variável, inicialização, incremento e cuidados com laços.
    tipo: documentacao
  - titulo: Ação Switch
    url: https://learn.microsoft.com/pt-br/azure/logic-apps/logic-apps-control-flow-switch-statement
    descricao: Como os casos e o caso padrão funcionam. A página é dos Aplicativos Lógicos, que usam a mesma ação.
    tipo: documentacao
  - titulo: Excalidraw
    url: https://excalidraw.com/
    descricao: Quadro branco no navegador, sem cadastro. Desenhe os caminhos do fluxo de triagem da aula, um losango por decisão, e percorra com o dedo os quatro casos da tabela.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: |
      Considere este fluxo:

      ```text
      Gatilho manual (entradas: Área, Dias em aberto)
        1. Inicializar variável  responsavel = "Ana"
        2. Switch sobre Área
             caso "TI"          → responsavel = "Bruno"
             caso "Financeiro"  → responsavel = "Carla"
             Padrão             → (sem ações)
        3. Compor "Prioridade"
             if(greater(Dias em aberto, 5), 'Alta', 'Normal')
      ```

      Com Área = `Operações` e Dias em aberto = 5, quais são o responsável e a prioridade?
    opcoes:
      - texto: "Ana, Alta"
        explicacao: "O responsável está certo. Confira o que `greater` responde quando os dois números são iguais."
      - texto: "Vazio, Normal"
        explicacao: "A prioridade está certa. Sobre o responsável, veja que valor a variável tinha antes do Switch."
      - texto: "Ana, Normal"
        correta: true
        explicacao: "`Operações` cai no Padrão, que não muda a variável, e ela continua com o valor inicial. E 5 não é maior que 5."
      - texto: "Carla, Normal"
        explicacao: "Isso aconteceria se o Switch usasse o último caso quando nenhum combina. Não é assim que ele decide."
  - tipo: quiz
    enunciado: "O nome completo do solicitante é usado em três ações. O valor é calculado uma vez e não muda durante a execução. Qual é o desenho mais adequado?"
    opcoes:
      - texto: "Uma ação **Compor**, lida pelas três."
        correta: true
        explicacao: "Ela calcula uma vez, e as outras leem a saída. Não há inicialização nem risco de alguém alterar o valor no meio."
      - texto: "Uma variável, inicializada no começo e atualizada antes de cada uso."
        explicacao: "Atualizar um valor que não muda só acrescenta ações ao fluxo."
      - texto: "A mesma expressão copiada nas três ações."
        explicacao: "Funciona, mas uma correção precisaria ser feita em três lugares."
      - texto: "Três variáveis, uma para cada ação."
        explicacao: "São três cópias do mesmo valor, cada uma com inicialização própria."
  - tipo: quiz
    enunciado: "O Power Automate não deixa salvar um fluxo com **Inicializar variável** dentro do caminho True de uma **Condição**. Qual mudança respeita as regras e mantém o resultado?"
    opcoes:
      - texto: "Trocar o tipo da variável para texto."
        explicacao: "O tipo não influi. O problema é o lugar da ação."
      - texto: "Colocar a inicialização dentro de um **Escopo**, dentro da condição."
        explicacao: "Escopo também é um agrupamento. A ação continuaria fora do nível principal."
      - texto: "Inicializar a variável nos dois caminhos, True e False."
        explicacao: "As duas inicializações continuariam dentro da Condição, que é justamente o lugar recusado."
      - texto: "Inicializar antes da condição e usar **Definir variável** dentro dela."
        correta: true
        explicacao: "A variável nasce no nível principal do fluxo. Dentro dos caminhos, só se muda o valor."
  - tipo: quiz
    enunciado: "A regra diz \"acima de 5 dias, prioridade alta\", e há suspeita de que o fluxo usou `greaterOrEquals` no lugar de `greater`. Qual teste mostra a diferença?"
    opcoes:
      - texto: "Um pedido com 1 dia e outro com 100."
        explicacao: "Os dois valores estão longe do limite. As duas funções dariam a mesma resposta."
      - texto: "Um pedido com exatamente 5 dias."
        correta: true
        explicacao: "Com 5, `greater` responde falso e `greaterOrEquals` responde verdadeiro. É o único valor em que elas discordam."
      - texto: "Um pedido com 6 dias, o primeiro da prioridade alta."
        explicacao: "6 é maior que 5 nas duas versões. O teste passaria mesmo com o erro."
      - texto: "Um pedido sem a quantidade de dias."
        explicacao: "Testar o vazio é útil por outro motivo, mas não separa essas duas funções."
  - tipo: quiz
    enunciado: "Pedidos vão para pessoas diferentes conforme a área: TI, Financeiro, Operações, Jurídico e RH. Cada área dispara ações próprias. O que usar?"
    opcoes:
      - texto: "Cinco **Condições**, uma dentro da outra."
        explicacao: "O resultado sairia certo, com um fluxo difícil de ler e de alterar."
      - texto: "Um **Switch** sobre a área, com um caso para cada uma."
        correta: true
        explicacao: "É um valor só, comparado com opções exatas. O caso Padrão ainda acolhe uma área nova."
      - texto: "Uma **Condição** com cinco linhas ligadas por Ou."
        explicacao: "Ela responderia só se a área está na lista. Depois disso, ainda faltaria saber qual é."
      - texto: "Uma expressão `if` dentro de uma **Compor**."
        explicacao: "Serve quando a decisão só escolhe um valor. Aqui cada área tem ações próprias."
  - tipo: quiz
    enunciado: "A entrada `Dias` é do tipo texto, e alguém digita `5`. A condição testa se `Dias` é igual ao número 5, e a execução segue pelo caminho False. Por quê?"
    opcoes:
      - texto: "Porque o texto `'5'` e o número `5` são valores diferentes."
        correta: true
        explicacao: "A comparação leva o tipo em conta. Converter a entrada com `int()` antes de comparar resolve."
      - texto: "Porque a Condição só aceita comparações de maior e menor com números."
        explicacao: "A igualdade também vale para números. O detalhe está no que foi comparado."
      - texto: "Porque entradas do gatilho só podem ser lidas depois de passar por uma variável."
        explicacao: "Elas podem ser lidas direto em qualquer ação posterior."
      - texto: "Porque o caminho False é o seguido quando os dois lados são iguais."
        explicacao: "É o contrário: igualdade verdadeira segue por True."
---

Pedidos da área de TI vão para o Bruno, os do Financeiro vão para a Carla, e o que está parado há mais de cinco dias precisa de destaque. Um fluxo que faz sempre a mesma coisa não atende. Ele precisa decidir.

## Condição: uma pergunta, dois caminhos

A ação **Condição** (Condition) avalia uma pergunta e segue por **True** ou **False**. Em telas antigas, os caminhos se chamam "Se sim" e "Se não". Depois deles, o fluxo se junta de novo e continua:

```text
Condição: Status é igual a "Aberta" E Dias em aberto é maior que 5
  True   → Enviar um email (V2)   "Pedido parado: <título>"
  False  → (sem ações)
Compor "Fim"                      roda nos dois casos
```

Com **E**, todas as linhas precisam ser verdadeiras. Com **Ou**, basta uma. Um caminho pode ficar vazio, e isso não é erro.

| Status | Dias | Resposta | E-mail sai? |
|---|---|---|---|
| Aberta | 8 | verdadeiro E verdadeiro | Sim |
| Aberta | 3 | verdadeiro E falso | Não |
| Recusada | 8 | falso E verdadeiro | Não |

No histórico, as ações do caminho que não foi seguido aparecem como **ignoradas**. A execução termina com êxito, porque nada deu errado.

## Switch: um valor, vários caminhos

Para escolher entre quatro áreas, três condições encaixadas funcionam, mas ninguém consegue ler. O **Switch** (em algumas telas em português, **Alternar** ou **Comutador**) compara um único valor com uma lista de **casos**. Se nenhum combina, roda o caso **Padrão**.

| Situação | Use |
|---|---|
| Pergunta de sim ou não | Condição |
| Comparação de maior ou menor | Condição |
| Vários critérios juntos | Condição |
| Um valor com várias opções exatas | Switch |

O valor de cada caso é fixo e não se repete. O caso Padrão merece uma decisão, mesmo que seja "não fazer nada": quando alguém criar uma área nova, é ele que vai recebê-la.

## Variável ou Compor

Uma **variável** guarda um valor que pode mudar durante a execução. Ela tem três momentos:

1. **Inicializar variável** (Initialize variable) define nome, tipo e valor inicial. Precisa ficar no nível principal do fluxo, fora de condições, laços e escopos.
2. **Definir variável** (Set variable) ou **Incrementar variável** (Increment variable) mudam o valor, em qualquer lugar.
3. A leitura é feita com `variables('nome')`.

A **Compor** guarda um resultado que não muda mais. Não precisa de inicialização e é lida pela saída, com `outputs('Nome_da_acao')`.

| | Variável | Compor |
|---|---|---|
| O valor pode mudar depois? | Sim | Não |
| Onde pode nascer | Só no nível principal | Em qualquer lugar |
| Uso típico | Resultado que depende do caminho seguido | Cálculo feito uma vez |

Muitos fluxos iniciam cinco variáveis que nunca mudam. Cada uma é uma ação a mais, e quem lê fica procurando onde o valor é alterado.

## Seguir uma execução: a triagem

```text
Gatilho: Acionar um fluxo manualmente (entradas: Área, Dias em aberto)
  1. Inicializar variável "responsavel" = "Ana"
  2. Switch sobre Área
       caso "TI"          → Definir variável: responsavel = "Bruno"
       caso "Financeiro"  → Definir variável: responsavel = "Carla"
       Padrão             → (sem ações)
  3. Compor "Prioridade"
       if(greater(triggerBody()?['number'], 5), 'Alta', 'Normal')
  4. Compor "Resumo"
       concat('Responsável: ', variables('responsavel'), '. Prioridade: ', outputs('Prioridade'))
```

`triggerBody()?['number']` é a entrada numérica do gatilho. Quatro execuções, com o caminho de cada uma:

| Área | Dias | Caso seguido | Resumo |
|---|---|---|---|
| TI | 6 | `TI` | Responsável: Bruno. Prioridade: Alta |
| TI | 5 | `TI` | Responsável: Bruno. Prioridade: Normal |
| Financeiro | 0 | `Financeiro` | Responsável: Carla. Prioridade: Normal |
| Operações | 10 | Padrão | Responsável: Ana. Prioridade: Alta |

O responsável depende do caminho, então pede variável. O valor inicial, `Ana`, é a resposta para quando nenhum caso se aplica. A prioridade sai de uma conta única, então basta uma **Compor** com `if`.

Repare que a **Compor** dispensou uma **Condição** inteira. Quando a decisão só escolhe um **valor**, uma expressão resolve. Quando ela escolhe **ações** diferentes, é preciso ramificar.

A segunda linha é a mais importante da tabela. Cinco dias é o **valor de fronteira**, o ponto em que a regra muda. "Acima de 5" e "5 ou mais" só discordam ali, e é onde mora a maior parte dos erros. Para conferir uma regra, olhe o limite e os dois vizinhos: 4, 5 e 6.

## Os mesmos critérios em uma expressão

As regras da **Condição** existem como funções, úteis em condições de gatilho e em `if`:

```text
and(equals(triggerOutputs()?['body/Status/Value'], 'Aberta'), not(empty(triggerOutputs()?['body/Title'])))
```

Leia de dentro para fora: o título não está vazio, e o status é `Aberta`. As funções mais usadas são `and`, `or`, `not`, `equals`, `greater` (maior), `greaterOrEquals` (maior ou igual), `less` (menor), `lessOrEquals` (menor ou igual) e `empty`.

## Confusões comuns

**Comparar número com texto.** O texto `'5'` e o número `5` são valores diferentes, e a igualdade entre eles é falsa. Se a entrada vier como texto, `int()` a converte em número.

**Texto quase igual.** `aberta`, `Aberta ` com espaço no fim e `Aberta` não são iguais. O fluxo segue pelo caminho errado sem mostrar erro.

**Condições dentro de condições dentro de condições.** Existe um limite de 8 níveis, mas a leitura se perde bem antes. Um Switch ou um caminho que encerra cedo costuma resolver.

**Achar que "ignorada" é problema.** Em uma decisão, sempre haverá um lado ignorado. O sinal de alerta é a etapa com falha, e não a ignorada.

## O que levar daqui

- Condição responde sim ou não. Switch escolhe entre valores exatos.
- Compor serve para o que não muda, e variável para o que depende do caminho.
- Variáveis são inicializadas no nível principal do fluxo.
- Se a decisão só escolhe um valor, um `if` evita a ramificação.
- O valor do limite é o que revela se a comparação está certa.
