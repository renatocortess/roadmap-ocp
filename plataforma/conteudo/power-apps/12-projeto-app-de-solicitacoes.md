---
titulo: "Projeto: app de solicitações"
resumo: Construir e publicar um aplicativo de tela para listar, buscar, detalhar e criar solicitações, funcionando no celular.
nivel: avancado
tipo: projeto
duracaoMin: 600
objetivos:
  - Construir um app de tela completo sobre a lista Solicitações
  - Aplicar busca e filtro sem perder registros por falta de delegação
  - Tratar sucesso, falha e lista vazia em todas as telas
  - Publicar o app, testar no celular e documentar as decisões
videos:
  - youtubeId: "pITwa1K-oME"
    titulo: "Como criar um aplicativo no Power Apps do zero (na prática)"
    canal: "Leonardo Stellfeld"
    idioma: pt
    duracaoSeg: 3475
    descricao: "Gravado em março de 2026, com o estúdio atual. Use como apoio para achar menus; o app do projeto tem requisitos próprios."
  - youtubeId: "5cU79FQkJE0"
    titulo: "Power Apps - Criando Filtros com Botões"
    canal: "Bruno Rogatto"
    idioma: pt
    duracaoSeg: 810
    descricao: "Mostra filtros por botões, uma alternativa à lista suspensa que funciona bem com o dedo."
referencias:
  - titulo: Funções e operações delegáveis para SharePoint
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/connections/connection-sharepoint-online
    descricao: Consulte ao escrever a busca e o filtro.
    tipo: documentacao
  - titulo: Compartilhar um aplicativo de tela
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/share-app
    descricao: Como liberar o app e lembrar das permissões na fonte de dados.
    tipo: documentacao
  - titulo: Instalar o aplicativo móvel do Power Apps
    url: https://learn.microsoft.com/pt-br/power-apps/mobile/run-powerapps-on-mobile
    descricao: Para testar o app publicado no celular.
    tipo: documentacao
exercicios: []
---

O time controla pedidos na lista "Solicitações" do SharePoint. Abrir a lista no celular é lento, as pessoas esquecem campos e ninguém sabe em que pé está o próprio pedido. Você vai entregar o aplicativo que resolve isso, para uso no celular em primeiro lugar e no computador em segundo.

## O que já existe e o que fica para depois

Você parte da lista "Solicitações" criada no módulo SharePoint, com Título, Solicitante, Status, Data e Área, e da lista "Áreas". Se elas não existem, crie antes de começar, com pelo menos 15 itens de exemplo. Use nomes fictícios, como Ana, Bruno e Carla, e distribua os itens entre os quatro status.

O app cria a solicitação com Status `Aberta` e termina aí. O disparo do **fluxo de aprovação** será ligado no projeto do módulo Power Automate, quando você voltar a este app. Por isso, não crie botões de aprovar agora. Deixe a gravação em um único lugar, para que a ligação seja simples.

## O que entregar

- Um **app de tela** publicado, com três telas: lista, detalhe e nova solicitação.
- **Lista** com título, área, status e data, da mais recente para a mais antiga, com busca pelo começo do título e filtro por status.
- **Detalhe** com todos os campos, somente leitura.
- **Nova solicitação** com Título, Área e Data. O Solicitante é a pessoa conectada, e o Status é `Aberta`. Nenhum dos dois é editável.
- **Cabeçalho em componente**, usado nas três telas.
- Um arquivo **`.msapp`**, baixado em **Salvar > Baixar uma cópia**, para o repositório.
- Um **`README.md`** com o objetivo, as decisões, como testar e as limitações conhecidas.

## Caminho sugerido

### Etapa 1: esqueleto e navegação

Crie o app no tamanho responsivo, dentro de uma solução, se o seu ambiente permitir. Monte as três telas com contêineres e o componente de cabeçalho. Ligue a navegação antes de conectar dados. Teste estreitando a janela até a largura de um celular.

### Etapa 2: lista, busca e filtro

Conecte as listas e escreva a consulta com um ramo para "Todas" e outro para um status específico, como na aula de delegação. Mostre uma mensagem quando nada for encontrado. Na propriedade `Visible` do rótulo:

```powerfx
IsEmpty(galSolicitacoes.AllItems)
```

Mude o limite de linhas para `1` e confira se a busca ainda encontra o último item. Devolva o valor original.

### Etapa 3: detalhe

Use um formulário de exibição ligado a `galSolicitacoes.Selected`. Dê ao status uma cor, mas mantenha o texto. Cor sozinha não informa quem não distingue tons.

### Etapa 4: nova solicitação

Escolha entre formulário e `Patch` e registre o motivo no `README.md`. Nos dois casos:

- o botão Salvar só fica ativo com os campos obrigatórios preenchidos;
- dois toques rápidos não criam dois itens;
- em caso de falha, a pessoa vê o motivo e não perde o que digitou.

### Etapa 5: revisão e publicação

Abra o **Verificador de aplicativo** e resolva os erros. Leia cada aviso e decida. Salve com nota, publique e teste no aplicativo Power Apps do celular. Compartilhe com o mentor e confirme que ele tem permissão nas duas listas.

## Critérios de avaliação

| Critério | Como o mentor confere |
|---|---|
| Lista e ordem | A solicitação mais recente aparece primeiro |
| Busca e filtro juntos | Buscar com um status escolhido respeita os dois |
| Delegação | Nenhum aviso na consulta da galeria; busca correta com limite 1 |
| Lista vazia | Uma busca sem resultado mostra uma mensagem |
| Criação | O item chega ao SharePoint com Status `Aberta` e o Solicitante certo |
| Validação | Não é possível salvar sem Título ou Área |
| Falha | Sem permissão na lista, aparece um erro, e os campos continuam preenchidos |
| Celular | Nada cortado ou sobreposto em pé e deitado |
| Organização | Controles com nomes claros e cabeçalho em componente |
| Documentação | O `README.md` explica as decisões e as limitações |

Os sete primeiros são obrigatórios. Se um deles falhar, corrija antes de pedir a revisão final.

## Como entregar

1. No repositório indicado pelo mentor, crie uma branch, como `projeto/power-apps-solicitacoes`.
2. Adicione a pasta `power-apps/solicitacoes` com o `.msapp`, o `README.md` e três capturas de tela do celular.
3. Confira se as capturas mostram só dados fictícios. Não inclua endereços internos nem e-mails reais.
4. Faça commits pequenos, com mensagens que digam o que mudou.
5. Abra um **pull request** com o link do app publicado, o que você testou e uma dúvida ou decisão que queira discutir.

O arquivo `.msapp` não é legível em uma revisão de código. Por isso, cole no `README.md` as duas fórmulas mais importantes: a consulta da galeria e a gravação. É sobre elas que o mentor vai comentar.

## Se sobrar tempo

- Um filtro "Minhas solicitações", com `Solicitante.Email` comparado a uma fórmula nomeada.
- Edição permitida só para quem criou e só com Status `Aberta`.
- O botão Exportar da aula sobre Power Automate, com o fluxo na mesma solução.
