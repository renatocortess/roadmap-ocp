---
titulo: "Integração: como as seis peças trabalham juntas"
resumo: Seguir uma solicitação por lista, app, fluxo, banco, API e relatório, e localizar em qual ligação uma falha aconteceu.
nivel: intermediario
tipo: aula
duracaoMin: 90
objetivos:
  - Descrever o caminho de uma solicitação e o atraso de cada ligação
  - Explicar por que cada dado precisa ter um único dono
  - Prever o efeito de repetir uma gravação com e sem chave de correspondência
  - Localizar em qual ligação uma falha aconteceu, comparando as peças
videos:
  - youtubeId: "0e3jS1_lSFg"
    titulo: "Como Criar Apps no Power Apps e Integrar ao Power BI! + Power Automate para atualizar seu dataset"
    canal: "Rudimar | Microsoft MVP"
    idioma: pt
    duracaoSeg: 2848
    descricao: "Junta as três ferramentas em um exemplo só. O cenário é outro e a gravação é de 2022, mas ajuda a ver como uma peça passa o trabalho para a outra. Assista reparando em quem grava e em quem só lê."
referencias:
  - titulo: Conector do SQL Server
    url: https://learn.microsoft.com/pt-br/connectors/sql/
    descricao: O que um fluxo consegue fazer com um banco local, inclusive chamar procedimentos, e os limites por gateway.
    tipo: documentacao
  - titulo: Conector de lista do SharePoint Online no Power Query
    url: https://learn.microsoft.com/pt-br/power-query/connectors/sharepoint-online-list
    descricao: Como o Power BI leria a lista direto, a alternativa que o caso descartou.
    tipo: documentacao
  - titulo: Referências de conexão em uma solução
    url: https://learn.microsoft.com/pt-br/power-apps/maker/data-platform/create-connection-reference
    descricao: Como o app e o fluxo guardam a ligação com cada conector sem prender à conta de quem criou.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: |
      A mesma solicitação aparece assim em quatro lugares:

      | Lista | Banco | API | Relatório |
      |---|---|---|---|
      | `Aprovada` | `Em análise` | `Em análise` | `Em análise` |

      Em qual ligação está a falha?
    opcoes:
      - texto: "Entre o banco e a API, que devolveu um valor antigo."
        explicacao: "A API mostra exatamente o que está no banco. Ela está certa em relação à sua fonte."
      - texto: "Entre o fluxo e o banco, na gravação da decisão."
        correta: true
        explicacao: "A lista já tem a decisão, e o banco não. O fluxo atualizou a primeira e falhou na segunda. API e relatório só repetem o que o banco diz."
      - texto: "Entre o app e a lista, na criação do pedido."
        explicacao: "O pedido chegou à lista e foi aprovado. Essa ligação funcionou no começo."
      - texto: "Entre o banco e o relatório, que não foi atualizado."
        explicacao: "Mesmo atualizado, o relatório mostraria o valor do banco. Procure a primeira peça que diverge."
  - tipo: quiz
    enunciado: "Lista, banco e API mostram `Aprovada`. O relatório ainda mostra `Em análise`. O que verificar primeiro?"
    opcoes:
      - texto: "Quando foi a última atualização do modelo."
        correta: true
        explicacao: "O relatório importa uma cópia por dia. Uma decisão tomada depois da carga só aparece na próxima."
      - texto: "Se o fluxo parou antes de avisar Ana."
        explicacao: "Lista e banco já têm a decisão, então as gravações do fluxo funcionaram. O aviso não influi no relatório."
      - texto: "Se o app tem permissão de leitura na lista."
        explicacao: "O relatório não passa pelo app. As duas peças leem fontes diferentes."
      - texto: "Se a medida de contagem está com defeito."
        explicacao: "O que está errado é o status de um item recente, e não uma soma."
  - tipo: quiz
    enunciado: |
      O fluxo grava no banco com este procedimento, e a rede falha logo depois da gravação. O Power Automate tenta de novo com os mesmos dados.

      ```sql
      UPDATE dbo.Solicitacoes
      SET Status = @Status, DecididaEm = @DecididaEm
      WHERE IdLista = @IdLista;

      IF @@ROWCOUNT = 0
          INSERT INTO dbo.Solicitacoes (IdLista, Titulo, Solicitante, Area, Status, CriadaEm, DecididaEm)
          VALUES (@IdLista, @Titulo, @Solicitante, @Area, @Status, @CriadaEm, @DecididaEm);
      ```

      Quantas linhas essa solicitação tem no fim?
    opcoes:
      - texto: "Duas, uma para cada tentativa."
        explicacao: "Isso aconteceria com um `INSERT` sozinho. Veja o que a primeira instrução encontra na segunda tentativa."
      - texto: "Nenhuma, porque a falha desfaz a gravação."
        explicacao: "A falha veio depois da gravação. O que se perdeu foi a resposta, e não o dado."
      - texto: "Uma."
        correta: true
        explicacao: "Na segunda tentativa, o `UPDATE` encontra a linha pelo `IdLista` e a atualiza com os mesmos valores. O `INSERT` nem roda."
  - tipo: quiz
    enunciado: "Depois da integração, Bruno passou a receber **dois** pedidos de aprovação por solicitação. Qual é a causa mais provável?"
    opcoes:
      - texto: "O relatório reenvia os itens à lista a cada carga."
        explicacao: "O relatório só lê, e lê do banco. A carga dele não cria itens."
      - texto: "O painel web consulta a API duas vezes."
        explicacao: "Consultar não altera nada. Uma leitura repetida não gera aprovação."
      - texto: "O Status começa como `Aberta` em vez de `Em análise`."
        explicacao: "`Aberta` é o valor esperado, e é ele que faz a aprovação começar uma vez."
      - texto: "O app chama um fluxo, e o gatilho da lista dispara outro."
        correta: true
        explicacao: "São duas portas de entrada para a mesma aprovação. O caso ficou só com o gatilho da lista."
  - tipo: quiz
    enunciado: "Um pedido criado em 30/11 às 22:30, em Brasília, foi contado em dezembro no relatório. O que explica isso?"
    opcoes:
      - texto: "O relatório usa a data da decisão, e não a da criação."
        explicacao: "O volume é contado pela criação. Repare no horário do pedido e no fuso."
      - texto: "A data foi gravada em UTC, em que já eram 01:30 de 01/12."
        correta: true
        explicacao: "UTC está três horas à frente de Brasília. A correção foi converter o horário no fluxo, antes de gravar."
      - texto: "A lista arredonda horários depois das 22:00."
        explicacao: "Nenhuma das peças arredonda datas. A diferença é de fuso."
      - texto: "O calendário do modelo não tinha o mês de novembro."
        explicacao: "Uma data sem par cairia em \"(Em branco)\", e não no mês seguinte."
  - tipo: quiz
    enunciado: "Alguém sugere um botão no app para o gestor mudar o Status direto na lista, mantendo o fluxo. Qual é o risco principal?"
    opcoes:
      - texto: "O app ficaria mais lento ao abrir a lista."
        explicacao: "Um botão a mais não pesa nisso. Pense em quem passa a poder mudar o mesmo dado."
      - texto: "A lista deixaria de aceitar a coluna de escolha."
        explicacao: "A coluna continuaria igual. O problema é de responsabilidade, e não de tipo."
      - texto: "O Status teria dois donos, e o banco poderia não saber da mudança."
        correta: true
        explicacao: "O fluxo é quem grava a cópia e avisa Ana. Uma mudança por fora dele deixa as peças discordando, sem que se saiba qual está certa."
---

Separadas, as seis peças funcionavam. Na primeira vez em que foram ligadas, o gestor recebeu dois pedidos, o banco ficou com linhas repetidas e o relatório mostrou outro total. O problema raramente estava em uma peça. Estava na **ligação** entre duas.

## O caminho de uma solicitação

Ana pede um monitor novo. Este é o registro do pedido, com o horário em cada peça:

| Horário | Peça | O que aconteceu |
|---|---|---|
| 03/11, 10:02 | App e lista | Item 1 criado com Status `Aberta` |
| 03/11, 10:04 | Fluxo | O gatilho dispara. Status vira `Em análise` |
| 03/11, 10:04 | Banco | O fluxo grava a cópia, com `Em análise` |
| 03/11, 10:05 | Teams | Bruno recebe o pedido de aprovação |
| 04/11, 15:30 | Fluxo e lista | Bruno aprova. Status vira `Aprovada` |
| 04/11, 15:30 | Banco | A cópia vira `Aprovada`, com `DecididaEm` preenchida |
| 04/11, 15:31 | API e painel | O pedido sai da lista de pendências |
| 05/11, 07:00 | Relatório | A carga do dia traz a decisão |

Cada ligação tem o seu atraso. O gatilho leva alguns minutos, o painel lê na hora em que é aberto, e o relatório espera a próxima carga. Às 16:00 do dia 4, painel e relatório discordam, e **os dois estão funcionando**. Por isso, as duas telas mostram de quando é o dado.

## O contrato entre as peças

Para se entenderem, as peças precisam concordar em nomes, tipos e valores. O mesmo dado muda de nome pelo caminho:

| Lista | Banco | API |
|---|---|---|
| ID | `IdLista` | não aparece |
| Título | `Titulo` | `titulo` |
| Solicitante (pessoa) | `Solicitante` (texto) | `solicitante` |
| Área (pesquisa) | `Area` (texto) | `area` |
| Status (escolha) | `Status` | `status` |
| Criado (data e hora do sistema) | `CriadaEm` | `criadaEm` |
| não existe | `DecididaEm` | não aparece |

Duas armadilhas saíram dessa tabela.

**O valor precisa ser idêntico.** Uma versão do fluxo gravava `Em analise`, sem acento. O banco recusou, porque a restrição `CHECK` só aceita os quatro valores combinados. O erro apareceu no primeiro teste. Sem a restrição, o relatório teria ganhado um quinto status.

**Dois números de identificação.** O `id` que a API devolve é a chave do banco, gerada por ele. O ID da lista é outro:

```json
{
  "id": 3,
  "titulo": "Licença de software",
  "solicitante": "Elisa",
  "area": "TI",
  "status": "Em análise",
  "criadaEm": "2026-11-05T12:10:00.000Z"
}
```

Na lista, esse pedido é o item 4, porque o item 2 era um teste e foi apagado antes de o banco entrar na solução. Quem procurou o item 3 achou outro pedido. A coluna `IdLista`, acrescentada à tabela, é a correspondência entre os dois.

## Cada dado tem um dono

| Dado | Quem grava | Quem só lê |
|---|---|---|
| Título, área, solicitante | App, na criação | Todos os outros |
| Status | App na criação, e depois só o fluxo | Todos os outros |
| Cópia no banco | Fluxo | API e relatório |

A API do módulo Node.js também sabe criar solicitações, com `POST`. Neste caso, essa rota ficou desligada. Um pedido que nascesse no banco nunca passaria pela lista, e ninguém o aprovaria. A entrada tem uma porta só.

A mesma ideia resolveu as aprovações em dobro. O app chamava o fluxo ao salvar, e o gatilho da lista disparava outro. Ficou só o gatilho, que atende também itens criados direto na lista.

## Gravar duas vezes sem duplicar

Redes falham, e o Power Automate tenta de novo. Se a primeira tentativa gravou e só a resposta se perdeu, a segunda grava outra vez. Com um `INSERT` simples, o resultado foi este:

| Id | IdLista | Titulo | Status |
|---|---|---|---|
| 1 | 1 | Monitor novo | Em análise |
| 2 | 1 | Monitor novo | Em análise |

A correção foi um procedimento que procura pela chave antes de inserir:

```sql
UPDATE dbo.Solicitacoes
SET Status = @Status, DecididaEm = @DecididaEm
WHERE IdLista = @IdLista;

IF @@ROWCOUNT = 0   -- não havia linha para atualizar
    INSERT INTO dbo.Solicitacoes (IdLista, Titulo, Solicitante, Area, Status, CriadaEm, DecididaEm)
    VALUES (@IdLista, @Titulo, @Solicitante, @Area, @Status, @CriadaEm, @DecididaEm);
```

Executado uma ou cinco vezes com os mesmos dados, o resultado é uma linha só. Essa propriedade se chama **idempotência**. A coluna `IdLista` recebeu também uma restrição `UNIQUE`, para que o banco recuse uma repetição que escape.

## O pedido que mudou de mês

Um pedido de 30/11, às 22:30, apareceu em dezembro no relatório. O fluxo recebia o horário em **UTC**, a hora de referência mundial, três horas à frente de Brasília. Em UTC, já eram 01:30 do dia 1º.

O time converteu o horário **no fluxo**, antes de gravar em `CriadaEm` e `DecididaEm`. Corrigir só no relatório deixaria o painel errado. A regra geral: conserte o dado perto de onde ele nasce, e todos os que leem recebem o valor certo.

## Achar a ligação que falhou

Quando algo não bate, compare as peças na ordem em que o dado anda. A falha está na passagem para a **primeira que diverge**:

| Lista | Banco | API | Relatório | Onde procurar |
|---|---|---|---|---|
| Aberta | sem registro | sem registro | sem registro | Entre a lista e o fluxo, que não iniciou |
| Aprovada | Em análise | Em análise | Em análise | Entre o fluxo e o banco |
| Aprovada | Aprovada | Aprovada | Em análise | Entre o banco e o relatório: carga ainda não feita |

A integração seguiu a mesma ordem. Primeiro app e lista, com o fluxo desligado. Depois o fluxo, com um item criado direto na lista. Em seguida o banco, a API e o relatório. Uma falha com um suspeito leva minutos. Com seis suspeitos, leva uma tarde.

## Confusões comuns

**"O relatório está errado, vou corrigir nele."** Se o banco tem o dado errado, o relatório só repete. Corrigir na ponta esconde o defeito das outras peças.

**"Funciona na minha conta."** Cada ligação usa a credencial de alguém. Se for a de quem construiu, tudo para quando a senha muda. O caso usou referências de conexão e uma conta de serviço, algo que depende da empresa.

**"Renomeei a coluna e nada quebrou."** Algumas peças usam o nome interno, outras o de exibição. Parte continua funcionando, e parte falha na próxima execução.

## O que levar daqui

- Peças diferentes têm atrasos diferentes. Discordar por alguns minutos pode ser normal.
- O contrato são nomes, tipos e valores idênticos. Uma restrição no banco pega o que escapa.
- Cada dado tem um dono, e a entrada tem uma porta só.
- Repetir uma gravação não pode duplicar: procure pela chave antes de inserir.
- A falha está na passagem para a primeira peça que diverge.
