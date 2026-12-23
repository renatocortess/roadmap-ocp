---
titulo: "Permissões e herança: quem vê o quê"
resumo: Entender como o acesso desce do site até o item, usar grupos e saber quando vale quebrar a herança.
nivel: intermediario
tipo: aula
duracaoMin: 75
objetivos:
  - Descrever como as permissões passam do site para listas e itens
  - Escolher o grupo certo para dar acesso a uma pessoa
  - Descobrir se uma lista herda permissões ou tem permissões próprias
  - Avaliar alternativas antes de quebrar a herança
videos:
  - youtubeId: "nsGNhxo57o0"
    titulo: "Como compartilhar e dar acesso a um site no sharepoint (gerenciando permissões)"
    canal: "Techinbase - Por Leandro Formiga"
    idioma: pt
    duracaoSeg: 514
    descricao: "Mostra como dar acesso a um site e onde ficam as permissões avançadas. É de 2022. Comece por ele, porque o site é o primeiro nível."
  - youtubeId: "ki6wa9Y4g10"
    titulo: "Como mostrar somente os itens que o usuário criou na lista do SharePoint e Power Apps"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 526
    descricao: "Usa a configuração da lista que limita leitura e edição aos itens criados pela própria pessoa, uma alternativa a permissões item por item."
  - youtubeId: "WhUGqEhnwGE"
    titulo: "Aprenda a trabalhar com Quebra de Herança e Legacy em pastas no SharePoint, por Mauricio Cassemiro"
    canal: "Mauricio Cassemiro"
    idioma: pt
    duracaoSeg: 3518
    descricao: "Aula longa, de 2025, sobre herança e quebra de herança em pastas e subpastas. Opcional: serve para quem vai administrar bibliotecas."
referencias:
  - titulo: Níveis de permissão no SharePoint
    url: https://learn.microsoft.com/pt-br/sharepoint/understanding-permission-levels
    descricao: O que cada nível permite e como a herança funciona.
    tipo: documentacao
  - titulo: Compartilhamento e permissões na experiência moderna
    url: https://learn.microsoft.com/pt-br/sharepoint/modern-experience-sharing-permissions
    descricao: Como o acesso funciona em sites de equipe, de canal e de comunicação.
    tipo: documentacao
  - titulo: Personalizar permissões para uma lista ou biblioteca
    url: https://support.microsoft.com/pt-br/sharepoint/lists/sharepoint-sharing-and-permissions/customize-permissions-for-a-sharepoint-list-or-library
    descricao: Passo a passo para interromper e restaurar a herança.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Bruno precisa consultar as listas do site da equipe, sem alterar nada. Em qual grupo ele deve entrar?"
    opcoes:
      - texto: "Proprietários"
        explicacao: "Esse grupo tem controle total, inclusive para mudar permissões e excluir o conteúdo."
      - texto: "Membros"
        explicacao: "Membros podem criar, editar e excluir itens. É mais do que ele precisa."
      - texto: "Visitantes"
        correta: true
        explicacao: "Visitantes têm leitura. Dê sempre o menor acesso que permita fazer o trabalho."
  - tipo: quiz
    enunciado: "Uma lista teve a herança quebrada no ano passado. Hoje, Carla foi adicionada aos Membros do site. O que acontece com o acesso dela à lista?"
    opcoes:
      - texto: "Ela ganha acesso, porque os Membros sempre veem as listas do site."
        explicacao: "Isso só é garantido enquanto a lista herda. Depois da quebra, a lista tem as próprias regras."
      - texto: "Depende de o grupo Membros ainda ter permissão na lista."
        correta: true
        explicacao: "Ao quebrar, a lista recebe uma cópia das permissões. Se o grupo Membros foi mantido, Carla entra por ele. Se foi removido, ela fica de fora."
      - texto: "Ela perde o acesso ao site inteiro."
        explicacao: "A quebra em uma lista não afeta o restante do site."
  - tipo: quiz
    enunciado: "Você quer que as pessoas vejam só as próprias solicitações, em uma lista que recebe 200 por mês. Qual opção avaliar primeiro?"
    opcoes:
      - texto: "Quebrar a herança de cada item, assim que ele for criado."
        explicacao: "Em pouco tempo seriam milhares de permissões exclusivas para administrar. A documentação recomenda ficar abaixo de 5.000 por lista."
      - texto: "Criar um site para cada pessoa."
        explicacao: "Os dados ficariam espalhados, e ninguém teria a visão completa."
      - texto: "A configuração de permissões em nível de item, nas configurações avançadas da lista."
        correta: true
        explicacao: "Ela limita leitura e edição aos itens criados pela própria pessoa, sem criar permissões exclusivas em cada item."
  - tipo: pratico
    enunciado: |
      No seu site de testes, investigue as permissões da lista `Treino de pedidos` e responda:

      1. A lista herda do site ou tem permissões próprias? Qual frase da tela prova isso?
      2. Quais grupos têm acesso, e com que nível?
      3. Quais serão as consequências se você selecionar **Parar de herdar permissões**?

      Depois quebre a herança, observe o que mudou na tela e **restaure**. Está pronto quando a página voltar a dizer que a lista herda as permissões do site.
    solucao: |
      Abra a lista e vá em **Configurações > Configurações da lista > Permissões para esta lista**.

      1. Uma faixa no topo diz que a lista herda as permissões do pai e mostra o nome do site. Se ela dissesse que a lista tem permissões exclusivas, a herança estaria quebrada.
      2. O normal é ver três grupos do site: Proprietários com Controle Total, Membros com Editar e Visitantes com Leitura.
      3. A lista passa a ter uma **cópia** das permissões atuais. No primeiro momento, ninguém ganha nem perde acesso. A partir daí, mudanças feitas nas permissões do site não chegam mais à lista.

      Depois de **Parar de herdar permissões**, aparecem botões que antes não existiam, como **Conceder Permissões**. Para voltar, selecione **Excluir permissões exclusivas** e confirme. As permissões próprias da lista são apagadas, e ela volta a seguir o site.

      Se os botões não aparecerem para você, falta permissão de proprietário. Peça ao mentor um site em que você tenha esse papel.
---

Alguém pergunta por que o estagiário vê a lista de salários. A resposta quase sempre está em uma permissão dada às pressas, para uma pessoa, em uma pasta que ninguém lembra. Entender como o acesso desce pelo SharePoint evita criar esse problema.

## O acesso desce do site até o item

O conteúdo do SharePoint fica em níveis:

```text
Site
  Lista ou biblioteca
    Pasta
      Item ou arquivo
```

Por padrão, cada nível usa as permissões do nível acima. Isso se chama **herança**. Você dá acesso ao site uma vez, e ele vale para as listas, as pastas e os itens, inclusive os que forem criados amanhã.

A vantagem é ter um só lugar para olhar. Quando alguém sai do time, você tira a pessoa de um grupo, e o acesso termina em tudo.

## Grupos e níveis de permissão

Um **nível de permissão** diz o que se pode fazer. Um **grupo** reúne pessoas que recebem o mesmo nível. Um site já vem com três:

| Grupo | Nível | Pode |
|---|---|---|
| Proprietários | Controle Total | Tudo, inclusive mudar permissões |
| Membros | Editar | Criar, alterar e excluir itens e também listas |
| Visitantes | Leitura | Ver e baixar |

Repare que Membros podem excluir listas inteiras. Existe um nível intermediário, **Contribuição**, que permite mexer nos itens sem mexer nas listas.

Dê acesso a grupos, e não a pessoas. Com nomes soltos, você precisa lembrar onde colocou cada um.

### De onde vêm as pessoas

O lugar certo para incluir alguém depende do tipo de site:

- **Site de equipe**: as permissões vêm do grupo do Microsoft 365. Adicione a pessoa ao grupo. Se houver uma equipe no Teams, faça isso pelo Teams.
- **Site de comunicação**: adicione a pessoa aos grupos do próprio site.
- **Só leitura em um site de equipe**: o grupo do Microsoft 365 não tem esse papel. Adicione a pessoa direto a **Visitantes**, no site.

## Quebrar a herança: o que acontece

Às vezes uma lista precisa de regras próprias. Uma lista de avaliações dentro do site do time, por exemplo, não pode ser vista por todos.

Ao selecionar **Parar de herdar permissões**, a lista recebe uma cópia das permissões do site e passa a ter vida própria. O caminho é:

1. Abra a lista e vá em **Configurações > Configurações da lista**.
2. Selecione **Permissões para esta lista**.
3. Selecione **Parar de herdar permissões**.
4. Remova os grupos que não devem ter acesso e adicione os que devem, com o nível certo.

Depois de restringir, peça a alguém que **não** deveria ver a lista para tentar abrir. É o único teste que vale.

Para desfazer, selecione **Excluir permissões exclusivas**. A lista volta a seguir o site, e as regras que você criou são apagadas.

### Quando a herança se quebra sozinha

Ao **compartilhar um arquivo ou item** com alguém que não tinha acesso, o SharePoint quebra a herança daquele item automaticamente. É cômodo, mas deixa exceções espalhadas. Na página de permissões, um aviso informa quando há itens com permissões exclusivas e permite listá-los.

## Por que não quebrar à toa

- **Ninguém lembra.** O acesso deixa de estar em um lugar só. Uma pessoa removida do site pode continuar em uma lista.
- **Quem entra no time fica de fora.** Se o grupo foi trocado por nomes, cada pessoa nova precisa ser adicionada à mão.
- **Há limites.** O SharePoint aceita até 50.000 permissões exclusivas por lista, e a recomendação é ficar em até 5.000. Com mais de 100.000 itens, não é mais possível quebrar nem restaurar a herança da própria lista.

Antes de quebrar, veja se uma destas opções resolve:

1. **Outro site ou outro canal.** Se o público é diferente, talvez o conteúdo não devesse estar ali.
2. **Outra lista.** Quebrar a herança de uma lista é muito mais fácil de manter do que a de mil itens.
3. **Permissões em nível de item.** Em **Configurações da lista > Configurações avançadas**, dá para limitar a leitura e a edição aos itens que a própria pessoa criou.

A terceira opção tem dois cuidados. Ela considera quem **criou** o item, e não a coluna Solicitante: se a Ana registrar um pedido para o Bruno, ele não verá. E quem administra a lista continua vendo tudo.

Se quebrar for mesmo necessário, faça no nível mais alto possível, use grupos e escreva o motivo na descrição da lista.

## Erros comuns

- **Confundir exibição com permissão.** Um filtro não impede ninguém de ver o item.
- **Colocar as pessoas em Proprietários para "não dar problema".** Elas passam a poder mudar permissões e excluir conteúdo.
- **Remover um grupo e perder o próprio acesso.** Confira se Proprietários continua na lista antes de remover os outros.
- **Criar uma pasta por pessoa com permissão própria.** Funciona com cinco pessoas e vira um labirinto com cinquenta.
- **Compartilhar com um link que qualquer pessoa pode abrir.** Quem receber o link repassado também entra. Prefira pessoas específicas e siga a regra da empresa.

## O que levar daqui

- As permissões descem do site para a lista e da lista para o item.
- Dê o menor acesso que resolve, sempre por grupo.
- Quebrar a herança cria uma cópia que deixa de acompanhar o site.
- Compartilhar um item também quebra a herança dele.
- Antes de quebrar, considere outra lista, outro site ou as permissões em nível de item.
