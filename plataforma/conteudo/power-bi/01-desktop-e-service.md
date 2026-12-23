---
titulo: "Power BI Desktop e Power BI Service: onde se cria e onde se publica"
resumo: Separar o que se faz no Desktop e no service, instalar o Desktop e carregar as primeiras tabelas do SQL Server.
nivel: basico
tipo: aula
duracaoMin: 110
objetivos:
  - Explicar o que se faz no Power BI Desktop e o que se faz no service
  - Instalar o Desktop no Windows ou escolher uma alternativa para o macOS
  - Conectar o Desktop ao AdventureWorks no SQL Server em modo Importar
  - Descrever em linhas gerais o que cada tipo de licença permite
videos:
  - youtubeId: "kPVK-SlPOMg"
    titulo: "Aula 01 - Diferença entre Power BI Serviço e Power BI Desktop | Power BI Serviço | Prime Cursos"
    canal: "Prime Cursos do Brasil"
    idioma: pt
    duracaoSeg: 539
    descricao: "Compara o Desktop e o service e mostra quando usar cada um. É curto e trata exatamente da primeira parte desta aula. Comece por ele."
  - youtubeId: "VMSfIaiW54M"
    titulo: "Curso Básico de Power BI - Aula 1 - Introdução ao Power BI"
    canal: "Hashtag Treinamentos"
    idioma: pt
    duracaoSeg: 1929
    descricao: "Passeio pela instalação e pela interface do Desktop, com a primeira importação de dados. É de 2024, então alguns botões podem ter mudado de lugar."
  - youtubeId: "Txkk_Ax9yUg"
    titulo: "Como instalar o Power BI no macOS gratuitamente"
    canal: "Daxus"
    idioma: pt
    duracaoSeg: 920
    descricao: "Só para quem usa Mac: roda o Desktop em uma máquina virtual com Windows. No Windows, pode pular."
referencias:
  - titulo: O que é o Power BI
    url: https://learn.microsoft.com/pt-br/power-bi/fundamentals/power-bi-overview
    descricao: Visão geral do Desktop, do service e dos aplicativos móveis, e como eles se encaixam.
    tipo: documentacao
  - titulo: Obter o Power BI Desktop
    url: https://learn.microsoft.com/pt-br/power-bi/fundamentals/desktop-get-the-desktop
    descricao: As duas formas de instalar e os requisitos mínimos de sistema.
    tipo: documentacao
  - titulo: Conector do SQL Server no Power Query
    url: https://learn.microsoft.com/pt-br/power-query/connectors/sql-server
    descricao: Campos da janela de conexão, formas de autenticação e o que fazer com erro de certificado.
    tipo: documentacao
  - titulo: Licenças do Power BI por tipo de recurso
    url: https://learn.microsoft.com/pt-br/power-bi/fundamentals/service-features-license-type
    descricao: Tabela oficial do que cada licença permite. Consulte antes de prometer acesso a alguém.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Você montou um relatório no Desktop e salvou o arquivo `.pbix` no seu computador. Um colega quer abrir o relatório no navegador. O que falta?"
    opcoes:
      - texto: "Exportar o `.pbix` para PDF, anexar em um e-mail e reenviar sempre que mudar."
        explicacao: "O PDF é uma fotografia. Ele perde os filtros e a interação, e não abre como relatório no navegador."
      - texto: "Publicar em um workspace do service ao qual o colega tenha acesso."
        correta: true
        explicacao: "O arquivo salvo só existe no seu computador. Publicar envia o relatório e o modelo para o service, onde se controla quem pode ver."
      - texto: "Pedir que o colega instale o SQL Server."
        explicacao: "Quem lê o relatório não acessa o banco diretamente. Em modo Importar, os dados já estão dentro do modelo."
  - tipo: quiz
    enunciado: "Você carregou `Sales.SalesOrderDetail` em modo **Importar**. Depois disso, entraram pedidos novos no banco. O que o relatório mostra?"
    opcoes:
      - texto: "Os pedidos novos, assim que a página é aberta."
        explicacao: "Esse é o comportamento do DirectQuery, que consulta a fonte a cada visual. O modo Importar trabalha com uma cópia."
      - texto: "Um erro, porque a cópia ficou diferente da origem."
        explicacao: "O modelo não compara a cópia com a origem. Ele continua funcionando com os dados que tem."
      - texto: "Os dados da última atualização, até que você atualize de novo."
        correta: true
        explicacao: "Importar guarda uma cópia dentro do modelo. Ela só muda quando você atualiza, à mão no Desktop ou por agendamento no service."
  - tipo: quiz
    enunciado: "Uma pessoa tem só a licença gratuita, e a empresa não tem capacidade Premium nem Fabric F64. Você publicou um relatório em um workspace compartilhado. Ela consegue abrir?"
    opcoes:
      - texto: "Não. Nesse cenário, quem consome conteúdo compartilhado também precisa de licença paga."
        correta: true
        explicacao: "A licença gratuita serve para o conteúdo da própria pessoa. Quem consome com licença gratuita depende de o conteúdo estar em uma capacidade que permita isso."
      - texto: "Sim, porque abrir um relatório é sempre gratuito."
        explicacao: "Criar no Desktop é gratuito. Compartilhar e consumir no service segue as regras de licença."
      - texto: "Sim, desde que ela instale o Desktop."
        explicacao: "O Desktop não muda a licença no service. Ele é a ferramenta de criação."
  - tipo: pratico
    enunciado: |
      Conecte o Power BI Desktop ao AdventureWorks e carregue `Sales.SalesOrderHeader` e `Sales.Customer` em modo Importar. Na exibição de relatório, mostre em um cartão a quantidade de pedidos.

      Está pronto quando o número do cartão for igual ao resultado de `SELECT COUNT(*) FROM Sales.SalesOrderHeader;` no SSMS e o arquivo estiver salvo como `primeiro-contato.pbix`.
    solucao: |
      1. **Página Inicial > Obter dados > SQL Server**. Informe o servidor (`localhost`) e o banco (`AdventureWorks2025`, ou o nome que você restaurou). Deixe em **Importar**.
      2. Na autenticação, use **Windows** se o servidor está no mesmo computador.
      3. No Navegador, marque as duas tabelas e clique em **Carregar**.
      4. Insira um visual de cartão e arraste `SalesOrderID` para ele. O campo é numérico e o Power BI tenta somar. Abra as opções do campo e troque para **Contagem**.
      5. Salve em **Arquivo > Salvar**.

      O valor esperado é 31.465, tanto no AdventureWorks2022 quanto no 2025. Se apareceu um número na casa do bilhão, o cartão ainda está somando os identificadores.
---

O time comercial pede um relatório de vendas para consultar toda segunda-feira. Você precisa de um lugar para montar esse relatório e de outro para que as pessoas o abram sem instalar nada. No Power BI, são dois programas diferentes, e confundir os dois é a dúvida mais comum de quem começa.

## Desktop cria, service distribui

O **Power BI Desktop** é um aplicativo gratuito para Windows. Nele você conecta fontes, limpa dados, relaciona tabelas, escreve cálculos e desenha as páginas. Tudo fica em um arquivo com extensão `.pbix`.

O **Power BI Service** é o site `app.powerbi.com`. Ele recebe o que você publicou, guarda em **workspaces** (pastas de trabalho de um time), atualiza os dados em horários marcados e controla quem vê o quê.

| Tarefa | Onde fazer |
|---|---|
| Conectar fontes e limpar dados | Desktop |
| Criar o modelo e as medidas | Desktop |
| Desenhar o relatório | Desktop (o service também edita) |
| Compartilhar com o time | Service |
| Agendar atualização | Service |
| Dizer quem vê cada linha | Regras no Desktop, pessoas no service |

Quando você publica, vão duas coisas: o **relatório** (as páginas) e o **modelo semântico** (tabelas, relacionamentos e medidas). Eles aparecem separados no workspace, e um modelo pode alimentar vários relatórios.

## Instalar o Desktop no Windows

Há dois caminhos:

- **Microsoft Store**: atualiza sozinho e não pede permissão de administrador. É a melhor escolha na maioria dos casos.
- **Instalador da página de download**: arquivo `.exe`, precisa de administrador, e a atualização é por sua conta.

Sai uma versão nova por mês, e só a mais recente tem suporte. Se um colega abre o seu arquivo e recebe aviso de versão, atualize os dois computadores.

## E no macOS?

Não existe Desktop para Mac. As opções:

1. **Computador ou área de trabalho remota com Windows**, fornecidos pela empresa. Pergunte ao mentor antes de tentar as outras.
2. **Máquina virtual com Windows** no próprio Mac. Em Macs com chip Apple, o Windows é a versão ARM, e a página de download lista uma atualização do Windows exigida nesse caso.
3. **Navegador**. O service permite criar e editar modelos semânticos, com Power Query, medidas e relacionamentos. Serve para acompanhar boa parte da trilha, mas para ler um SQL Server local ele depende de um gateway, assunto da aula 9, e o administrador pode ter desligado o recurso.

## Conectar ao SQL Server, passo a passo

1. Abra o Desktop com um relatório em branco.
2. Em **Página Inicial**, escolha **Obter dados** e depois **SQL Server**.
3. Em **Servidor**, escreva `localhost` (ou `localhost\SQLEXPRESS`, se instalou a edição Express). Em **Banco de dados**, escreva `AdventureWorks2025`.
4. Em **Modo de Conectividade de Dados**, deixe **Importar**.
5. Escolha a autenticação. No seu computador, **Windows** usa o login com que você já está conectado.
6. No **Navegador**, marque `Sales.SalesOrderHeader`. **Carregar** traz a tabela como está. **Transformar Dados** abre o Power Query, onde você limpa antes de carregar.

O passo 4 define como o relatório vai funcionar:

- **Importar** copia os dados para dentro do modelo. É rápido para consultar e só muda quando você atualiza.
- **DirectQuery** não copia. Cada visual envia uma consulta ao banco. Serve para dados que precisam estar quase no momento ou são grandes demais para copiar, e em troca o relatório fica tão lento quanto o banco.

Comece sempre por Importar. Uma tabela em DirectQuery pode virar Importar depois, mas o caminho de volta não existe.

Terminada a carga, veja os ícones na lateral esquerda. **Relatório** é onde se desenha, **Tabela** mostra as linhas carregadas e **Modelo** mostra as tabelas e suas ligações.

## Licenças em linhas gerais

Criar no Desktop não custa nada. O que tem regra é distribuir:

| Licença | O que permite |
|---|---|
| Gratuita | Usar o service para o seu próprio conteúdo, sem compartilhar |
| Pro | Publicar em workspaces, compartilhar e consumir o que outros compartilham |
| Premium por Usuário (PPU) | Quase todos os recursos Premium, compartilhando com quem também tem PPU |
| Capacidade (Fabric F64 ou maior, ou Premium P) | Pessoas com licença gratuita podem consumir o conteúdo que está nela |

Preço e pacote mudam. Confirme com o mentor qual licença você tem e onde o time publica.

## Erros comuns

**"A cadeia de certificação foi emitida por uma autoridade que não é de confiança."** O servidor local usa um certificado que ele mesmo emitiu. No seu computador, a documentação do conector descreve a variável de ambiente `PBI_SQL_TRUSTED_SERVERS`, que lista servidores em que você confia. Em um servidor da empresa, não contorne: avise quem cuida dele.

**Servidor não encontrado.** Use no Power BI exatamente o mesmo nome que funciona no SSMS, inclusive a instância depois da barra.

**Carregar o banco inteiro.** Marcar todas as tabelas "por garantia" deixa o arquivo pesado e o modelo confuso. Traga só o que responde à pergunta.

**Achar que salvar publica.** Salvar grava o `.pbix` no computador. Para o time ver, é preciso **Publicar** e escolher o workspace.

**Guardar senha errada.** Se você errou a credencial, o Power BI continua tentando com ela. Corrija em **Arquivo > Opções e configurações > Configurações da fonte de dados**.

## O que levar daqui

- O Desktop é a oficina. O service é a vitrine, com portaria.
- Publicar envia o relatório e o modelo semântico, que são itens separados.
- Importar guarda uma cópia que precisa ser atualizada. DirectQuery consulta a fonte a cada visual.
- Use o mesmo nome de servidor que funciona no SSMS e traga só as tabelas necessárias.
- Quem consome também depende de licença. Confirme a da empresa antes de prometer acesso.
