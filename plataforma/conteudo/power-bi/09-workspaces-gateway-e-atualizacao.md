---
titulo: "Publicar: workspaces, gateway e atualização agendada"
resumo: Levar o relatório para o service, dar o acesso certo a cada pessoa e manter os dados atualizados sem trabalho manual.
nivel: avancado
tipo: aula
duracaoMin: 110
objetivos:
  - Publicar um relatório em um workspace e escolher a função de cada pessoa
  - Explicar quando distribuir por um aplicativo em vez de dar acesso ao workspace
  - Dizer quando é preciso um gateway e qual modo usar
  - Configurar a atualização agendada e diagnosticar uma falha
videos:
  - youtubeId: "X3nC5cINRxk"
    titulo: "Power BI Atualização Automática: Configure o Gateway e o Power BI Serviço do Zero!"
    canal: "Darlan Machado | Inteligência com Dados"
    idioma: pt
    duracaoSeg: 825
    descricao: "Instala o gateway, configura a fonte e agenda a atualização no service. É de 2025, com telas próximas das atuais. Comece por ele."
  - youtubeId: "2hOF4iLFS_s"
    titulo: "[Power BI] Atualizando Seus Relatórios Automaticamente (Gateway)"
    canal: "Karine Lago"
    idioma: pt
    duracaoSeg: 1365
    descricao: "Explica a diferença entre o modo pessoal e o padrão e, a partir de 19:40, atualiza um SQL Server local. A tela é de 2019, mas a explicação continua válida."
  - youtubeId: "XFx61CRn-90"
    titulo: "Query Direta X Importação, qual a melhor opção no Power BI?"
    canal: "Trinity Academia | Marcelo Moreti"
    idioma: pt
    duracaoSeg: 969
    descricao: "Compara importação e DirectQuery, a escolha que define se você precisa de atualização agendada. Opcional, para aprofundar."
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
    descricao: Passo a passo, limites por licença e a pausa por inatividade.
    tipo: documentacao
  - titulo: Publicar um aplicativo do workspace
    url: https://learn.microsoft.com/pt-br/power-bi/collaborate-share/service-create-distribute-apps
    descricao: Como montar o aplicativo, criar públicos e publicar atualizações.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O modelo importa dados de um SQL Server que fica na rede da empresa, sem acesso pela internet. O que é necessário para a atualização agendada funcionar?"
    opcoes:
      - texto: "Abrir uma porta de entrada no firewall para o Power BI acessar o banco diretamente."
        explicacao: "Não é preciso, e seria um risco. O gateway usa conexões de saída."
      - texto: "Um gateway de dados em uma máquina da rede que fique ligada."
        correta: true
        explicacao: "O gateway faz a ponte entre o service e a fonte local. Se a máquina desliga, a atualização falha."
      - texto: "Deixar o Power BI Desktop aberto no horário marcado."
        explicacao: "A atualização acontece no service. O Desktop não participa dela."
  - tipo: quiz
    enunciado: "Quarenta pessoas da área comercial precisam **ler** o relatório. Três pessoas do seu time o mantêm. Qual é a melhor distribuição?"
    opcoes:
      - texto: "Todos como Colaborador, para ninguém ficar sem acesso."
        explicacao: "Colaborador edita e exclui conteúdo. Além do risco, a segurança em nível de linha não se aplica a quem tem essa função."
      - texto: "Enviar o `.pbix` por e-mail para as quarenta pessoas."
        explicacao: "O arquivo leva todos os dados e vira quarenta cópias desatualizadas."
      - texto: "O time no workspace e as quarenta pessoas em um aplicativo."
        correta: true
        explicacao: "O workspace é a área de trabalho de quem mantém. O aplicativo entrega uma versão estável, só para leitura."
      - texto: "Um workspace para cada pessoa, com uma cópia do relatório em cada um deles."
        explicacao: "Qualquer correção teria que ser feita quarenta vezes."
  - tipo: quiz
    enunciado: "A atualização agendada de um relatório trimestral funcionava e aparece como **Desabilitada**. Ninguém mexeu na configuração. Qual é a causa provável?"
    opcoes:
      - texto: "Ninguém abriu o relatório por dois meses."
        correta: true
        explicacao: "Depois de dois meses sem visitas, o service pausa o agendamento e avisa o proprietário por e-mail. Abra o relatório e ligue de novo."
      - texto: "O workspace atingiu o limite de relatórios e desligou os agendamentos mais antigos."
        explicacao: "Não é assim que o agendamento é desligado. A documentação descreve a pausa por inatividade."
      - texto: "O modelo passou de oito atualizações no mês."
        explicacao: "O limite de oito é por dia, em licença Pro, e não por mês."
  - tipo: pratico
    enunciado: |
      Publique o seu relatório em um workspace de teste e registre a atualização do modelo. Se você não tem licença ou gateway, use **Meu workspace** e escreva o plano no lugar da configuração.

      Está pronto quando você tiver:

      1. o relatório aberto no navegador;
      2. uma atualização feita com sucesso no histórico, **ou** a mensagem de erro com a sua explicação da causa;
      3. uma tabela com quem acessa, por onde e com qual função.
    solucao: |
      1. No Desktop, **Página Inicial > Publicar** e escolha o workspace. No service, abra o relatório publicado.
      2. No modelo semântico, **Atualizar > Atualizar agora**. Sem gateway, o erro esperado diz que a fonte não pode ser acessada: `localhost` é o seu computador, e o service não chega até ele. Essa explicação já cumpre o item 2.
      3. Com gateway, cadastre a conexão, associe-a ao modelo em **Configurações** e tente de novo. O resultado aparece no **Histórico de atualização**.

      Exemplo de tabela:

      | Quem | Por onde | Função |
      |---|---|---|
      | Ana (responsável) | Workspace | Administrador |
      | Bruno (mantém o relatório) | Workspace | Colaborador |
      | Área comercial | Aplicativo | Só leitura |

      Confirme com o mentor antes de instalar um gateway: a empresa provavelmente já tem um, e a pessoa responsável só precisa liberar a conexão.
---

O relatório ficou bom, e toda segunda você abre o Desktop, clica em Atualizar, publica e avisa o time. Na semana das suas férias, os números param. Um relatório em produção precisa funcionar sem você: dados que se atualizam, acesso controlado e um lugar conhecido para abrir.

## Publicar no lugar certo

Em **Página Inicial > Publicar**, você escolhe um **workspace**. Existem dois tipos:

- **Meu workspace** é pessoal. Serve para testar.
- Os demais são compartilhados por um time. É onde fica o que outras pessoas usam.

Um relatório importante em "Meu workspace" fica preso à conta de quem o criou, e o time perde o controle dele se a pessoa sair. Publique o que é do time no workspace do time.

Ao publicar de novo com o mesmo nome, o Power BI pergunta se deve substituir. Substituir mantém o endereço do relatório e as configurações do modelo.

## Quatro funções, do maior ao menor poder

| Função | Pode, em resumo |
|---|---|
| Administrador | Tudo, inclusive excluir o workspace e remover pessoas |
| Membro | Publicar o aplicativo, compartilhar e adicionar pessoas com permissão igual ou menor |
| Colaborador | Criar, editar e excluir conteúdo, e agendar atualização |
| Visualizador | Ver e interagir |

Dê sempre a menor função que resolve. Isso importa ainda mais na próxima aula: a segurança em nível de linha só restringe quem é **Visualizador**.

Prefira dar acesso a grupos de segurança. Quando alguém muda de área, basta sair do grupo.

## Aplicativo: a versão de quem só lê

Um **aplicativo** empacota relatórios de um workspace com um menu próprio. Quem consome abre o aplicativo e não vê rascunhos nem itens internos.

Há uma vantagem que costuma passar despercebida: mudanças no relatório só chegam ao aplicativo quando você clica em **Atualizar aplicativo**. Dá para trabalhar no workspace sem que ninguém veja a página pela metade. Já os dados são os mesmos, porque o modelo é o mesmo.

É possível criar até 25 públicos no mesmo aplicativo e mostrar páginas diferentes a cada um. Isso organiza o que aparece, mas não substitui a segurança dos dados.

Quem consome precisa de licença Pro ou PPU, a menos que o workspace esteja em capacidade Premium ou Fabric F64 ou maior. A documentação também cita os aplicativos de organização, uma evolução mais recente que convive com estes. Pergunte ao mentor qual o time usa.

## Gateway: a ponte para dados locais

O service roda na nuvem. Se o banco está na rede da empresa, ou no seu computador, ele não consegue chegar lá. O **gateway de dados local** é um programa para Windows, instalado dentro da rede, que recebe o pedido do service, consulta o banco e devolve o resultado. A conexão é sempre de saída, então não é preciso abrir porta de entrada.

| Modo | Para quem |
|---|---|
| Padrão | Conexões compartilhadas por várias pessoas, com administração central. Atende também DirectQuery |
| Pessoal | Uma pessoa só, atualizando os próprios modelos importados |

Para o que é do time, use o padrão. A máquina precisa ficar ligada e conectada, de preferência por cabo. Um notebook que hiberna não serve.

Fonte na nuvem, como uma lista do SharePoint Online, em geral não precisa de gateway.

## Agendar a atualização

1. No workspace, abra o modelo semântico e escolha **Atualizar > Agendar atualização**.
2. Em **Conexões de gateway e nuvem**, associe a fonte ao gateway.
3. Confira as **credenciais**. Peça uma conta de serviço só de leitura, em vez de usar a sua senha pessoal.
4. Ligue o agendamento, escolha o fuso horário e os horários.
5. Deixe ligada a notificação de falha e inclua mais alguém do time.

Os limites, conferidos na documentação em dezembro de 2026:

| Licença do workspace | Atualizações agendadas por dia |
|---|---|
| Pro | até 8 |
| PPU, Premium ou Fabric | até 48 |

O horário é aproximado. O service tenta começar em até 15 minutos, mas o atraso pode chegar a uma hora. Se a reunião é às 9h, não agende para 8h45.

Quantas vezes por dia? Pergunte com que frequência a **decisão** é tomada. Um relatório semanal não precisa de oito cargas diárias.

## Quando a atualização falha

Abra o **Histórico de atualização** e leia a mensagem inteira. As causas mais comuns:

| Sinal | O que verificar |
|---|---|
| Gateway offline | A máquina está ligada? O serviço está em execução? |
| Credenciais inválidas | A senha da conta mudou ou expirou |
| Coluna não encontrada | Alguém renomeou uma coluna. Corrija no Desktop e publique de novo |
| Agendamento desabilitado | Dois meses sem ninguém abrir o relatório pausam a atualização |

## Erros comuns

**Agendar um modelo com `localhost`.** Para o gateway, `localhost` é a máquina onde ele está. Use o nome do servidor desde o começo e guarde-o em um parâmetro do Power Query.

**Dar acesso de edição para "facilitar".** Cada pessoa com edição pode excluir o relatório e enxerga todas as linhas.

**Não mostrar a data dos dados.** Quando a carga falha, o relatório continua abrindo, com números antigos. Coloque na página a data da última venda.

**Usar "Publicar na Web" para compartilhar.** Essa opção cria um link público, aberto a qualquer pessoa na internet. Não use com dados da empresa.

## O que levar daqui

- Workspace é para quem mantém. Aplicativo é para quem lê.
- Dê a menor função possível, de preferência a grupos.
- Fonte dentro da rede pede gateway, em uma máquina que não desliga.
- São até 8 atualizações agendadas por dia no Pro e até 48 nas licenças Premium.
- Mostre a data dos dados na página e deixe mais de uma pessoa recebendo os avisos de falha.
