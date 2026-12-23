---
titulo: Soluções e ambientes
resumo: Separar desenvolvimento de produção, levar o app de um ambiente a outro com soluções e voltar atrás quando algo dá errado.
nivel: avancado
tipo: aula
duracaoMin: 120
objetivos:
  - Explicar a função dos ambientes de desenvolvimento, teste e produção
  - Diferenciar solução gerenciada de não gerenciada
  - Usar variáveis de ambiente e referências de conexão no lugar de valores fixos
  - Salvar, publicar e restaurar uma versão do app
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
    descricao: "Em inglês, de janeiro de 2026. Bom complemento para ver o portal atual e os pipelines, que o vídeo em português não mostra."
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
    descricao: Como trocar site, lista e outros parâmetros por ambiente sem editar o app.
    tipo: documentacao
  - titulo: Restaurar um aplicativo de tela
    url: https://learn.microsoft.com/pt-br/power-apps/maker/canvas-apps/restore-an-app
    descricao: Passos para recuperar uma versão anterior e publicá-la.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Você salvou uma mudança grande no app às 15h e não publicou. O que os usuários veem às 16h?"
    opcoes:
      - texto: "A versão publicada antes, sem a mudança."
        correta: true
        explicacao: "Salvar cria uma versão para quem edita. Só a publicação muda o que os usuários abrem."
      - texto: "A versão nova, porque o salvamento é automático."
        explicacao: "O salvamento automático guarda o seu trabalho, mas não publica."
      - texto: "Uma mensagem de que o app está em manutenção."
        explicacao: "A versão publicada continua funcionando enquanto você edita."
  - tipo: quiz
    enunciado: "Qual tipo de solução deve ser importado no ambiente de produção?"
    opcoes:
      - texto: "Não gerenciada, para permitir correções rápidas direto em produção."
        explicacao: "É justamente o que se quer evitar. Uma correção feita só em produção se perde na próxima entrega."
      - texto: "Gerenciada, exportada a partir do ambiente de desenvolvimento."
        correta: true
        explicacao: "A gerenciada não pode ser editada diretamente e pode ser desinstalada por inteiro. A fonte continua sendo a não gerenciada, em desenvolvimento."
      - texto: "Qualquer uma, porque o conteúdo é o mesmo."
        explicacao: "O conteúdo é parecido, mas o comportamento é diferente: edição, desinstalação e atualização mudam."
  - tipo: quiz
    enunciado: "O app foi para produção e continua gravando na lista de desenvolvimento. O que teria evitado isso?"
    opcoes:
      - texto: "Restaurar uma versão anterior depois da importação."
        explicacao: "A versão anterior também aponta para a lista de desenvolvimento."
      - texto: "Exportar a solução duas vezes."
        explicacao: "Exportar de novo leva o mesmo endereço fixo."
      - texto: "Variáveis de ambiente para o site e a lista."
        correta: true
        explicacao: "O app consulta a variável, e o valor dela é informado em cada ambiente na importação."
  - tipo: pratico
    enunciado: |
      Pratique salvar, publicar e restaurar com o seu app de estudo:

      1. Publique a versão atual com uma nota.
      2. Mude a cor do cabeçalho para algo evidente, salve com nota e publique.
      3. Abra o app em outra aba e confirme a cor nova.
      4. Restaure a versão anterior e faça com que os usuários voltem a vê-la.

      Está pronto quando a aba **Versões** mostrar a restaurada como **Ativa** e o app aberto tiver a cor antiga.
    solucao: |
      No portal, abra **Aplicativos**, selecione o app, vá em **Detalhes > Versões**, marque a versão anterior e escolha **Restaurar**.

      Repare no resultado: a restauração não apaga nada. Ela cria uma versão **nova**, com o conteúdo antigo. E essa versão ainda não está valendo. Falta selecionar **Publicar esta versão**.

      Se a aba do app continuar com a cor nova, recarregue a página. Quem está com o app aberto só recebe a troca ao recarregar.
  - tipo: pratico
    enunciado: |
      Escreva o roteiro de publicação do app de Solicitações para um colega seguir sem perguntar nada. Inclua: antes de publicar, a publicação, a conferência e o plano de volta. Use os ambientes que o mentor confirmar que existem na empresa.

      Está pronto quando cada passo disser quem faz e como saber que deu certo.
    solucao: |
      Um roteiro possível, com desenvolvimento e produção:

      | Passo | Quem | Como saber que deu certo |
      |---|---|---|
      | Verificador de aplicativo sem erros | Quem desenvolveu | Lista de erros vazia |
      | Salvar com nota e publicar em desenvolvimento | Quem desenvolveu | Versão ativa com a nota |
      | Aumentar a versão da solução e exportar como gerenciada | Quem desenvolveu | Arquivo com a versão nova no nome |
      | Importar em produção, preenchendo variáveis e conexões | Quem administra | Importação concluída sem erro |
      | Criar uma solicitação de teste | Outra pessoa | Item na lista de produção, e não na de desenvolvimento |
      | Avisar os usuários | Quem desenvolveu | Mensagem enviada |

      **Plano de volta:** guardar o arquivo da versão anterior e saber quem tem permissão para importá-lo. Decida antes qual problema justifica voltar, para não discutir isso durante o incidente.
---

O app de Solicitações está em uso. Você abre o estúdio para uma melhoria, muda uma fórmula, publica e, dez minutos depois, ninguém consegue salvar. O problema não foi a fórmula. Foi testar no mesmo lugar em que as pessoas trabalham.

**ALM** (gestão do ciclo de vida do aplicativo) é o nome dado às práticas que evitam isso: onde desenvolver, como levar a mudança adiante e como voltar.

## Salvar não é publicar

Dentro de um único ambiente, você já tem uma proteção:

- **Salvar** guarda o trabalho e cria uma entrada no histórico. Os usuários não percebem.
- **Publicar** entrega a versão a quem usa o app.

Use **Salvar com notas de versão** e escreva o que mudou. Daqui a um mês, "Corrige filtro de status" ajuda, e "ajustes" não.

Se uma versão publicada deu problema, abra **Detalhes > Versões** no portal, selecione a anterior e escolha **Restaurar**. Isso cria uma versão nova com o conteúdo antigo. Depois, **publique** essa versão, senão os usuários continuam na quebrada.

Restaurar traz de volta o app, e não os dados. Se a versão com defeito gravou valores errados na lista, eles continuam lá.

## Ambientes: lugares separados

Um **ambiente** é um espaço com seus próprios apps, fluxos, conexões e, se houver, banco Dataverse. O arranjo recomendado tem três:

| Ambiente | Para quê | Quem edita |
|---|---|---|
| Desenvolvimento | Construir e errar à vontade | Quem desenvolve |
| Teste | Validar com dados parecidos com os reais | Ninguém diretamente |
| Produção | Uso real | Ninguém diretamente |

O mínimo para separar trabalho de uso são dois. O mentor ou o administrador informa quais existem na empresa e em qual você pode criar. Não planeje estudar com o plano de desenvolvedor gratuito: a Microsoft encerrou a criação de ambientes por ele em novembro de 2026.

Um ambiente que quase toda empresa tem é o **padrão**, aberto a todos. Ele serve para experimentos, e não para um app de que o time depende.

## Soluções: a caixa que viaja

Uma **solução** é um pacote com app, fluxos, tabelas, variáveis e outras peças. É ela que passa de um ambiente a outro. Existem dois tipos:

- **Não gerenciada**: editável. É a fonte, e fica no desenvolvimento.
- **Gerenciada**: fechada para edição direta. É o resultado, e vai para teste e produção.

Você trabalha na não gerenciada e a exporta como gerenciada. As duas não convivem no mesmo ambiente, então testar a gerenciada exige outro.

Soluções precisam de um ambiente com Dataverse, mesmo que o app só use SharePoint. Isso, por si só, não torna o app premium, porque ele não lê dados de lá.

## Valores que mudam por ambiente

A lista de desenvolvimento não é a de produção. Se o endereço estiver fixo no app, ele vai junto na viagem. Duas peças resolvem:

- **Variável de ambiente**: guarda um valor, como o site e a lista do SharePoint. Cada ambiente tem o seu.
- **Referência de conexão**: indica qual conector o fluxo usa. A conta é escolhida em cada ambiente.

Na importação, o portal pergunta os valores. O app não é editado.

## Exemplo: do desenvolvimento à produção

1. No ambiente de desenvolvimento, abra **Soluções > Nova solução**. Chame de `Solicitações` e crie um **editor** (publisher) com o nome do time. O editor identifica quem é dono das peças e é difícil de trocar depois.
2. Dentro da solução, use **Novo > Aplicativo > Aplicativo de tela**. Prefira criar o app já na solução, porque incluir um app criado fora tem restrições.
3. Crie as variáveis de ambiente para o site e a lista. Ao conectar o SharePoint no app, escolha a variável na guia **Avançado**, em vez do endereço.
4. Construa, teste, salve com nota e publique.
5. Aumente o número da versão, exporte como **Gerenciada** e guarde o arquivo.
6. Em produção, importe o arquivo e informe o site e a lista de produção.
7. Compartilhe o app e confira a permissão das pessoas na lista.
8. Peça a outra pessoa que crie uma solicitação e veja em qual lista ela apareceu.

Os itens da lista do SharePoint não viajam na solução. A lista de produção precisa existir antes, com os mesmos **nomes internos** de coluna, que o SharePoint gera na criação. Recriar a lista à mão, com nomes iguais na tela, pode não bastar. O caminho seguro é duplicar o site de desenvolvimento.

Quando as entregas ficam frequentes, os **pipelines** do Power Platform fazem os passos 5 e 6 com poucos cliques. Quem configura é o administrador. Os ambientes de destino precisam ser gerenciados, o que exige licença premium de quem usa os apps deles, até os que só têm conectores padrão.

## Publicar sem quebrar o que está em uso

Mudanças que somam são seguras: uma coluna nova, uma tela nova. Mudanças que tiram ou renomeiam quebram a versão antiga, que continua aberta no celular de alguém. Para renomear uma coluna:

1. Crie a coluna nova e copie os valores.
2. Publique o app usando a nova.
3. Espere todos atualizarem.
4. Só então remova a antiga.

Quem está com o app aberto recebe um aviso de versão nova no navegador, mas segue na antiga até recarregar.

## Erros comuns

**Corrigir direto em produção.** A correção cria uma camada própria naquele ambiente e pode esconder a próxima entrega. Corrija no desenvolvimento e envie de novo.

**Restaurar e não publicar.** O histórico mostra a versão restaurada, mas os usuários seguem na anterior.

**Esquecer os fluxos.** O app chega, e o botão Exportar falha. Coloque os fluxos na mesma solução.

**Excluir uma solução gerenciada para "reinstalar limpa".** Com ela vão as tabelas do Dataverse que ela criou, com os dados.

## O que levar daqui

- Salvar guarda, publicar entrega, restaurar cria uma versão nova que ainda precisa ser publicada.
- Desenvolva em um ambiente e use em outro.
- Não gerenciada é a fonte, gerenciada é o que se instala.
- Site, lista e conta mudam por ambiente: use variáveis e referências de conexão.
- Planeje a volta antes de publicar.
