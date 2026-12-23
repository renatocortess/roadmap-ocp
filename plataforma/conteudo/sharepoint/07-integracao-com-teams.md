---
titulo: SharePoint e Teams trabalhando juntos
resumo: Saber onde ficam os arquivos de cada tipo de canal e colocar uma lista ao lado das conversas do time.
nivel: intermediario
tipo: aula
duracaoMin: 60
objetivos:
  - Localizar no SharePoint os arquivos de um canal do Teams
  - Comparar canais padrão, privados e compartilhados quanto a acesso e armazenamento
  - Adicionar uma lista existente como guia de um canal
  - Prever quem consegue abrir a lista adicionada
videos:
  - youtubeId: "hDOfPKs19MU"
    titulo: "Diferenças entre o OneDrive, Sharepoint e Teams no Microsoft 365"
    canal: "canalinfob"
    idioma: pt
    duracaoSeg: 973
    descricao: "Compara as três ferramentas e indica quando usar cada uma. É de 2020: o conceito continua valendo, mas as telas mudaram bastante."
  - youtubeId: "uLO7HUIA5H4"
    titulo: "Como criar uma lista no Microsoft Lists"
    canal: "Colaborativismo"
    idioma: pt
    duracaoSeg: 148
    descricao: "Vídeo curto, de 2022, sobre criar listas no aplicativo Listas, o mesmo que aparece como guia no Teams."
referencias:
  - titulo: Integração do Teams e do SharePoint
    url: https://learn.microsoft.com/pt-br/sharepoint/teams-connected-sites
    descricao: Como equipes e canais se ligam a sites, com uma tabela por tipo de canal.
    tipo: documentacao
  - titulo: Primeiros passos com Listas no Teams
    url: https://support.microsoft.com/pt-br/teams/platform/get-started-with-lists-in-teams
    descricao: Como criar ou adicionar uma lista em um canal e o que muda conforme a origem.
    tipo: documentacao
  - titulo: Canais privados no Microsoft Teams
    url: https://learn.microsoft.com/pt-br/microsoftteams/private-channels
    descricao: Quem acessa um canal privado e como funciona o site dele.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Um arquivo foi enviado na guia de arquivos do canal padrão \"Compras\". Onde ele está guardado?"
    opcoes:
      - texto: "Em uma pasta do canal, na biblioteca de documentos do site da equipe."
        correta: true
        explicacao: "Todos os canais padrão dividem o mesmo site, e cada um tem a sua pasta na biblioteca."
      - texto: "Em um site criado só para o canal \"Compras\"."
        explicacao: "Isso acontece com canais privados e compartilhados. Os canais padrão usam o site da equipe."
      - texto: "No OneDrive de quem enviou."
        explicacao: "O OneDrive guarda arquivos pessoais e os enviados em chats. Os de um canal ficam no SharePoint."
  - tipo: quiz
    enunciado: "Bruno é proprietário da equipe, mas não participa do canal privado \"Salários\". Ele consegue abrir os arquivos desse canal?"
    opcoes:
      - texto: "Sim, porque proprietários da equipe veem todos os canais."
        explicacao: "O papel na equipe não vale para o site do canal privado, que tem os próprios membros."
      - texto: "Não. Só os membros do canal privado têm acesso ao site dele."
        correta: true
        explicacao: "O canal privado tem um site separado. Quem não é membro do canal não acessa, nem mesmo o proprietário da equipe."
      - texto: "Sim, mas somente pelo SharePoint."
        explicacao: "As permissões do site acompanham as do canal. O caminho usado para abrir não muda nada."
  - tipo: pratico
    enunciado: |
      Use uma equipe de testes. Se não tiver uma, peça ao mentor.

      1. Envie um arquivo em um canal padrão e abra-o pelo SharePoint. Anote o caminho: site, biblioteca e pasta.
      2. Adicione a lista `Treino de pedidos` como guia do canal.
      3. Pelo Teams, mude o Status de um item e confira a mudança no SharePoint.

      Está pronto quando você tiver o caminho anotado e souber explicar quem consegue ver a lista pela guia e quem não consegue.
    solucao: |
      **1.** Na guia de arquivos do canal, procure a opção **Abrir no SharePoint**. O caminho tem este formato:

      ```text
      Site da equipe > Documentos > nome do canal > arquivo
      ```

      **2.** Copie o endereço da lista no SharePoint. No canal, selecione o botão de adicionar guia, escolha **Listas**, salve, selecione **Adicionar uma lista existente** e cole o endereço. Se a lista estiver no site da própria equipe, ela já aparece para seleção.

      **3.** A mudança aparece nos dois lugares, porque só existe uma lista. O Teams é outra janela para ela.

      **Quem vê:** quem tem permissão na lista. Se a lista está no site da equipe, os membros da equipe já têm. Se está em outro site, adicionar a guia não dá acesso a ninguém: quem não tiver permissão verá um erro.

      Se a edição pela guia não estiver disponível para uma lista de outro site, abra o item no SharePoint. A documentação descreve essa situação como exibição e comentários.
---

O time conversa no Teams, e por isso parece que os arquivos também estão lá. Não estão. O Teams é a janela, e o SharePoint é a sala onde as coisas ficam guardadas. Saber disso explica por que alguém não abre um arquivo e onde procurar o que "sumiu".

## Cada equipe tem um site

Uma **equipe** no Teams reúne pessoas. Quando ela é criada, o Microsoft 365 cria também um site do SharePoint e liga os dois. Quem entra na equipe ganha acesso ao site, e quem sai perde.

Dentro da equipe há **canais**, que separam os assuntos. O lugar onde os arquivos ficam depende do tipo de canal.

| Canal | Quem acessa | Onde ficam os arquivos |
|---|---|---|
| Padrão | Todos os membros da equipe | Pasta com o nome do canal, na biblioteca do site da equipe |
| Privado | Só os membros escolhidos, que já são da equipe | Site próprio do canal |
| Compartilhado | Os membros do canal, inclusive de fora da equipe | Site próprio do canal |

Como ficam os arquivos de uma equipe com os canais Geral, Compras e um privado chamado Salários:

```text
Site da equipe Operações
  Documentos
    Geral
    Compras

Site do canal privado Salários
  Documentos
```

O canal privado tem outro site para que a separação seja real. Nem o proprietário da equipe entra nele, a menos que também seja membro do canal.

## Abrir o SharePoint a partir do canal

No topo de cada canal há uma guia com os arquivos, chamada **Compartilhado**. Em telas e tutoriais mais antigos, ela aparece como **Arquivos**. Nela, a opção **Abrir no SharePoint** leva à biblioteca.

Vale a pena ir até lá quando você precisa de algo que o Teams não mostra bem: criar colunas, montar exibições, recuperar da lixeira ou consultar permissões.

Os arquivos enviados em um **chat**, fora de canais, seguem outra regra. Eles ficam no OneDrive de quem enviou e são compartilhados com quem está na conversa. Se a pessoa sair da empresa, o time pode perder o acesso. Documentos do time devem ir para um canal.

## Onde mudar as permissões

Em um site ligado ao Teams, administre as pessoas **pelo Teams**. As mudanças chegam ao site sozinhas.

- Para dar acesso a tudo, adicione a pessoa à equipe.
- Para um assunto restrito dentro da equipe, use um canal privado.
- Para trabalhar com pessoas de outra equipe, use um canal compartilhado.

Nos sites de canais privados e compartilhados, o SharePoint mostra as permissões só para leitura. Nem dá para mudar por lá.

Quem pode criar equipes e canais varia de empresa para empresa. Confirme com o mentor antes de criar uma equipe nova: cada uma gera um site a mais para alguém cuidar.

## Colocar uma lista no canal

Uma **guia** é uma aba no topo do canal. Com a lista ali, o time atualiza os pedidos no mesmo lugar em que conversa.

1. No SharePoint, abra a lista e copie o endereço.
2. No Teams, abra o canal e selecione o botão de **adicionar uma guia**.
3. Escolha **Listas**. Use a pesquisa, se não aparecer. Selecione **Salvar**.
4. Selecione **Adicionar uma lista existente**.
5. Escolha a lista da equipe ou cole o endereço que você copiou.

A guia não copia os dados. É a mesma lista, vista de outro lugar.

### Três detalhes que confundem

**A guia não dá permissão.** Se a lista está em outro site, os membros do canal precisam ter acesso a ela. Senão, verão um erro.

**As suas exibições podem não vir junto.** Segundo a documentação, uma lista trazida de outro site aparece na exibição padrão e, em alguns casos, só para consulta e comentários. Por isso escolha bem a exibição padrão e teste com a conta de um colega.

**Listas pessoais não servem.** Só dá para adicionar listas guardadas em um site do SharePoint, e não as de "Minhas listas".

O caminho mais simples é criar a lista **no site da própria equipe**. As pessoas certas já têm acesso, e ela aparece para seleção.

## Um exemplo com "Solicitações"

A equipe Operações recebe pedidos de várias áreas. Uma organização possível:

- a lista "Solicitações" fica no site da equipe;
- o canal **Pedidos**, do tipo padrão, tem a lista como guia, e o time discute os casos ali;
- quem pede é de outras áreas e não está na equipe, então usa um aplicativo do Power Apps e recebe acesso só à lista.

Repare no terceiro ponto. Colocar a empresa inteira na equipe daria acesso a todos os arquivos e conversas. Dar o acesso mínimo, no lugar certo, é a mesma ideia da aula de permissões.

## Erros comuns

- **Renomear ou mover a pasta de um canal pelo SharePoint.** O Teams espera encontrá-la no lugar. Organize por dentro da pasta.
- **Criar um canal privado para cada conversa pequena.** Cada um gera um site e mais permissões para manter.
- **Guardar documentos do time em um chat.** Eles ficam no OneDrive de uma pessoa.
- **Adicionar a guia e supor que todos veem.** Teste com alguém que não seja proprietário.
- **Dar acesso direto no site a quem deveria entrar na equipe.** A pessoa vê os arquivos, mas não as conversas, e ninguém lembra dessa exceção.

## O que levar daqui

- O Teams mostra, e o SharePoint guarda.
- Canais padrão dividem o site da equipe. Privados e compartilhados têm site próprio.
- Administre as pessoas pelo Teams.
- Uma guia é uma janela para a lista. Ela não copia dados nem dá permissão.
- Crie a lista no site da equipe que vai usá-la.
