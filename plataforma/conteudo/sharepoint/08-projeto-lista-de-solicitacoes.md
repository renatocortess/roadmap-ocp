---
titulo: 'Projeto: a lista "Solicitações"'
resumo: Criar a lista que será a base dos módulos de Power Apps e Power Automate, com áreas, exibições, cores e índices.
nivel: intermediario
tipo: projeto
duracaoMin: 180
objetivos:
  - Modelar duas listas ligadas por uma coluna de pesquisa
  - Criar exibições para quem pede e para quem atende
  - Testar a lista com casos que devem funcionar e casos que devem ser recusados
  - Documentar o modelo e as decisões para quem vai usar a lista depois
videos:
  - youtubeId: "_cdqSGfedqU"
    titulo: "Sharepoint - Como Criar Uma Lista no Sharepoint Passo a Passo"
    canal: "Bruno Rogatto"
    idioma: pt
    duracaoSeg: 1304
    descricao: "Configura um site e cria uma lista do começo ao fim. É de 2024. Use como apoio se travar em alguma tela, mas siga as colunas e os nomes deste projeto."
referencias:
  - titulo: Criar relações de lista com colunas de pesquisa
    url: https://support.microsoft.com/pt-br/sharepoint/lists/data-and-lists/create-list-relationships-by-using-lookup-columns
    descricao: Consulte para ligar "Solicitações" a "Áreas" e restringir a exclusão.
    tipo: documentacao
  - titulo: Usar filtragem para modificar uma exibição
    url: https://support.microsoft.com/pt-br/sharepoint/data-and-lists/use-filtering-to-modify-a-sharepoint-view
    descricao: Traz o uso de [Eu], necessário em "Minhas abertas".
    tipo: documentacao
  - titulo: Adicionar um índice a uma coluna
    url: https://support.microsoft.com/pt-br/sharepoint/data-and-lists/add-an-index-to-a-list-or-library-column
    descricao: Passo a passo dos índices de Status e Data.
    tipo: documentacao
---

A área de Operações recebe pedidos por e-mail, por chat e no corredor. Alguns se perdem, e ninguém sabe dizer quantos estão parados. Você foi chamado para criar um registro único. Na primeira fase, uma lista do SharePoint resolve. Depois ela ganha um aplicativo e um fluxo de aprovação, nos módulos de Power Apps e Power Automate.

Os próximos módulos usam esta lista com **estes nomes de colunas e de situações**. Capriche na conferência, porque um nome diferente vai aparecer como erro mais adiante.

## O que entregar

No SharePoint, em um site de testes indicado pelo mentor:

1. a lista **Áreas**, com três itens;
2. a lista **Solicitações**, com cinco colunas e ao menos dez itens de exemplo;
3. as exibições públicas **Minhas abertas** e **Todas por status**;
4. o Status com cores, usando o JSON da aula 3;
5. índices em Status e em Data.

No repositório `estudos-da-stack`, a pasta `sharepoint/` com:

1. `README.md`, no modelo do projeto de Git;
2. `modelo.md`, com a descrição das duas listas;
3. `status.json`, com a formatação da coluna;
4. capturas das duas exibições, só com dados fictícios.

## Etapa 1: a lista Áreas

Ela vem primeiro, porque a outra depende dela. Crie uma lista em branco chamada `Áreas` e cadastre, na coluna Título: Operações, Financeiro e TI.

Em **Configurações da lista**, abra a coluna Título e exija valores exclusivos. Assim ninguém cadastra "TI" duas vezes. O SharePoint vai pedir para criar um índice. Aceite.

## Etapa 2: a lista Solicitações

Crie a lista em branco `Solicitações` e as colunas abaixo. A coluna Título já existe.

| Coluna | Tipo | Configuração |
|---|---|---|
| Título | Linha única de texto | Obrigatória |
| Solicitante | Pessoa ou grupo | Uma pessoa, sem grupos, obrigatória |
| Status | Escolha | `Aberta`, `Em análise`, `Aprovada`, `Recusada`. Padrão `Aberta`, sem valores manuais |
| Data | Data e hora | Só a data, padrão hoje, sem datas futuras |
| Área | Pesquisa | Lista Áreas, coluna Título, obrigatória, exclusão restrita |

Crie a última com o nome `Area` e depois renomeie para `Área`. O nome interno fica sem acento, o que facilita os filtros do Power Automate.

Escreva os quatro valores do Status exatamente como estão aqui, com acento e maiúscula. Eles serão comparados letra por letra nos outros módulos.

## Etapa 3: itens de exemplo

Cadastre ao menos dez itens que cubram as quatro situações e as três áreas. Nos títulos e nas anotações, use só exemplos inventados, como "Comprar cadeira" e "Liberar acesso ao sistema".

A coluna Solicitante só aceita contas que existem na empresa. Coloque a **sua conta** em pelo menos quatro itens, sendo dois com status `Aberta`. Para os outros, peça autorização ao mentor ou a um colega antes de usar a conta deles em um teste.

## Etapa 4: as duas exibições

**Minhas abertas**, para quem pede:

```text
Colunas:      Título, Área, Data, Status
Filtro:       Solicitante é igual a [Eu]
              E Status é igual a Aberta
Classificar:  Data, decrescente
```

**Todas por status**, para quem atende:

```text
Colunas:      Título, Solicitante, Área, Data, Status
Filtro:       nenhum
Agrupar por:  Status
Classificar:  Data, decrescente
```

As duas são públicas. Em seguida, aplique o JSON à coluna Status e crie os índices em Status e Data.

"Todas por status" não tem filtro, e isso é aceitável enquanto a lista é pequena. No README, diga em quanto tempo ela chegaria a 5.000 itens, supondo 400 pedidos por mês, e que filtro você acrescentaria antes disso.

## Etapa 5: testar

Preencha esta tabela no `README.md`, com o que aconteceu de verdade:

| Teste | Resultado esperado |
|---|---|
| Criar um item só com Título, Solicitante e Área | Salva com Status `Aberta` e a data de hoje |
| Criar um item com a data de amanhã | É recusado, com a sua mensagem |
| Criar um item sem Área | É recusado |
| Excluir a área TI, que está em uso | É recusado |
| Abrir "Minhas abertas" com a conta de outra pessoa | Mostra os pedidos dela, e não os seus |
| Mudar um item seu para `Aprovada` | Ele sai de "Minhas abertas" |

O quinto teste é o que mais revela erros. Se um colega vir os seus pedidos nessa exibição, o filtro foi feito com o seu nome no lugar de `[Eu]`.

## Etapa 6: documentar

O arquivo `modelo.md` descreve as listas para quem não tem acesso a elas. Para cada coluna, registre o nome de exibição, o nome interno, o tipo e a regra. O começo pode ser assim:

```text
# Lista Solicitações

| Exibição    | Nome interno | Tipo    | Regra                        |
|-------------|--------------|---------|------------------------------|
| Título      | Title        | Texto   | Obrigatória                  |
| Status      | Status       | Escolha | Padrão Aberta, quatro opções |
```

No README, em **Decisões**, responda a duas perguntas:

- Por que Área é uma pesquisa, e Status é uma escolha?
- Quem deveria ver o quê nesta lista, e como você configuraria isso?

## Critérios de avaliação

| Critério | Atende quando |
|---|---|
| Nomes | Listas, colunas e situações estão escritas exatamente como neste projeto |
| Modelo | Área lê da lista "Áreas", e excluir uma área em uso é recusado |
| Qualidade dos dados | Padrões, obrigatórias e validação funcionam nos testes |
| Exibições | As duas são públicas, e "Minhas abertas" usa `[Eu]` |
| Formatação | As quatro situações têm cor e ícone |
| Preparo para crescer | Há índices em Status e Data, e o README traz a conta dos 5.000 itens |
| Documentação | `modelo.md` traz os nomes internos corretos |
| Privacidade | Nenhum dado real, nome de colega ou endereço interno nas capturas |

## Como entregar

1. No repositório, atualize o `main` e crie o branch `projeto-sharepoint`.
2. Coloque os arquivos em `sharepoint/` e acrescente uma linha à tabela do README da raiz.
3. Faça commits separados: o modelo, a formatação e a documentação.
4. Confira as capturas mais uma vez antes do `git add`. Depois de enviadas, elas ficam no histórico.
5. Envie com `git push -u origin projeto-sharepoint` e abra o pull request para o mentor.
6. Dê ao mentor acesso de leitura ao site e envie o endereço da lista por um canal da empresa, e não no repositório.

Não apague a lista depois da revisão. Ela é o ponto de partida dos módulos de Power Apps e Power Automate.
