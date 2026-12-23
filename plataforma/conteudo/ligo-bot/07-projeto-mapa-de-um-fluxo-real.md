---
titulo: "Projeto: mapa de um fluxo real do bot"
resumo: Mapear um fluxo real do Ligo bot, propor uma melhoria com base em evidência e apresentar ao mentor.
nivel: avancado
tipo: projeto
duracaoMin: 300
objetivos:
  - Mapear um fluxo em uso com entrada, perguntas, integrações e saídas
  - Sustentar um problema com conversas observadas ou números
  - Propor uma melhoria pequena, com diálogo novo e forma de medir
  - Apresentar a proposta em até dez minutos e registrar a decisão
referencias:
  - titulo: Fluxogramas em Mermaid
    url: https://mermaid.js.org/syntax/flowchart.html
    descricao: Sintaxe para desenhar o fluxo em texto e guardar no repositório. Em inglês.
    tipo: documentacao
  - titulo: Erros em conversas
    url: https://developers.google.com/assistant/conversation-design/errors?hl=pt-br
    descricao: Use para revisar as falas de quando o bot não entende ou o sistema falha.
    tipo: documentacao
  - titulo: Estratégia de análise para agentes
    url: https://learn.microsoft.com/pt-br/microsoft-copilot-studio/guidance/analytics
    descricao: Definições das métricas que podem comprovar a melhoria.
    tipo: documentacao
---

Muitos bots crescem por remendos, e ninguém tem o desenho completo de como a conversa funciona. Quando alguém pede uma mudança, a equipe descobre o fluxo testando. Você vai entregar esse desenho para **um** fluxo do Ligo bot, com uma proposta de melhoria que o time possa avaliar.

O projeto não inclui alterar o bot. A entrega é o mapa, a evidência e a proposta.

## Antes de começar

Combine com o mentor:

- qual fluxo mapear, de preferência um muito usado ou com reclamações;
- onde testar sem abrir registros reais;
- que conversas e números você pode consultar;
- onde guardar o material, já que ele descreve um sistema interno.

Se não houver acesso a conversas nem a métricas, faça pelo menos 10 testes próprios, com roteiros variados, e diga no documento que a evidência veio deles.

## O que entregar

Uma pasta `mapa-fluxo-bot` no repositório indicado pelo mentor, com:

1. `ficha.md`: a ficha da aula 1, atualizada.
2. `fluxo-atual.md`: o diagrama de como é hoje e a tabela de passos.
3. `evidencias.md`: contagens e trechos **sem dados pessoais**.
4. `proposta.md`: problema, melhoria, diálogo novo, diagrama alterado e como medir.

## Caminho sugerido

### 1. Percorrer o fluxo

Faça o caminho feliz e anote cada fala. Depois, force os desvios:

- responder "não sei";
- mandar algo fora do assunto;
- informar um dado com formato errado;
- pedir uma pessoa;
- parar de responder e voltar mais tarde.

### 2. Desenhar como é hoje

Desenhe o que você viu, e não o que deveria ser. Marque com interrogação o que não conseguiu confirmar e leve ao mentor. Um esqueleto para começar:

```text
flowchart TD
    E[Entrada: como a conversa chega aqui] --> P1{Pergunta 1}
    P1 -- Entendeu --> I1[Integração: sistema consultado]
    P1 -- Não entendeu --> R1[Fala de nova tentativa]
    R1 --> P1
    I1 -- Sucesso --> S1[Saída: resolvido]
    I1 -- Falha --> S2[Saída: transferência]
```

Complete com uma tabela, uma linha por passo:

| Passo | O que o bot diz | Dado coletado | Integração | O que acontece se falhar |
|---|---|---|---|---|
| | | | | |

A última coluna costuma ficar com mais espaços vazios. Cada espaço vazio é um candidato a problema.

### 3. Escolher um problema

Liste os atritos e escolha um. Dê preferência ao que acontece com frequência, atrapalha de verdade e tem correção pequena. Escreva em uma frase, com evidência:

> Em 6 de 10 conversas observadas, a pessoa não sabia o número da solicitação, e o bot repetiu a pergunta até ela desistir.

O exemplo acima é inventado. Se a sua frase só tem opinião, volte às conversas.

### 4. Propor a melhoria

Inclua:

- **Diálogo antes e depois**, com a mesma situação.
- **Diagrama** com a parte alterada destacada.
- **O que é preciso**: só texto, mudança no fluxo ou dado novo de um sistema.
- **Riscos**: o que pode piorar.
- **Como medir**: a métrica, o valor de hoje, o período e o resultado que faria você desistir da ideia.

### 5. Testar a proposta

Faça o Mágico de Oz com duas pessoas que não participaram do projeto. Ajuste o diálogo com o que aprender e registre o que mudou.

### 6. Apresentar

Prepare até dez minutos: o problema com a evidência, uma conversa atual, a conversa proposta e o que você precisa da equipe. Termine com uma pergunta que peça decisão, como "podemos testar por duas semanas?".

Depois, anote em `proposta.md` o que foi decidido e por quê. Um "não" com motivo também é um resultado do projeto.

## Critérios de avaliação

| Critério | Como o mentor verifica |
|---|---|
| Mapa fiel | Ele percorre o bot com o diagrama na mão e chega às mesmas falas |
| Desvios cobertos | Incompreensão, falha de sistema e pedido de atendente aparecem |
| Dúvidas visíveis | O que não foi confirmado está marcado, sem suposição |
| Problema com evidência | Há contagem com base e origem |
| Proposta pequena | Dá para testar sem refazer o fluxo |
| Medição definida | Métrica, valor atual e período estão escritos |
| Privacidade | Nenhum nome, telefone, documento ou mensagem que identifique alguém |

## Como entregar

1. Crie a branch `projeto/mapa-fluxo-bot`.
2. Faça um commit com o mapa atual e as evidências, e outro com a proposta.
3. Confira se não há dados pessoais, endereços internos ou chaves nos arquivos e nas imagens.
4. Abra um pull request com o problema e a proposta em cinco linhas, e peça a revisão do mentor.
5. Marque a apresentação e, depois dela, acrescente a decisão no mesmo pull request.

Na revisão, espere a pergunta "como você sabe que isso é um problema?". A resposta está em `evidencias.md`.
