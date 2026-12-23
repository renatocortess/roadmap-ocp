---
titulo: Conferir as respostas antes de usar
resumo: Checar afirmações na documentação, testar código com casos que podem falhar e desconfiar de números e citações.
nivel: intermediario
tipo: aula
duracaoMin: 85
objetivos:
  - Escolher a forma de conferência adequada a cada tipo de resposta
  - Testar uma função gerada por IA com casos comuns, extremos e vazios
  - Localizar na documentação oficial a confirmação de uma afirmação técnica
  - Definir quanto conferir de acordo com o estrago de um erro
videos:
  - youtubeId: "T1oqq096sj0"
    titulo: "Alucinação de IA: O que É, Por que Acontece e Como Não ser Enganado | EP. 273"
    canal: "IA Todo Dia | Podcast de Inteligência Artificial"
    idioma: pt
    duracaoSeg: 2005
    descricao: "Episódio sobre o que é alucinação, por que acontece e como identificar uma resposta inventada. Tem capítulos na descrição, úteis para ir direto ao ponto."
  - youtubeId: "E_RvDEfCiYc"
    titulo: "Chat GPT ‘inventa’? Especialista explica o que são alucinações da inteligência artificial"
    canal: "UOL"
    idioma: pt
    duracaoSeg: 351
    descricao: "Trecho de entrevista que relaciona a chance de acerto com o quanto o assunto é conhecido. Curto, serve de introdução."
referencias:
  - titulo: Dependência excessiva da IA
    url: https://learn.microsoft.com/pt-br/security/zero-trust/catalog-ai-attack-techniques/overreliance-on-ai
    descricao: Casos reais de confiança excessiva em respostas de IA e como evitar.
    tipo: documentacao
  - titulo: Reduzir alucinações
    url: https://platform.claude.com/docs/pt-BR/test-and-evaluate/strengthen-guardrails/reduce-hallucinations
    descricao: Técnicas de prompt para diminuir respostas inventadas, como permitir "não sei" e pedir citações do texto.
    tipo: documentacao
  - titulo: "OWASP LLM09: desinformação"
    url: https://genai.owasp.org/llmrisk/llm092025-misinformation/
    descricao: Riscos de respostas falsas, incluindo bibliotecas que não existem. Em inglês.
    tipo: documentacao
  - titulo: COUNT (Transact-SQL)
    url: https://learn.microsoft.com/pt-br/sql/t-sql/functions/count-transact-sql
    descricao: Página usada no exemplo de conferência na documentação.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "A IA sugeriu instalar um pacote do npm que você não conhece. Qual é o primeiro passo?"
    opcoes:
      - texto: "Instalar em uma pasta separada e ver se funciona."
        explicacao: "A instalação pode executar código do pacote. Se ele for malicioso, a pasta separada não protege a sua máquina."
      - texto: "Procurar o pacote no site do npm e ver quem mantém, o repositório e o uso."
        correta: true
        explicacao: "Modelos inventam nomes de pacotes, e há quem publique código malicioso com esses nomes. Confirme antes de instalar."
      - texto: "Perguntar à mesma IA se o pacote é confiável e seguir a resposta."
        explicacao: "Quem inventou o nome também pode inventar a reputação. A conferência precisa de uma fonte de fora."
  - tipo: quiz
    enunciado: "Qual destas respostas pede a conferência mais cuidadosa?"
    opcoes:
      - texto: "Três sugestões de título para um e-mail interno."
        explicacao: "Basta ler e escolher. Um título ruim não causa estrago."
      - texto: "A reescrita de um parágrafo que você mesmo escreveu."
        explicacao: "Compare com o original para ver se o sentido ficou. É rápido, porque você conhece o conteúdo."
      - texto: "Um `UPDATE` para corrigir o status de solicitações."
        correta: true
        explicacao: "Altera dados, pode atingir linhas demais e é difícil de desfazer. Rode antes um `SELECT` com o mesmo `WHERE`, em ambiente de teste."
  - tipo: quiz
    enunciado: "A IA gerou uma função e também os testes dela, e todos passam. O que isso garante?"
    opcoes:
      - texto: "Que o código e os testes concordam entre si."
        correta: true
        explicacao: "Se a regra foi mal entendida, o erro está nos dois. Você precisa escrever ou revisar o resultado esperado."
      - texto: "Que a regra de negócio foi implementada corretamente em todos os casos."
        explicacao: "Os testes só verificam o que alguém pensou em verificar, e aqui foi o próprio modelo."
      - texto: "Que a função está pronta para produção, desde que seja curta."
        explicacao: "Tamanho não tem relação com estar certo."
  - tipo: pratico
    enunciado: |
      Corrija a função `percentualAprovadas` da aula para que os três testes passem. A regra é: **só entram na conta as solicitações já decididas** (`Aprovada` ou `Recusada`), e uma lista sem decididas devolve `null`.

      Depois, escreva um quarto teste, com um caso que você acha que pode quebrar a função. Está pronto quando `node --test` mostrar 4 testes aprovados.
    solucao: |
      ```js
      export function percentualAprovadas(solicitacoes) {
        const decididas = solicitacoes.filter(
          (s) => s.status === "Aprovada" || s.status === "Recusada"
        );
        if (decididas.length === 0) return null;

        const aprovadas = decididas.filter((s) => s.status === "Aprovada");
        return (aprovadas.length / decididas.length) * 100;
      }
      ```

      Um bom quarto teste é a lista que tem itens, mas nenhum decidido:

      ```js
      test("só abertas devolve null", () => {
        assert.equal(percentualAprovadas([{ status: "Aberta" }]), null);
      });
      ```

      Ele pega uma correção incompleta comum: verificar `solicitacoes.length === 0` em vez de `decididas.length === 0`. Com essa versão, a lista só com abertas divide zero por zero e devolve `NaN`.
---

Em 2023, advogados de Nova York entregaram à Justiça uma petição com decisões judiciais que não existiam. Uma ferramenta de IA havia inventado os casos, com nome e número. O texto estava bem escrito, e ninguém conferiu.

No seu trabalho, a versão menor disso é um indicador errado no relatório ou uma função que falha só em alguns casos. Quem entrega responde pelo resultado, mesmo que a IA tenha escrito.

## Cada resposta pede uma conferência

| O que você recebeu | Como conferir |
|---|---|
| Afirmação técnica | Achar a frase equivalente na documentação oficial |
| Código | Rodar com casos cujo resultado você já sabe |
| Consulta SQL ou medida DAX | Comparar com uma contagem feita de outro jeito |
| Número ou estatística | Refazer a conta a partir da fonte |
| Citação ou link | Abrir e ler o trecho |
| Resumo de documento | Voltar ao original nos pontos que você vai usar |

O esforço acompanha o estrago possível. Um rascunho de e-mail pede uma leitura. Um comando que altera dados pede teste, revisão de outra pessoa e plano para desfazer.

## Afirmação técnica: a frase precisa existir na documentação

Suponha que a IA diga: "`COUNT(Area)` conta todas as linhas da tabela". Para conferir:

1. Procure o nome exato da função no site oficial. Para SQL Server, é o Microsoft Learn.
2. Leia a parte que trata do ponto em dúvida, e não só o começo da página.
3. Confirme com um teste pequeno.

A documentação distingue `COUNT(*)`, que conta linhas, de `COUNT(expressão)`, que conta valores não nulos. O teste mostra a diferença:

```sql
SELECT COUNT(*) AS Linhas, COUNT(Area) AS ComArea
FROM (VALUES (N'TI'), (NULL), (N'Financeiro')) AS t (Area);
```

O resultado é 3 linhas e 2 com área. A afirmação estava errada, e você levou dois minutos para descobrir.

Verifique também a versão. Uma resposta pode descrever uma tela ou um comando que já mudou.

## Código: teste o que pode quebrar

Você pediu uma função que calcule o percentual de solicitações aprovadas entre as decididas. A IA entregou isto, em `percentual.mjs`:

```js
// Função sugerida pela IA: percentual de solicitações aprovadas
export function percentualAprovadas(solicitacoes) {
  const aprovadas = solicitacoes.filter((s) => s.status === "Aprovada");
  return (aprovadas.length / solicitacoes.length) * 100;
}
```

Parece correto. Antes de aceitar, escreva o que **você** espera em `percentual.test.mjs`, na mesma pasta:

```js
import test from "node:test";
import assert from "node:assert/strict";
import { percentualAprovadas } from "./percentual.mjs";

test("metade das decididas foi aprovada", () => {
  const lista = [{ status: "Aprovada" }, { status: "Recusada" }];
  assert.equal(percentualAprovadas(lista), 50);
});

test("solicitação ainda aberta não entra na conta", () => {
  const lista = [
    { status: "Aprovada" },
    { status: "Recusada" },
    { status: "Aberta" },
    { status: "Em análise" },
  ];
  assert.equal(percentualAprovadas(lista), 50);
});

test("lista vazia devolve null", () => {
  assert.equal(percentualAprovadas([]), null);
});
```

Rode:

```bash
node --test percentual.test.mjs
```

O primeiro teste passa e os outros dois falham:

```text
✔ metade das decididas foi aprovada
✖ solicitação ainda aberta não entra na conta   (25 !== 50)
✖ lista vazia devolve null                      (NaN !== null)
```

O caso comum funcionou, e é por isso que o erro passaria despercebido. A função divide por todas as solicitações, e não só pelas decididas. Com a lista vazia, divide zero por zero e devolve `NaN`, que apareceria assim na tela.

Três tipos de caso pegam a maioria dos problemas: o **comum**, o **vazio** (lista vazia, nulo, texto em branco) e o **de fronteira**, que fica no limite da regra. No exercício, você corrige a função.

## Números e citações

O modelo escreve números do mesmo jeito que escreve palavras: pelo que é plausível. Se ele somou uma coluna, refaça a soma na planilha ou no banco. Se citou um percentual de mercado, abra a fonte. Sem fonte, o número não entra no seu material.

Melhor ainda é pedir a consulta ou a fórmula em vez do resultado. A conta feita pelo banco pode ser repetida e revisada.

## Pedidos que facilitam a conferência

- "Se não tiver certeza, diga que não sabe."
- "Use só o texto abaixo e copie a frase em que se baseou."
- "Que entradas fariam esse código falhar?"

Esses pedidos reduzem respostas inventadas, mas não acabam com elas. Rodar a mesma pergunta em outra conversa também ajuda: respostas contraditórias indicam incerteza. O contrário não vale, porque duas respostas iguais podem repetir o mesmo erro.

## Erros comuns

**Pedir à IA que confira a própria resposta e parar aí.** Ela pode confirmar um erro ou "corrigir" algo certo. Use isso para levantar suspeitas, e confirme fora.

**Testar só o caminho que funciona.** Se você nunca viu o teste falhar, talvez ele não verifique nada. Quebre o código de propósito e veja se o teste reclama.

**Aceitar código que você não entende.** Você não vai conseguir corrigir quando falhar. Peça a explicação linha a linha até saber defender cada parte em uma revisão.

## O que levar daqui

- Quem entrega responde pelo conteúdo, tenha sido escrito por IA ou não.
- Afirmação se confere na documentação. Código se confere rodando.
- Escreva o resultado esperado antes de olhar a resposta.
- Teste o comum, o vazio e a fronteira.
- Quanto maior o estrago possível, maior a conferência.
