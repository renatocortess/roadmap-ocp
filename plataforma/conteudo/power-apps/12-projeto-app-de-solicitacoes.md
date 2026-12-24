---
titulo: "Estudo de caso: app de solicitações"
resumo: Analisar um aplicativo de tela pronto, com as decisões, as fórmulas principais e os defeitos encontrados no caminho.
nivel: avancado
tipo: projeto
duracaoMin: 75
objetivos:
  - Explicar as decisões de tipo de app, fonte e gravação do caso
  - Prever o que as fórmulas do app mostram e gravam
  - Diagnosticar a causa de um defeito a partir do sintoma
  - Reconhecer quais mudanças quebrariam o app em uso
videos:
  - youtubeId: "pITwa1K-oME"
    titulo: "Como criar um aplicativo no Power Apps do zero (na prática)"
    canal: "Leonardo Stellfeld"
    idioma: pt
    duracaoSeg: 3475
    descricao: "Opcional: gravado em março de 2026, com o editor atual, mostra um aplicativo sendo montado do começo ao fim. Serve para ver onde ficam as peças do caso; não é preciso acompanhar montando."
  - youtubeId: "5cU79FQkJE0"
    titulo: "Power Apps - Criando Filtros com Botões"
    canal: "Bruno Rogatto"
    idioma: pt
    duracaoSeg: 810
    descricao: "Opcional: mostra filtros por botões, uma alternativa à lista suspensa usada no caso, que funciona bem com o dedo."
referencias:
  - titulo: Funções e operações delegáveis para SharePoint
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/connections/connection-sharepoint-online
    descricao: A tabela por trás da decisão sobre a busca.
    tipo: documentacao
  - titulo: Compartilhar um aplicativo de tela
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/share-app
    descricao: O que o compartilhamento libera e o que ainda depende de permissão na fonte.
    tipo: documentacao
  - titulo: Funções Error, IfError, IsError e IsBlankOrError
    url: https://learn.microsoft.com/pt-br/power-platform/power-fx/reference/function-iferror
    descricao: O comportamento de ações encadeadas quando uma delas falha, tema de um dos defeitos do caso.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: |
      A lista do caso tem estes itens:

      | Título | Status | Data |
      |---|---|---|
      | Trocar monitor | Aberta | 02/03 |
      | Comprar cadeiras | Em análise | 03/03 |
      | Nota fiscal em atraso | Aberta | 05/03 |
      | Trocar teclado | Aprovada | 09/03 |
      | Acesso ao sistema | Recusada | 10/03 |

      Com `tro` na busca e "Todas" no filtro, o que a galeria mostra, de cima para baixo?
    opcoes:
      - texto: "Trocar monitor, Trocar teclado"
        explicacao: "Os itens estão certos. Confira a ordem que o `Sort` pede."
      - texto: "Trocar teclado, Trocar monitor"
        correta: true
        explicacao: "Os dois títulos começam com o texto, e a ordem vai da data mais recente para a mais antiga."
      - texto: "Trocar teclado, Nota fiscal em atraso, Trocar monitor"
        explicacao: "`StartsWith` olha só o começo do título. \"Nota fiscal em atraso\" não começa com `tro`."
      - texto: "Só Trocar monitor"
        explicacao: "Esse seria o resultado com o filtro em \"Aberta\". Aqui ele está em \"Todas\"."
  - tipo: quiz
    enunciado: "Um usuário pede para buscar por qualquer trecho do título, e alguém troca `StartsWith(Título; txtBusca.Text)` por `txtBusca.Text in Título`. A lista tem 3.000 itens, e o limite do app é 500. Qual é a consequência?"
    opcoes:
      - texto: "Itens fora dos 500 primeiros deixam de aparecer na busca, sem nenhum erro."
        correta: true
        explicacao: "`in` não é delegado ao SharePoint. O app baixa os primeiros registros e procura só neles. Foi exatamente o primeiro defeito do caso."
      - texto: "A busca continua completa, só um pouco mais lenta."
        explicacao: "A lentidão é o de menos. Veja quem passa a fazer a procura e com quais registros."
      - texto: "A busca funciona no computador e falha no celular."
        explicacao: "O aparelho não muda o que a fonte sabe executar."
      - texto: "O SharePoint recusa a consulta, e a galeria mostra um erro."
        explicacao: "A consulta não é recusada. O app a executa de outro jeito, e é por isso que passa despercebido."
  - tipo: quiz
    enunciado: "Por que o time escolheu um aplicativo de tela sobre o SharePoint, e não um baseado em modelo?"
    opcoes:
      - texto: "Porque aplicativos baseados em modelo não funcionam no celular."
        explicacao: "Eles se adaptam ao celular sozinhos. O motivo registrado no caso é outro."
      - texto: "Porque o SharePoint guarda mais dados que o Dataverse."
        explicacao: "Volume não foi um critério, e a afirmação também não se sustenta."
      - texto: "Porque o app de tela dispensa permissões na lista."
        explicacao: "O defeito da galeria vazia mostra o contrário."
      - texto: "Porque os dados já estavam em um conector padrão, com poucas tabelas."
        correta: true
        explicacao: "Um app baseado em modelo exigiria migrar para o Dataverse e pagar licença premium, sem ganho para duas tabelas e três telas."
  - tipo: quiz
    enunciado: "Se alguém retirar `!locSalvando` da fórmula de `DisplayMode` do botão Salvar, qual defeito volta?"
    opcoes:
      - texto: "Solicitações sem título passam a ser gravadas."
        explicacao: "Quem cuida disso é a parte que mede o tamanho do título, e ela continua lá."
      - texto: "Dois toques rápidos voltam a criar dois itens iguais."
        correta: true
        explicacao: "A variável mantém o botão desativado enquanto a gravação acontece. Sem ela, o segundo toque dispara outro `Patch`."
      - texto: "A mensagem de sucesso aparece antes da gravação."
        explicacao: "O momento da mensagem é decidido pelo `IfError`, e não pelo botão."
      - texto: "O botão deixa de funcionar, porque a variável não existe mais."
        explicacao: "A variável continua sendo criada pelo `OnSelect`. Só deixaria de ser consultada."
  - tipo: quiz
    enunciado: "Alguém move o `Back()` para fora do `IfError`, como última ação do botão Salvar. O que acontece quando a gravação falha?"
    opcoes:
      - texto: "Nada muda, porque o `IfError` interrompe o que vem depois."
        explicacao: "O `IfError` escolhe entre os próprios argumentos. O que está depois dele, separado por `;;`, roda de qualquer jeito."
      - texto: "O item é gravado na segunda tentativa, ao voltar para a lista."
        explicacao: "Voltar de tela não repete a gravação."
      - texto: "A tela fecha, e a pessoa volta à lista sem o item gravado."
        correta: true
        explicacao: "A ação passa a rodar nos dois casos. Dentro do terceiro argumento, ela só roda quando a gravação dá certo."
      - texto: "O app mostra a mensagem de sucesso no lugar da de erro."
        explicacao: "As mensagens continuam dentro do `IfError` e seguem corretas. O que mudou foi a navegação."
  - tipo: quiz
    enunciado: "O gestor quer que uma das telas consulte também uma tabela do SQL Server interno. Antes de aceitar, qual consequência o time precisa levar à discussão?"
    opcoes:
      - texto: "O app passa a ser premium, e todos os usuários precisam de licença."
        correta: true
        explicacao: "Um conector premium em uma única tela muda a classe do app inteiro. O gateway, necessário para a rede interna, tem o mesmo efeito."
      - texto: "A lista do SharePoint precisa ser migrada para o SQL Server."
        explicacao: "Um app pode usar as duas fontes ao mesmo tempo."
      - texto: "O app precisa virar um aplicativo baseado em modelo."
        explicacao: "Aplicativos de tela aceitam vários conectores. O tipo do app não precisa mudar."
      - texto: "Só quem abrir aquela tela precisa de licença nova."
        explicacao: "A licença não é contada por tela."
  - tipo: quiz
    enunciado: "Depois da entrega, pedem que o nome da pessoa conectada apareça no cabeçalho das três telas. O que a decisão de usar um componente muda nesse pedido?"
    opcoes:
      - texto: "Cada tela precisa ser alterada, porque as instâncias são independentes."
        explicacao: "As instâncias guardam os próprios valores, mas o desenho vem de um lugar só."
      - texto: "O nome só pode ser mostrado se o componente for para uma biblioteca."
        explicacao: "A biblioteca serve para vários apps. Aqui há um."
      - texto: "O componente precisa receber o nome por um evento."
        explicacao: "Evento avisa que algo aconteceu. Mostrar um texto não exige isso."
      - texto: "Basta mudar a definição, e as três telas mostram o nome."
        correta: true
        explicacao: "A definição é uma só. Se o cabeçalho tivesse sido copiado e colado, seriam três edições."
  - tipo: quiz
    enunciado: "O gestor pede um botão que gere uma planilha com as 3.000 solicitações e a envie por e-mail. O processo leva cerca de quatro minutos. Qual desenho combina com o que o módulo ensinou?"
    opcoes:
      - texto: "O app copia a lista para uma coleção e monta a planilha no aparelho."
        explicacao: "A coleção pararia no limite de linhas, e o app teria que ficar aberto."
      - texto: "O app chama um fluxo, que responde logo e gera o arquivo depois."
        correta: true
        explicacao: "O trabalho demorado roda na nuvem. A resposta sai dentro dos 120 segundos, e o arquivo chega por e-mail quando ficar pronto."
      - texto: "O app chama um fluxo e espera o arquivo ficar pronto para responder."
        explicacao: "Quatro minutos passam do limite de espera. A pessoa veria um erro e depois receberia o e-mail."
      - texto: "O app chama um fluxo para cada solicitação da galeria."
        explicacao: "Seriam milhares de execuções para um arquivo só."
  - tipo: quiz
    enunciado: "Na primeira importação em produção, o app gravou solicitações reais na lista de testes. Qual decisão corrige a causa, e não só o sintoma?"
    opcoes:
      - texto: "Mover os itens gravados para a lista certa toda sexta-feira."
        explicacao: "Isso arruma os dados e mantém o defeito. Na segunda-feira ele volta."
      - texto: "Editar o app em produção e trocar o endereço da lista."
        explicacao: "Funciona até a próxima entrega, que traz de novo o endereço de desenvolvimento."
      - texto: "Guardar site e lista em variáveis de ambiente e reimportar."
        correta: true
        explicacao: "O app passa a consultar a variável, que tem um valor em cada ambiente. A entrega seguinte não desfaz a correção."
      - texto: "Restaurar a versão anterior do app em produção."
        explicacao: "Era a primeira importação. E qualquer versão com endereço fixo teria o mesmo problema."
  - tipo: quiz
    enunciado: "Qual destas mudanças quebraria o app de quem está com ele aberto agora?"
    opcoes:
      - texto: "Acrescentar uma coluna Prioridade à lista."
        explicacao: "A versão em uso simplesmente não conhece a coluna nova. Ela continua funcionando."
      - texto: "Salvar uma versão nova do app sem publicar."
        explicacao: "Salvar não chega aos usuários."
      - texto: "Excluir a coluna Área, depois de publicar uma versão que não a usa."
        correta: true
        explicacao: "Quem está com o app aberto segue na versão antiga até recarregar, e ela ainda procura a coluna. A remoção deve esperar."
      - texto: "Publicar uma versão com uma tela a mais."
        explicacao: "Quem está com o app aberto continua na anterior, que não depende dessa tela."
---

O time controlava pedidos na lista "Solicitações" do SharePoint. Abrir a lista no celular era lento, as pessoas esqueciam campos, e ninguém sabia em que pé estava o próprio pedido. Este caso conta como o aplicativo ficou, por que ficou assim e o que deu errado antes. A história é fictícia, e os defeitos são os que mais aparecem em apps desse tipo.

## O pedido e o ponto de partida

O gestor pediu três coisas: ver as solicitações no celular, encontrar uma rapidamente e registrar uma nova sem esquecer nada. A aprovação ficou de fora e seria tratada depois, com o Power Automate.

Os dados já existiam em duas listas: "Solicitações", com Título, Solicitante, Status, Data e Área, e "Áreas", com dez itens. A lista principal tinha 3.000 solicitações e crescia toda semana.

## A solução em três telas

| Tela | O que mostra | Peça principal |
|---|---|---|
| `telaLista` | Solicitações, da mais recente para a mais antiga, com busca e filtro de status | Galeria |
| `telaDetalhe` | Todos os campos, só para leitura | Formulário de exibição ligado a `galSolicitacoes.Selected` |
| `telaNova` | Título e Área; o resto é preenchido pelo app | Campos soltos e `Patch` |

As três usam contêineres, para se adaptar ao celular, e o mesmo componente de cabeçalho, com `Titulo`, `MostrarVoltar` e o evento `AoVoltar`.

### A consulta da lista

```powerfx
If(
    drpStatus.Selected.Value = "Todas";
    Sort(
        Filter(Solicitações; StartsWith(Título; txtBusca.Text));
        Data;
        SortOrder.Descending
    );
    Sort(
        Filter(
            Solicitações;
            StartsWith(Título; txtBusca.Text);
            Status.Value = drpStatus.Selected.Value
        );
        Data;
        SortOrder.Descending
    )
)
```

O `If` escolhe entre duas consultas inteiras, e cada uma pode ser executada pelo SharePoint. Quando nada é encontrado, um rótulo com `Visible` igual a `IsEmpty(galSolicitacoes.AllItems)` mostra "Nenhuma solicitação encontrada". Sem ele, uma busca sem resultado parece um app quebrado.

### A gravação

O botão Salvar só fica ativo quando os dados estão completos e não há gravação em andamento:

```powerfx
If(
    Len(Trim(txtTitulo.Text)) >= 5 && !IsBlank(cmbArea.Selected.Id) && !locSalvando;
    DisplayMode.Edit;
    DisplayMode.Disabled
)
```

Ao tocar, ele tenta gravar e separa os dois resultados:

```powerfx
UpdateContext({locSalvando: true});;
IfError(
    Patch(
        Solicitações;
        Defaults(Solicitações);
        {
            Título: Trim(txtTitulo.Text);
            Data: Today();
            Área: {Id: cmbArea.Selected.Id; Value: cmbArea.Selected.Value}
        }
    );
    Notify($"Não foi possível salvar: {FirstError.Message}"; NotificationType.Error);
    Reset(txtTitulo);;
    Notify("Solicitação registrada"; NotificationType.Success);;
    Back()
);;
UpdateContext({locSalvando: false})
```

O Status não aparece, porque a lista já usa `Aberta` como padrão, e `Defaults` traz esse valor. O registro da coluna Solicitante foi omitido aqui para encurtar a leitura; ele segue o formato com `Claims` visto na aula sobre Patch.

## As decisões e o que ficou de fora

| Decisão | Alternativa descartada | Motivo |
|---|---|---|
| Aplicativo de tela | Baseado em modelo | Os dados estavam no SharePoint, com duas tabelas, e o uso principal é uma tela curta no celular |
| SharePoint como fonte | Dataverse | A lista já funcionava, em um conector padrão; o Dataverse exigiria licença premium |
| Busca pelo começo do título | Busca por qualquer trecho | O SharePoint só executa a primeira por inteiro |
| `Patch` na tela de criação | Formulário de edição | Só dois campos visíveis; os outros são preenchidos pelo app |
| Detalhe com formulário | Rótulos soltos | O formulário já mostra cada campo no formato certo |
| Cabeçalho em componente | Copiar e colar | Três telas com o mesmo desenho |

A quarta decisão tem um custo. Com `Patch`, a validação e o tratamento de erro passaram a ser responsabilidade do time. Se a tela tivesse oito campos comuns, o formulário seria a escolha melhor.

## O que deu errado no caminho

**A busca que escondia itens.** A primeira versão usava `txtBusca.Text in Título`. Nos testes, com 40 itens, funcionou. Em uso, uma solicitação antiga "sumiu". O item estava na lista, na posição 1.840, e o app só examinava os 500 primeiros. O triângulo amarelo estava lá desde o começo e foi ignorado. A correção foi `StartsWith`, com a dica "Buscar pelo começo do título" no campo.

**Itens duplicados.** Em uma rede lenta, as pessoas tocavam duas vezes em Salvar. A lista mostrou pares idênticos, com segundos de diferença. A correção foi a variável `locSalvando`, que desativa o botão durante a gravação.

**"Solicitação registrada" sem registro.** Uma pessoa sem permissão de edição na lista via a mensagem de sucesso, e nada era gravado. As ações estavam encadeadas com `;;`, e a mensagem aparecia de qualquer jeito. A correção foi o `IfError`.

**A galeria vazia para metade do time.** O app foi compartilhado, mas a permissão na lista não. Ele abria e não mostrava nada. Cada pessoa lê o SharePoint com a própria conta, então o acesso à lista precisou ser dado também.

Há um padrão nos quatro: nenhum mostrou uma mensagem de erro clara. Todos foram percebidos comparando o que o app mostrava com o que estava na lista.

## Da versão de teste ao uso real

O app foi desenvolvido em um ambiente e usado em outro. Na primeira entrega, o endereço da lista estava fixo, e solicitações reais foram parar na lista de testes. O time passou o site e a lista para **variáveis de ambiente**, e cada ambiente ganhou o seu valor.

Também ficou combinado que colunas novas podem ser acrescentadas a qualquer momento, mas nenhuma é removida logo depois de uma publicação. Quem está com o app aberto continua na versão antiga até recarregar.

## Os conceitos que o caso usou

- **Tipo de app e licença**: a fonte e a quantidade de tabelas decidiram os dois.
- **Valor e comportamento**: `Items`, `Visible` e `DisplayMode` se recalculam sozinhos. Só `OnSelect` grava.
- **Selected**: liga a galeria ao detalhe, sem copiar dados.
- **Delegação**: a consulta foi escrita para o SharePoint executar por inteiro.
- **Estado**: uma única variável de contexto, `locSalvando`, porque só ela não podia ser calculada.
- **Erro**: o caminho da falha foi desenhado, em vez de aparecer por acaso.
- **Entrega**: ambientes separados, com os endereços fora do app.
