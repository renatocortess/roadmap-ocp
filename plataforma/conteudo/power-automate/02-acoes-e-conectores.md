---
titulo: Ações, conectores e licenças
resumo: Diferenciar conector, conexão e ação, e reconhecer antes de construir se um fluxo vai exigir licença premium.
nivel: basico
tipo: aula
duracaoMin: 80
objetivos:
  - Diferenciar conector, conexão e ação
  - Reconhecer quando um fluxo exige licença premium
  - Explicar de quem é a licença verificada em cada tipo de fluxo
  - Relacionar um código de erro com a causa provável
videos:
  - youtubeId: "DcBsRczFpRw"
    titulo: "Curso Básico de Power Automate [Aula 1] - Conhecendo o Ambiente do Power Automate"
    canal: "Hashtag Treinamentos"
    idioma: pt
    duracaoSeg: 1506
    descricao: "Passeio pelo portal e pelos conceitos básicos, de 2024. Ajuda a dar uma cara a conectores, conexões e fluxos. Alguns menus podem ter mudado de lugar."
  - youtubeId: "e77qsHw7LjM"
    titulo: "TUDO SOBRE LICENÇAS E LICENCIAMENTO DO POWER AUTOMATE E PAD - O GUIA ABSOLUTAMENTE COMPLETO"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 1591
    descricao: "Explica a lógica das licenças com exemplos. É de 2022: os nomes dos planos mudaram, então use o vídeo para o raciocínio e a documentação para os nomes atuais."
referencias:
  - titulo: Visão geral dos conectores
    url: https://learn.microsoft.com/pt-br/connectors/overview
    descricao: O que é um conector, seus componentes e os tipos existentes.
    tipo: documentacao
  - titulo: Tipos de licença do Power Automate
    url: https://learn.microsoft.com/pt-br/power-platform/admin/power-automate-licensing/types
    descricao: O que cada licença inclui, com a separação entre conectores padrão e premium.
    tipo: documentacao
  - titulo: Conector do SQL Server
    url: https://learn.microsoft.com/pt-br/connectors/sql/
    descricao: Exemplo de conector premium no Power Automate, com a classe indicada no começo da página.
    tipo: documentacao
  - titulo: Simplificar processos do SharePoint com o Power Automate
    url: https://learn.microsoft.com/pt-br/training/modules/streamline-processes/
    descricao: Módulo em português do Microsoft Learn, para ler no navegador. A unidade "Explorar gatilhos e ações" mostra o que um conector oferece, e há um teste no fim. Os exercícios do meio pedem um ambiente e podem ser pulados.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "O fluxo da Ana usa a conexão dela com o SharePoint e cria itens em uma lista. O Bruno, que não tem acesso à lista, cria um pedido por e-mail que dispara o fluxo. O que acontece?"
    opcoes:
      - texto: "O item é criado em nome da Ana, com o acesso que ela tem."
        correta: true
        explicacao: "A ação age com a conta da conexão. O acesso do Bruno não entra na conta, porque ele só provocou o evento."
      - texto: "O item é criado em nome do Bruno, porque foi ele que disparou o fluxo."
        explicacao: "Disparar e executar são papéis diferentes. Pense em qual conta está guardada na conexão."
      - texto: "A ação falha, porque o Bruno não tem acesso à lista."
        explicacao: "O SharePoint não vê o Bruno nessa operação. Ele recebe um pedido autenticado por outra conta."
  - tipo: quiz
    enunciado: "Um fluxo **automatizado** grava em uma tabela do SQL Server quando um item é criado no SharePoint. Vinte pessoas criam itens. Quem precisa de licença premium?"
    opcoes:
      - texto: "As vinte pessoas que criam itens na lista."
        explicacao: "Isso valeria para um fluxo instantâneo, em que cada pessoa executa o fluxo. No automatizado, quem cria o item não é quem executa."
      - texto: "Ninguém, porque o gatilho do SharePoint é padrão."
        explicacao: "Olhe todas as etapas, e não só a primeira. O SQL Server também está no fluxo."
      - texto: "A pessoa proprietária do fluxo."
        correta: true
        explicacao: "Em fluxos automatizados e agendados, vale a licença do proprietário. A alternativa é atribuir uma licença Process ao próprio fluxo."
      - texto: "Só quem administra o banco de dados."
        explicacao: "Administrar o banco é uma permissão no SQL Server. A licença do Power Automate é outra verificação."
  - tipo: quiz
    enunciado: |
      A equipe quer três automações e tem apenas as licenças do Microsoft 365:

      1. Salvar no SharePoint os anexos de e-mails do Outlook.
      2. Gravar as solicitações aprovadas em uma tabela do SQL Server.
      3. Pedir aprovação e avisar o resultado no Teams.

      Quais delas cabem nessas licenças?
    opcoes:
      - texto: "As três, porque todas começam em serviços do Microsoft 365."
        explicacao: "Onde o fluxo começa não decide. Verifique a classe de cada conector usado, do primeiro ao último."
      - texto: "Só a 1, porque Aprovações é um serviço à parte."
        explicacao: "Reveja a lista de conectores padrão da aula. Aprovações aparece nela."
      - texto: "A 2 e a 3, porque são as que geram menos execuções."
        explicacao: "A quantidade de execuções conta para o limite diário, e não para a classe do conector."
      - texto: "A 1 e a 3."
        correta: true
        explicacao: "Outlook, SharePoint, Aprovações e Teams são padrão. A 2 usa o SQL Server, que é premium no Power Automate."
  - tipo: quiz
    enunciado: "A senha da conta usada no Outlook mudou, e a ação de e-mail passou a falhar com erro 401. O que corrige o problema?"
    opcoes:
      - texto: "Aumentar o número de tentativas da ação."
        explicacao: "Repetir ajuda em falha passageira. Uma credencial recusada continua recusada em cada tentativa."
      - texto: "Autenticar de novo a conexão do Outlook."
        correta: true
        explicacao: "A conexão guarda a autenticação. Refeito o login, todos os fluxos que usam essa conexão voltam a funcionar."
      - texto: "Excluir a ação e criar outra igual."
        explicacao: "A ação nova usaria a mesma conexão. O defeito não está na ação."
      - texto: "Atribuir uma licença premium a quem criou o fluxo."
        explicacao: "O erro 401 fala de autenticação, e o Outlook é conector padrão."
  - tipo: quiz
    enunciado: |
      Uma ação **Obter item** falhou, com esta saída:

      ```json
      { "status": 404, "message": "Item não encontrado" }
      ```

      Onde procurar a causa?
    opcoes:
      - texto: "Na senha da conta usada na conexão."
        explicacao: "Problema de autenticação costuma aparecer como 401. Aqui o serviço aceitou a conta e respondeu sobre o item."
      - texto: "No volume de chamadas, que passou do limite do conector."
        explicacao: "Excesso de chamadas tem um código próprio, o 429."
      - texto: "No ID que a ação recebeu como entrada."
        correta: true
        explicacao: "404 diz que o recurso pedido não existe. O ID pode estar errado, ou o item pode ter sido excluído."
      - texto: "Em uma instabilidade do SharePoint, que passa sozinha."
        explicacao: "Falhas passageiras do serviço vêm na família 500. Esta resposta não muda com o tempo."
  - tipo: quiz
    enunciado: |
      Leia o fluxo:

      ```text
      Gatilho: Acionar um fluxo manualmente (entrada: Título)
        1. Enviar um email (V2)   assunto: "Pedido <ID do item>"
        2. Criar item             título: <Título>
      ```

      O assunto deveria trazer o ID do item criado. O que está errado?
    opcoes:
      - texto: "A ação de e-mail precisa da mesma conexão da ação do SharePoint."
        explicacao: "São serviços diferentes, cada um com a própria conexão. Isso não impede de usar um valor do outro."
      - texto: "O e-mail vem antes de o ID existir."
        correta: true
        explicacao: "Uma ação só enxerga as saídas das anteriores. O ID nasce na ação 2, então o e-mail precisa vir depois dela."
      - texto: "O gatilho manual não permite usar ações do SharePoint."
        explicacao: "Qualquer tipo de gatilho pode ser seguido de ações de qualquer conector."
---

Uma pessoa monta um fluxo durante dois dias, tudo funciona no teste, e na hora de entregar descobre que a empresa não tem a licença exigida por uma das etapas. Cinco minutos de consulta evitam isso, desde que se saiba o que procurar.

## Conector, conexão e ação são coisas diferentes

O **conector** é a ponte entre o Power Automate e um serviço: SharePoint, Outlook, Teams, SQL Server. Ele oferece um conjunto de gatilhos e ações.

A **ação** é uma operação do conector, como **Criar item** (Create item) ou **Enviar um email (V2)** (Send an email (V2)).

A **conexão** é o acesso autenticado ao serviço. Quando alguém usa o Outlook em um fluxo pela primeira vez, o Power Automate pede login e guarda essa autenticação. Dali em diante, a ação faz o que aquela conta pode fazer, nem mais nem menos.

| | Conector | Conexão | Ação |
|---|---|---|---|
| O que é | A ponte para o serviço | O acesso de uma conta | Uma operação |
| Exemplo | SharePoint | SharePoint, com a conta da Ana | Criar item |
| Quantos existem | Um por serviço | Um por conta que se conecta | Vários por conector |

A linha da conexão explica muita coisa. Se o fluxo usa a conexão da Ana, ele cria itens em nome da Ana e só enxerga as listas que ela enxerga, não importa quem provocou o disparo. Se a conta dela for desativada, o fluxo para.

Há também ações internas, que não falam com serviço nenhum: **Compor**, **Condição**, variáveis e laços. Elas não usam conexão.

## Padrão, premium e personalizado

- **Padrão** (standard): incluído nas licenças do Microsoft 365. SharePoint, Outlook, Teams e Aprovações estão aqui.
- **Premium**: exige licença própria. O SQL Server é premium no Power Automate.
- **Personalizado** (custom): um conector que a equipe cria para uma API que não tem conector pronto, como uma API interna. Também exige licença premium.

A classe aparece na página de cada conector, em uma tabela por produto. O mesmo conector pode ser padrão em um e premium em outro. O SQL Server, por exemplo, é Standard nos Aplicativos Lógicos do Azure e Premium no Power Automate. Por isso, a linha que importa é a do Power Automate.

Um fluxo é tão "premium" quanto a etapa mais exigente dele. Dez ações padrão e uma premium fazem um fluxo premium.

O acesso a um banco dentro da empresa passa ainda pelo **gateway**, um programa na rede interna que faz a ponte com a nuvem. Fluxos que usam gateway também pedem licença premium.

## De quem é a licença

A regra muda com o tipo de gatilho:

| Fluxo | Licença verificada | Por quê |
|---|---|---|
| Automatizado ou agendado | A do proprietário | Ninguém aperta um botão: o fluxo roda em nome de quem o mantém |
| Instantâneo | A de cada pessoa que executa | Quem aperta o botão é quem está usando |

Os planos se chamam **Power Automate Premium**, atribuído a uma pessoa, e **Power Automate Process**, atribuído ao próprio fluxo. Com a licença Process, não importa quem executa.

Há uma exceção que surpreende: em um **ambiente gerenciado**, uma modalidade com mais controles de administração, a licença premium é exigida até em fluxos só com conectores padrão. Qual é o caso da sua empresa é uma pergunta para o mentor.

## Um fluxo lido etapa por etapa

```text
Gatilho: Acionar um fluxo manualmente (entrada de texto: Título)
  1. Criar item (SharePoint)       lista Solicitações, Status = Aberta
  2. Enviar um email (V2)          assunto: "Pedido <ID> registrado"
```

O Bruno aperta o botão e digita "Comprar cadeiras". A execução fica assim:

| Etapa | Conector | Classe | Saída |
|---|---|---|---|
| Gatilho | interno | | Título = `Comprar cadeiras` |
| Criar item | SharePoint | Padrão | ID = `57`, Status = `Aberta` |
| Enviar um email (V2) | Office 365 Outlook | Padrão | Mensagem "Pedido 57 registrado" |

Duas leituras úteis. A primeira: o Microsoft 365 basta, porque nenhum conector é premium. A segunda: a ordem não é uma preferência. O ID 57 só existe depois que o item é criado, e **cada ação enxerga apenas as saídas das anteriores**.

## O que os códigos de erro contam

Quando uma ação falha, o serviço responde com um código. Ele separa as causas antes de qualquer tentativa de conserto:

| Código | Significa | Onde olhar |
|---|---|---|
| 401 ou 403 | Acesso recusado | A conexão expirou, ou a conta não tem permissão |
| 400 ou 404 | Pedido inválido ou item inexistente | As entradas da ação |
| 429 | Chamadas demais em pouco tempo | O desenho do fluxo, em geral um laço |
| 500 ou 502 | Falha passageira do serviço | Tentar de novo mais tarde |

Quem confunde os grupos perde tempo. Refazer o login não resolve um ID errado, e repetir a chamada não conserta uma senha vencida.

## Confusões comuns

**"A conexão funciona, então a licença está certa."** São verificações independentes. Dá para ter uma conexão válida com o SQL Server e o fluxo ser barrado pela licença.

**"Quem dispara o fluxo é quem executa as ações."** Em um fluxo automatizado, quem criou o item só provocou o evento. As ações rodam com as contas das conexões.

**"Funcionou comigo, funciona com todos."** Quem constrói o fluxo costuma ser dono da lista. Um fluxo instantâneo usado por outra pessoa pode esbarrar na permissão ou na licença dela.

**Deixar um fluxo da equipe preso a uma pessoa.** Quando ela sai da empresa, a conexão quebra. Equipes costumam ter um coproprietário ou uma **conta de serviço**, criada só para automações.

## O que levar daqui

- Conector é a ponte, conexão é o acesso de uma conta e ação é a operação.
- O fluxo age com as permissões da conta conectada, e não de quem provocou o evento.
- Um único conector premium torna o fluxo inteiro premium.
- Em fluxo automatizado ou agendado conta a licença do proprietário. No instantâneo, a de quem executa.
- O código do erro diz se o problema é acesso, pedido, volume ou instabilidade.
