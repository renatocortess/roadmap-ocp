---
titulo: "Projeto: comparar dois modelos nas suas consultas"
resumo: Usar o Oceania para explicar três consultas SQL e duas medidas DAX suas, comparar dois modelos e registrar acertos e erros.
nivel: avancado
tipo: projeto
duracaoMin: 240
objetivos:
  - Conduzir uma comparação justa entre dois modelos com cinco casos próprios
  - Conferir cada explicação por execução ou na documentação oficial
  - Registrar acertos e erros com evidência
  - Recomendar um modelo por tipo de tarefa, com os limites do teste
referencias:
  - titulo: Como escolher um modelo
    url: https://platform.claude.com/docs/pt-BR/about-claude/models/choosing-a-model
    descricao: Reforça a ideia de montar testes com os seus próprios casos.
    tipo: documentacao
  - titulo: Função CALCULATE (DAX)
    url: https://learn.microsoft.com/pt-br/dax/calculate-function-dax
    descricao: Para conferir as explicações sobre contexto de filtro.
    tipo: documentacao
  - titulo: Cláusula FROM com JOIN, APPLY e PIVOT
    url: https://learn.microsoft.com/pt-br/sql/t-sql/queries/from-transact-sql
    descricao: Para conferir as explicações sobre junções.
    tipo: documentacao
---

O time quer saber em que os modelos disponíveis ajudam de verdade quando a tarefa é entender SQL e DAX. Opinião já existe bastante. O que falta é um teste pequeno, com casos conhecidos e resultado registrado. Você vai fazer esse teste.

O projeto junta as aulas do módulo: prompt, escolha de modelo, política de dados e conferência.

## Antes de começar

Confirme com o mentor:

- quais dois modelos do Oceania você pode usar;
- se consultas e medidas dos seus projetos podem ser coladas na ferramenta;
- onde o resultado deve ficar guardado.

Se a resposta sobre os dados demorar, use casos do AdventureWorks ou com tabelas inventadas. O projeto continua válido. Se houver só um modelo liberado, compare dois prompts diferentes no mesmo modelo e diga isso no relatório.

## O que entregar

Uma pasta `comparacao-modelos` no seu repositório, com:

1. `casos.md`: três consultas SQL e duas medidas DAX, cada uma com a **resposta esperada**.
2. `prompt.md`: o prompt usado, igual para os dois modelos.
3. `respostas/`: as dez respostas, sem edição, um arquivo por caso e modelo.
4. `resultado.md`: a tabela de avaliação, os erros encontrados e a recomendação.

## Caminho sugerido

### 1. Escolher os casos

Prefira consultas e medidas que você escreveu e entende. Busque variedade:

| Caso | O que ele testa |
|---|---|
| SQL 1 | Consulta simples com `GROUP BY` |
| SQL 2 | `LEFT JOIN` com filtro que descarta linhas |
| SQL 3 | Junção que multiplica linhas e dobra um total |
| DAX 1 | `CALCULATE` que substitui um filtro |
| DAX 2 | Divisão com `DIVIDE` e denominador vazio ou zero |

Inclua pelo menos um caso com erro proposital, sem avisar o modelo, e pelo menos um correto.

### 2. Escrever a resposta esperada

Faça isso antes de abrir a ferramenta, em até cinco linhas por caso. Rode a consulta ou a medida e anote o resultado. Se você não consegue escrever a resposta esperada, estude o caso ou troque por outro.

### 3. Limpar os dados

Retire nomes, valores reais, servidores e senhas. Confira com a lista da aula 4.

### 4. Preparar o prompt

Um ponto de partida:

```text
Explique a consulta (ou medida) abaixo para uma pessoa que está começando.

Contexto: (banco ou modelo, tabelas e colunas envolvidas)
Responda nesta ordem:
1. O que ela devolve, em uma frase.
2. O que acontece em cada etapa.
3. Se há algum problema no resultado, qual e em que situação. Se não houver, diga que não há.
Se faltar informação para responder, diga qual.

(código)
```

### 5. Rodar

Use uma conversa nova para cada caso e cada modelo. Não corrija nem complemente no meio. Anote data e nome do modelo como aparece na tela.

### 6. Avaliar

Dê uma nota por critério: 2 para correto, 1 para parcial, 0 para errado ou ausente.

| Caso | Modelo | Resultado certo | Etapas certas | Achou o problema | Total | Onde conferi |
|---|---|---|---|---|---|---|
| SQL 1 | A | | | | | |
| SQL 1 | B | | | | | |

No caso sem problema, a nota 2 em "achou o problema" vai para quem disse que não havia. Se der tempo, rode duas vezes os casos em que os modelos discordaram.

### 7. Concluir

Escreva até uma página: em que cada modelo acertou, em que errou e qual você usaria para cada tipo de tarefa. Transcreva o pior erro e explique como percebeu.

Inclua os limites do teste. Cinco casos mostram uma tendência, e não uma verdade sobre os modelos.

## Critérios de avaliação

| Critério | Como o mentor verifica |
|---|---|
| Comparação justa | Mesmo prompt nos dois modelos e uma conversa por caso |
| Expectativa anterior | O commit de `casos.md` é anterior ao das respostas |
| Conferência real | Cada nota aponta execução ou página da documentação |
| Dados protegidos | Nenhum nome, valor real, servidor ou credencial nos arquivos |
| Erros descritos | Pelo menos um erro ou imprecisão explicado, ou a justificativa de não haver |
| Conclusão proporcional | A recomendação cita os limites do teste |

## Como entregar

1. Crie a branch `projeto/comparar-modelos`.
2. Faça um commit com `casos.md` e `prompt.md` **antes** de rodar os modelos.
3. Faça outro commit com as respostas e o resultado.
4. Revise os arquivos em busca de dados que não deveriam estar ali. O que entra no histórico do Git é difícil de tirar.
5. Abra um pull request, com a recomendação em três linhas na descrição, e peça a revisão do mentor.

Na conversa de revisão, espere a pergunta: "como você sabe que esta explicação está certa?". Se a resposta for "rodei e conferi aqui", o projeto cumpriu o objetivo.
