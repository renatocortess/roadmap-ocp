---
titulo: "Publicar: workspaces, gateway e atualização agendada"
resumo: Entender como um relatório chega a quem lê, qual acesso cada pessoa deve ter e o que mantém os dados atualizados sem trabalho manual.
nivel: avancado
tipo: aula
duracaoMin: 70
objetivos:
  - Escolher a função de cada pessoa em um workspace
  - Explicar quando distribuir por um aplicativo em vez de dar acesso ao workspace
  - Reconhecer quando uma fonte precisa de gateway e qual modo serve
  - Diagnosticar por que uma atualização falhou ou parou
videos:
  - youtubeId: "X3nC5cINRxk"
    titulo: "Power BI Atualização Automática: Configure o Gateway e o Power BI Serviço do Zero!"
    canal: "Darlan Machado | Inteligência com Dados"
    idioma: pt
    duracaoSeg: 825
    descricao: "Opcional: mostra o gateway, a fonte e o agendamento sendo configurados no service. Assista para ver onde cada conceito desta aula aparece na tela, sem repetir os passos. É de 2025, com telas próximas das atuais."
  - youtubeId: "2hOF4iLFS_s"
    titulo: "[Power BI] Atualizando Seus Relatórios Automaticamente (Gateway)"
    canal: "Karine Lago"
    idioma: pt
    duracaoSeg: 1365
    descricao: "Explica a diferença entre o modo pessoal e o padrão e, a partir de 19:40, atualiza um SQL Server local. A tela é de 2019, mas a explicação continua válida. Comece por ele."
  - youtubeId: "XFx61CRn-90"
    titulo: "Query Direta X Importação, qual a melhor opção no Power BI?"
    canal: "Trinity Academia | Marcelo Moreti"
    idioma: pt
    duracaoSeg: 969
    descricao: "Compara importação e DirectQuery, a escolha que define se um relatório precisa de atualização agendada. Opcional, para aprofundar."
referencias:
  - titulo: Funções em workspaces
    url: https://learn.microsoft.com/pt-br/power-bi/collaborate-share/service-roles-new-workspaces
    descricao: Tabela completa do que administrador, membro, colaborador e visualizador podem fazer.
    tipo: documentacao
  - titulo: Gateways de dados locais no Power BI
    url: https://learn.microsoft.com/pt-br/power-bi/connect-data/service-gateway-onprem
    descricao: Os tipos de gateway e quando usar cada um.
    tipo: documentacao
  - titulo: Configurar a atualização agendada
    url: https://learn.microsoft.com/pt-br/power-bi/connect-data/refresh-scheduled-refresh
    descricao: Os limites por licença, a tolerância de horário e a pausa por inatividade.
    tipo: documentacao
  - titulo: Publicar um aplicativo do workspace
    url: https://learn.microsoft.com/pt-br/power-bi/collaborate-share/service-create-distribute-apps
    descricao: O que é um aplicativo, para que servem os públicos e quem pode ler.
    tipo: documentacao
  - titulo: Gerenciar espaços de trabalho no Power BI (Microsoft Learn)
    url: https://learn.microsoft.com/pt-br/training/modules/manage-workspaces-power-bi-service/
    descricao: Leitura curta em português, no navegador, sobre workspaces e publicação, com "Teste seus conhecimentos" no fim. O login gratuito só registra o resultado.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "O modelo importa dados de um SQL Server que fica na rede da empresa, sem acesso pela internet. O que é necessário para a atualização agendada funcionar?"
    opcoes:
      - texto: "Uma porta de entrada aberta no firewall para o Power BI."
        explicacao: "Não é preciso, e seria um risco. A ponte entre a nuvem e a rede funciona com conexões de saída."
      - texto: "Um gateway de dados em uma máquina da rede que fique ligada."
        correta: true
        explicacao: "O gateway recebe o pedido do service, consulta o banco e devolve o resultado. Se a máquina desliga, a atualização falha."
      - texto: "O Power BI Desktop aberto no horário marcado."
        explicacao: "A atualização acontece no service. O Desktop não participa dela."
      - texto: "O modelo em Meu workspace, na conta de quem o criou."
        explicacao: "O tipo de workspace não muda o alcance da nuvem até a rede interna."
  - tipo: quiz
    enunciado: "Quarenta pessoas da área comercial precisam **ler** o relatório. Três pessoas o mantêm. Qual é a melhor distribuição?"
    opcoes:
      - texto: "Todos como Colaborador, para ninguém ficar sem acesso."
        explicacao: "Colaborador edita e exclui conteúdo. É poder demais para quem só precisa ler."
      - texto: "O arquivo `.pbix` por e-mail para as quarenta pessoas."
        explicacao: "O arquivo leva todos os dados e vira quarenta cópias desatualizadas."
      - texto: "Um workspace por pessoa, cada um com uma cópia do relatório."
        explicacao: "Qualquer correção teria que ser feita quarenta vezes."
      - texto: "Os três no workspace e os quarenta em um aplicativo."
        correta: true
        explicacao: "O workspace é a área de trabalho de quem mantém. O aplicativo entrega uma versão estável, só para leitura."
  - tipo: quiz
    enunciado: "Bruno edita páginas e cria relatórios no workspace. Ele não deve incluir pessoas nem publicar o aplicativo. Qual função é a menor que atende?"
    opcoes:
      - texto: "Colaborador"
        correta: true
        explicacao: "Cria, edita e exclui conteúdo, sem gerenciar pessoas. Dar a menor função que resolve limita o estrago de um engano."
      - texto: "Visualizador"
        explicacao: "Essa função vê e interage, mas não edita páginas."
      - texto: "Membro"
        explicacao: "Atende à edição e vai além: pode publicar o aplicativo e adicionar pessoas."
      - texto: "Administrador"
        explicacao: "Pode tudo, inclusive excluir o workspace. É bem mais do que Bruno precisa."
  - tipo: quiz
    enunciado: "O relatório trimestral se atualizava sozinho, e agora o agendamento aparece como **Desabilitado**. O histórico não mostra nenhuma falha, e ninguém mexeu na configuração. Qual é a causa provável?"
    opcoes:
      - texto: "O modelo passou de oito atualizações no mês."
        explicacao: "O limite de oito é por dia, na licença Pro, e não por mês."
      - texto: "Ninguém abriu o relatório por dois meses."
        correta: true
        explicacao: "Depois desse período sem visitas, o service pausa o agendamento e avisa o dono do modelo por e-mail. Um relatório trimestral cai fácil nessa regra."
      - texto: "A senha da conta do banco expirou."
        explicacao: "Nesse caso o histórico mostraria falhas de credencial, e ele está limpo."
      - texto: "O aplicativo não foi atualizado depois da última mudança."
        explicacao: "Isso afeta o que os leitores veem das páginas, e não a carga dos dados."
  - tipo: quiz
    enunciado: "Carla mudou o título de uma página no workspace. Os leitores do aplicativo continuam vendo o título antigo, mas os números deles estão em dia. Por quê?"
    opcoes:
      - texto: "O aplicativo guarda uma cópia dos dados, atualizada em outro horário."
        explicacao: "Os números estão em dia justamente porque os dados são os mesmos. O que ficou para trás foi a página."
      - texto: "Os leitores precisam de licença maior para ver páginas novas."
        explicacao: "A licença decide se a pessoa abre o conteúdo, e não qual versão dele aparece."
      - texto: "Mudanças nas páginas só chegam ao aplicativo quando ele é atualizado."
        correta: true
        explicacao: "É o que permite trabalhar no workspace sem que ninguém veja uma página pela metade. Já o modelo é o mesmo, então os dados acompanham."
  - tipo: quiz
    enunciado: "Uma atualização que funcionava passou a falhar com \"a coluna 'Regiao' não foi encontrada\". O gateway está online. O que aconteceu?"
    opcoes:
      - texto: "Alguém renomeou a coluna na fonte."
        correta: true
        explicacao: "O gateway chegou ao banco, e a consulta procurou um nome que não existe mais. O conserto é no modelo, seguido de nova publicação."
      - texto: "A máquina do gateway hibernou."
        explicacao: "Nesse caso o gateway apareceria offline, e a consulta nem chegaria ao banco."
      - texto: "O limite diário de atualizações foi atingido."
        explicacao: "O limite impede novas execuções agendadas. Ele não produz uma mensagem sobre coluna."
      - texto: "O leitor não tem permissão para ver a coluna."
        explicacao: "A atualização não usa a conta de quem lê. Ela falhou antes de qualquer leitor entrar."
---

O relatório ficou bom. Toda segunda, alguém abre o Desktop, atualiza, publica e avisa o time. Na semana das férias dessa pessoa, os números param. Um relatório em produção precisa funcionar sem ninguém: dados que se atualizam, acesso controlado e um lugar conhecido para abrir.

## Workspace: a área de quem mantém

Um relatório publicado mora em um **workspace**. Existem dois tipos:

- **Meu workspace** é pessoal e serve para rascunho. O que fica ali está preso à conta de quem criou, e o time perde o controle se a pessoa sair.
- Os demais são compartilhados. É onde fica o que outras pessoas usam.

Em um workspace compartilhado, cada pessoa recebe uma de quatro funções:

| Função | Pode, em resumo |
|---|---|
| Administrador | Tudo, inclusive excluir o workspace e remover pessoas |
| Membro | Publicar o aplicativo, compartilhar e adicionar pessoas com permissão igual ou menor |
| Colaborador | Criar, editar e excluir conteúdo, e agendar atualização |
| Visualizador | Ver e interagir |

A regra é dar a **menor função que resolve**. Isso pesa ainda mais na próxima aula: a segurança em nível de linha não restringe quem edita. Também ajuda dar a função a grupos, e não a pessoas. Quando alguém muda de área, basta sair do grupo.

## Aplicativo: a versão de quem só lê

Um **aplicativo** empacota relatórios de um workspace com um menu próprio. Quem lê abre o aplicativo e não vê rascunhos nem itens internos.

A diferença mais útil aparece quando algo muda:

| O que mudou | Quem está no workspace vê | Quem está no aplicativo vê |
|---|---|---|
| Um título ou um gráfico novo | Na hora | Só depois que o aplicativo é atualizado |
| Os dados, por uma nova carga | Na hora | Na hora, porque o modelo é o mesmo |

Dá para reformar uma página durante a semana sem que ninguém a veja pela metade. O outro lado é o esquecimento: a correção foi feita, e os leitores continuam com a versão antiga porque ninguém atualizou o aplicativo.

Um aplicativo pode ter públicos diferentes, cada um com as suas páginas. Isso organiza o que aparece. Não substitui a segurança dos dados.

Quem lê precisa de licença Pro ou PPU, a menos que o workspace esteja em capacidade Premium ou Fabric F64 ou maior. A documentação cita também os aplicativos de organização, mais recentes, que convivem com estes. Qual deles o time usa é uma pergunta para o mentor.

## Gateway: a ponte para dados locais

O service roda na nuvem. Se o banco está na rede da empresa, a nuvem não consegue chegar lá sozinha. O **gateway de dados local** é um programa que roda dentro da rede e faz a ponte:

```text
   Nuvem                    |        Rede da empresa
                            |
 Power BI Service  <------- | -------  Gateway  ------>  SQL Server
 "atualize o modelo"        |   1. busca o pedido
                            |   2. consulta o banco
                            |   3. devolve o resultado
```

A conexão sai sempre de dentro da rede para fora. Por isso, não é preciso abrir porta de entrada no firewall.

| Fonte | Precisa de gateway? |
|---|---|
| SQL Server na rede da empresa | Sim |
| Planilha em um servidor de arquivos interno | Sim |
| Lista do SharePoint Online | Em geral não, porque já está na nuvem |

Há dois modos. O **padrão** atende várias pessoas, com administração central, e serve também para DirectQuery. O **pessoal** atende uma pessoa só, atualizando os próprios modelos importados. Para o que é do time, o padrão. A máquina precisa ficar ligada e conectada: um notebook que hiberna derruba a atualização de todos.

## Atualização agendada

Um modelo em Importar só muda quando é atualizado. O agendamento faz isso em horários marcados, com uma credencial guardada no service. O ideal é uma conta de serviço só de leitura. Com a senha pessoal de alguém, tudo para quando ela expira.

Os limites, conferidos na documentação em dezembro de 2026:

| Licença do workspace | Atualizações agendadas por dia |
|---|---|
| Pro | até 8 |
| PPU, Premium ou Fabric | até 48 |

O horário é aproximado. O service tenta começar em até 15 minutos, mas o atraso pode chegar a uma hora. Para uma reunião às 9h, um agendamento às 8h45 é arriscado.

Quantas vezes por dia? A resposta vem da **decisão**. Um relatório discutido uma vez por semana não precisa de oito cargas diárias.

## Quando a atualização falha

O modelo guarda um histórico de atualizações. Leia este:

| Data | Resultado | Mensagem |
|---|---|---|
| 05/05, 07:03 | Concluída | |
| 06/05, 07:02 | Falhou | O gateway está offline |
| 07/05, 07:04 | Concluída | |
| 08/05, 07:02 | Falhou | A coluna 'Regiao' da tabela não foi encontrada |
| 09/05, 07:03 | Falhou | A coluna 'Regiao' da tabela não foi encontrada |

São dois problemas diferentes. O do dia 6 foi passageiro: a máquina do gateway estava desligada e voltou. O do dia 8 não vai se resolver sozinho, porque alguém renomeou a coluna, e o modelo continua procurando o nome antigo.

| Sinal | O que verificar |
|---|---|
| Gateway offline | A máquina está ligada e conectada? |
| Credenciais inválidas | A senha da conta mudou ou expirou |
| Coluna não encontrada | A fonte mudou, e o modelo precisa ser corrigido e publicado de novo |
| Agendamento desabilitado, sem falha | Dois meses sem ninguém abrir o relatório pausam a atualização |

## Confusões comuns

**"O relatório abriu, então está atualizado."** Quando a carga falha, ele continua abrindo com números antigos. É por isso que a página deve mostrar a data dos dados.

**"`localhost` funciona no meu computador."** Para o gateway, `localhost` é a máquina onde **ele** está. O modelo precisa usar o nome do servidor.

**"Dou acesso de edição para facilitar."** Cada pessoa com edição pode excluir o relatório e enxerga todas as linhas.

**"Publicar na Web é o jeito mais simples de compartilhar."** Essa opção cria um link público, aberto a qualquer pessoa na internet. Não serve para dados da empresa.

## O que levar daqui

- Workspace é para quem mantém. Aplicativo é para quem lê.
- Dê a menor função possível, de preferência a grupos.
- Fonte dentro da rede pede gateway, em uma máquina que não desliga.
- Leia a mensagem da falha: conexão, credencial e coluna têm consertos diferentes.
- A data dos dados precisa aparecer na página, porque uma carga que falha não avisa quem lê.
