---
titulo: "Permissões e herança: quem vê o quê"
resumo: Entender como o acesso desce do site até o item, o papel dos grupos e o que se perde ao quebrar a herança.
nivel: intermediario
tipo: aula
duracaoMin: 60
objetivos:
  - Descrever como as permissões passam do site para listas e itens
  - Escolher o grupo certo para dar acesso a uma pessoa
  - Prever quem perde ou ganha acesso depois que a herança é quebrada
  - Avaliar alternativas antes de quebrar a herança
videos:
  - youtubeId: "nsGNhxo57o0"
    titulo: "Como compartilhar e dar acesso a um site no sharepoint (gerenciando permissões)"
    canal: "Techinbase - Por Leandro Formiga"
    idioma: pt
    duracaoSeg: 514
    descricao: "Mostra como o acesso a um site é dado e onde ficam as permissões avançadas. É de 2022. Comece por ele, porque o site é o primeiro nível."
  - youtubeId: "ki6wa9Y4g10"
    titulo: "Como mostrar somente os itens que o usuário criou na lista do SharePoint e Power Apps"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 526
    descricao: "Mostra a configuração da lista que limita leitura e edição aos itens criados pela própria pessoa, a alternativa discutida no fim da aula."
  - youtubeId: "WhUGqEhnwGE"
    titulo: "Aprenda a trabalhar com Quebra de Herança e Legacy em pastas no SharePoint, por Mauricio Cassemiro"
    canal: "Mauricio Cassemiro"
    idioma: pt
    duracaoSeg: 3518
    descricao: "Opcional: aula longa, de 2025, sobre herança e quebra de herança em pastas e subpastas. Serve para quem vai administrar bibliotecas."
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
    descricao: O que acontece ao interromper e ao restaurar a herança, com os limites.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Bruno precisa consultar as listas do site da equipe, sem alterar nada. Em qual grupo ele deve entrar?"
    opcoes:
      - texto: "Proprietários"
        explicacao: "Esse grupo tem controle total, inclusive para mudar permissões e excluir o conteúdo."
      - texto: "Membros"
        explicacao: "Quem está neste grupo cria, edita e exclui itens. É mais do que ele precisa."
      - texto: "Visitantes"
        correta: true
        explicacao: "Visitantes têm leitura. O acesso certo é o menor que permita fazer o trabalho."
  - tipo: quiz
    enunciado: "Uma lista teve a herança quebrada no ano passado. Hoje, Carla entrou no grupo Membros do site. Ela vai ter acesso a essa lista?"
    opcoes:
      - texto: "Sim, porque os Membros veem todas as listas do site."
        explicacao: "Isso vale enquanto a lista herda. Esta deixou de herdar."
      - texto: "Depende de o grupo Membros ter sido mantido na lista."
        correta: true
        explicacao: "Ao quebrar, a lista recebe uma cópia das permissões. Se o grupo continuou nela, Carla entra por ele. Se foi removido, ela fica de fora."
      - texto: "Não, porque depois da quebra ninguém novo consegue entrar."
        explicacao: "Pessoas novas podem entrar por um grupo ou serem adicionadas. A quebra não congela a lista."
      - texto: "Sim, mas só amanhã, quando a herança for recalculada."
        explicacao: "Não existe esse recálculo. Uma lista que não herda segue as próprias regras até alguém restaurar."
  - tipo: quiz
    enunciado: |
      O proprietário tirou Bruno do grupo do site. Mesmo assim, ele ainda abre um arquivo da biblioteca:

      ```text
      Site                      Bruno: sem acesso
        Biblioteca Documentos   herda do site
          manual.pdf            herda da biblioteca
          proposta.docx         permissões exclusivas
      ```

      O que explica o acesso ao `proposta.docx`?
    opcoes:
      - texto: "Alguém compartilhou o arquivo com ele, e isso quebrou a herança daquele item."
        correta: true
        explicacao: "Compartilhar com quem não tinha acesso cria permissões exclusivas. Elas não acompanham as mudanças do site."
      - texto: "A biblioteca ainda não recebeu a mudança feita no site."
        explicacao: "A biblioteca herda, e o `manual.pdf` já está fechado para ele. Compare os dois arquivos."
      - texto: "Arquivos do Word ignoram as permissões do site."
        explicacao: "O tipo do arquivo não importa. Veja o que está escrito ao lado de cada um."
      - texto: "Bruno continua como Visitante automaticamente."
        explicacao: "O desenho mostra que ele está sem acesso ao site. Ninguém vira Visitante por ter saído de outro grupo."
  - tipo: quiz
    enunciado: "As pessoas devem ver só as próprias solicitações, em uma lista que recebe 200 por mês. Qual opção avaliar primeiro?"
    opcoes:
      - texto: "Quebrar a herança de cada item assim que ele for criado."
        explicacao: "Em dois anos seriam 4.800 permissões exclusivas para administrar, já no limite do que a documentação recomenda."
      - texto: "Ter um site para cada pessoa que faz pedidos."
        explicacao: "Os dados ficariam espalhados, e quem atende não teria a visão completa."
      - texto: "Uma exibição com o filtro `Solicitante é igual a [Eu]`."
        explicacao: "Isso muda só a tela. Quem trocar de exibição vê os pedidos dos outros."
      - texto: "A permissão em nível de item, nas configurações da lista."
        correta: true
        explicacao: "Ela limita leitura e edição aos itens criados pela própria pessoa, sem permissões exclusivas em cada um."
  - tipo: quiz
    enunciado: "A lista está configurada para cada pessoa ler só os itens que criou. Ana registra um pedido e preenche **Solicitante** com o nome de Bruno. O que acontece?"
    opcoes:
      - texto: "Bruno e Ana veem o pedido."
        explicacao: "A regra usa uma coluna só para decidir. Veja se é a Solicitante."
      - texto: "Só Bruno vê o pedido, porque é o solicitante."
        explicacao: "A configuração não conhece a coluna Solicitante, que foi criada pelo time."
      - texto: "Só Ana vê o pedido, além de quem administra a lista."
        correta: true
        explicacao: "A regra considera quem criou o item. Para o SharePoint, foi Ana, seja quem for o solicitante."
      - texto: "Ninguém vê, porque os dois nomes não batem."
        explicacao: "O SharePoint não compara as duas colunas. Ele olha apenas uma delas."
  - tipo: quiz
    enunciado: "Uma analista entrou no time, que usa um site de equipe ligado ao Teams. Onde o acesso dela deve ser dado?"
    opcoes:
      - texto: "Em cada lista e biblioteca que ela vai usar"
        explicacao: "Isso cria exceções em vários lugares, que ninguém vai lembrar de retirar depois."
      - texto: "Na equipe do Teams"
        correta: true
        explicacao: "A equipe usa o grupo do Microsoft 365, e o site acompanha. Um lugar só para entrar, e um só para sair."
      - texto: "No grupo Proprietários do site, para não faltar nada"
        explicacao: "Ela poderia mudar permissões e excluir conteúdo, o que o trabalho não pede."
      - texto: "Em um link que qualquer pessoa pode abrir"
        explicacao: "Quem receber o link repassado também entra. O acesso deixa de ter dono."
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

Por padrão, cada nível usa as permissões do nível acima. Isso se chama **herança**. O acesso é dado uma vez, no site, e vale para as listas, as pastas e os itens, inclusive os que forem criados amanhã.

A vantagem é ter um só lugar para olhar. Quando alguém sai do time, sai de um grupo, e o acesso termina em tudo.

## Grupos e níveis de permissão

Um **nível de permissão** diz o que se pode fazer. Um **grupo** reúne pessoas que recebem o mesmo nível. Um site já vem com três:

| Grupo | Nível | Pode |
|---|---|---|
| Proprietários | Controle Total | Tudo, inclusive mudar permissões |
| Membros | Editar | Criar, alterar e excluir itens e também listas |
| Visitantes | Leitura | Ver e baixar |

Membros podem excluir listas inteiras, e muita gente se surpreende com isso. Existe um nível intermediário, **Contribuição**, que permite mexer nos itens sem mexer nas listas.

O princípio que orienta a escolha é o do **menor acesso**: o suficiente para o trabalho, e nada além. E o acesso vai para grupos, e não para nomes soltos, porque depois ninguém lembra onde cada nome foi colocado.

### De onde vêm as pessoas

O lugar certo para incluir alguém depende do tipo de site:

| Situação | Onde a pessoa entra |
|---|---|
| Site de equipe, com Teams | Na equipe do Teams |
| Site de equipe, sem Teams | No grupo do Microsoft 365 |
| Só leitura em um site de equipe | Direto em Visitantes, no site |
| Site de comunicação | Nos grupos do próprio site |

A terceira linha é uma exceção com motivo: o grupo do Microsoft 365 só tem proprietários e membros. Ele não tem um papel de leitura.

## Quebrar a herança cria uma cópia que segue sozinha

Às vezes uma lista precisa de regras próprias. Uma lista de avaliações dentro do site do time, por exemplo, não pode ser vista por todos. O SharePoint permite **parar de herdar**. Veja o que acontece com o acesso:

| Momento | Site | Lista "Avaliações" |
|---|---|---|
| Antes | Proprietários, Membros, Visitantes | Herda: os mesmos três |
| Logo após a quebra | Proprietários, Membros, Visitantes | Cópia: os mesmos três |
| Depois de remover dois grupos | Proprietários, Membros, Visitantes | Só Proprietários |
| Um mês depois, Carla entra em Membros | Carla tem acesso | Carla não tem acesso |

Dois pontos dessa tabela costumam surpreender. Primeiro, a quebra **sozinha não esconde nada**: na segunda linha, todos ainda veem a lista. O que restringe é remover os grupos em seguida. Segundo, a partir da quebra, as duas colunas não conversam mais. Mudanças no site não chegam à lista.

Restaurar a herança faz o caminho de volta: as regras próprias da lista são apagadas, e ela volta a seguir o site.

### Quando a herança se quebra sem ninguém pedir

Ao **compartilhar um arquivo ou item** com alguém que não tinha acesso, o SharePoint quebra a herança daquele item automaticamente. É cômodo, mas deixa exceções espalhadas. É por isso que alguém removido do site pode continuar abrindo um documento específico: a permissão dele está no arquivo, e não no site.

## O preço de cada exceção

- **Ninguém lembra.** O acesso deixa de estar em um lugar só.
- **Quem entra no time fica de fora.** Se o grupo foi trocado por nomes, cada pessoa nova precisa ser adicionada à mão.
- **Há limites.** O SharePoint aceita até 50.000 permissões exclusivas por lista, e a recomendação é ficar em até 5.000. Com mais de 100.000 itens, não é mais possível quebrar nem restaurar a herança da própria lista.

Antes de quebrar, vale perguntar se uma destas opções resolve:

| Opção | Serve quando |
|---|---|
| Outro site ou outro canal | O público é outro, e talvez o conteúdo não devesse estar ali |
| Outra lista | Só uma parte dos dados é restrita. Uma exceção é mais fácil de manter do que mil |
| Permissão em nível de item | Cada pessoa deve ver só o que ela mesma registrou |

A terceira opção é uma configuração da lista inteira, e não uma permissão em cada item. Ela tem dois cuidados. Considera quem **criou** o item, na coluna Criado por, e não uma coluna como Solicitante: se a Ana registrar um pedido para o Bruno, ele não verá. E, por valer para a lista inteira, ela também pode limitar a equipe que atende os pedidos: só quem administra a lista continua vendo tudo.

Se a quebra for mesmo necessária, ela dá menos trabalho no nível mais alto possível, com grupos, e com o motivo escrito na descrição da lista.

## Confusões comuns

- **"O filtro da exibição já esconde."** Ele muda a tela. A permissão é que decide quem lê.
- **"Coloquei em Proprietários para não dar problema."** A pessoa passa a poder mudar permissões e excluir conteúdo.
- **"Uma pasta por pessoa, com permissão própria, organiza bem."** Funciona com cinco pessoas e vira um labirinto com cinquenta.
- **"Tirei do site, então tirei de tudo."** Só do que herda. Itens compartilhados à parte continuam abertos.
- **"Mandar um link é o mesmo que dar acesso a alguém."** Depende do link. O que qualquer pessoa pode abrir vale também para quem o receber repassado. As regras de compartilhamento variam em cada empresa.

## O que levar daqui

- As permissões descem do site para a lista e da lista para o item.
- O acesso certo é o menor que resolve, dado por grupo.
- Quebrar a herança cria uma cópia que deixa de acompanhar o site.
- Compartilhar um item também quebra a herança dele.
- Outra lista, outro site ou a permissão em nível de item costumam evitar a quebra.
