---
titulo: "Power Fx: a linguagem das fórmulas"
resumo: Escrever fórmulas do Power Fx, distinguir valor de comportamento e usar o separador certo para o idioma do seu navegador.
nivel: basico
tipo: aula
duracaoMin: 95
objetivos:
  - Diferenciar uma propriedade de valor de uma propriedade de comportamento
  - Usar os separadores do português e converter exemplos escritos em inglês
  - Escrever fórmulas que se referem a outros controles, a ThisItem, Self e Parent
  - Prever quando uma fórmula é recalculada
videos:
  - youtubeId: "2YRrZBRfbRU"
    titulo: "[ POWER APPS CURSO COMPLETO ] 3 - O que é a linguagem Microsoft Power Fx?"
    canal: "Pedro Paulo | Automação & Inteligência Artificial"
    idioma: pt
    duracaoSeg: 177
    descricao: "Em três minutos, situa o Power Fx e a semelhança com o Excel. Assista antes de ler, como aquecimento."
  - youtubeId: "dKJTJbTrVOE"
    titulo: "Como Sair do Zero no Power Apps em Apenas Uma Aula"
    canal: "Hashtag Treinamentos"
    idioma: pt
    duracaoSeg: 3086
    descricao: "Constrói um app do zero e mostra as fórmulas sendo escritas nas propriedades dos controles. É de 2022 e alguns menus do estúdio mudaram."
referencias:
  - titulo: Visão geral do Microsoft Power Fx
    url: https://learn.microsoft.com/pt-br/power-platform/power-fx/overview
    descricao: Os princípios da linguagem e a comparação com uma planilha.
    tipo: documentacao
  - titulo: Operadores e identificadores no Power Fx
    url: https://learn.microsoft.com/pt-br/power-platform/power-fx/reference/operators
    descricao: Lista de operadores, inclusive ThisItem, Self, Parent e a interpolação de texto.
    tipo: documentacao
  - titulo: Criar aplicativos de tela com suporte global
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/global-apps
    descricao: Explica por que os separadores mudam com o idioma de quem cria o app.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "A documentação traz `Set( taxa, 0.5 ); Navigate( Resumo, ScreenTransition.Fade )`. Como fica em um navegador em português do Brasil?"
    opcoes:
      - texto: "`Definir(taxa; 0,5);; Navegar(Resumo; TransicaoTela.Esmaecer)`"
        explicacao: "Os separadores estão certos, mas nomes de funções e opções são sempre em inglês, em qualquer idioma."
      - texto: "`Set(taxa; 0.5); Navigate(Resumo; ScreenTransition.Fade)`"
        explicacao: "Os argumentos foram trocados, mas faltou a vírgula decimal e o `;;` entre as duas ações."
      - texto: "`Set(taxa; 0,5);; Navigate(Resumo; ScreenTransition.Fade)`"
        correta: true
        explicacao: "Os argumentos passam a ser separados por `;`, as ações por `;;`, e o decimal vira vírgula."
  - tipo: quiz
    enunciado: "Você quer que o rótulo `lblSaudacao` mostre o nome digitado em `txtNome`. O que fazer?"
    opcoes:
      - texto: "Colocar `$\"Olá, {txtNome.Text}\"` na propriedade `Text` do rótulo."
        correta: true
        explicacao: "O rótulo descreve o próprio valor. Sempre que o texto digitado muda, ele é recalculado sozinho."
      - texto: "Colocar `lblSaudacao.Text = txtNome.Text` no `OnChange` da caixa de texto."
        explicacao: "No Power Fx, `=` compara dois valores e devolve verdadeiro ou falso. Não existe atribuição a uma propriedade de outro controle."
      - texto: "Colocar `Set(lblSaudacao.Text; txtNome.Text)` em um botão."
        explicacao: "`Set` só altera variáveis. As propriedades de um controle são definidas pela fórmula dele."
  - tipo: quiz
    enunciado: "Por que `Notify(\"Oi\")` dá erro na propriedade `Fill` de um botão?"
    opcoes:
      - texto: "Porque `Notify` só funciona na propriedade `OnStart` do app."
        explicacao: "`Notify` funciona em qualquer propriedade de comportamento, como `OnSelect` ou `OnVisible`."
      - texto: "Porque `Fill` calcula um valor, e `Notify` executa uma ação."
        correta: true
        explicacao: "Propriedades de valor podem ser recalculadas a qualquer momento. Por isso, funções que causam efeito só são aceitas nas propriedades de comportamento."
      - texto: "Porque o texto deveria estar entre aspas simples."
        explicacao: "Texto usa aspas duplas. Aspas simples servem para nomes com espaço, como `'Data de abertura'`."
  - tipo: pratico
    enunciado: |
      Crie um app em branco no formato de celular com um campo de texto `txtTitulo`, um rótulo `lblContador` e um botão `btnEnviar`.

      - O rótulo mostra quantos caracteres faltam para 120, como em `Restam 97`.
      - O texto do rótulo fica vermelho quando faltam menos de 10.
      - O botão só fica ativo quando há pelo menos 5 caracteres e no máximo 120.
      - Ao tocar no botão, aparece uma mensagem de sucesso com o título digitado.

      Está pronto quando os quatro comportamentos funcionarem na visualização (tecla F5) sem usar nenhuma variável.
    solucao: |
      Propriedade `Text` de `lblContador`:

      ```powerfx
      $"Restam {120 - Len(txtTitulo.Text)}"
      ```

      Propriedade `Color` de `lblContador`:

      ```powerfx
      If(120 - Len(txtTitulo.Text) < 10; Color.Red; Color.Black)
      ```

      Propriedade `DisplayMode` de `btnEnviar`:

      ```powerfx
      If(
          Len(Trim(txtTitulo.Text)) >= 5 && Len(txtTitulo.Text) <= 120;
          DisplayMode.Edit;
          DisplayMode.Disabled
      )
      ```

      Propriedade `OnSelect` de `btnEnviar`:

      ```powerfx
      Notify($"Título recebido: {txtTitulo.Text}"; NotificationType.Success)
      ```

      Só a última é de comportamento. As outras três descrevem valores e se atualizam sozinhas enquanto você digita. `Trim` remove os espaços das pontas, para que cinco espaços não contem como título.
---

Você copia uma fórmula da documentação, cola no seu app e a barra de fórmulas fica vermelha. A fórmula está certa, só que foi escrita para um navegador em inglês. Entender como o Power Fx lê uma fórmula resolve esse susto e quase todos os outros do começo.

O **Power Fx** é a linguagem de fórmulas do Power Apps. Ela lembra o Excel de propósito: você diz qual é o valor de algo, e o app recalcula quando os dados de origem mudam.

## O separador muda com o idioma

O estúdio usa o idioma do navegador para decidir a pontuação. Em português, a vírgula já é o separador decimal, então as outras marcas mudam:

| Uso | Inglês | Português |
|---|---|---|
| Casa decimal | `1.5` | `1,5` |
| Entre argumentos e campos | `,` | `;` |
| Entre uma ação e a próxima | `;` | `;;` |

**Padrão deste módulo:** os exemplos usam os separadores do português. Se o seu estúdio está em inglês, faça a troca ao contrário. A documentação oficial mostra a forma inglesa, até nas páginas traduzidas.

A conversão só importa quando você cola texto. O app guarda a fórmula em um formato neutro, e cada pessoa que abre vê a pontuação do próprio idioma. Já os nomes de funções, propriedades e opções são sempre em inglês.

Ao converter, siga esta ordem para não se confundir: primeiro `;` vira `;;`, depois `,` vira `;`, e por fim o ponto decimal vira vírgula. Não mexa no que está entre aspas.

## Propriedades de valor e de comportamento

Cada controle tem dezenas de propriedades, e cada uma recebe uma fórmula. Elas são de dois tipos.

**Propriedades de valor** descrevem como algo é: `Text`, `Fill`, `Visible`, `Items`. O app recalcula quando algo citado na fórmula muda, como uma célula do Excel.

**Propriedades de comportamento** dizem o que acontece em um evento: `OnSelect` (ao tocar), `OnVisible` (ao entrar na tela), `OnChange` (ao mudar). Os nomes começam com `On`. Só elas aceitam funções que causam efeito, como navegar, gravar ou mostrar uma mensagem, e só elas aceitam ações encadeadas:

```powerfx
Notify("Solicitação enviada"; NotificationType.Success);;
Back()
```

A diferença muda o jeito de pensar. Em muitas linguagens, você mandaria o botão esconder um painel. No Power Fx, o painel tem uma fórmula que diz quando ele está visível.

## Contexto: de quem a fórmula está falando

A mesma palavra pode apontar para coisas diferentes, conforme o lugar:

- **Nome do controle**: `txtTitulo.Text` lê o texto digitado naquele campo.
- **`Self`**: o próprio controle. Em `Self.Width / 2`, é a metade da própria largura.
- **`Parent`**: quem contém o controle, como a tela ou um contêiner.
- **`ThisItem`**: dentro de uma galeria ou formulário, é o registro da linha atual.
- **`ThisRecord`**: dentro de `Filter`, `LookUp` e similares, é o registro sendo avaliado.

Nomes com espaço ou caracteres especiais vão entre aspas simples: `ThisItem.'Data de abertura'`. Texto comum usa aspas duplas. Para montar texto com valores, use a interpolação: `$"Olá, {User().FullName}"`.

## Exemplo: um formulário que reage sozinho

Crie um app em branco no formato de celular e insira um campo de texto, um rótulo e um botão. Renomeie os três na exibição de árvore, à esquerda, para `txtTitulo`, `lblAviso` e `btnSalvar`.

Selecione `lblAviso`, escolha a propriedade `Text` na lista ao lado da barra de fórmulas e escreva:

```powerfx
If(
    IsBlank(txtTitulo.Text);
    "Informe um título para a solicitação.";
    $"O título tem {Len(txtTitulo.Text)} caracteres."
)
```

No `btnSalvar`, a propriedade `DisplayMode` decide se ele aceita toque:

```powerfx
If(IsBlank(txtTitulo.Text); DisplayMode.Disabled; DisplayMode.Edit)
```

E a propriedade `OnSelect` executa as ações, em ordem:

```powerfx
Notify($"Recebido: {txtTitulo.Text}"; NotificationType.Success);;
Reset(txtTitulo)
```

Aperte F5 e digite. O aviso e o botão mudam a cada tecla, sem que você tenha escrito nada do tipo "quando o texto mudar". O app sabe que as duas fórmulas dependem de `txtTitulo.Text`. Ao tocar no botão, `Reset` devolve o campo ao valor inicial e o aviso volta sozinho ao primeiro texto.

Repare que há **estado** aqui: o texto digitado. A planilha guarda o estado nas células, e o app guarda nos controles, nas fontes de dados e, quando preciso, em variáveis. Prefira ler o controle direto. Variáveis entram na aula 7.

## Erros comuns

**Fórmula colada em inglês.** A mensagem fala em caracteres inesperados ou número errado de argumentos. Olhe primeiro a pontuação.

**Usar `=` para atribuir.** `lblAviso.Text = "Oi"` compara e devolve verdadeiro ou falso. Para mudar o rótulo, edite a fórmula dele.

**Um `;` onde deveria haver `;;`.** Em português, `;` separa argumentos. Entre duas ações, use `;;`. O erro costuma apontar para a segunda ação.

**Manter nomes como `TextInput4_1`.** Funciona, mas ninguém entende a fórmula na semana seguinte. Renomeie logo ao inserir, com um prefixo curto: `txt`, `lbl`, `btn`, `gal`, `drp`.

**Comparar tipos diferentes.** O Power Fx é tipado: um número e um texto não se misturam livremente. Use `Value` para converter texto em número e `Text` para o caminho contrário.

## O que levar daqui

- Em português: `;` entre argumentos, `;;` entre ações, vírgula no decimal.
- Nomes de funções e propriedades são sempre em inglês.
- Propriedade de valor descreve, e se recalcula. Propriedade de comportamento age, e só em resposta a um evento.
- Em vez de mandar um controle mudar, escreva a condição na fórmula dele.
