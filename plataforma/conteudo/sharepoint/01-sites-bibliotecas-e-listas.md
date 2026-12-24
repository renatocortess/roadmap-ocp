---
titulo: Sites, bibliotecas e listas
resumo: Entender as três peças do SharePoint e decidir onde guardar um arquivo, um registro ou um aviso.
nivel: basico
tipo: aula
duracaoMin: 50
objetivos:
  - Explicar a diferença entre site, biblioteca e lista
  - Escolher entre biblioteca e lista a partir do que precisa ser guardado
  - Diferenciar um site de equipe de um site de comunicação
  - Reconhecer quando uma planilha compartilhada deveria ser uma lista
videos:
  - youtubeId: "567qMsfWbDQ"
    titulo: "Como criar lista e biblioteca no SharePoint online e on-primise"
    canal: "Anderson Moroni Ramos"
    idioma: pt
    duracaoSeg: 395
    descricao: "Mostra na tela uma lista e uma biblioteca, as duas peças comparadas nesta aula. É de 2024. A parte on-premises trata de servidores próprios e pode ser pulada."
  - youtubeId: "yvKXII2SfvA"
    titulo: "Como usar a biblioteca de documentos do sharepoint"
    canal: "Techinbase - Por Leandro Formiga"
    idioma: pt
    duracaoSeg: 644
    descricao: "Mostra uma biblioteca em uso e o trabalho com arquivos nela. É de 2022, e alguns botões mudaram de lugar."
referencias:
  - titulo: O que é uma lista no Microsoft 365?
    url: https://support.microsoft.com/pt-br/sharepoint/lists/data-and-lists/what-is-a-list-in-microsoft-365
    descricao: Definição de lista e os lugares onde ela pode ficar.
    tipo: documentacao
  - titulo: O que é uma biblioteca de documentos?
    url: https://support.microsoft.com/pt-br/sharepoint/documents-and-library/what-is-a-document-library
    descricao: O que uma biblioteca guarda e o que dá para fazer com os arquivos.
    tipo: documentacao
  - titulo: Criar uma lista
    url: https://support.microsoft.com/pt-br/sharepoint/lists/data-and-lists/create-a-list
    descricao: Os pontos de partida possíveis, do zero, de um modelo ou de uma planilha.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "A área de Operações quer registrar pedidos de compra com título, solicitante, data e situação, e saber quantos estão parados. O que usar?"
    opcoes:
      - texto: "Uma biblioteca, com um documento do Word para cada pedido."
        explicacao: "Os dados ficariam presos dentro dos arquivos. Não daria para contar nem filtrar os pedidos por situação."
      - texto: "Uma lista, com uma coluna para cada informação."
        correta: true
        explicacao: "Cada pedido é um registro com campos. A lista permite filtrar, contar e usar os dados no Power Apps e no Power Automate."
      - texto: "Um site de equipe novo para cada pedido."
        explicacao: "O site é o espaço do time ou do projeto. Um pedido é pequeno demais para isso, e a visão geral se perderia."
      - texto: "Uma página do site, atualizada a cada pedido."
        explicacao: "Uma página serve para ler. Ela não guarda campos que se possa filtrar."
  - tipo: quiz
    enunciado: "O Financeiro guarda contratos em PDF e quer encontrá-los por fornecedor e por vencimento, sem depender da pasta em que foram salvos. Qual solução atende?"
    opcoes:
      - texto: "Uma biblioteca com colunas Fornecedor e Vencimento."
        correta: true
        explicacao: "O que importa é abrir o arquivo, e as colunas permitem filtrar. Bibliotecas aceitam informações ao lado de cada arquivo."
      - texto: "Uma biblioteca com uma pasta por fornecedor e, dentro dela, uma por ano."
        explicacao: "Funciona enquanto todos salvam no lugar certo. É a dependência da pasta que o time quer evitar."
      - texto: "Uma lista com o texto de cada contrato em uma coluna."
        explicacao: "O contrato assinado é o arquivo. Copiar o texto para um campo perde o documento."
      - texto: "Um site de comunicação, com um aviso por contrato."
        explicacao: "Esse tipo de site serve para publicar a muitos leitores, e não para localizar documentos."
  - tipo: quiz
    enunciado: "Em qual destas situações a **planilha** continua sendo a melhor escolha?"
    opcoes:
      - texto: "Dez pessoas atualizam a situação dos chamados durante o dia."
        explicacao: "São registros que mudam de situação, com várias pessoas mexendo. Veja a tabela que compara as duas."
      - texto: "Um aplicativo do Power Apps vai ler e gravar os empréstimos de equipamento."
        explicacao: "A leitura por aplicativos é um ponto fraco da planilha."
      - texto: "Uma pessoa quer testar fórmulas e comparar cenários de orçamento."
        correta: true
        explicacao: "Isso é análise de números, com cálculos livres. É o ponto forte da planilha."
      - texto: "A coluna de data precisa recusar qualquer coisa que não seja data."
        explicacao: "Controlar o tipo de cada coluna é uma das vantagens da outra opção."
  - tipo: quiz
    enunciado: "O RH quer publicar comunicados para a empresa inteira. Só três pessoas escrevem, e todas as outras apenas leem. Qual peça combina com isso?"
    opcoes:
      - texto: "Um site de equipe"
        explicacao: "Esse tipo supõe um grupo que trabalha junto, em que quase todos editam."
      - texto: "Uma lista em \"Minhas listas\" de uma das três pessoas"
        explicacao: "O conteúdo ficaria no espaço pessoal de alguém, e não em um lugar da empresa."
      - texto: "Uma biblioteca de documentos no site do time de TI"
        explicacao: "Ela guarda arquivos, e estaria no espaço de outro time, com as permissões dele."
      - texto: "Um site de comunicação"
        correta: true
        explicacao: "Ele foi feito para poucos publicarem e muitos lerem."
  - tipo: quiz
    enunciado: "Bruno criou uma lista para o time e saiu da empresa. Agora os colegas não a encontram no site. Qual é a causa mais provável?"
    opcoes:
      - texto: "Listas são apagadas quando ficam sem uso por alguns dias."
        explicacao: "O SharePoint não apaga uma lista por falta de uso recente. Pense em onde ela foi criada."
      - texto: "Ele a criou em \"Minhas listas\", o espaço pessoal dele."
        correta: true
        explicacao: "Ali a lista pertence à pessoa, e não ao time. O que é do time fica dentro do site do time."
      - texto: "A lista virou uma biblioteca quando ele saiu."
        explicacao: "Uma peça não se transforma na outra. Elas guardam coisas diferentes."
      - texto: "Só quem criou a lista consegue vê-la no site."
        explicacao: "Em um site, quem tem acesso a ele costuma ver as listas. O acesso não depende de quem criou."
---

A planilha de pedidos circula por e-mail, cada área tem uma cópia e ninguém sabe qual é a atual. O SharePoint resolve isso com um lugar único, na web, que várias pessoas usam ao mesmo tempo. Para aproveitar, é preciso saber em qual das três peças dele guardar cada coisa.

## O site é o lugar da equipe

Um **site** do SharePoint é um espaço na web para um time, um projeto ou um assunto. Ele tem endereço próprio, páginas, pessoas com acesso e o conteúdo que elas compartilham.

Existem dois tipos principais:

| Tipo | Para que serve | Exemplo |
|---|---|---|
| Site de equipe | Um grupo que trabalha junto, em que quase todos editam | O time de Dados |
| Site de comunicação | Poucos publicam, muitos leem | Avisos do RH |

Por padrão, o site de equipe está ligado a um **grupo do Microsoft 365**, que é a lista de pessoas que recebe acesso ao site e a outros serviços. Quando alguém cria uma equipe no Teams, um site desses nasce junto. Você vai ver essa ligação na aula 7.

## A biblioteca guarda arquivos

Uma **biblioteca de documentos** guarda arquivos: planilhas, PDFs, imagens, apresentações. Um site novo já vem com uma. Ela oferece o que uma pasta de rede não tem:

- várias pessoas editam o mesmo arquivo ao mesmo tempo;
- versões anteriores ficam guardadas e podem ser consultadas;
- cada arquivo pode ser compartilhado com pessoas específicas;
- colunas guardam informações **sobre** cada arquivo.

A última é pouco usada e vale muito. Compare duas formas de organizar os mesmos contratos:

```text
Por pastas:    Contratos > Financeiro > 2026 > contrato-limpeza.pdf
```

| Nome | Área | Fornecedor | Vencimento |
|---|---|---|---|
| contrato-limpeza.pdf | Financeiro | Serviços Sol | 30/06/2026 |
| contrato-internet.pdf | TI | Rede Norte | 15/03/2026 |

Com pastas, só há um caminho, e quem salva no lugar errado esconde o arquivo. Com colunas, a mesma biblioteca responde "o que é do Financeiro?" e "o que vence em março?".

## A lista guarda registros

Uma **lista** guarda informações organizadas em linhas e colunas. Cada linha é um **item**, e cada coluna tem um tipo: texto, data, pessoa, escolha.

Parece uma planilha, mas há diferenças importantes:

| | Planilha | Lista do SharePoint |
|---|---|---|
| O que cabe em uma célula | Qualquer coisa | Só o tipo definido na coluna |
| Cada linha | Um intervalo de células | Um item com número próprio, histórico e permissões |
| Formulário de entrada | Precisa ser montado | Já vem pronto |
| Uso por aplicativos | Limitado | Fonte comum de Power Apps e Power Automate |
| Cálculos livres | Ponto forte | Limitados |

Se o trabalho é **analisar** números, a planilha é melhor. Se é **registrar e acompanhar** algo que muda de situação, a lista é melhor.

Uma lista pode nascer em branco, de um modelo pronto ou de uma planilha existente. A que nasce em branco traz uma coluna, **Título**, que abre o item. As outras são acrescentadas conforme a necessidade. Já a que nasce de uma planilha traz os dados junto, e os tipos das colunas precisam ser conferidos, porque o SharePoint tenta adivinhar cada um.

Ninguém precisa criar colunas para saber quem registrou um item e quando. O SharePoint guarda isso sozinho, em **Criado por**, **Criado**, **Modificado por** e **Modificado**.

A Microsoft também oferece o aplicativo **Listas** (Microsoft Lists), que mostra as listas de vários sites em um só lugar. São as mesmas listas, vistas por outra porta. Ele tem uma área chamada **Minhas listas**, que é o espaço pessoal de cada um. Uma lista criada ali pertence à pessoa, e não ao time.

## A pergunta que decide

Quase todos os casos se resolvem com uma pergunta: a pessoa quer **abrir um arquivo** ou **consultar campos**?

| Situação | Peça | Motivo |
|---|---|---|
| Contratos assinados em PDF | Biblioteca | O que importa é o documento |
| Equipamentos emprestados, com quem e até quando | Lista | Cada empréstimo é um registro com campos |
| Projeto novo, com pessoas, arquivos e cronograma próprios | Site | Reúne acesso, bibliotecas e listas |
| Modelo de apresentação do time | Biblioteca | É um arquivo que várias pessoas abrem |
| Chamados das áreas, com situação e responsável | Lista | Mudam de situação e precisam ser filtrados |

Se a resposta for "os dois", costuma servir uma lista para os registros. Itens de lista também aceitam anexos.

## As três peças juntas: o processo de solicitações

O time de Operações recebe pedidos das áreas. A organização fica assim:

- **Site** "Operações": o espaço do time, com as pessoas e as permissões.
- **Lista** "Solicitações": um item por pedido, com solicitante, situação e data.
- **Biblioteca** "Documentos": o manual do processo e os modelos de formulário.

O pedido vira registro, e o documento vira arquivo. Essa lista "Solicitações" é o exemplo do módulo inteiro e volta nos módulos de Power Apps e Power Automate.

## Confusões comuns

- **"Cada assunto merece um site."** Sites demais espalham o conteúdo e as permissões. Muitas vezes, uma lista ou biblioteca no site atual resolve.
- **"Um documento por pedido também organiza."** Os arquivos ficam guardados, mas ninguém consegue contar quantos pedidos estão abertos sem ler um por um.
- **"Biblioteca só aceita arquivos do Office."** Ela aceita PDF, imagens e muitos outros tipos.
- **"Importar a planilha já resolve."** Uma planilha bagunçada vira uma lista bagunçada. O ganho vem dos tipos bem escolhidos, assunto da próxima aula.
- **"O jeito certo é copiar as pastas do servidor antigo."** Muitos níveis de pasta escondem os arquivos. Poucas pastas e boas colunas funcionam melhor.

## O que levar daqui

- O site é o espaço, a biblioteca guarda arquivos e a lista guarda registros.
- A pergunta que decide é se a pessoa quer abrir um arquivo ou consultar campos.
- Uma lista controla o tipo de cada coluna. Uma planilha, não.
- Colunas também servem para classificar arquivos em uma biblioteca.
- O que é do time fica no site do time, e não em "Minhas listas".
