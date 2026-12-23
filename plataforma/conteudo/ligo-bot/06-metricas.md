---
titulo: Métricas de um bot
resumo: Calcular resolução, escalonamento, abandono e mensagens não entendidas e usar os números para decidir o que melhorar.
nivel: avancado
tipo: aula
duracaoMin: 95
objetivos:
  - Definir cada métrica com numerador, denominador e período
  - Calcular as taxas de um bot em SQL a partir de sessões
  - Interpretar os números por assunto e achar onde investigar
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
exercicios:
  - tipo: quiz
    enunciado: "Depois de esconder a opção de atendente, o escalonamento caiu de 30% para 10%. O abandono subiu de 30% para 52%. O que aconteceu?"
    opcoes:
      - texto: "O bot melhorou, porque depende menos de pessoas."
        explicacao: "Olhando só o escalonamento, parece. O abandono mostra para onde essas conversas foram."
      - texto: "As pessoas que pediam ajuda passaram a desistir."
        correta: true
        explicacao: "A resolução foi de 40% para 38%. O bot não resolveu mais, só dificultou a saída."
      - texto: "Os dados estão errados, porque as taxas deveriam se mover juntas."
        explicacao: "As três somam 100%. Quando uma cai, outra precisa subir."
  - tipo: quiz
    enunciado: "Duas equipes informam a taxa de resolução do mesmo bot: 40% e 33%. As duas fizeram a conta certa. Qual é a causa mais provável?"
    opcoes:
      - texto: "Elas usaram denominadores diferentes."
        correta: true
        explicacao: "Uma dividiu pelas sessões engajadas e a outra, pelo total. No exemplo da aula, 4 de 10 dá 40% e 4 de 12 dá 33%. Sem o denominador, o percentual não diz nada."
      - texto: "Uma usou SQL e a outra usou planilha."
        explicacao: "A ferramenta não muda o resultado de uma divisão."
      - texto: "O bot respondeu de formas diferentes para cada equipe."
        explicacao: "As duas analisaram as mesmas sessões. A diferença está na definição."
  - tipo: pratico
    enunciado: |
      Com os dados do exemplo, calcule em SQL ou planilha:

      1. A média de mensagens não entendidas por sessão engajada, por resultado (Resolvida, Escalonada, Abandonada).
      2. A taxa de resolução se as sessões "Falar com atendente" ficarem de fora.

      Escreva uma frase de interpretação para cada item. Está pronto quando os números baterem com a contagem feita à mão na tabela.
    solucao: |
      Acrescente ao final do script da aula, para rodar tudo junto:

      ```sql
      SELECT Resultado,
             COUNT(*) AS Sessoes,
             CAST(AVG(1.0 * NaoEntendidas) AS DECIMAL(5, 2)) AS MediaNaoEntendidas
      FROM @Sessoes
      WHERE Engajada = 1
      GROUP BY Resultado;

      SELECT CAST(100.0 * SUM(CASE WHEN Resultado = N'Resolvida' THEN 1 ELSE 0 END)
                  / NULLIF(COUNT(*), 0) AS DECIMAL(5, 1)) AS PctResolvidas
      FROM @Sessoes
      WHERE Engajada = 1
        AND Assunto <> N'Falar com atendente';
      ```

      | Resultado | Sessões | Média |
      |---|---|---|
      | Resolvida | 4 | 0,25 |
      | Escalonada | 3 | 0,67 |
      | Abandonada | 3 | 2,00 |

      1. "Neste exemplo, as abandonadas têm mais mensagens não entendidas." É uma pista de causa, e não uma prova, ainda mais com 10 sessões.
      2. São 4 de 8, ou 50%. "Quando a pessoa tenta usar o bot, metade das conversas se resolve." As duas taxas são válidas, desde que você diga qual está usando.

      O `1.0 *` evita a divisão inteira do SQL Server, que arredondaria a média para baixo.
---

"O bot atendeu 5 mil conversas este mês." Parece bom, mas quantas terminaram com o problema resolvido? Volume mostra uso, e não utilidade. Para decidir o que melhorar, você precisa saber como as conversas terminam e onde elas travam.

## Defina antes de calcular

Uma **sessão** é uma conversa com começo e fim. Ela é **engajada** quando a pessoa entra em um assunto, em vez de só abrir o chat e sair. As definições abaixo seguem a lógica do Copilot Studio, e outras ferramentas podem variar:

| Métrica | Conta | Pergunta que responde |
|---|---|---|
| Engajamento | engajadas ÷ total | As pessoas chegam a usar? |
| Resolução | resolvidas ÷ engajadas | O problema foi resolvido? |
| Escalonamento | transferidas ÷ engajadas | Quanto vai para uma pessoa? |
| Abandono | abandonadas ÷ engajadas | Quantas desistem no meio? |
| Não entendidas | mensagens sem intenção | O que falta o bot saber? |

O denominador muda o número. Escreva sempre: "resolução de 40% das sessões engajadas, em março".

Pergunte também **como** a ferramenta decide que algo foi resolvido. Pode ser a pessoa clicando em "sim, resolveu", ou o sistema supondo isso porque o fluxo chegou ao fim. O segundo caso é mais otimista.

E o abandono depende de um tempo de espera. No Copilot Studio, uma sessão engajada que fica 30 minutos sem conclusão conta como abandonada. Alguém que leu a resposta, ficou satisfeito e fechou a janela pode aparecer ali.

## Um exemplo calculado

As 12 sessões abaixo são **inventadas**. O script roda em qualquer banco do SQL Server, sem criar tabela permanente:

```sql
-- Dados inventados para o exemplo
DECLARE @Sessoes TABLE (
    Id            INT,
    Assunto       NVARCHAR(50) NULL,
    Engajada      BIT,
    Resultado     NVARCHAR(20) NULL,
    NaoEntendidas INT
);

INSERT INTO @Sessoes (Id, Assunto, Engajada, Resultado, NaoEntendidas)
VALUES
    ( 1, N'Consultar status',    1, N'Resolvida',  0),
    ( 2, N'Consultar status',    1, N'Resolvida',  0),
    ( 3, N'Consultar status',    1, N'Resolvida',  1),
    ( 4, N'Consultar status',    1, N'Abandonada', 2),
    ( 5, N'Abrir solicitação',   1, N'Resolvida',  0),
    ( 6, N'Abrir solicitação',   1, N'Escalonada', 2),
    ( 7, N'Abrir solicitação',   1, N'Abandonada', 3),
    ( 8, N'Abrir solicitação',   1, N'Abandonada', 1),
    ( 9, N'Falar com atendente', 1, N'Escalonada', 0),
    (10, N'Falar com atendente', 1, N'Escalonada', 0),
    (11, NULL,                   0, NULL,          0),
    (12, NULL,                   0, NULL,          0);

-- Visão geral
SELECT
    COUNT(*) AS Engajadas,
    CAST(100.0 * SUM(CASE WHEN Resultado = N'Resolvida'  THEN 1 ELSE 0 END)
         / NULLIF(COUNT(*), 0) AS DECIMAL(5, 1)) AS PctResolvidas,
    CAST(100.0 * SUM(CASE WHEN Resultado = N'Escalonada' THEN 1 ELSE 0 END)
         / NULLIF(COUNT(*), 0) AS DECIMAL(5, 1)) AS PctEscalonadas,
    CAST(100.0 * SUM(CASE WHEN Resultado = N'Abandonada' THEN 1 ELSE 0 END)
         / NULLIF(COUNT(*), 0) AS DECIMAL(5, 1)) AS PctAbandonadas
FROM @Sessoes
WHERE Engajada = 1;

-- Por assunto, do pior abandono para o melhor
SELECT
    Assunto,
    COUNT(*) AS Engajadas,
    CAST(100.0 * SUM(CASE WHEN Resultado = N'Resolvida'  THEN 1 ELSE 0 END)
         / NULLIF(COUNT(*), 0) AS DECIMAL(5, 1)) AS PctResolvidas,
    CAST(100.0 * SUM(CASE WHEN Resultado = N'Abandonada' THEN 1 ELSE 0 END)
         / NULLIF(COUNT(*), 0) AS DECIMAL(5, 1)) AS PctAbandonadas,
    SUM(NaoEntendidas) AS NaoEntendidas
FROM @Sessoes
WHERE Engajada = 1
GROUP BY Assunto
ORDER BY PctAbandonadas DESC;
```

O `CASE` transforma cada resultado em 1 ou 0, e a soma vira uma contagem. O `100.0`, com casa decimal, evita a divisão inteira. O `NULLIF` protege contra a divisão por zero.

Resultado geral: 10 sessões engajadas, 40% resolvidas, 30% escalonadas e 30% abandonadas. O engajamento é de 10 em 12, ou 83,3%. Por assunto:

| Assunto | Engajadas | Resolvidas | Abandonadas | Não entendidas |
|---|---|---|---|---|
| Abrir solicitação | 4 | 25,0% | 50,0% | 6 |
| Consultar status | 4 | 75,0% | 25,0% | 3 |
| Falar com atendente | 2 | 0,0% | 0,0% | 0 |

Em uma planilha, a mesma conta sai com `CONT.SES`: conte as linhas com `Engajada` igual a 1 e o resultado desejado, e divida pelas engajadas.

## Do número à decisão

A média geral esconde a diferença. "Consultar status" vai bem. "Abrir solicitação" perde metade das pessoas e concentra as mensagens não entendidas. É ali que você investiga.

A métrica mostra **onde** olhar, mas não **por quê**. O próximo passo é ler as conversas 7 e 8 e achar o ponto em que pararam. Se as duas pararam na pergunta da área, você tem uma hipótese para testar.

"Falar com atendente" tem 0% de resolução pelo bot, e isso não é falha: a pessoa pediu alguém e foi atendida. Interprete cada assunto pelo que ele deveria fazer.

Na vida real, você precisa de muito mais que 10 sessões. Com 4 conversas por assunto, uma única a mais muda a taxa em vários pontos.

## Leia as mensagens não entendidas

É a lista mais útil para quem mantém um bot. Agrupe as mensagens por tema e conte. Em geral, elas caem em três grupos:

- **Jeito diferente de pedir algo que o bot já faz**: melhore as frases ou a descrição.
- **Assunto que ele não cobre**: avalie incluir ou transferir.
- **Mensagem sem sentido ou fora do propósito**: uma resposta educada basta.

## Erros comuns

**Comemorar uma métrica sozinha.** Menos transferências com mais abandono é piora. Olhe as três taxas juntas.

**Comparar períodos diferentes.** Uma semana com feriado não se compara com uma comum. Use períodos equivalentes e anote o que mudou no bot.

**Misturar testes com uso real.** As conversas da equipe distorcem os números. Separe por ambiente ou por usuário.

**Mudar três coisas de uma vez.** Se a taxa subir, você não saberá qual ajudou.

## O que levar daqui

- Uma taxa só faz sentido com denominador e período.
- Resolução, escalonamento e abandono se leem juntos.
- Abra os números por assunto, porque a média esconde o problema.
- A métrica aponta onde olhar, e a conversa explica a causa.
- Mensagens não entendidas são a melhor lista de melhorias.
