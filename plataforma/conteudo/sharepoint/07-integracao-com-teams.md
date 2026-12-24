---
titulo: SharePoint e Teams trabalhando juntos
resumo: Saber onde ficam os arquivos de cada tipo de canal e quem consegue abrir uma lista colocada ao lado das conversas do time.
nivel: intermediario
tipo: aula
duracaoMin: 50
objetivos:
  - Localizar onde fica um arquivo enviado em um canal ou em um chat
  - Comparar canais padrão, privados e compartilhados quanto a acesso e armazenamento
  - Escolher o tipo de canal ou de acesso adequado a cada público
  - Prever quem consegue abrir uma lista adicionada como guia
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
    descricao: "Opcional: vídeo curto, de 2022, que mostra o aplicativo Listas, o mesmo que aparece como guia no Teams."
referencias:
  - titulo: Integração do Teams e do SharePoint
    url: https://learn.microsoft.com/pt-br/sharepoint/teams-connected-sites
    descricao: Como equipes e canais se ligam a sites, com uma tabela por tipo de canal.
    tipo: documentacao
  - titulo: Primeiros passos com Listas no Teams
    url: https://support.microsoft.com/pt-br/teams/platform/get-started-with-lists-in-teams
    descricao: O que muda em uma lista conforme a origem dela.
    tipo: documentacao
  - titulo: Canais privados no Microsoft Teams
    url: https://learn.microsoft.com/pt-br/microsoftteams/private-channels
    descricao: Quem acessa um canal privado e como funciona o site dele.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Um arquivo foi enviado na guia de arquivos do canal padrão \"Compras\". Onde ele está guardado?"
    opcoes:
      - texto: "Em uma pasta do canal, na biblioteca do site da equipe"
        correta: true
        explicacao: "Todos os canais padrão dividem o mesmo site, e cada um tem a sua pasta na biblioteca."
      - texto: "Em um site criado só para o canal \"Compras\""
        explicacao: "Isso acontece com outros tipos de canal. Confira o tipo deste."
      - texto: "No OneDrive de quem enviou"
        explicacao: "Esse é o destino dos arquivos enviados em conversas fora dos canais."
      - texto: "Dentro do próprio Teams, sem cópia no SharePoint"
        explicacao: "O Teams mostra os arquivos, mas não é nele que ficam guardados."
  - tipo: quiz
    enunciado: "Bruno é proprietário da equipe, mas não participa do canal privado \"Salários\". Ele consegue abrir os arquivos desse canal?"
    opcoes:
      - texto: "Sim, porque proprietários da equipe veem todos os canais."
        explicacao: "O papel na equipe não vale para o site do canal privado, que tem os próprios membros."
      - texto: "Não, porque só os membros do canal têm acesso ao site dele."
        correta: true
        explicacao: "O canal privado tem um site separado. A separação vale até para o proprietário da equipe."
      - texto: "Sim, mas somente se abrir o site do canal direto pelo SharePoint."
        explicacao: "As permissões do site acompanham as do canal. O caminho usado para abrir não muda nada."
      - texto: "Não, porque canais privados não guardam arquivos."
        explicacao: "Eles guardam, e têm um lugar próprio para isso."
  - tipo: quiz
    enunciado: "Durante meses, Ana enviou versões de um contrato em um chat com dois colegas. Ela saiu da empresa, e os colegas temem perder o arquivo. Por que o risco existe?"
    opcoes:
      - texto: "Porque mensagens de chat não aceitam anexos permanentes."
        explicacao: "O arquivo não expira por ter sido enviado em um chat. O risco vem de onde ele mora."
      - texto: "Porque ele está na pasta \"Geral\" do site, que só a Ana podia abrir."
        explicacao: "A pasta \"Geral\" pertence a um canal, e todos os membros da equipe a acessam."
      - texto: "Porque ele está no OneDrive da Ana, que era dela, e não do time."
        correta: true
        explicacao: "Arquivos de chat ficam no espaço de quem enviou. Em um canal, o contrato estaria no site da equipe."
  - tipo: quiz
    enunciado: "A lista \"Fornecedores\" fica no site do Financeiro. Ela foi adicionada como guia em um canal da equipe Operações. Carla, de Operações, clica na guia e recebe um erro de acesso. Por quê?"
    opcoes:
      - texto: "A guia mostra uma cópia da lista, que ainda não foi atualizada para a equipe dela."
        explicacao: "Não existe cópia. A guia abre a própria lista."
      - texto: "Listas só funcionam em canais privados."
        explicacao: "Elas podem ser guias em canais padrão. O tipo do canal não explica o erro."
      - texto: "A exibição padrão da lista está filtrada."
        explicacao: "Um filtro mostraria menos itens, e não um erro de acesso."
      - texto: "Ela não tem permissão na lista, e a guia não concede nenhuma."
        correta: true
        explicacao: "A guia é uma janela. Quem decide o acesso é o site do Financeiro, onde Carla não está."
  - tipo: quiz
    enunciado: "Pessoas de várias áreas precisam **registrar pedidos** na lista da equipe Operações, sem ver as conversas nem os arquivos do time. O que atende com o menor acesso?"
    opcoes:
      - texto: "Adicionar todas à equipe Operações, como membros."
        explicacao: "Elas passariam a ver os arquivos e as conversas dos canais padrão, o que o enunciado quer evitar."
      - texto: "Dar acesso só à lista e oferecer um aplicativo para o registro."
        correta: true
        explicacao: "Cada pessoa chega ao que precisa, e nada mais. O restante do site continua restrito à equipe."
      - texto: "Dar acesso de leitura ao site inteiro, com as listas e a biblioteca do time."
        explicacao: "É acesso demais, porque inclui os arquivos, e de menos, porque leitura não permite registrar."
      - texto: "Enviar a lista por e-mail, em uma planilha, toda semana."
        explicacao: "Voltam as cópias desencontradas, o problema que a lista veio resolver."
  - tipo: quiz
    enunciado: "Operações vai trabalhar por meses com quatro pessoas de outra equipe em um assunto. Elas precisam conversar e trocar arquivos, sem entrar na equipe toda. Qual tipo de canal combina?"
    opcoes:
      - texto: "Padrão"
        explicacao: "Ele é aberto a todos os membros da equipe, e só a eles."
      - texto: "Privado"
        explicacao: "Os participantes precisam já ser da equipe, e essas quatro pessoas não são."
      - texto: "Compartilhado"
        correta: true
        explicacao: "Ele aceita pessoas de fora da equipe e tem um site próprio, com arquivos separados do restante."
---

O time conversa no Teams, e por isso parece que os arquivos também estão lá. Não estão. O Teams é a janela, e o SharePoint é a sala onde as coisas ficam guardadas. Saber disso explica por que alguém não abre um arquivo e onde procurar o que "sumiu".

## Cada equipe tem um site

Uma **equipe** no Teams reúne pessoas. Quando ela é criada, o Microsoft 365 cria também um site do SharePoint e liga os dois. Quem entra na equipe ganha acesso ao site, e quem sai perde.

Dentro da equipe há **canais**, que separam os assuntos. O lugar onde os arquivos ficam depende do tipo de canal:

| Canal | Quem acessa | Onde ficam os arquivos |
|---|---|---|
| Padrão | Todos os membros da equipe | Pasta com o nome do canal, na biblioteca do site da equipe |
| Privado | Só os membros escolhidos, que já são da equipe | Site próprio do canal |
| Compartilhado | Os membros do canal, inclusive de fora da equipe | Site próprio do canal |

Veja a equipe Operações, com os canais Geral, Compras e um privado chamado Salários:

```text
Site da equipe Operações
  Documentos
    Geral
    Compras
      cotacao-cadeiras.xlsx

Site do canal privado Salários
  Documentos
    reajuste-2026.xlsx
```

Quem consegue abrir cada arquivo:

| Pessoa | cotacao-cadeiras.xlsx | reajuste-2026.xlsx |
|---|---|---|
| Ana, membro da equipe e do canal Salários | Sim | Sim |
| Carla, membro da equipe | Sim | Não |
| Bruno, proprietário da equipe, fora do canal Salários | Sim | Não |

A linha de Bruno surpreende muita gente. O canal privado tem outro site justamente para que a separação seja real. Nem o proprietário da equipe entra nele, a menos que também seja membro do canal.

## Chat e canal guardam em lugares diferentes

Os arquivos enviados em um **chat**, fora de canais, ficam no **OneDrive de quem enviou**, o espaço pessoal da pessoa, e são compartilhados com quem está na conversa.

| | Enviado em um canal | Enviado em um chat |
|---|---|---|
| Onde fica | No site do SharePoint | No OneDrive de quem enviou |
| De quem é | Do time | Da pessoa |
| Quem entra no time depois | Encontra | Não encontra |
| Se o autor sai da empresa | Continua no lugar | O time pode perder o acesso |

Documento de trabalho do time pertence a um canal. O chat serve para o que é passageiro.

No canal, os arquivos aparecem em uma guia chamada **Compartilhado**. Em telas e tutoriais mais antigos, ela se chama **Arquivos**. Dali é possível ir para o SharePoint, que mostra o que o Teams não mostra bem: colunas, exibições, lixeira e permissões. É o mesmo arquivo, visto por outra porta.

## O acesso é administrado pelo Teams

Em um site ligado ao Teams, as pessoas são incluídas **no Teams**, e o site acompanha. A escolha depende do público:

| Necessidade | Caminho |
|---|---|
| A pessoa faz parte do time | Entrar na equipe |
| Assunto restrito entre pessoas da equipe | Canal privado |
| Trabalho com pessoas de outra equipe | Canal compartilhado |
| Só registrar ou consultar uma lista | Permissão naquela lista |

Nos sites de canais privados e compartilhados, o SharePoint mostra as permissões só para leitura. Nem dá para mudar por lá.

Quem pode criar equipes e canais varia de empresa para empresa, e cada equipe gera um site a mais para alguém cuidar. Confirme com o mentor qual é a regra.

## Uma lista ao lado da conversa

Uma **guia** é uma aba no topo do canal. Com a lista ali, o time acompanha os pedidos no mesmo lugar em que conversa. A guia não copia os dados. É a mesma lista, vista de outro lugar: o que muda em um lado aparece no outro.

Três detalhes confundem:

**A guia não dá permissão.** Se a lista está em outro site, os membros do canal precisam ter acesso a ela. Senão, verão um erro.

**A lista pode chegar diferente.** Segundo a documentação, uma lista trazida de um site do SharePoint aparece na exibição padrão, sem as outras exibições, e o time consegue ver e comentar, mas não editar por ali.

**Listas pessoais não servem.** Só entram listas guardadas em um site do SharePoint, e não as de "Minhas listas".

O caminho com menos surpresas é a lista ficar **no site da própria equipe**. As pessoas certas já têm acesso.

## Um exemplo com "Solicitações"

A equipe Operações recebe pedidos de várias áreas. Uma organização possível:

- a lista "Solicitações" fica no site da equipe;
- o canal **Pedidos**, do tipo padrão, tem a lista como guia, e o time discute os casos ali;
- quem pede é de outras áreas e não está na equipe, então usa um aplicativo do Power Apps e recebe acesso só à lista.

O terceiro ponto é a decisão mais importante. Colocar a empresa inteira na equipe resolveria o acesso à lista e, de brinde, abriria todos os arquivos e conversas dos canais padrão. O menor acesso, no lugar certo, é a mesma ideia da aula de permissões.

## Confusões comuns

- **"O arquivo está no Teams."** Ele está em um site do SharePoint ou no OneDrive de alguém. Descobrir qual explica quase todo problema de acesso.
- **"Posso arrumar as pastas dos canais pelo SharePoint."** O Teams espera encontrar a pasta do canal no lugar. Renomeá-la ou movê-la pode quebrar a ligação. A organização vai por dentro dela.
- **"Um canal privado para cada conversa pequena."** Cada um gera um site e mais permissões para manter.
- **"Coloquei a guia, então todos veem."** Todos veem a guia. Abrir a lista depende da permissão de cada um.
- **"Dou acesso direto no site, dá na mesma."** A pessoa vê os arquivos, mas não as conversas, e ninguém lembra dessa exceção.

## O que levar daqui

- O Teams mostra, e o SharePoint guarda.
- Canais padrão dividem o site da equipe. Privados e compartilhados têm site próprio.
- Arquivo de chat fica no OneDrive de quem enviou.
- As pessoas são administradas pelo Teams.
- Uma guia é uma janela para a lista. Ela não copia dados nem dá permissão.
