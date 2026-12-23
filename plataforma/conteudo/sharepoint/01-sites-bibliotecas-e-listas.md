---
titulo: Sites, bibliotecas e listas
resumo: Entender as três peças do SharePoint e decidir onde guardar um arquivo, um registro ou um aviso.
nivel: basico
tipo: aula
duracaoMin: 60
objetivos:
  - Explicar a diferença entre site, biblioteca e lista
  - Escolher entre biblioteca e lista a partir do que precisa ser guardado
  - Criar uma lista em branco e registrar itens nela
  - Reconhecer quando uma planilha compartilhada deveria ser uma lista
videos:
  - youtubeId: "567qMsfWbDQ"
    titulo: "Como criar lista e biblioteca no SharePoint online e on-primise"
    canal: "Anderson Moroni Ramos"
    idioma: pt
    duracaoSeg: 395
    descricao: "Cria uma lista e uma biblioteca, as duas peças comparadas nesta aula. É de 2024. A parte on-premises trata de servidores próprios e pode ser pulada."
  - youtubeId: "yvKXII2SfvA"
    titulo: "Como usar a biblioteca de documentos do sharepoint"
    canal: "Techinbase - Por Leandro Formiga"
    idioma: pt
    duracaoSeg: 644
    descricao: "Mostra a criação de uma biblioteca e o trabalho com arquivos nela. É de 2022, e alguns botões mudaram de lugar."
referencias:
  - titulo: O que é uma lista no Microsoft 365?
    url: https://support.microsoft.com/pt-br/sharepoint/lists/data-and-lists/what-is-a-list-in-microsoft-365
    descricao: Definição de lista e os lugares onde ela pode ser criada.
    tipo: documentacao
  - titulo: O que é uma biblioteca de documentos?
    url: https://support.microsoft.com/pt-br/sharepoint/documents-and-library/what-is-a-document-library
    descricao: O que uma biblioteca guarda e o que dá para fazer com os arquivos.
    tipo: documentacao
  - titulo: Criar uma lista
    url: https://support.microsoft.com/pt-br/sharepoint/lists/data-and-lists/create-a-list
    descricao: Passo a passo para criar do zero, de um modelo ou de uma planilha.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "A área de Operações quer registrar pedidos de compra com título, solicitante, data e situação. O que usar?"
    opcoes:
      - texto: "Uma biblioteca, com um documento do Word para cada pedido."
        explicacao: "Os dados ficariam presos dentro dos arquivos. Não daria para filtrar os pedidos por situação."
      - texto: "Uma lista, com uma coluna para cada informação."
        correta: true
        explicacao: "Cada pedido é um registro com campos. A lista permite filtrar, agrupar e usar os dados no Power Apps e no Power Automate."
      - texto: "Um site novo para cada pedido."
        explicacao: "O site é o espaço da equipe ou do projeto. Dentro dele ficam as listas, e uma única lista guarda todos os pedidos."
  - tipo: quiz
    enunciado: "Qual afirmação sobre bibliotecas está certa?"
    opcoes:
      - texto: "Elas guardam arquivos e também aceitam colunas com informações sobre cada arquivo."
        correta: true
        explicacao: "Uma biblioteca pode ter, por exemplo, uma coluna Área ao lado do nome do arquivo. Isso ajuda a filtrar sem depender de pastas."
      - texto: "Elas guardam apenas arquivos do Word, do Excel e do PowerPoint."
        explicacao: "Bibliotecas aceitam outros tipos, como PDF e imagens."
      - texto: "Elas precisam ser criadas à mão em cada site novo."
        explicacao: "Um site novo já vem com uma biblioteca de documentos. Quem não vem criada é a lista."
  - tipo: pratico
    enunciado: |
      Decida onde guardar cada item e justifique em uma frase: **site**, **biblioteca** ou **lista**.

      1. Contratos assinados em PDF.
      2. Controle de equipamentos emprestados, com quem está e até quando.
      3. O espaço de um projeto novo, com pessoas próprias, arquivos e um cronograma.
      4. O modelo de apresentação usado pelo time.
      5. Os chamados abertos pelas áreas, com situação e responsável.

      Está pronto quando cada justificativa falar do **conteúdo**, e não do tamanho ou da preferência.
    solucao: |
      1. **Biblioteca.** O que importa é o arquivo em si. Colunas como fornecedor e vencimento ajudam a encontrá-lo.
      2. **Lista.** Cada empréstimo é um registro com campos: equipamento, pessoa e data.
      3. **Site.** Reúne pessoas, permissões, bibliotecas e listas do mesmo projeto.
      4. **Biblioteca.** É um arquivo que várias pessoas abrem.
      5. **Lista.** São registros que mudam de situação e precisam ser filtrados.

      Uma pergunta resolve quase todos os casos: eu quero **abrir um arquivo** ou **consultar campos**? Se a resposta for "os dois", use uma lista para os registros. Itens de lista também aceitam anexos.
---

A planilha de pedidos circula por e-mail, cada área tem uma cópia e ninguém sabe qual é a atual. O SharePoint resolve isso com um lugar único, na web, que várias pessoas usam ao mesmo tempo. Para aproveitar, você precisa saber em qual das três peças dele guardar cada coisa.

## O site é o lugar da equipe

Um **site** do SharePoint é um espaço na web para um time, um projeto ou um assunto. Ele tem endereço próprio, páginas, pessoas com acesso e o conteúdo que elas compartilham.

Existem dois tipos principais:

| Tipo | Para que serve | Exemplo |
|---|---|---|
| Site de equipe | Um grupo que trabalha junto, em que quase todos editam | O time de Dados |
| Site de comunicação | Poucos publicam, muitos leem | Avisos do RH |

Por padrão, o site de equipe está ligado a um **grupo do Microsoft 365**, que é a lista de pessoas que recebe acesso ao site e a outros serviços. Quando alguém cria uma equipe no Teams, um site desses nasce junto. Você vai ver essa ligação na aula 7.

## A biblioteca guarda arquivos

Uma **biblioteca de documentos** guarda arquivos: planilhas, PDFs, imagens, apresentações. Um site novo já vem com uma. Nela você pode:

- editar o mesmo arquivo com outras pessoas ao mesmo tempo;
- consultar versões anteriores;
- compartilhar com pessoas específicas;
- criar colunas com informações sobre cada arquivo.

A última é pouco usada e vale muito. Uma coluna **Área** permite filtrar os contratos do Financeiro sem depender de alguém ter salvado na pasta certa.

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

Se o trabalho é **analisar** números, a planilha é melhor. Se é **registrar e acompanhar** algo que muda de situação, use uma lista.

A Microsoft também oferece o aplicativo **Listas** (Microsoft Lists), que mostra as suas listas em um só lugar. São as mesmas listas: ao abrir uma no SharePoint, você pode ser levado para lá.

## Criar a primeira lista

Você precisa de um site em que possa criar conteúdo. Peça ao mentor um site de testes, e não treine em um site usado pelo time.

1. Na página inicial do site, selecione **Novo > Lista**.
2. Escolha **Lista em branco**.
3. Dê o nome `Treino de pedidos`, escreva uma descrição curta e selecione **Criar**.
4. Selecione **Adicionar novo item**, preencha o título com `Comprar cadeira` e salve.
5. Repita com `Trocar monitor` e `Renovar licença`.

A lista nasce com uma coluna, **Título**. Ela abre o item quando você clica nela. As outras colunas você cria conforme a necessidade, e é o assunto da próxima aula.

Agora abra um dos itens. À direita aparece o formulário, que o SharePoint montou sozinho. Procure também a opção de mostrar colunas ocultas em **Adicionar coluna > Mostrar ou ocultar colunas**: o SharePoint já registra quem criou, quem modificou e quando. Você não precisa criar colunas para isso.

As telas do SharePoint são atualizadas aos poucos, e o nome de um botão pode variar entre empresas. Se algo estiver diferente, procure a opção equivalente na barra acima da lista.

## Um exemplo com as três peças

O time de Operações recebe pedidos das áreas. A organização fica assim:

- **Site** "Operações": o espaço do time, com as pessoas e as permissões.
- **Lista** "Solicitações": um item por pedido, com solicitante, situação e data.
- **Biblioteca** "Documentos": o manual do processo e os modelos de formulário.

O pedido vira registro, e o documento vira arquivo. Essa lista "Solicitações" vai acompanhar você pelo módulo inteiro e, depois, em Power Apps e Power Automate.

## Erros comuns

- **Criar um site para cada assunto pequeno.** Sites demais espalham o conteúdo e as permissões. Antes, veja se uma lista ou biblioteca no site atual resolve.
- **Usar uma biblioteca como banco de dados.** Um documento por pedido impede filtrar e contar.
- **Importar a planilha sem revisar.** Dá para criar uma lista a partir do Excel, mas os tipos das colunas precisam ser conferidos na hora.
- **Guardar em "Minhas listas" algo que é do time.** Ali a lista fica no seu espaço pessoal. Crie dentro do site.
- **Reproduzir as pastas do servidor antigo.** Muitos níveis de pasta escondem os arquivos. Prefira poucas pastas e colunas para classificar.

## O que levar daqui

- O site é o espaço, a biblioteca guarda arquivos e a lista guarda registros.
- Pergunte se você quer abrir um arquivo ou consultar campos.
- Uma lista controla o tipo de cada coluna. Uma planilha, não.
- Todo site novo já tem uma biblioteca. Listas você cria.
- Treine em um site de testes.
