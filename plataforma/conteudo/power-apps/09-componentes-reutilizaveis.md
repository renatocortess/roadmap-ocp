---
titulo: Componentes reutilizáveis
resumo: Entender como um componente recebe dados, devolve valores e avisa a tela, e quando ele deve morar no app ou em uma biblioteca.
nivel: intermediario
tipo: aula
duracaoMin: 65
objetivos:
  - Diferenciar a definição de um componente das suas instâncias
  - Escolher o tipo de propriedade para cada necessidade
  - Explicar por que um componente não enxerga telas e dados do app
  - Decidir entre componente no app e biblioteca de componentes
videos:
  - youtubeId: "zk5xTO89nRc"
    titulo: "Como criar um componente de cabeçalho no Power Apps | Curso Power Apps - Aula 4"
    canal: "Saulo Oliveira"
    idioma: pt
    duracaoSeg: 571
    descricao: "Mostra um cabeçalho virando componente, o mesmo exemplo desta aula. Repare no que fica dentro dele e no que vem da tela."
  - youtubeId: "LnNhJn9K7e0"
    titulo: "Como criar Menu no Power Apps, utilizando Componentes Customizados"
    canal: "Eduardo Amaral"
    idioma: pt
    duracaoSeg: 739
    descricao: "Mostra um menu feito com componentes personalizados. É de 2020, antes das propriedades de evento; compare com a solução da aula."
  - youtubeId: "leFWNCWU8Mw"
    titulo: "Create a Navbar using a Component Library in Power Apps"
    canal: "The Analyst Nik"
    idioma: en
    duracaoSeg: 1114
    descricao: "Em inglês. Mostra uma barra de navegação dentro de uma biblioteca e o uso dela em um app, parte que os outros dois vídeos não cobrem."
referencias:
  - titulo: Visão geral dos componentes de tela
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/create-component
    descricao: O que é um componente, com propriedades e escopo.
    tipo: documentacao
  - titulo: Propriedades de componentes de tela
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/component-properties
    descricao: Os quatro tipos de propriedade, que são dados, função, ação e evento.
    tipo: documentacao
  - titulo: Biblioteca de componentes
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/component-library
    descricao: Como uma biblioteca é publicada, usada e atualizada.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O cabeçalho é um componente usado em `telaLista` e `telaDetalhe`. Alguém altera a propriedade `Titulo` da instância que está em `telaLista`. O que acontece?"
    opcoes:
      - texto: "O título muda nas duas telas, porque a definição é uma só."
        explicacao: "Isso vale para o que está na definição. A propriedade foi alterada em outro lugar."
      - texto: "O título muda só em `telaLista`, porque cada instância tem o seu valor."
        correta: true
        explicacao: "A definição diz que existe um título. Cada instância informa qual é. Já uma mudança de cor na definição apareceria nas duas."
      - texto: "A instância se solta da definição e vira uma cópia independente."
        explicacao: "Preencher uma propriedade é o uso normal do componente. O vínculo continua."
      - texto: "Nada, até o componente ser publicado em uma biblioteca."
        explicacao: "Um componente funciona dentro do próprio app. A biblioteca só entra quando há vários apps."
  - tipo: quiz
    enunciado: "O cabeçalho tem um botão de voltar. Em uma tela ele deve usar `Back()`, em outra deve perguntar antes de sair. Que tipo de propriedade permite isso?"
    opcoes:
      - texto: "Dados de entrada, com o nome da tela de destino."
        explicacao: "Uma entrada leva um valor ao componente. Ela não executa nada na tela."
      - texto: "Dados de saída, com o texto do botão tocado."
        explicacao: "A saída informa um valor, mas ninguém é avisado de que houve um toque."
      - texto: "Ação, que o componente define e a tela chama."
        explicacao: "É o sentido contrário. A lógica moraria no componente e seria igual em todas as telas."
      - texto: "Evento, que a tela preenche e o componente chama."
        correta: true
        explicacao: "O evento funciona como o `OnSelect` de um botão: o componente avisa que algo aconteceu, e cada tela decide o que fazer."
  - tipo: quiz
    enunciado: "Dentro de um componente, a fórmula `Navigate(telaLista)` é recusada, e `Solicitações` aparece como desconhecida. Qual é a causa mais provável?"
    opcoes:
      - texto: "O componente é isolado e só conhece o que chega pelas propriedades."
        correta: true
        explicacao: "Esse isolamento é o padrão e permite o reuso. Os dados entram por propriedades de entrada, e a navegação fica em um evento."
      - texto: "O componente precisa ser publicado antes de usar telas e dados."
        explicacao: "Publicar não muda o que ele enxerga."
      - texto: "Componentes só funcionam em apps com Dataverse."
        explicacao: "Eles funcionam em apps de tela com qualquer fonte."
      - texto: "Os nomes têm acento, e componentes só aceitam nomes em inglês."
        explicacao: "`telaLista` não tem acento e também não foi encontrada."
  - tipo: quiz
    enunciado: |
      A instância `menuPrincipal` tem os itens "Solicitações", "Nova" e "Relatórios". O evento `AoSelecionar` contém:

      ```powerfx
      Switch(
          menuPrincipal.Selecionado;
          "Solicitações"; Navigate(telaLista);
          "Nova"; Navigate(telaFormulario)
      )
      ```

      O que acontece quando a pessoa toca em "Relatórios"?
    opcoes:
      - texto: "O app abre `telaLista`, que é a primeira opção."
        explicacao: "`Switch` só executa um resultado quando o valor combina com ele."
      - texto: "O app abre `telaFormulario`, que é a última opção."
        explicacao: "A última linha é um par de valor e resultado, e não um caso padrão."
      - texto: "Nada, porque nenhum valor combina e não há resultado padrão."
        correta: true
        explicacao: "O menu avisou, mas a tela não previu essa opção. O componente está certo; falta um par no `Switch`."
      - texto: "O item some do menu, porque não tem uma tela ligada a ele."
        explicacao: "O menu mostra o que recebeu na entrada. Ele não sabe o que a tela faz com a escolha."
  - tipo: quiz
    enunciado: "Uma correção foi publicada na biblioteca de componentes. O que acontece com um app que já usa o componente?"
    opcoes:
      - texto: "Os usuários recebem a correção na próxima abertura do app."
        explicacao: "O app guarda a versão que importou. Ainda faltam passos até chegar aos usuários."
      - texto: "O app para de funcionar até ser atualizado."
        explicacao: "Ele segue funcionando com a versão anterior."
      - texto: "Só recebem a correção os apps que não mudaram nenhuma propriedade."
        explicacao: "Preencher propriedades não impede a atualização."
      - texto: "Nada, até quem edita o app aceitar a versão nova e publicar o app."
        correta: true
        explicacao: "A atualização é uma decisão de quem mantém cada app. Isso evita que uma mudança na biblioteca quebre algo em uso."
  - tipo: quiz
    enunciado: "O app de Solicitações tem um cabeçalho em componente, criado dentro dele. Outros dois apps do time vão precisar do mesmo cabeçalho. Qual é o melhor caminho?"
    opcoes:
      - texto: "Dar ao componente acesso às variáveis e fontes do app."
        explicacao: "Isso prende a peça ao app em que nasceu, o oposto do que se precisa."
      - texto: "Levar o componente para uma biblioteca e usá-lo dos três apps."
        correta: true
        explicacao: "Com mais de um app, a biblioteca mantém uma definição só, com versões. Cada app decide quando atualizar."
      - texto: "Desenhar o cabeçalho de novo em cada app, para manter a independência."
        explicacao: "Seriam três definições para manter. A primeira mudança de cor já deixaria uma para trás."
      - texto: "Juntar os três apps em um só, para reaproveitar o componente."
        explicacao: "Unir processos diferentes por causa de um cabeçalho troca um problema pequeno por um grande."
---

O app tem cinco telas, e o cabeçalho foi copiado e colado em todas. Alguém pede para trocar a cor e incluir o nome do usuário. São cinco edições, e uma sempre fica para trás. Um **componente** é um conjunto de controles com uma definição única. Muda-se a definição, e todas as telas acompanham.

## Definição e instância

A **definição** é onde o componente é desenhado. Cada uso em uma tela é uma **instância**. Pense em um formulário impresso: o modelo é um só, e cada folha preenchida tem os seus dados.

| O que mudou | Onde aparece |
|---|---|
| A cor de fundo, na definição | Em todas as instâncias |
| O texto do título, em uma instância | Só naquela tela |

A instância não mostra os controles internos. Ela expõe só as **propriedades personalizadas**, que são os pontos de contato entre o componente e a tela.

## Quatro tipos de propriedade

A diferença entre elas é quem escreve a fórmula e em que direção a informação anda:

| Tipo | Quem define a fórmula | Para que serve | Exemplo |
|---|---|---|---|
| Dados, entrada | A tela | Levar um valor ao componente | `Titulo` do cabeçalho |
| Dados, saída | O componente | Contar um valor à tela | `Selecionado` do menu |
| Evento | A tela, e o componente chama | Avisar que algo aconteceu | `AoVoltar` |
| Ação | O componente, e a tela chama | Pedir que o componente faça algo | `Limpar()` |

Há também o tipo função, para cálculos com argumentos, menos comum no começo.

Evento e ação são os que mais se confundem. No **evento**, a lógica está na tela, e por isso cada tela pode reagir de um jeito. Na **ação**, a lógica está no componente e é igual para todos.

## Exemplo: um cabeçalho

O componente `cmpCabecalho` tem três propriedades: `Titulo` (entrada, texto), `MostrarVoltar` (entrada, verdadeiro ou falso) e `AoVoltar` (evento). Por dentro, os controles leem essas propriedades:

| Controle interno | Propriedade | Fórmula |
|---|---|---|
| `lblTitulo` | `Text` | `cmpCabecalho.Titulo` |
| `icoVoltar` | `Visible` | `cmpCabecalho.MostrarVoltar` |
| `icoVoltar` | `OnSelect` | `cmpCabecalho.AoVoltar()` |

Repare que ali não há nenhum título escrito e nenhum nome de tela. Quem preenche é cada instância:

| Propriedade | Em `telaLista` | Em `telaDetalhe` |
|---|---|---|
| `Titulo` | `"Solicitações"` | `"Detalhe da solicitação"` |
| `MostrarVoltar` | `false` | `true` |
| `AoVoltar` | vazio | `Back()` |

O resultado: a lista mostra "Solicitações" sem o ícone de voltar. O detalhe mostra o outro título, com o ícone. Quando alguém toca nele, o componente chama `AoVoltar`, e a tela executa `Back()`.

## Exemplo: um menu que devolve a escolha

O menu precisa receber uma lista de opções e contar qual foi tocada. Ele usa uma propriedade de cada direção:

- `Itens` (entrada, tabela): as opções.
- `Selecionado` (saída, texto): a opção tocada.
- `AoSelecionar` (evento): o aviso de que houve um toque.

A tela preenche `Itens` da instância `menuPrincipal`:

```powerfx
Table({Rotulo: "Solicitações"}; {Rotulo: "Nova"})
```

E decide o que fazer em `AoSelecionar`:

```powerfx
Switch(
    menuPrincipal.Selecionado;
    "Solicitações"; Navigate(telaLista);
    "Nova"; Navigate(telaFormulario)
)
```

`Switch` compara um valor com várias opções e executa o resultado da que combinar. Se nenhuma combinar e não houver um resultado padrão no final, nada acontece.

Acompanhe um toque em "Nova": o menu passa a ter `Selecionado` igual a `Nova`, chama `AoSelecionar`, e a tela abre o formulário. O componente não cita nenhuma tela. Quem conhece o app é o app.

## Por que o componente é isolado

Por padrão, um componente não vê variáveis, telas nem fontes de dados do app. `Navigate(telaLista)` dentro dele não funciona, porque `telaLista` não existe ali.

Parece uma limitação, mas é o que permite levar a peça para outro lugar. Um cabeçalho que cita `telaLista` só serve para apps que tenham uma tela com esse nome.

Existe uma opção que dá ao componente acesso ao app inteiro. Ela resolve rápido e cobra depois: a peça fica presa àquele app. Em bibliotecas, a opção nem existe.

## No app ou em uma biblioteca

Um componente criado no app vale só nele. Uma **biblioteca de componentes** guarda peças para vários apps, com versões:

| | No app | Na biblioteca |
|---|---|---|
| Quem usa | Um app | Vários |
| A mudança chega | Em todas as telas, na hora | Quando cada app aceita a versão nova |
| Vale a pena | No começo | Quando um segundo app precisa da mesma peça |

Quando a biblioteca publica uma versão, nada muda para os usuários. Quem edita cada app recebe um aviso, revisa, atualiza e publica o app. São duas publicações: a da biblioteca e a do app.

Essa demora é proposital. Uma mudança na biblioteca não quebra, de surpresa, dez apps em uso.

Se alguém resolve editar o componente importado dentro do app, cria uma cópia local. Ela deixa de receber as atualizações da biblioteca.

## Confusões comuns

**"Mudei o título na definição e não apareceu."** O valor na definição é o padrão. Se a instância tem o próprio valor, ele vence.

**"A tabela que passei não aparece no menu."** Os nomes das colunas precisam ser os que o componente espera. Se ele lê `Rotulo` e a tela envia `Nome`, a galeria fica vazia.

**"Vou pôr tudo em um componente só."** Vinte propriedades indicam duas peças em uma.

**"Saída e evento são a mesma coisa."** A saída diz **qual** foi a escolha. O evento diz **quando** ela aconteceu. O menu precisa dos dois.

## O que levar daqui

- Uma definição, muitas instâncias: a mudança é feita em um lugar só.
- Entrada leva dados ao componente, saída devolve, e evento deixa a tela decidir.
- O isolamento é o que torna a peça reutilizável.
- Biblioteca serve para compartilhar entre apps, e cada app escolhe quando atualizar.
