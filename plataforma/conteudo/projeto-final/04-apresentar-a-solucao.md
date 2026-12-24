---
titulo: "Estudo de caso: a solução de Solicitações diante do time"
resumo: Acompanhar a apresentação da solução pronta, com os números do piloto, as perguntas do time e a defesa de cada escolha.
nivel: avancado
tipo: projeto
duracaoMin: 75
objetivos:
  - Justificar cada peça da solução pelo problema que ela resolve
  - Conferir os números do relatório a partir dos dados do piloto
  - Prever o que quebra quando uma peça muda ou para
  - Diferenciar uma resposta baseada em teste de uma suposição
videos: []
referencias:
  - titulo: Manter um registro de decisão de arquitetura
    url: https://learn.microsoft.com/pt-br/azure/well-architected/architect-role/architecture-decision-record
    descricao: Mostra como registrar o contexto, as opções e as perdas de cada escolha, a base da defesa feita neste caso.
    tipo: documentacao
  - titulo: Lista de verificação de segurança do Power Platform
    url: https://learn.microsoft.com/pt-br/power-platform/well-architected/security/checklist
    descricao: Ajuda a prever as perguntas de segurança que um time costuma fazer.
    tipo: documentacao
  - titulo: Anki
    url: https://apps.ankiweb.net/
    descricao: "Programa gratuito de cartões de revisão, opcional; há também uma versão no navegador, com cadastro. Bom para a revisão final da jornada: escreva um cartão para cada pergunta que você errou nos módulos."
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Pelos dados do piloto, qual é o tempo médio até a decisão?"
    opcoes:
      - texto: "Cerca de 1,1 dia, dividindo 8 dias por 7 pedidos."
        explicacao: "Três dos sete pedidos ainda não têm decisão. Incluí-los na divisão faz o processo parecer mais rápido do que é."
      - texto: "2 dias, dividindo 8 dias por 4 pedidos."
        correta: true
        explicacao: "Só os quatro pedidos decididos têm as duas datas: 1 + 3 + 2 + 2 = 8, e 8 / 4 = 2."
      - texto: "2,7 dias, dividindo 8 dias por 3 pedidos."
        explicacao: "Três são os pedidos aprovados. A recusa também é uma decisão e tem data."
      - texto: "8 dias, que é a soma dos tempos."
        explicacao: "A soma é o primeiro passo. Uma média ainda pede a divisão pelo número de pedidos decididos."
  - tipo: quiz
    enunciado: "Alguém pergunta: \"por que não ficou tudo só na lista, sem o banco?\". Qual resposta defende melhor a escolha?"
    opcoes:
      - texto: "\"Um banco de dados é mais profissional do que uma lista.\""
        explicacao: "É uma opinião sobre a ferramenta. Não diz que necessidade do caso ela atende."
      - texto: "\"A lista não aguentaria o volume de pedidos da área.\""
        explicacao: "O volume do caso é pequeno e cabe na lista. O argumento não se sustenta com os números apresentados."
      - texto: "\"O painel lê pela API, e a API lê o banco. Sem o painel, só a lista bastaria.\""
        correta: true
        explicacao: "Liga a peça a uma necessidade e diz quando ela deixaria de se justificar. É uma defesa que aceita ser revista."
      - texto: "\"O Power BI não consegue ler uma lista do SharePoint.\""
        explicacao: "Consegue, por um conector próprio. O relatório, sozinho, não exigiria o banco."
  - tipo: quiz
    enunciado: "Na demonstração, um pedido criado e aprovado às 10:20 apareceu no painel web e saiu dele. O relatório, aberto em seguida, nem contava esse pedido. Qual explicação está certa?"
    opcoes:
      - texto: "O relatório importa uma cópia às 7h, e o painel lê na hora."
        correta: true
        explicacao: "Os dois leem o mesmo banco, em momentos diferentes. A data dos dados na página do relatório evita a dúvida."
      - texto: "O fluxo gravou a decisão na lista e ainda não gravou no banco."
        explicacao: "O painel lê o banco pela API. Se ele mostrou o pedido e depois deixou de mostrar, as duas gravações chegaram lá."
      - texto: "O painel lê a lista, e o relatório lê o banco."
        explicacao: "Os dois dependem do banco. Reveja de onde cada peça tira os dados."
      - texto: "O relatório está com um relacionamento inativo entre as tabelas."
        explicacao: "Isso afetaria totais por data ou área o tempo todo, e não um pedido feito há poucos minutos."
  - tipo: quiz
    enunciado: "Pergunta do time: \"funciona se 500 pessoas usarem?\". Ninguém testou com mais de 60. Qual resposta é a mais adequada?"
    opcoes:
      - texto: "\"Funciona. As ferramentas são da Microsoft e foram feitas para escala.\""
        explicacao: "Transforma uma suposição em certeza. Se falhar, a confiança nas outras respostas vai junto."
      - texto: "\"Não funciona. O plano foi feito para 60 pessoas.\""
        explicacao: "O plano não provou que falha. Também é uma afirmação sem teste."
      - texto: "\"Essa pergunta está fora do escopo do projeto.\""
        explicacao: "A dúvida é legítima, e quem perguntou sai sem saber de nada."
      - texto: "\"Testamos com 60. Acho que sim, mas precisaria verificar os limites antes.\""
        correta: true
        explicacao: "Separa o que foi testado do que é hipótese e diz o que falta para responder com segurança."
  - tipo: quiz
    enunciado: "Para acelerar, alguém propõe religar o `POST` da API e criar pedidos também pelo painel. O que aconteceria com esses pedidos, no desenho atual?"
    opcoes:
      - texto: "Seguiriam o caminho normal, porque o fluxo observa o banco."
        explicacao: "O gatilho do fluxo está em outra peça. Veja onde um pedido precisa nascer para ser percebido."
      - texto: "Ficariam no banco como `Aberta`, sem ninguém para aprovar."
        correta: true
        explicacao: "O fluxo dispara quando um item é criado na lista. Um pedido que nasce no banco nunca passa por ela."
      - texto: "Seriam recusados pelo banco, por falta de permissão da lista."
        explicacao: "As permissões da lista não valem no banco. São controles separados."
      - texto: "Apareceriam em dobro na lista e no relatório."
        explicacao: "Nada copia do banco para a lista. A passagem existe só no outro sentido."
  - tipo: quiz
    enunciado: "O gateway da empresa ficou fora do ar por duas horas. Quais partes são afetadas?"
    opcoes:
      - texto: "Só o relatório, se a carga cair nesse intervalo."
        explicacao: "O relatório é uma delas. Outra peça na nuvem também precisa alcançar o banco da rede interna."
      - texto: "O app, que deixa de criar pedidos."
        explicacao: "O app grava na lista, que está na nuvem. Esse caminho não passa pelo gateway."
      - texto: "O painel web, que deixa de abrir."
        explicacao: "A API roda dentro da rede, junto do banco. Ela não usa a ponte com a nuvem."
      - texto: "A gravação do fluxo no banco e a carga do relatório."
        correta: true
        explicacao: "As duas partem da nuvem para um banco na rede interna. Criar pedidos e consultar o painel continuam funcionando."
  - tipo: quiz
    enunciado: "A lista mostra 7 pedidos no piloto, e o relatório mostra 8. Os dados do relatório são de hoje cedo, e ninguém criou nem excluiu pedidos. O que investigar primeiro?"
    opcoes:
      - texto: "Se há duas linhas com o mesmo `IdLista` no banco."
        correta: true
        explicacao: "Uma gravação repetida produz exatamente isso: um pedido na lista e duas linhas no banco. A restrição `UNIQUE` existe para impedir."
      - texto: "Se o gatilho do fluxo atrasou alguns minutos."
        explicacao: "Um atraso faria faltar um pedido no banco. Aqui há um a mais."
      - texto: "Se Carla tem acesso a todas as áreas."
        explicacao: "Uma restrição de acesso esconderia linhas. Ela não criaria uma nova."
      - texto: "Se o horário foi gravado em UTC."
        explicacao: "O fuso pode mudar o dia ou o mês de um pedido. A quantidade total continua a mesma."
  - tipo: quiz
    enunciado: "Um pedido passou do prazo sem resposta. Alguém sugere que o fluxo o marque como `Recusada`. Por que o time decidiu **não** fazer isso?"
    opcoes:
      - texto: "Porque o fluxo não consegue mudar o Status depois do prazo."
        explicacao: "Consegue: basta tratar esse caso. A decisão não foi por limite técnico."
      - texto: "Porque a lista não aceita `Recusada` sem um comentário."
        explicacao: "Não existe essa regra na lista. Pense no que Ana entenderia ao receber o aviso."
      - texto: "Porque ninguém decidiu, e o dado diria o contrário."
        correta: true
        explicacao: "Quem pediu receberia uma recusa que não existiu, e o tempo médio incluiria decisões falsas. Sem resposta é outra situação."
  - tipo: quiz
    enunciado: "Qual destas mudanças exige conferir **mais** peças antes de ser feita?"
    opcoes:
      - texto: "Trocar a cor de destaque da página do relatório."
        explicacao: "Só o relatório muda. Nenhuma outra peça depende dessa cor."
      - texto: "Trocar o status `Em análise` por `Em avaliação`."
        correta: true
        explicacao: "O valor está na lista, no fluxo, na restrição do banco, na API, no painel e nas medidas. É parte do contrato entre todas."
      - texto: "Reescrever a mensagem que Ana recebe no Teams."
        explicacao: "A mudança fica dentro de uma etapa do fluxo."
      - texto: "Mudar a carga do relatório das 7h para as 6h."
        explicacao: "Afeta quando os dados chegam ao relatório. As outras peças não sabem desse horário."
  - tipo: quiz
    enunciado: "A apresentação começou por \"os pedidos se perdiam, e ninguém sabia quantos estavam parados\", e não por \"usamos Power Apps e Power Automate\". Qual é a vantagem?"
    opcoes:
      - texto: "Evita que alguém faça perguntas técnicas."
        explicacao: "As perguntas técnicas vieram, e foram bem-vindas. O objetivo era outro."
      - texto: "Dá ao time um critério para julgar cada escolha."
        correta: true
        explicacao: "Com o problema na mesa, cada peça pode ser avaliada pelo que resolve. Sem ele, a conversa vira preferência por ferramenta."
      - texto: "Deixa mais tempo para mostrar todas as telas."
        explicacao: "A abertura levou um minuto. E mostrar todas as telas não era a meta."
---

A solução de Solicitações foi planejada, integrada e testada. Faltava mostrá-la ao time e explicar por que ela é assim. Este caso acompanha essa conversa: o que foi apresentado, o que foi perguntado e como cada escolha foi defendida. Ele reúne as três aulas anteriores e revisa a jornada inteira.

## O cenário, em um minuto

A apresentação abriu com a frase do plano, e não com o nome das ferramentas:

> Os pedidos chegavam por mensagem e se perdiam. A coordenação não sabia quantos estavam parados. Hoje, cada pedido tem um status, uma pessoa responsável e uma data.

Depois veio o desenho, com o papel de cada peça:

```text
Ana -> App -> Lista <-> Fluxo <-> Bruno (Teams)
                          |
                          v  (pelo gateway)
                      SQL Server ----> Relatório -> Carla  (pelo gateway, às 7h)
                          |
                          +--> API --> Painel web          (tudo na rede interna)
```

| Peça | Pergunta que ela responde |
|---|---|
| App | Como a Ana pede sem depender de mensagem? |
| Lista | Onde o pedido está agora? |
| Fluxo | Quem decide, e quem fica sabendo? |
| Banco | O que aconteceu, e quando? |
| API e painel | O que está pendente neste momento? |
| Relatório | Como o processo está indo no mês? |

## Os números do piloto

O piloto rodou em novembro, com poucas pessoas. O banco terminou o mês com sete pedidos:

| IdLista | Título | Solicitante | Área | Status | Criada | Decidida | Dias |
|---|---|---|---|---|---|---|---|
| 1 | Monitor novo | Ana | Operações | Aprovada | 03/11 | 04/11 | 1 |
| 3 | Cadeira | Diego | Financeiro | Recusada | 03/11 | 06/11 | 3 |
| 4 | Licença de software | Elisa | TI | Em análise | 05/11 | | |
| 5 | Acesso ao painel de vendas | Ana | Operações | Aprovada | 09/11 | 11/11 | 2 |
| 6 | Notebook | Fábio | Operações | Aprovada | 10/11 | 12/11 | 2 |
| 7 | Treinamento | Diego | Financeiro | Em análise | 16/11 | | |
| 8 | Teclado | Ana | Operações | Em análise | 30/11 | | |

O item 2 da lista era um teste, apagado antes. O relatório de Carla, com a carga de 01/12 às 7h, mostra:

| Status | Pedidos |
|---|---|
| Aberta | 0 |
| Em análise | 3 |
| Aprovada | 3 |
| Recusada | 1 |
| **Total** | **7** |

E o tempo médio até a decisão:

```dax
Tempo médio (dias) =
AVERAGEX(
    FILTER(Solicitacoes, NOT ISBLANK(Solicitacoes[DecididaEm])),
    DATEDIFF(Solicitacoes[CriadaEm], Solicitacoes[DecididaEm], DAY)
)
```

São quatro decisões: (1 + 3 + 2 + 2) / 4 = **2 dias**. Os três pedidos sem decisão ficam de fora do cálculo. O `Aberta` zerado também foi explicado: um pedido só fica assim por alguns minutos, até o fluxo começar.

Carla olhou outra coisa. O prazo de resposta é de três dias, e os pedidos 4 e 7 estão parados há semanas. A média de 2 dias é boa, e **não conta essa parte**. O painel de pendências conta. Os dois números precisam andar juntos.

## A demonstração

Ana criou um pedido no celular. O time viu o item na lista, o pedido entre as pendências do painel, o aviso para Bruno no Teams e a aprovação, às 10:20. Recarregado, o painel já não o mostrava.

Alguém abriu o relatório, e lá ele ainda não existia. Houve um silêncio. A explicação estava na própria página: "Dados de hoje, 7h". O relatório importa uma cópia por dia, e o painel lê na hora. São atrasos diferentes, escolhidos de propósito, porque a reunião da coordenação é mensal.

A demonstração incluiu também um pedido sem resposta, preparado antes. Mostrar o caminho que dá errado respondeu a metade das dúvidas antes que elas surgissem.

## As perguntas e as respostas

**"Por que duas bases, a lista e o banco?"** A lista usa um conector padrão, e 60 pessoas usam o app. Com o app gravando no banco, a licença premium seria exigida de todas. O banco existe porque o painel lê pela API. Sem o painel, só a lista bastaria. A perda foi declarada: o dado está em dois lugares e pode divergir se o fluxo falhar.

**"Por que não criar pedidos também pelo painel?"** Porque o fluxo começa quando um item nasce na lista. Um pedido criado direto no banco ficaria `Aberta` para sempre. A entrada tem uma porta só.

**"E se ninguém responder?"** O responsável é avisado, e o pedido continua `Em análise`. A sugestão de marcar como `Recusada` foi descartada, porque ninguém recusou. O dado diria uma mentira, e a média também.

**"O que para se o gateway cair?"** A gravação do fluxo no banco e a carga do relatório, que saem da nuvem para a rede interna. Criar pedidos continua, porque app e lista estão na nuvem. O painel também continua, porque API e banco estão na mesma rede, embora pare de receber novidades.

**"Aguenta 500 pessoas?"** "Testamos com 60. Acredito que sim, mas não verifiquei os limites. Anoto e respondo até sexta."

Essa última resposta foi elogiada depois. O time separava três tipos: **testei e o resultado foi este**, **acredito, mas não testei** e **não sei, vou verificar**. A terceira é aceitável. Inventar custa a confiança em todas as outras.

## As decisões, lado a lado

| Decisão | Alternativa descartada | O que se perdeu |
|---|---|---|
| Lista na entrada | App gravando no banco | O dado fica em dois lugares |
| Gatilho da lista | App chamando o fluxo | Alguns minutos no início |
| Procedimento que atualiza ou insere | `INSERT` simples | Um pouco mais de código no banco |
| API só de leitura | API que também cria | O painel não registra pedidos |
| Relatório importado, uma carga por dia | Consulta direta ao banco | Os dados têm até um dia |
| Sem resposta continua `Em análise` | Recusa automática | Alguém precisa cobrar |

A terceira coluna é a que dá peso à defesa. Uma escolha sem perda nenhuma quase sempre é uma escolha mal examinada.

## O que não saiu bem

**A primeira versão da apresentação durava 25 minutos.** O ensaio mostrou que 15 eram de telas de configuração. Elas saíram, e ficou a história de um pedido.

**Um total errado, visto na véspera.** O relatório mostrava 8 pedidos, e a lista, 7. Havia duas linhas com o mesmo `IdLista`, resto de um teste feito antes da correção do procedimento. A comparação entre a primeira e a última peça levou um minuto e evitou a pergunta mais incômoda do dia.

**Uma imagem com um nome real.** A captura de uma tela de teste trazia o nome de uma pessoa da empresa. Foi trocada por outra, com dados fictícios.

## A jornada dentro do caso

| Módulo | O conceito que o caso usou |
|---|---|
| SharePoint | Tipos de coluna, permissão na lista e não só no app |
| Power Apps | Conector padrão, validação antes de salvar |
| Power Automate | Um gatilho só, prazo de aprovação, aviso de falha |
| SQL Server | `CHECK`, `UNIQUE`, chave de correspondência |
| Node.js | Contrato da API, usuário do banco com acesso mínimo |
| Power BI | Importar, data dos dados, média só do que foi decidido |
| Git | Histórico de decisões, segredo fora do repositório |

## O que levar daqui

- Comece pelo problema. Ele é o critério para julgar cada peça.
- Defender uma escolha é dizer o que ela resolve, o que foi descartado e o que se perdeu.
- Confira os números de ponta a ponta antes de mostrá-los.
- Uma média boa pode conviver com pedidos esquecidos. Escolha indicadores que se completam.
- Separe o que foi testado do que é suposição, e aceite dizer "não sei, vou verificar".
