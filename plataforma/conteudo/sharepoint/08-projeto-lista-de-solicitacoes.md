---
titulo: 'Estudo de caso: a lista "Solicitações"'
resumo: Analisar uma lista pronta, das colunas às permissões, e entender por que cada decisão foi tomada e o que deu errado no caminho.
nivel: intermediario
tipo: projeto
duracaoMin: 75
objetivos:
  - Justificar o tipo de cada coluna a partir do que ela precisa garantir
  - Prever o que cada exibição mostra para cada pessoa
  - Avaliar quem tem acesso à lista e com que limite
  - Diagnosticar falhas que aparecem quando a lista cresce ou alimenta um aplicativo
videos:
  - youtubeId: "_cdqSGfedqU"
    titulo: "Sharepoint - Como Criar Uma Lista no Sharepoint Passo a Passo"
    canal: "Bruno Rogatto"
    idioma: pt
    duracaoSeg: 1304
    descricao: "Opcional: mostra as telas de um site e de uma lista do começo ao fim. É de 2024. Serve para ver na prática os nomes citados no caso, e não é necessário para responder às perguntas."
referencias:
  - titulo: Criar relações de lista com colunas de pesquisa
    url: https://support.microsoft.com/pt-br/sharepoint/lists/data-and-lists/create-list-relationships-by-using-lookup-columns
    descricao: As regras de exclusão restrita e em cascata usadas no caso.
    tipo: documentacao
  - titulo: Usar filtragem para modificar uma exibição
    url: https://support.microsoft.com/pt-br/sharepoint/data-and-lists/use-filtering-to-modify-a-sharepoint-view
    descricao: O uso de [Eu] e a ordem dos filtros em listas grandes.
    tipo: documentacao
  - titulo: Níveis de permissão no SharePoint
    url: https://learn.microsoft.com/pt-br/sharepoint/understanding-permission-levels
    descricao: Mostra que cada nível é um conjunto de permissões separadas, como exibir, adicionar, editar e excluir itens.
    tipo: documentacao
  - titulo: Microsoft Learn - Introdução ao Power Apps e ao SharePoint
    url: https://learn.microsoft.com/pt-br/training/modules/get-started-power-apps-sharepoint/
    descricao: Módulo em português sobre listas como fonte de aplicativos, com um teste no fim. Leia as unidades de conceito e faça o teste. O exercício do meio é opcional e pede um site do SharePoint e acesso ao Power Apps.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Antes da lista, alguém sugeriu guardar um documento do Word por pedido, em uma biblioteca. O que o time teria perdido?"
    opcoes:
      - texto: "O controle de versões de cada pedido."
        explicacao: "Bibliotecas guardam versões dos arquivos. Isso não se perderia."
      - texto: "A possibilidade de várias áreas acessarem o mesmo lugar."
        explicacao: "Uma biblioteca também é um lugar único e compartilhado."
      - texto: "A contagem e o filtro dos pedidos por situação."
        correta: true
        explicacao: "A situação ficaria escrita dentro de cada arquivo. \"Quantos estão parados?\", a pergunta que motivou o projeto, continuaria sem resposta."
      - texto: "A chance de anexar um orçamento ao pedido."
        explicacao: "Uma biblioteca aceita qualquer arquivo. A perda está nos dados, e não nos documentos."
  - tipo: quiz
    enunciado: "Suponha que a coluna Área tivesse sido configurada com **exclusão em cascata**. Com os oito itens do caso, o que restaria em \"Solicitações\" depois de excluir a área TI?"
    opcoes:
      - texto: "8 itens, dois deles com a área em branco"
        explicacao: "A cascata não esvazia o campo dos itens ligados. Reveja o que ela faz com eles."
      - texto: "6 itens"
        correta: true
        explicacao: "\"Trocar monitor\" e \"Renovar licença\" são de TI e seriam apagados junto com a área."
      - texto: "8 itens, porque a exclusão da área seria recusada"
        explicacao: "A recusa é o efeito da regra que o time escolheu. A pergunta trata da outra."
      - texto: "2 itens"
        explicacao: "Esse é o número de itens ligados à área TI. Pense no que acontece com eles e no que sobra."
  - tipo: quiz
    enunciado: "Com a exibição \"Minhas abertas\" já corrigida, Bruno abre a lista do caso. O que ele vê?"
    opcoes:
      - texto: "Trocar monitor, Liberar acesso ao sistema e Contratar treinamento"
        explicacao: "Os três são de Bruno, mas falta aplicar a outra condição do filtro."
      - texto: "Trocar teclado e Comprar cadeira"
        explicacao: "Era o que ele via antes da correção, quando o filtro tinha um nome fixo."
      - texto: "Comprar cadeira, Revisar contrato, Liberar acesso ao sistema e Trocar teclado"
        explicacao: "Os quatro estão abertos, mas falta aplicar a outra condição do filtro."
      - texto: "Só Liberar acesso ao sistema"
        correta: true
        explicacao: "É o único item em que o solicitante é Bruno e o status é `Aberta`. Os outros dois dele estão em análise."
  - tipo: quiz
    enunciado: "O item 7 foi registrado só com Título, Solicitante e Área. Por que ele apareceu com Status `Aberta` e a data do dia?"
    opcoes:
      - texto: "Por causa dos valores padrão dessas duas colunas."
        correta: true
        explicacao: "O padrão preenche o que ninguém informou. Assim o pedido já nasce na primeira situação do processo."
      - texto: "Por causa da validação da coluna Data."
        explicacao: "A validação aceita ou recusa um valor. Ela não preenche nada."
      - texto: "Porque as duas colunas são obrigatórias."
        explicacao: "Uma coluna obrigatória impede salvar sem valor. Ela não escolhe um."
      - texto: "Porque a formatação em JSON atribui o status inicial."
        explicacao: "A formatação só muda a aparência do que já está gravado."
  - tipo: quiz
    enunciado: "Operações pede para trocar a opção `Recusada` por `Negada` na coluna Status. O que o time precisa revisar?"
    opcoes:
      - texto: "Nada, porque o nome interno da coluna continua o mesmo."
        explicacao: "O nome interno identifica a coluna. A mudança pedida é em um dos valores."
      - texto: "A ligação com a lista \"Áreas\", que depende do Status."
        explicacao: "A coluna Área aponta para \"Áreas\" e não usa o Status."
      - texto: "A regra de cor e qualquer filtro ou fórmula que compare com o texto antigo."
        correta: true
        explicacao: "Essas comparações exigem texto idêntico. Com `Negada`, a cor deixaria de aparecer, e os filtros por `Recusada` não encontrariam os novos casos."
      - texto: "A validação da coluna Data, que deixaria de funcionar."
        explicacao: "A validação compara a data com a de hoje. Ela não olha a situação."
  - tipo: quiz
    enunciado: "Um diretor está no grupo Visitantes do site de Operações. Ele consegue abrir a lista \"Solicitações\"?"
    opcoes:
      - texto: "Sim, com leitura, porque a lista herda as permissões do site."
        explicacao: "Essa seria a regra em uma lista comum. Veja o que o time fez com a herança desta."
      - texto: "Não, porque a lista tem permissões próprias, sem o grupo Visitantes."
        correta: true
        explicacao: "Depois da quebra, vale o que está na lista. O grupo dele saiu dela, embora continue no site."
      - texto: "Sim, porque as exibições são públicas."
        explicacao: "\"Pública\" quer dizer disponível para quem já usa a lista. Ela não dá acesso a ninguém."
      - texto: "Não, porque só quem já registrou um pedido na lista consegue enxergar os itens dela."
        explicacao: "O acesso vem dos grupos e dos níveis de permissão, e não de ter criado itens."
  - tipo: quiz
    enunciado: "Por que o grupo Solicitantes recebeu um nível próprio, e não o nível Contribuição?"
    opcoes:
      - texto: "Porque Contribuição não permite adicionar itens."
        explicacao: "Permite. O problema está no que mais ela permite."
      - texto: "Porque Contribuição deixaria as pessoas excluírem a lista inteira."
        explicacao: "Mexer em listas é do nível Editar. Contribuição atua só sobre os itens."
      - texto: "Porque Contribuição só funciona em sites de comunicação."
        explicacao: "Os níveis de permissão existem nos dois tipos de site."
      - texto: "Porque Contribuição deixaria quem pede alterar o Status do próprio pedido."
        correta: true
        explicacao: "Contribuição inclui editar e excluir itens. Alguém poderia aprovar o próprio pedido direto na lista, sem passar pelo aplicativo."
  - tipo: quiz
    enunciado: "Na primeira versão do aplicativo, a tela de pendentes mostrava 2 pedidos, e a lista tinha 41. Não havia mensagem de erro. Qual era a causa?"
    opcoes:
      - texto: "O filtro usava `<>` em texto, que não é delegável, e só examinava os primeiros 500 itens."
        correta: true
        explicacao: "Os 500 primeiros são quase todos antigos e já encerrados. Os pendentes estavam depois deles, fora do que o aplicativo baixou."
      - texto: "A lista tinha passado do limite de exibição de 5.000 itens."
        explicacao: "Ela tinha 2.400, e esse limite aparece como erro. Aqui o resultado veio incompleto e em silêncio."
      - texto: "Faltava um índice em Status."
        explicacao: "O índice já existia, e a falta dele não faria a tela mostrar só uma parte."
      - texto: "A equipe não tinha permissão para ler os outros 39 pedidos."
        explicacao: "As mesmas pessoas viam os 41 na lista. O acesso era igual nos dois lugares."
  - tipo: quiz
    enunciado: "Daqui a pouco mais de um ano, \"Todas por status\" começa a dar erro de limite. Qual mudança resolve e continua resolvendo com o passar do tempo?"
    opcoes:
      - texto: "Trocar o agrupamento por Status pelo agrupamento por Área."
        explicacao: "Agrupar muda a apresentação. A exibição continuaria pedindo a lista inteira."
      - texto: "Criar um índice em Área e filtrar por ela."
        explicacao: "Área é uma coluna de pesquisa, e o índice nesse tipo não evita o limite."
      - texto: "Filtrar por Data maior ou igual a `[Hoje]-90`."
        correta: true
        explicacao: "Data tem índice, e 90 dias trazem cerca de 1.200 itens. Essa quantidade não cresce junto com a lista."
      - texto: "Filtrar por Status igual a `Aprovada`."
        explicacao: "O Status tem índice, mas os aprovados se acumulam. Em algum momento eles passam de 5.000."
  - tipo: quiz
    enunciado: "O protótipo de Ana estava em \"Minhas listas\". Por que o time não o colocou como guia no canal **Pedidos**?"
    opcoes:
      - texto: "Porque guias só aceitam listas com menos de 500 itens."
        explicacao: "Não existe essa condição. Pense em onde o protótipo estava guardado."
      - texto: "Porque uma lista pessoal não pode ser guia e pertence a quem a criou, e não ao time."
        correta: true
        explicacao: "O Teams só aceita listas guardadas em um site do SharePoint. E um processo do time não deve depender do espaço de uma pessoa."
      - texto: "Porque o canal era padrão, e listas exigem um canal privado."
        explicacao: "Uma lista pode ser guia em canal padrão, e foi exatamente isso que o time fez depois."
      - texto: "Porque a guia copiaria os dados e criaria duas versões."
        explicacao: "A guia não copia nada. Ela mostra a própria lista."
---

Este é um caso já resolvido. A área de Operações recebia pedidos por e-mail, por chat e no corredor. Alguns se perdiam, e ninguém sabia dizer quantos estavam parados. O pedido ao time de Dados foi curto: um registro único, que mostre a cada pessoa os próprios pedidos e à equipe o que falta atender. Leia prestando atenção no **motivo** de cada escolha. As perguntas partem dele.

## Onde a lista mora

Ana fez um protótipo em "Minhas listas", para mostrar a ideia. A versão que valeu foi feita no **site da equipe Operações**, por dois motivos: o espaço pessoal pertence a uma pessoa, e só listas de um site podem aparecer no Teams. Hoje ela é uma guia no canal padrão **Pedidos**, onde a equipe discute os casos.

## O modelo: duas listas ligadas

A lista **Áreas** tem três itens: Operações, Financeiro e TI. A coluna Título aceita só valores exclusivos, para ninguém cadastrar "TI" duas vezes.

A lista **Solicitações** tem cinco colunas:

| Coluna | Nome interno | Tipo | Regra |
|---|---|---|---|
| Título | `Title` | Linha única de texto | Obrigatória |
| Solicitante | `Solicitante` | Pessoa | Uma pessoa, obrigatória |
| Status | `Status` | Escolha | `Aberta`, `Em análise`, `Aprovada`, `Recusada`. Padrão `Aberta`, sem valores manuais |
| Data | `Data` | Data, sem hora | Padrão hoje. Validação `=[Data]<=HOJE()` |
| Área | `Area` | Pesquisa em "Áreas" | Obrigatória, exclusão restrita |

A coluna Área nasceu como `Area` e foi renomeada. Por isso o nome interno não tem acento, o que simplifica os filtros dos fluxos.

Estes eram os itens na primeira semana, em 10/03/2026, com alguns pedidos trazidos dos e-mails antigos:

| ID | Título | Solicitante | Área | Data | Status |
|---|---|---|---|---|---|
| 1 | Comprar cadeira | Ana | Operações | 02/03/2026 | Aberta |
| 2 | Trocar monitor | Bruno | TI | 03/03/2026 | Em análise |
| 3 | Renovar licença | Carla | TI | 15/01/2026 | Aprovada |
| 4 | Revisar contrato | Carla | Financeiro | 05/03/2026 | Aberta |
| 5 | Liberar acesso ao sistema | Bruno | Financeiro | 06/03/2026 | Aberta |
| 6 | Comprar headset | Ana | Operações | 20/02/2026 | Recusada |
| 7 | Trocar teclado | Ana | Operações | 09/03/2026 | Aberta |
| 8 | Contratar treinamento | Bruno | Operações | 28/01/2026 | Em análise |

O item 7 foi registrado só com Título, Solicitante e Área. Status e Data vieram preenchidos.

## Duas exibições para dois públicos

**Minhas abertas**, para quem pede:

```text
Filtro:       Status é igual a Aberta
              E Solicitante é igual a [Eu]
Classificar:  Data, decrescente
```

O Status vem primeiro porque tem índice, e é ele que reduz a busca. Quando Ana abre, vê "Trocar teclado" e "Comprar cadeira", nessa ordem.

**Todas por status**, para quem atende:

```text
Filtro:       nenhum
Agrupar por:  Status
Classificar:  Data, decrescente
```

| Grupo | Itens |
|---|---|
| Aberta | 4 |
| Em análise | 2 |
| Aprovada | 1 |
| Recusada | 1 |

A coluna Status recebeu cores com JSON, e o texto continua visível ao lado da cor.

## Quem acessa o quê

A lista precisava aceitar pedidos de pessoas de outras áreas, que não estão na equipe Operações. O time **quebrou a herança da lista**, uma única vez, e ajustou a cópia:

| Grupo | No site | Na lista "Solicitações" |
|---|---|---|
| Proprietários | Controle Total | Controle Total |
| Membros (a equipe Operações) | Editar | Editar |
| Visitantes | Leitura | Removido |
| Solicitantes (pessoas das outras áreas) | Sem acesso | Só exibir e adicionar itens |

O nível do grupo Solicitantes foi feito sob medida. Um nível de permissão é um conjunto de permissões menores, e exibir, adicionar, editar e excluir itens são permissões separadas. O nível pronto **Contribuição** traz as quatro. Com ele, qualquer pessoa poderia abrir a lista e mudar o próprio pedido para `Aprovada`.

Falta uma questão: quem pede consegue ver os pedidos dos outros? Consegue. "Minhas abertas" filtra a tela, e não protege. O time levou isso a Operações, que concluiu que os pedidos não são sigilosos. A decisão ficou escrita na descrição da lista, junto com a alternativa: se um dia houver pedidos confidenciais, eles terão uma lista própria.

## O que deu errado, e como foi percebido

| Sintoma | Causa | Conserto |
|---|---|---|
| Bruno abriu "Minhas abertas" e viu os pedidos da Ana | O filtro tinha sido montado com `Ana`, um nome fixo | Trocar por `[Eu]` |
| Itens `Em análise` sem cor | O JSON comparava com `'Em analise'`, sem acento | Copiar o texto exato da opção |
| Alguém tentou excluir a área TI e foi impedido | Não era defeito: a exclusão restrita estava agindo | Nenhum |
| O aplicativo mostrava 2 pendentes, e a lista tinha 41 | Fórmula não delegável | Reescrever o filtro |

O primeiro erro passou por todos os testes da Ana. Para ela, o resultado com o nome fixo e com `[Eu]` é o mesmo. Só apareceu quando **outra pessoa** abriu a tela.

O último surgiu seis meses depois, com 400 pedidos por mês e 2.400 itens na lista. A tela de pendentes do aplicativo usava este filtro:

```powerfx
// Antes: <> em texto não é delegável no SharePoint
Filter('Solicitações', Status.Value <> "Aprovada" && Status.Value <> "Recusada")

// Depois: a mesma pergunta, só com igualdades
Filter('Solicitações', Status.Value = "Aberta" || Status.Value = "Em análise")
```

Na primeira forma, o Power Apps baixava os 500 primeiros itens, os mais antigos, e filtrava só entre eles. Quase todos já estavam encerrados. Na segunda, o SharePoint filtra a lista inteira, e os 41 aparecem. Ninguém tinha recebido mensagem de erro. Quem percebeu foi uma pessoa que comparou a tela com a lista.

## Preparo para crescer

Status e Data têm índice desde o começo. Com 400 pedidos por mês, a lista chega a 5.000 itens em 12 meses e meio, e "Todas por status", que não tem filtro, vai falhar nesse ponto. O plano já está escrito:

- a exibição ganha o filtro `Data é maior ou igual a [Hoje]-90`, que traz cerca de 1.200 itens;
- os pedidos esquecidos há mais de 90 dias aparecem em outra exibição, com `Status é igual a Aberta`, que traz poucos itens.

A segunda existe por causa da primeira. Um filtro por data esconderia justamente os pedidos parados há mais tempo, que são os que mais interessam.

## As decisões, com a alternativa descartada

| Decisão | Alternativa | Por que foi descartada |
|---|---|---|
| Lista | Um documento por pedido, em uma biblioteca | Não daria para filtrar nem contar |
| Área como pesquisa | Escolha com as três áreas | O cadastro serve a outras listas e muda com a empresa |
| Status como escolha | Pesquisa em uma lista "Situações" | São quatro valores fixos, usados só aqui |
| Exclusão restrita | Exclusão em cascata | Apagar uma área levaria junto os pedidos dela |
| Um grupo com acesso só à lista | Todos na equipe Operações | Abriria arquivos e conversas do time |
| Acesso igual para todos os pedidos | Permissão própria em cada item | Seriam 4.800 exceções por ano, para dados que não são sigilosos |

## Conceitos do módulo que o caso usou

- **Site, lista e biblioteca** guardam coisas diferentes. O pedido é um registro, e por isso virou item de lista.
- **Tipos de coluna** impedem dados ruins antes que eles entrem. Padrão preenche, validação recusa, pesquisa evita cópias.
- **Exibição** organiza a tela, e **permissão** decide o acesso. O time tratou as duas separadamente.
- **Herança** foi quebrada em um lugar só, com grupos e com o motivo registrado.
- **Índice e filtro** evitam o erro dos 5.000 itens. **Delegação** evita o resultado incompleto no aplicativo.
- **Teams** mostra a lista, que continua morando no SharePoint.
