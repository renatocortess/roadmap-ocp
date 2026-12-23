---
titulo: Componentes reutilizáveis
resumo: Criar cabeçalho, menu e botão padrão como componentes e compartilhá-los entre apps com uma biblioteca.
nivel: intermediario
tipo: aula
duracaoMin: 105
objetivos:
  - Criar um componente com propriedades de entrada, saída e evento
  - Usar o mesmo cabeçalho e o mesmo menu em várias telas
  - Decidir entre componente no app e biblioteca de componentes
  - Publicar uma atualização da biblioteca e aplicá-la em um app
videos:
  - youtubeId: "zk5xTO89nRc"
    titulo: "Como criar um componente de cabeçalho no Power Apps | Curso Power Apps - Aula 4"
    canal: "Saulo Oliveira"
    idioma: pt
    duracaoSeg: 571
    descricao: "Cria um cabeçalho como componente, o mesmo ponto de partida do exemplo desta aula."
  - youtubeId: "LnNhJn9K7e0"
    titulo: "Como criar Menu no Power Apps, utilizando Componentes Customizados"
    canal: "Eduardo Amaral"
    idioma: pt
    duracaoSeg: 739
    descricao: "Monta um menu com componentes personalizados. É de 2020, antes das propriedades de evento; compare com a solução da aula."
  - youtubeId: "leFWNCWU8Mw"
    titulo: "Create a Navbar using a Component Library in Power Apps"
    canal: "The Analyst Nik"
    idioma: en
    duracaoSeg: 1114
    descricao: "Em inglês. Cria a barra de navegação dentro de uma biblioteca e usa em um app, parte que os outros dois vídeos não cobrem."
referencias:
  - titulo: Visão geral dos componentes de tela
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/create-component
    descricao: Criação de um componente passo a passo, com propriedades e escopo.
    tipo: documentacao
  - titulo: Propriedades de componentes de tela
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/component-properties
    descricao: Os quatro tipos de propriedade, que são dados, função, ação e evento.
    tipo: documentacao
  - titulo: Biblioteca de componentes
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/component-library
    descricao: Como criar, publicar, importar e atualizar uma biblioteca.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O componente de cabeçalho tem um botão de voltar. Em uma tela ele deve usar `Back()`, em outra deve perguntar antes de sair. Que tipo de propriedade permite isso?"
    opcoes:
      - texto: "Evento, que o app preenche e o componente chama ao toque."
        correta: true
        explicacao: "A propriedade de evento funciona como o `OnSelect` de um botão: o componente avisa que algo aconteceu, e cada tela decide o que fazer."
      - texto: "Dados de saída, com o texto do botão tocado."
        explicacao: "A saída informa um valor, mas não executa nada na tela que usa o componente."
      - texto: "Ação, que o componente define e o app chama."
        explicacao: "É o sentido contrário. Na ação, a lógica mora dentro do componente e seria igual em todas as telas."
  - tipo: quiz
    enunciado: "Dentro do componente, `Navigate` não encontra `telaLista`, e `Solicitações` aparece como desconhecida. Qual é a causa mais provável?"
    opcoes:
      - texto: "O componente precisa ser publicado antes de usar telas e dados."
        explicacao: "Publicar não muda o que o componente enxerga."
      - texto: "O componente é isolado do app e só recebe o que vem pelas propriedades."
        correta: true
        explicacao: "Esse isolamento é o padrão e permite o reuso. Passe os valores por propriedades de entrada e deixe a navegação em um evento."
      - texto: "Componentes só funcionam em apps com Dataverse."
        explicacao: "Eles funcionam em qualquer app de tela, com qualquer fonte."
  - tipo: quiz
    enunciado: "Você publicou uma correção na biblioteca de componentes. O que acontece com um app que já usa o componente?"
    opcoes:
      - texto: "Os usuários recebem a correção na próxima abertura do app."
        explicacao: "O app guarda a versão que importou. Ninguém recebe a mudança até o app ser atualizado."
      - texto: "O app para de funcionar até ser atualizado."
        explicacao: "Ele segue funcionando com a versão anterior."
      - texto: "Quem edita o app é avisado, atualiza o componente e publica o app de novo."
        correta: true
        explicacao: "A atualização é uma decisão de quem mantém cada app. Isso evita que uma mudança na biblioteca quebre algo em uso."
  - tipo: pratico
    enunciado: |
      Crie o componente `cmpBotao`, o botão padrão do time, com:

      - `Texto` (entrada, texto): o rótulo.
      - `Tipo` (entrada, texto): `"principal"` ou `"perigo"`, que define a cor.
      - `Ocupado` (entrada, booleano): quando verdadeiro, mostra "Aguarde..." e não aceita toque.
      - `AoTocar` (evento): o que a tela faz ao toque.

      Use-o no lugar do botão Salvar e do botão Recusar. Está pronto quando as duas telas usarem o mesmo componente e uma mudança de cor na definição aparecer nas duas.
    solucao: |
      Dentro do componente há um único botão, `btnBase`, com largura `Parent.Width` e altura `Parent.Height`.

      `Text`:

      ```powerfx
      If(cmpBotao.Ocupado; "Aguarde..."; cmpBotao.Texto)
      ```

      `Fill`, em um botão clássico (no botão moderno, use `BasePaletteColor`):

      ```powerfx
      Switch(
          cmpBotao.Tipo;
          "perigo"; ColorValue("#B10E1C");
          ColorValue("#0F6CBD")
      )
      ```

      `DisplayMode`:

      ```powerfx
      If(cmpBotao.Ocupado; DisplayMode.Disabled; DisplayMode.Edit)
      ```

      `OnSelect`:

      ```powerfx
      cmpBotao.AoTocar()
      ```

      Na tela do formulário, a instância recebe `Texto` igual a `"Salvar"`, `Ocupado` igual a `locSalvando`, e a gravação vai em `AoTocar`. O componente não sabe o que é uma solicitação, e é por isso que serve para qualquer app.
---

O app tem cinco telas, e o cabeçalho foi copiado e colado em todas. Alguém pede para trocar a cor e incluir o nome do usuário. São cinco edições, e uma sempre fica para trás. Um **componente** é um conjunto de controles com uma definição única. Você muda a definição, e todas as cópias do app acompanham.

## Definição, instância e propriedades

A **definição** é onde você desenha o componente. Cada uso em uma tela é uma **instância**. A instância não expõe os controles internos, só as **propriedades personalizadas** que você criar:

| Tipo | Quem define a fórmula | Exemplo |
|---|---|---|
| Dados, entrada | A tela | `Titulo` do cabeçalho |
| Dados, saída | O componente | `Selecionado` do menu |
| Evento | A tela, e o componente chama | `AoVoltar` |
| Ação | O componente, e a tela chama | `Limpar()` |

Há também o tipo função, para cálculos com argumentos, menos comum no começo.

Por padrão, o componente é isolado: não vê variáveis, telas nem fontes do app. Parece limitação, mas é o que permite levá-lo para outro app sem quebrar.

## Exemplo: cabeçalho com título e botão de voltar

1. Na exibição de árvore, abra a guia **Componentes** e escolha **Novo componente**. Renomeie para `cmpCabecalho`.
2. Ajuste a altura para `64`. Largura não importa agora, porque cada instância define a sua.
3. Em **Nova propriedade personalizada**, crie `Titulo`: tipo **Dados**, definição **Entrada**, dados do tipo **Texto**.
4. Crie `MostrarVoltar`: Dados, Entrada, **Booleano**.
5. Crie `AoVoltar`: tipo **Evento**.
6. Desenhe: um ícone de voltar `icoVoltar`, um rótulo `lblTitulo` e, à direita, um rótulo `lblUsuario`.

Se o tipo **Evento** não aparece, o app é antigo. Ligue **Propriedades aprimoradas do componente** em **Configurações > Atualizações**.

Agora as fórmulas internas. `Text` de `lblTitulo`:

```powerfx
cmpCabecalho.Titulo
```

`Visible` do ícone:

```powerfx
cmpCabecalho.MostrarVoltar
```

`OnSelect` do ícone, que chama o evento:

```powerfx
cmpCabecalho.AoVoltar()
```

`Text` de `lblUsuario`:

```powerfx
User().FullName
```

Volte para a guia **Telas**, abra `telaDetalhe` e insira o componente pela categoria **Personalizado**. Na instância, defina `Titulo` como `"Detalhe da solicitação"`, `MostrarVoltar` como `true`, `Width` como `Parent.Width`, e `AoVoltar` como:

```powerfx
Back()
```

Repita em `telaLista`, com outro título e `MostrarVoltar` igual a `false`. Depois mude a cor de fundo na definição e veja as duas telas mudarem juntas.

## Menu: receber opções e devolver a escolha

O menu precisa receber uma lista e contar o que foi tocado. Crie `cmpMenu` com estas propriedades:

- `Itens`: Dados, Entrada, **Tabela**. O valor padrão também ensina ao componente quais colunas esperar:

```powerfx
Table({Rotulo: "Exemplo"})
```

- `Selecionado`: Dados, **Saída**, Texto.
- `AoSelecionar`: Evento.

Dentro, insira uma galeria `galMenu` com `Items` igual a `cmpMenu.Itens` e um rótulo com `ThisItem.Rotulo`. No `OnSelect` da galeria, chame `cmpMenu.AoSelecionar()`. Na propriedade `Selecionado` do componente, escreva:

```powerfx
galMenu.Selected.Rotulo
```

Na tela, a instância `menuPrincipal` recebe os itens:

```powerfx
Table({Rotulo: "Solicitações"}; {Rotulo: "Nova"})
```

E decide a navegação em `AoSelecionar`:

```powerfx
Switch(
    menuPrincipal.Selecionado;
    "Solicitações"; Navigate(telaLista);
    "Nova"; Navigate(telaFormulario)
)
```

O componente não cita nenhuma tela. Quem conhece o app é o app.

## Biblioteca: componentes para vários apps

Um componente criado no app só vale nele. Para reutilizar entre apps, crie uma **biblioteca de componentes**: no portal, em **Mais > Descobrir tudo > Bibliotecas de componentes**.

O ciclo tem quatro passos:

1. Crie os componentes na biblioteca. As telas dela servem só para teste.
2. **Salve com notas de versão** e **publique**. Só o que foi publicado chega aos apps.
3. No app, use **Inserir > Obter mais componentes** e importe.
4. Quando houver versão nova, quem edita o app recebe um aviso, revisa as notas, atualiza e publica o app.

Se alguém escolher **Editar componente** no app, é criada uma cópia local, que deixa de receber atualizações. Você pode impedir isso desligando a permissão de personalização no componente.

Comece no app. Leve para a biblioteca quando um segundo app precisar da mesma peça. Pergunte ao mentor se o time já tem uma, antes de criar outra.

## Erros comuns

**Ligar o acesso ao escopo do app para resolver rápido.** A opção **Acessar escopo do aplicativo** deixa o componente ler variáveis e fontes, mas prende a peça àquele app. Em bibliotecas, ela nem existe.

**Tabela de entrada com colunas diferentes.** Se a instância usa `Nome` e o componente espera `Rotulo`, a galeria fica vazia. Mantenha os nomes do valor padrão.

**Componente que faz de tudo.** Vinte propriedades indicam duas peças em uma. Separe.

**Editar a biblioteca e esquecer de publicar o app.** Os usuários só veem a mudança depois das duas publicações, a da biblioteca e a do app.

## O que levar daqui

- Uma definição, muitas instâncias: a mudança é feita em um lugar só.
- Entrada leva dados ao componente, saída devolve, evento deixa a tela decidir.
- O isolamento é o que torna a peça reutilizável.
- Biblioteca serve para compartilhar entre apps, com versão e atualização controlada.
