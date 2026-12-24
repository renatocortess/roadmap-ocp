---
titulo: Métricas de um bot
resumo: Ler resolução, escalonamento, abandono e mensagens não entendidas e usar os números para decidir onde investigar.
nivel: avancado
tipo: aula
duracaoMin: 60
objetivos:
  - Explicar o que cada métrica conta e sobre qual total
  - Reconhecer em uma consulta SQL de onde sai cada taxa
  - Escolher onde investigar a partir dos números por assunto
  - Explicar por que uma métrica isolada pode enganar
videos:
  - youtubeId: "pHdWaAxF9VU"
    titulo: "Como medir a qualidade do atendimento? 5 KPIs essenciais"
    canal: "Huggy - Plataforma de Atendimento Digital"
    idioma: pt
    duracaoSeg: 191
    descricao: "Apresenta em três minutos cinco indicadores de atendimento digital, entre eles taxa de abandono e de transferência. É de um fornecedor e trata de atendimento em geral, não só de bots."
referencias:
  - titulo: Eficácia de agentes de conversa
    url: https://learn.microsoft.com/pt-br/microsoft-copilot-studio/analytics-improve-agent-effectiveness
    descricao: Como o Copilot Studio classifica sessões em resolvidas, escalonadas e abandonadas.
    tipo: documentacao
  - titulo: Estratégia de análise para agentes
    url: https://learn.microsoft.com/pt-br/microsoft-copilot-studio/guidance/analytics
    descricao: Definições de engajamento, resolução e deflexão, com sugestão de revisão mensal.
    tipo: documentacao
  - titulo: db<>fiddle
    url: https://dbfiddle.uk/
    descricao: Banco de dados no navegador, em inglês e sem cadastro, com opção de SQL Server. Bom para testar a consulta da aula com poucas sessões inventadas, depois de fazer a conta à mão.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: |
      Um bot inventado teve estes números em um mês:

      | Sessões | Quantidade |
      |---|---|
      | Total | 50 |
      | Engajadas | 40 |
      | Resolvidas | 22 |
      | Escalonadas | 10 |
      | Abandonadas | 8 |

      Pelas definições da aula, qual é a taxa de resolução?
    opcoes:
      - texto: "44%"
        explicacao: "É 22 dividido por 50. Confira na tabela da aula qual total entra nessa conta."
      - texto: "80%"
        explicacao: "É 40 dividido por 50. Isso mede quantas pessoas chegaram a usar o bot."
      - texto: "55%"
        correta: true
        explicacao: "São 22 resolvidas em 40 engajadas. Quem abriu o chat e saiu não entra na conta."
      - texto: "73%"
        explicacao: "É 22 dividido por 30, sem as abandonadas. Quem desistiu também entrou em um assunto e faz parte da conta."
  - tipo: quiz
    enunciado: "Depois de esconder a opção de atendente, o escalonamento caiu de 30% para 10%. O abandono subiu de 30% para 52%. O que aconteceu?"
    opcoes:
      - texto: "O bot melhorou, porque depende menos de pessoas."
        explicacao: "Olhando só o escalonamento, parece. Calcule o que houve com a resolução."
      - texto: "Boa parte de quem pedia ajuda passou a desistir."
        correta: true
        explicacao: "A resolução foi de 40% para 38%. O bot não resolveu mais, só dificultou a saída."
      - texto: "Os dados estão errados, porque as taxas deveriam se mover juntas."
        explicacao: "As três somam 100%. Quando uma cai, outra precisa subir."
      - texto: "Mais pessoas abriram o chat e saíram sem usar."
        explicacao: "Essas sessões não são engajadas e ficam fora das três taxas."
  - tipo: quiz
    enunciado: "Duas equipes informam a taxa de resolução das mesmas 12 sessões da aula: 40% e 33%. As duas dividiram certo. Qual é a causa mais provável?"
    opcoes:
      - texto: "Elas usaram denominadores diferentes."
        correta: true
        explicacao: "Uma dividiu pelas engajadas (4 de 10) e a outra, pelo total (4 de 12). Sem o denominador escrito, o percentual não diz nada."
      - texto: "Uma usou SQL e a outra usou planilha."
        explicacao: "A ferramenta não muda o resultado de uma divisão."
      - texto: "Uma contou como resolvidas também as escalonadas."
        explicacao: "Aí a taxa dessa equipe seria bem maior: 7 de 10, ou 70%."
      - texto: "Uma arredondou o resultado e a outra não."
        explicacao: "Arredondar muda décimos, e a diferença aqui é de sete pontos."
  - tipo: quiz
    enunciado: |
      No SQL Server, havia 4 sessões resolvidas em 10 engajadas. Esta consulta devolveu `0`:

      ```sql
      SELECT SUM(CASE WHEN Resultado = N'Resolvida' THEN 1 ELSE 0 END)
             / COUNT(*) AS TaxaResolucao
      FROM Sessoes
      WHERE Engajada = 1;
      ```

      Qual é a causa?
    opcoes:
      - texto: "O `CASE` só funciona com colunas numéricas."
        explicacao: "Ele compara textos sem problema. O que entra na soma é o 1 ou o 0."
      - texto: "O `WHERE` retirou as sessões resolvidas."
        explicacao: "Ele retira as não engajadas. As quatro resolvidas continuam lá."
      - texto: "O `COUNT(*)` contou também as linhas sem resultado."
        explicacao: "Essas linhas são das sessões não engajadas, e o filtro já as tirou. Mesmo com elas, a conta seria 4 em 12, e não zero."
      - texto: "Os dois lados são inteiros, e a divisão descartou a parte decimal."
        correta: true
        explicacao: "4 dividido por 10 dá 0,4, e entre inteiros sobra 0. Multiplicar por `100.0` antes de dividir resolve e já devolve o percentual."
  - tipo: quiz
    enunciado: "No exemplo da aula, \"Falar com atendente\" tem 0% de resolução. Qual é a leitura correta?"
    opcoes:
      - texto: "É o pior assunto do bot e deve ser corrigido primeiro."
        explicacao: "A taxa é a menor, mas pense no que a pessoa queria ao escolher esse assunto."
      - texto: "O assunto deveria ser retirado, para melhorar a média."
        explicacao: "A média subiria, e quem precisa de alguém ficaria sem saída."
      - texto: "O resultado é o esperado, porque o objetivo ali é chegar a uma pessoa."
        correta: true
        explicacao: "As duas sessões foram transferidas, como pedido. Cada assunto se avalia pelo que ele deveria fazer."
      - texto: "Os dados estão incompletos, porque nenhum assunto pode ter 0%."
        explicacao: "Pode. As duas sessões estão na tabela, com o resultado de cada uma."
  - tipo: quiz
    enunciado: "Pela tabela por assunto, \"Abrir solicitação\" perde metade das pessoas. Qual é o próximo passo mais útil?"
    opcoes:
      - texto: "Reescrever todas as falas do assunto de uma vez."
        explicacao: "Ainda não se sabe o que está errado. E, com tudo mudado, não dá para saber o que ajudou."
      - texto: "Ler as conversas abandonadas e ver em que ponto pararam."
        correta: true
        explicacao: "A métrica mostrou onde olhar. A causa está nas conversas, como uma pergunta que ninguém consegue responder."
      - texto: "Concluir que as pessoas preferem abrir solicitações por outro canal."
        explicacao: "É uma hipótese possível, mas nada na tabela a sustenta."
      - texto: "Passar a acompanhar só a média geral, que é mais estável."
        explicacao: "A média mostrou 30% de abandono e escondeu este assunto."
---

"O bot atendeu 5 mil conversas este mês." Parece bom, mas quantas terminaram com o problema resolvido? Volume mostra uso, e não utilidade. Para decidir o que melhorar, é preciso saber como as conversas terminam e onde elas travam.

## Cada métrica conta algo sobre um total

Uma **sessão** é uma conversa com começo e fim. Ela é **engajada** quando a pessoa entra em um assunto, em vez de só abrir o chat e sair. As definições abaixo seguem a lógica do Copilot Studio. Outras ferramentas podem variar, e as do Ligo bot precisam ser confirmadas com o mentor.

| Métrica | Conta | Pergunta que responde |
|---|---|---|
| Engajamento | engajadas ÷ total | As pessoas chegam a usar? |
| Resolução | resolvidas ÷ engajadas | O problema foi resolvido? |
| Escalonamento | transferidas ÷ engajadas | Quanto vai para uma pessoa? |
| Abandono | abandonadas ÷ engajadas | Quantas desistem no meio? |
| Não entendidas | mensagens sem intenção reconhecida | O que falta o bot saber? |

Toda sessão engajada termina de um dos três jeitos: resolvida, escalonada ou abandonada. Por isso as três taxas somam 100%.

O número de baixo da divisão, o **denominador**, muda o resultado. "Resolução de 40%" diz pouco. "Resolução de 40% das sessões engajadas, em março" pode ser conferido e comparado.

Vale saber também **como** a ferramenta decide o desfecho:

- **Resolvida** pode ser a pessoa confirmando que deu certo, ou o sistema supondo isso porque a conversa chegou ao fim. O segundo caso é mais otimista.
- **Abandonada** depende de um tempo de espera. No Copilot Studio, é a sessão engajada que passa 30 minutos parada sem ter sido resolvida nem transferida. Alguém que leu a resposta, ficou satisfeito e fechou a janela pode aparecer ali.

## Um exemplo com 12 sessões

As sessões abaixo são **inventadas**. "Não ent." é a quantidade de mensagens que o bot não entendeu.

| Id | Assunto | Engajada | Resultado | Não ent. |
|---|---|---|---|---|
| 1 | Consultar status | 1 | Resolvida | 0 |
| 2 | Consultar status | 1 | Resolvida | 0 |
| 3 | Consultar status | 1 | Resolvida | 1 |
| 4 | Consultar status | 1 | Abandonada | 2 |
| 5 | Abrir solicitação | 1 | Resolvida | 0 |
| 6 | Abrir solicitação | 1 | Escalonada | 2 |
| 7 | Abrir solicitação | 1 | Abandonada | 3 |
| 8 | Abrir solicitação | 1 | Abandonada | 1 |
| 9 | Falar com atendente | 1 | Escalonada | 0 |
| 10 | Falar com atendente | 1 | Escalonada | 0 |
| 11 | (nenhum) | 0 | (nenhum) | 0 |
| 12 | (nenhum) | 0 | (nenhum) | 0 |

Contando à mão: 10 das 12 são engajadas, o que dá 83,3% de engajamento. Entre as 10, há 4 resolvidas (40%), 3 escalonadas (30%) e 3 abandonadas (30%).

## A mesma conta em SQL

Com milhares de sessões, a contagem vira consulta. Esta calcula as taxas por assunto:

```sql
SELECT
    Assunto,
    COUNT(*) AS Engajadas,
    CAST(100.0 * SUM(CASE WHEN Resultado = N'Resolvida'  THEN 1 ELSE 0 END)
         / COUNT(*) AS DECIMAL(5, 1)) AS PctResolvidas,
    CAST(100.0 * SUM(CASE WHEN Resultado = N'Abandonada' THEN 1 ELSE 0 END)
         / COUNT(*) AS DECIMAL(5, 1)) AS PctAbandonadas,
    SUM(NaoEntendidas) AS NaoEntendidas
FROM Sessoes
WHERE Engajada = 1            -- define o denominador
GROUP BY Assunto
ORDER BY PctAbandonadas DESC; -- pior abandono primeiro
```

| Assunto | Engajadas | PctResolvidas | PctAbandonadas | NaoEntendidas |
|---|---|---|---|---|
| Abrir solicitação | 4 | 25.0 | 50.0 | 6 |
| Consultar status | 4 | 75.0 | 25.0 | 3 |
| Falar com atendente | 2 | 0.0 | 0.0 | 0 |

Três pontos explicam a consulta:

- O `CASE` troca cada resultado por 1 ou 0. A soma vira uma contagem.
- O `WHERE Engajada = 1` tira as sessões 11 e 12 antes de contar. Sem ele, o denominador seria outro.
- O `100.0`, com casa decimal, evita a **divisão inteira**. No SQL Server, dividir dois inteiros descarta a parte decimal: `4 / 10` dá `0`, e não `0,4`.

## Do número à decisão

A média geral esconde a diferença entre os assuntos. "Consultar status" vai bem. "Abrir solicitação" perde metade das pessoas e concentra as mensagens não entendidas. É ali que a investigação começa.

A métrica mostra **onde** olhar, mas não **por quê**. A causa aparece lendo as conversas 7 e 8 até o ponto em que pararam. Se as duas pararam na pergunta da área, já existe uma hipótese para testar.

"Falar com atendente" tem 0% de resolução pelo bot, e isso não é falha: a pessoa pediu alguém e foi transferida. Cada assunto se interpreta pelo que ele deveria fazer. Sem esse assunto, a resolução seria de 4 em 8, ou 50%. As duas taxas são válidas, desde que o relatório diga qual está mostrando.

Na vida real, são necessárias bem mais que 10 sessões. Com 4 conversas por assunto, uma única muda a taxa em 25 pontos.

## As mensagens não entendidas mostram o que falta

Essa é a lista mais útil para quem cuida de um bot. Agrupadas por tema, as mensagens costumam cair em três grupos:

| Grupo | Exemplo inventado | O que fazer |
|---|---|---|
| Outro jeito de pedir algo que o bot já faz | "meu pedido andou?" | Acrescentar às frases ou à descrição da intenção |
| Assunto que ele não cobre | "quero mudar minhas férias" | Avaliar incluir, ou transferir |
| Fora do propósito | "qual o placar do jogo?" | Responder com educação e seguir |

## Confusões comuns

**Comemorar uma métrica sozinha.** Menos transferências com mais abandono é piora. As três taxas se leem juntas.

**Comparar períodos diferentes.** Uma semana com feriado não se compara com uma comum.

**Misturar testes com uso real.** As conversas da própria equipe distorcem os números e precisam ficar separadas.

**Mudar três coisas de uma vez.** Se a taxa subir, ninguém saberá qual ajudou.

## O que levar daqui

- Uma taxa só faz sentido com denominador e período.
- Resolução, escalonamento e abandono se leem juntos.
- Os números por assunto mostram o que a média esconde.
- A métrica aponta onde olhar, e a conversa explica a causa.
- As mensagens não entendidas são a melhor lista de melhorias.
