---
titulo: "Power BI Desktop e Power BI Service: onde se cria e onde se publica"
resumo: Separar o que se faz no Desktop e no service, entender o que é publicado e escolher entre copiar os dados e consultar a fonte.
nivel: basico
tipo: aula
duracaoMin: 60
objetivos:
  - Diferenciar o que se faz no Power BI Desktop do que se faz no service
  - Reconhecer as duas partes de um relatório publicado
  - Prever o que o relatório mostra em modo Importar e em DirectQuery
  - Explicar, em linhas gerais, como a licença limita quem pode ver um relatório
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
    descricao: "Passeio pela interface do Desktop e pela primeira importação de dados. Assista para reconhecer as telas citadas no texto; não é preciso repetir os passos. É de 2024, então alguns botões podem ter mudado de lugar."
  - youtubeId: "Txkk_Ax9yUg"
    titulo: "Como instalar o Power BI no macOS gratuitamente"
    canal: "Daxus"
    idioma: pt
    duracaoSeg: 920
    descricao: "Opcional: mostra a instalação em um Mac, com uma máquina virtual. Não é preciso instalar nada para estudar este módulo."
referencias:
  - titulo: O que é o Power BI
    url: https://learn.microsoft.com/pt-br/power-bi/fundamentals/power-bi-overview
    descricao: Visão geral do Desktop, do service e dos aplicativos móveis, e como eles se encaixam.
    tipo: documentacao
  - titulo: Modos de armazenamento no Power BI Desktop
    url: https://learn.microsoft.com/pt-br/power-bi/transform-model/desktop-storage-mode
    descricao: A explicação oficial de Importar, DirectQuery e Dupla, com o efeito de cada um nas consultas.
    tipo: documentacao
  - titulo: Licenças do Power BI por tipo de recurso
    url: https://learn.microsoft.com/pt-br/power-bi/fundamentals/service-features-license-type
    descricao: Tabela oficial do que cada licença permite. É a fonte a consultar antes de prometer acesso a alguém.
    tipo: documentacao
  - titulo: Comece a criar com o Power BI (Microsoft Learn)
    url: https://learn.microsoft.com/pt-br/training/modules/get-started-with-power-bi/
    descricao: Módulo de leitura em português, no navegador. Leia as unidades e responda à "Verificação de conhecimento", com perguntas sobre os mesmos conceitos desta aula. O login gratuito só serve para registrar o resultado.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Ana montou um relatório no Desktop e salvou o arquivo `.pbix` no computador dela. Bruno quer abrir o relatório no navegador. O que falta?"
    opcoes:
      - texto: "Exportar o relatório para PDF e reenviar a cada mudança."
        explicacao: "O PDF é uma fotografia. Ele perde os filtros e a interação, e não abre como relatório no navegador."
      - texto: "Publicar em um workspace do service que Bruno possa acessar."
        correta: true
        explicacao: "O arquivo salvo só existe no computador da Ana. Publicar envia o relatório e o modelo para o service, onde se controla quem pode ver."
      - texto: "Dar a Bruno acesso de leitura ao banco de dados de origem."
        explicacao: "Quem lê o relatório em modo Importar não fala com o banco. Pense em onde o relatório está agora."
      - texto: "Nada: salvar no Desktop já envia uma cópia ao service."
        explicacao: "Salvar grava um arquivo no computador. É a confusão mais comum de quem começa."
  - tipo: quiz
    enunciado: |
      Um relatório em modo **Importar** segue esta linha do tempo:

      | Horário | O que aconteceu |
      |---|---|
      | 08:00 | O modelo foi atualizado. A tabela tinha 100 pedidos |
      | 09:30 | Entraram 5 pedidos no banco |
      | 10:00 | Carla abriu o relatório |

      Quantos pedidos Carla vê?
    opcoes:
      - texto: "105, porque o service consulta o banco quando a página abre."
        explicacao: "Esse é o comportamento do DirectQuery. O modo Importar trabalha com uma cópia."
      - texto: "Nenhum: aparece um erro, porque a cópia e a origem ficaram diferentes."
        explicacao: "O modelo não compara a cópia com a origem. Ele funciona com os dados que tem."
      - texto: "5, porque só o que é novo é carregado."
        explicacao: "Nenhuma carga aconteceu depois das 08:00. Veja o que estava guardado naquele momento."
      - texto: "100, porque os dados são os da última atualização."
        correta: true
        explicacao: "Importar guarda uma cópia dentro do modelo, e ela só muda quando há uma nova atualização. Os cinco pedidos aparecem na próxima."
  - tipo: quiz
    enunciado: "Um painel de operação precisa mostrar o que entrou no banco há poucos instantes, e o time aceita que cada visual demore um pouco mais. Qual modo combina com essa necessidade?"
    opcoes:
      - texto: "DirectQuery, porque cada visual consulta a fonte."
        correta: true
        explicacao: "Os dados não são copiados, então o visual reflete o que está no banco. O preço é que o relatório fica tão rápido quanto a fonte."
      - texto: "Importar, porque é o modo mais rápido de consultar."
        explicacao: "É mais rápido, mas mostra a cópia da última atualização. A exigência aqui é outra."
      - texto: "Importar, publicando de novo a cada pedido que entra."
        explicacao: "Depender de alguém publicando o dia inteiro não funciona como processo."
  - tipo: quiz
    enunciado: "Depois de publicar o arquivo `Vendas.pbix`, Ana encontra **dois** itens chamados `Vendas` no workspace. O que aconteceu?"
    opcoes:
      - texto: "Ela publicou duas vezes sem perceber, e um deles pode ser apagado."
        explicacao: "Publicar de novo com o mesmo nome propõe substituir. Os dois itens nasceram de uma publicação só."
      - texto: "Um é a versão de edição, e o outro é a versão para os leitores."
        explicacao: "O que separa edição de leitura é a permissão de cada pessoa, e não um item duplicado."
      - texto: "Um é o relatório, com as páginas, e o outro é o modelo semântico, com os dados."
        correta: true
        explicacao: "A publicação envia as duas partes. Apagar o modelo deixaria o relatório sem dados, e um mesmo modelo pode servir a vários relatórios."
  - tipo: quiz
    enunciado: "Diego tem só a licença gratuita. O relatório está em um workspace compartilhado comum, sem capacidade Premium nem Fabric F64. Diego consegue abrir?"
    opcoes:
      - texto: "Sim, porque só quem cria relatórios precisa de licença."
        explicacao: "Criar no Desktop é a parte gratuita. Compartilhar e consumir no service segue as regras de licença."
      - texto: "Não: nesse cenário, quem lê também precisa de licença paga."
        correta: true
        explicacao: "A licença gratuita serve para o conteúdo da própria pessoa. Para ler o que é dos outros com ela, o conteúdo precisa estar em uma capacidade que permita isso."
      - texto: "Sim, desde que ele use o Desktop em vez do navegador."
        explicacao: "O Desktop é a ferramenta de criação. Ele não muda o que a licença permite no service."
      - texto: "Não: a licença gratuita não dá acesso a nenhuma parte do service."
        explicacao: "Ela dá acesso ao service para o conteúdo da própria pessoa. O limite é outro."
  - tipo: quiz
    enunciado: "Qual destas tarefas se faz no **service**, e não no Desktop?"
    opcoes:
      - texto: "Limpar os dados de uma planilha antes de carregar."
        explicacao: "A limpeza faz parte da preparação do modelo, que acontece antes de publicar."
      - texto: "Ligar a tabela de produtos à tabela de vendas."
        explicacao: "Relacionar tabelas faz parte de montar o modelo."
      - texto: "Definir em que horários os dados serão atualizados."
        correta: true
        explicacao: "O agendamento roda na nuvem, sem o computador de ninguém. Por isso ele é configurado onde o modelo foi publicado."
---

O time comercial pede um relatório de vendas para consultar toda segunda-feira. É preciso um lugar para montar esse relatório e outro para que as pessoas o abram sem instalar nada. No Power BI, são dois programas diferentes, e confundir os dois é a dúvida mais comum de quem começa.

## Desktop cria, service distribui

O **Power BI Desktop** é um aplicativo gratuito para Windows. Nele se conectam fontes, limpam dados, relacionam tabelas, escrevem cálculos e desenham páginas. Tudo fica em um arquivo com extensão `.pbix`.

O **Power BI Service** é o site `app.powerbi.com`. Ele recebe o que foi publicado, guarda em **workspaces** (as áreas de trabalho de um time), atualiza os dados em horários marcados e controla quem vê o quê.

| Tarefa | Onde se faz |
|---|---|
| Conectar fontes e limpar dados | Desktop |
| Montar o modelo e as medidas | Desktop |
| Desenhar o relatório | Desktop (o service também edita) |
| Compartilhar com o time | Service |
| Agendar atualização | Service |
| Dizer quem vê cada linha | Regras no Desktop, pessoas no service |

Uma comparação ajuda: o Desktop é a oficina, e o service é a vitrine com portaria. Quem compra não entra na oficina, e quem trabalha nela não controla a porta.

Essa divisão não é absoluta. O service já permite criar e editar modelos pelo navegador, o que atende quem usa Mac, já que não existe Desktop para esse sistema. Mesmo assim, a maior parte dos times trabalha no Desktop, e é ele que aparece nos vídeos e na documentação.

## O que vai junto quando se publica

Publicar envia **duas** coisas:

```text
Vendas.pbix  (no computador)
   |
   |  publicar
   v
Workspace do time  (no service)
   |-- Vendas  (modelo semântico): tabelas, relacionamentos e medidas
   |-- Vendas  (relatório): páginas e visuais, que leem o modelo
```

O **modelo semântico** guarda os dados e as regras de cálculo. O **relatório** é o desenho: páginas, gráficos e filtros que fazem perguntas ao modelo.

A separação tem uma consequência prática. Um modelo de vendas pode alimentar o relatório da diretoria, o da área comercial e o do estoque. Se a definição de "venda" mudar, ela muda uma vez, no modelo, e os três relatórios acompanham.

## Importar copia, DirectQuery consulta

Ao conectar uma tabela de um banco, é preciso decidir como o relatório vai chegar aos dados.

Em **Importar**, o Power BI copia as linhas para dentro do modelo. As consultas são rápidas, porque não dependem do banco. Em troca, o relatório mostra a situação da última atualização.

Em **DirectQuery**, nada é copiado. Cada visual envia uma consulta à fonte no momento em que é desenhado.

Veja o mesmo dia nos dois modos. A tabela tinha 100 pedidos na atualização das 08:00, e entraram 5 às 09:30:

| Momento | No banco | Relatório em Importar | Relatório em DirectQuery |
|---|---|---|---|
| 08:00, atualização do modelo | 100 | 100 | 100 |
| 10:00, alguém abre a página | 105 | 100 | 105 |
| 12:00, nova atualização | 105 | 105 | 105 |

Às 10:00, o relatório em Importar não está quebrado. Ele responde com a cópia que tem. Por isso, um bom relatório importado mostra na página a data dos dados.

| | Importar | DirectQuery |
|---|---|---|
| Velocidade | Alta | A do banco, a cada visual |
| Dados | Da última atualização | Do momento da consulta |
| Quando faz sentido | Na maioria dos casos | Dado que muda o tempo todo ou é grande demais para copiar |

O padrão razoável é começar por Importar e só mudar com um motivo que se consiga explicar. "Quero tudo em tempo real" quase nunca é um motivo: uma decisão tomada uma vez por semana não precisa de dado do último minuto.

## Quem pode ver depende também da licença

Criar no Desktop não custa nada. O que tem regra é distribuir:

| Licença | O que permite, em linhas gerais |
|---|---|
| Gratuita | Usar o service para o conteúdo da própria pessoa, sem compartilhar |
| Pro | Publicar em workspaces, compartilhar e ler o que outros compartilham |
| Premium por Usuário (PPU) | Quase todos os recursos Premium, compartilhando com quem também tem PPU |
| Capacidade (Fabric F64 ou maior, ou Premium P) | Pessoas com licença gratuita podem ler o conteúdo que está nela |

O detalhe que surpreende: **ler também pode exigir licença**. Em um workspace comum, quem publica e quem consome precisam de Pro. A exceção é o conteúdo que está em uma capacidade paga pela empresa. Preços e pacotes mudam, e o contrato varia de uma empresa para outra. É uma informação a confirmar com o mentor, e não a adivinhar.

## Confusões comuns

**"Salvei, então o time já vê."** Salvar grava o `.pbix` no computador. Para o time ver, o relatório precisa ser publicado em um workspace.

**"Vou mandar o `.pbix` por e-mail."** Em modo Importar, o arquivo leva todos os dados dentro dele. Quem recebe tem tudo, sem nenhum controle de acesso, e a cópia envelhece no mesmo dia.

**"Mudei no Desktop, mas o site continua igual."** O service guarda o que foi publicado da última vez. Uma alteração no arquivo só chega lá com uma nova publicação.

**"Atualizar e publicar são a mesma coisa."** Atualizar traz **dados** novos para o modelo que já existe. Publicar envia uma nova versão do **modelo e das páginas**. Um relatório pode receber dados novos por meses sem ser publicado de novo.

## O que levar daqui

- O Desktop é onde se cria. O service é onde se distribui, se atualiza e se controla o acesso.
- Publicar envia o relatório e o modelo semântico, que são itens separados.
- Importar guarda uma cópia e mostra os dados da última atualização. DirectQuery consulta a fonte a cada visual.
- Quem lê também depende de licença, a menos que o conteúdo esteja em uma capacidade que dispense isso.
