---
titulo: Soluções e ambientes
resumo: Entender por que se separa desenvolvimento de produção, como um app viaja entre ambientes e o que volta atrás quando se restaura uma versão.
nivel: avancado
tipo: aula
duracaoMin: 80
objetivos:
  - Diferenciar salvar, publicar e restaurar uma versão
  - Explicar a função dos ambientes de desenvolvimento, teste e produção
  - Escolher entre solução gerenciada e não gerenciada
  - Reconhecer quando usar variáveis de ambiente e referências de conexão
videos:
  - youtubeId: "HnkhAfCSL34"
    titulo: "Entenda tudo sobre Ambientes e Soluções na Power Platform"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 2914
    descricao: "Explica ambientes e depois soluções, com demonstração no portal. É de 2022: os conceitos continuam, mas os tipos de ambiente e as licenças mudaram."
  - youtubeId: "Q987gTExucc"
    titulo: "Application Lifecycle Management Power Apps - Solutions, Environments, Pipelines Explained - Part 1"
    canal: "Swami Nawale"
    idioma: en
    duracaoSeg: 2130
    descricao: "Em inglês, de janeiro de 2026. Bom complemento para ver os pipelines, que o vídeo em português não mostra."
referencias:
  - titulo: Conceitos de solução
    url: https://learn.microsoft.com/pt-br/power-platform/alm/solution-concepts-alm
    descricao: Soluções gerenciadas e não gerenciadas, ciclo de vida e editor.
    tipo: documentacao
  - titulo: Estratégia de ambientes para ALM
    url: https://learn.microsoft.com/pt-br/power-platform/alm/environment-strategy-alm
    descricao: Por que separar desenvolvimento, teste e produção.
    tipo: documentacao
  - titulo: Usar variáveis de ambiente em soluções
    url: https://learn.microsoft.com/pt-br/power-apps/maker/data-platform/environmentvariables
    descricao: Como site, lista e outros parâmetros mudam por ambiente sem editar o app.
    tipo: documentacao
  - titulo: Restaurar um aplicativo de tela
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/restore-an-app
    descricao: O que acontece ao recuperar uma versão anterior.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Uma mudança grande no app foi salva às 15h e não foi publicada. O que os usuários veem às 16h?"
    opcoes:
      - texto: "A versão nova, porque salvar já atualiza o app de todos."
        explicacao: "Salvar guarda o trabalho de quem edita. Falta a etapa que entrega a versão."
      - texto: "Uma mensagem de que o app está em manutenção."
        explicacao: "O app não fica fora do ar enquanto alguém edita."
      - texto: "A versão nova, mas só para quem instalou o app depois das 15h."
        explicacao: "O momento em que cada pessoa começou a usar não importa. Todos abrem a mesma versão."
      - texto: "A versão publicada antes, sem a mudança."
        correta: true
        explicacao: "Salvar cria uma entrada no histórico. Só a publicação muda o que os usuários abrem."
  - tipo: quiz
    enunciado: |
      O histórico de um app mostra isto:

      | Versão | Nota | Situação |
      |---|---|---|
      | 13 | Restaurada a partir da 11 | |
      | 12 | Novo filtro de status | Ativa |
      | 11 | Cabeçalho em componente | |

      A versão 12 está com defeito. O que os usuários estão abrindo agora?
    opcoes:
      - texto: "A 13, porque restaurar troca a versão em uso."
        explicacao: "Restaurar cria uma versão nova com o conteúdo antigo. Veja qual linha está marcada como ativa."
      - texto: "A 11, porque é dela que vem o conteúdo restaurado."
        explicacao: "A 11 continua guardada no histórico, mas não é ela que está em uso."
      - texto: "A 12, até alguém publicar a 13."
        correta: true
        explicacao: "A restauração já foi feita, mas a versão resultante ainda não foi publicada. Esse é o passo mais esquecido."
      - texto: "Nenhuma, porque uma versão com defeito é desativada sozinha."
        explicacao: "O portal não sabe que há um defeito. Quem decide a troca é quem mantém o app."
  - tipo: quiz
    enunciado: "Qual tipo de solução deve chegar ao ambiente de produção, e por quê?"
    opcoes:
      - texto: "Gerenciada, porque não pode ser editada diretamente ali."
        correta: true
        explicacao: "Ela é o resultado, fechado para edição. A fonte continua sendo a não gerenciada, em desenvolvimento, e toda mudança parte dela."
      - texto: "Não gerenciada, para permitir correções rápidas em produção."
        explicacao: "É justamente o que se quer evitar. Uma correção feita só em produção se perde ou atrapalha a próxima entrega."
      - texto: "Não gerenciada, porque a gerenciada não leva fluxos."
        explicacao: "As duas levam as mesmas peças. A diferença está no que se pode fazer depois de instalada."
      - texto: "Qualquer uma, porque o conteúdo é o mesmo."
        explicacao: "O conteúdo é parecido, mas a edição e a desinstalação funcionam de formas diferentes."
  - tipo: quiz
    enunciado: "O app foi importado em produção e continua gravando na lista de desenvolvimento. O que teria evitado isso?"
    opcoes:
      - texto: "Restaurar uma versão anterior depois da importação."
        explicacao: "A versão anterior também aponta para a lista de desenvolvimento."
      - texto: "Uma variável de ambiente para o site e a lista."
        correta: true
        explicacao: "O app consulta a variável, e o valor dela é informado em cada ambiente. O app não precisa ser editado."
      - texto: "Exportar a solução como não gerenciada."
        explicacao: "O endereço fixo viaja dentro do app nos dois tipos de solução."
      - texto: "Copiar os itens da lista para produção antes de importar."
        explicacao: "Os dados estariam lá, mas o app continuaria apontando para o outro endereço."
  - tipo: quiz
    enunciado: "Uma versão com defeito gravou o Status `Aberto`, em vez de `Aberta`, em 40 itens. O time restaurou a versão anterior e publicou. O que acontece com os 40 itens?"
    opcoes:
      - texto: "Voltam a `Aberta`, porque a versão antiga desfaz as gravações da nova."
        explicacao: "A versão guarda telas e fórmulas. Pense em onde os itens estão guardados."
      - texto: "São excluídos, porque não existiam na versão restaurada."
        explicacao: "Os itens não fazem parte do app. Restaurar não mexe neles."
      - texto: "São corrigidos quando cada usuário abrir o app de novo."
        explicacao: "Abrir o app só lê os dados. Nada na versão antiga procura erros para corrigir."
      - texto: "Continuam com `Aberto`, até alguém corrigir os dados."
        correta: true
        explicacao: "Restaurar traz de volta o app, e não os dados. A correção na lista é um trabalho separado."
  - tipo: quiz
    enunciado: "O time quer trocar a coluna `Área` da lista por uma coluna nova, `Setor`, de outro tipo. O app está em uso. Qual ordem evita quebrá-lo para quem está com ele aberto?"
    opcoes:
      - texto: "Excluir `Área`, criar `Setor` e publicar o app logo em seguida."
        explicacao: "Entre os dois passos, o app em uso procura uma coluna que sumiu. E quem está com ele aberto continua na versão antiga."
      - texto: "Publicar o app já com `Setor` e criar a coluna depois."
        explicacao: "A versão nova procuraria uma coluna que ainda não existe."
      - texto: "Criar `Setor`, copiar os valores, publicar o app e só depois remover `Área`."
        correta: true
        explicacao: "Por um tempo as duas colunas convivem, e as duas versões do app funcionam. A remoção espera todos atualizarem."
      - texto: "Criar `Setor`, publicar o app e remover `Área` no mesmo minuto."
        explicacao: "Quem já estava com o app aberto segue na versão antiga, que ainda lê `Área`. E ninguém copiou os valores."
---

O app de Solicitações está em uso. Alguém abre o editor para uma melhoria, muda uma fórmula, publica e, dez minutos depois, ninguém consegue salvar. O problema não foi a fórmula. Foi testar no mesmo lugar em que as pessoas trabalham.

**ALM** (gestão do ciclo de vida do aplicativo) é o nome das práticas que evitam isso: onde desenvolver, como levar a mudança adiante e como voltar.

## Salvar, publicar e restaurar

Mesmo dentro de um único ambiente já existe uma proteção, porque são três ações diferentes:

- **Salvar** guarda o trabalho e cria uma entrada no histórico. Os usuários não percebem.
- **Publicar** entrega a versão a quem usa o app.
- **Restaurar** cria uma versão **nova**, com o conteúdo de uma antiga. Ela ainda precisa ser publicada.

Acompanhe um dia ruim no histórico:

| Hora | Ação | Versão que os usuários abrem |
|---|---|---|
| 9h | A versão 11 está em uso | 11 |
| 10h | A 12 é salva | 11 |
| 11h | A 12 é publicada, e o botão Salvar para de funcionar | 12 |
| 11h20 | A 11 é restaurada, o que cria a 13 | 12 |
| 11h25 | A 13 é publicada | 13 |

Entre 11h20 e 11h25, muita gente acha que já resolveu. Os usuários continuam na versão quebrada.

Restaurar traz de volta telas e fórmulas. Os dados estão na lista do SharePoint e não voltam. Se a versão 12 gravou valores errados, eles continuam lá.

Cada versão pode ter uma nota. Daqui a um mês, "Corrige filtro de status" ajuda a escolher para onde voltar, e "ajustes" não.

## Ambientes: lugares separados

Um **ambiente** é um espaço com seus próprios apps, fluxos, conexões e, se houver, banco Dataverse. O arranjo recomendado tem três:

| Ambiente | Para quê | Quem edita |
|---|---|---|
| Desenvolvimento | Construir e errar à vontade | Quem desenvolve |
| Teste | Validar com dados parecidos com os reais | Ninguém diretamente |
| Produção | Uso real | Ninguém diretamente |

O mínimo para separar trabalho de uso são dois. Quase toda organização tem ainda o ambiente **padrão**, aberto a todos. Ele serve para experimentos, e não para um app de que o time depende. Quais ambientes existem em cada empresa é uma informação do administrador.

## Soluções: a caixa que viaja

Uma **solução** é um pacote com app, fluxos, tabelas, variáveis e outras peças. É ela que passa de um ambiente a outro. Existem dois tipos:

| | Não gerenciada | Gerenciada |
|---|---|---|
| Pode ser editada? | Sim | Não diretamente |
| Onde fica | Desenvolvimento | Teste e produção |
| Papel | É a fonte | É o resultado |

A comparação com um documento ajuda. A não gerenciada é o arquivo editável, e a gerenciada é a versão final distribuída. Se alguém corrige à mão a versão final, a próxima distribuição não terá a correção.

Soluções precisam de um ambiente com Dataverse, mesmo que o app só use SharePoint. Isso, por si só, não torna o app premium, porque ele não lê dados de lá.

## Valores que mudam em cada ambiente

A lista de desenvolvimento não é a de produção. Se o endereço estiver fixo no app, ele vai junto na viagem, e o app de produção grava no lugar errado. Duas peças resolvem:

- **Variável de ambiente**: guarda um valor, como o site e a lista do SharePoint. Cada ambiente tem o seu.
- **Referência de conexão**: indica qual conector o fluxo usa. A conta é escolhida em cada ambiente.

O app cita a variável, e nunca o endereço:

| Variável | Em desenvolvimento | Em produção |
|---|---|---|
| Lista de solicitações | Solicitações do site de teste | Solicitações do site do time |

Quando a solução é importada, o portal pede os valores daquele ambiente. O app é o mesmo nos dois.

## O caminho completo de uma entrega

Juntando as peças, uma mudança no app de Solicitações percorre este caminho:

1. A mudança é feita e testada em desenvolvimento, dentro da solução não gerenciada.
2. A solução recebe um número de versão novo e é exportada como gerenciada.
3. O pacote é importado em produção, e os valores das variáveis são informados.
4. Outra pessoa cria uma solicitação de teste e confere **em qual lista** ela apareceu.
5. O pacote da versão anterior fica guardado, para o caso de voltar.

Os itens da lista do SharePoint não viajam. A solução leva o app e os fluxos, e a lista de produção precisa existir antes. O app encontra as colunas pelo **nome interno**, que o SharePoint gera na criação da coluna. Duas listas com nomes iguais na tela podem ter nomes internos diferentes, e aí o app não encontra o campo.

Quando as entregas ficam frequentes, os **pipelines** do Power Platform automatizam a exportação e a importação.

## Mudar sem quebrar quem está usando

Quem está com o app aberto continua na versão antiga até recarregar. Por isso, durante um tempo, duas versões convivem sobre os mesmos dados.

Mudanças que **somam** são seguras: uma coluna nova, uma tela nova. Mudanças que **tiram ou trocam** algo quebram a versão antiga. A saída é dividir em etapas. Para trocar uma coluna, primeiro se cria a nova e se copiam os valores. Depois se publica o app que usa a nova. A antiga só sai quando ninguém mais depende dela.

## Confusões comuns

**"Restaurei, está resolvido."** Falta publicar.

**"É só uma correção pequena, faço direto em produção."** Ela cria uma diferença que só existe ali e pode esconder a próxima entrega.

**"O app chegou, mas o botão Exportar falha."** O fluxo que ele chama ficou para trás. App e fluxos precisam estar na mesma solução.

**"Vou excluir a solução gerenciada e instalar de novo, limpa."** Com ela vão as tabelas do Dataverse que ela criou, com os dados.

## O que levar daqui

- Salvar guarda, publicar entrega, restaurar cria uma versão nova que ainda precisa ser publicada.
- Restaurar o app não corrige os dados.
- Não gerenciada é a fonte, gerenciada é o que se instala.
- Site, lista e conta mudam por ambiente: use variáveis e referências de conexão.
- Some primeiro, remova por último.
