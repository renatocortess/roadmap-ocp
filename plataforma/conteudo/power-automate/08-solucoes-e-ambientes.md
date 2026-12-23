---
titulo: Soluções e ambientes
resumo: Levar um fluxo do desenvolvimento à produção com soluções, variáveis de ambiente e referências de conexão.
nivel: avancado
tipo: aula
duracaoMin: 115
objetivos:
  - Explicar para que servem os ambientes de desenvolvimento, teste e produção
  - Criar um fluxo dentro de uma solução
  - Substituir endereços fixos por variáveis de ambiente
  - Descrever o caminho de uma alteração até a produção
videos:
  - youtubeId: "L-YnM8Pp9EI"
    titulo: "TODO DEV POWER APPS PRECISA SABER DISSO: VARIÁVEIS DE AMBIENTE E SOLUÇÕES"
    canal: "Disruptivos na Prática"
    idioma: pt
    duracaoSeg: 1751
    descricao: "Mostra variáveis de ambiente e soluções em uso, gravado em 2026. O foco é o Power Apps, mas a solução e as variáveis são as mesmas que o fluxo usa."
referencias:
  - titulo: Fluxos em soluções
    url: https://learn.microsoft.com/pt-br/power-automate/overview-solution-flows
    descricao: O que muda em um fluxo dentro de uma solução e como criar uma.
    tipo: documentacao
  - titulo: Variáveis de ambiente
    url: https://learn.microsoft.com/pt-br/power-apps/maker/data-platform/environmentvariables
    descricao: Tipos, valor atual e valor padrão, SharePoint e perguntas frequentes.
    tipo: documentacao
  - titulo: Referências de conexão
    url: https://learn.microsoft.com/pt-br/power-apps/maker/data-platform/create-connection-reference
    descricao: Como a solução troca de conexão ao mudar de ambiente.
    tipo: documentacao
  - titulo: Conceitos de solução
    url: https://learn.microsoft.com/pt-br/power-platform/alm/solution-concepts-alm
    descricao: Diferença entre solução gerenciada e não gerenciada, e o ciclo de vida.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "O fluxo de produção tem um erro de texto em um e-mail. A correção leva um minuto. O que fazer?"
    opcoes:
      - texto: "Corrigir direto na produção e repetir a mudança depois no desenvolvimento."
        explicacao: "O \"depois\" costuma ser esquecido, e a próxima importação traz o erro de volta ou entra em conflito com a mudança feita à mão."
      - texto: "Corrigir no desenvolvimento, testar e importar a nova versão."
        correta: true
        explicacao: "O desenvolvimento continua sendo a fonte da verdade, e a produção recebe exatamente o que foi testado."
      - texto: "Excluir o fluxo da produção e recriá-lo com o texto certo."
        explicacao: "Excluir cancela as execuções em andamento, inclusive aprovações pendentes, e apaga a ligação com a solução."
  - tipo: quiz
    enunciado: "Após importar na produção, o fluxo passou a criar itens na lista de **teste**. Qual é a causa provável?"
    opcoes:
      - texto: "O valor atual da variável de ambiente foi junto na exportação."
        correta: true
        explicacao: "A solução levou o endereço de teste. Remova o valor da solução antes de exportar, para que a importação peça o valor de cada ambiente."
      - texto: "A referência de conexão está usando outra conta."
        explicacao: "A conta define com qual acesso o fluxo age. O endereço do site e a lista não fazem parte da conexão do SharePoint."
      - texto: "A solução foi importada como gerenciada."
        explicacao: "Isso define se os componentes podem ser editados no destino. Não muda para onde o fluxo aponta."
  - tipo: quiz
    enunciado: "O que uma **referência de conexão** guarda?"
    opcoes:
      - texto: "A senha da conta de serviço, criptografada dentro do arquivo da solução."
        explicacao: "Nenhuma credencial viaja com a solução. Cada ambiente tem as próprias conexões."
      - texto: "O endereço do site e o nome da lista."
        explicacao: "Isso é papel das variáveis de ambiente."
      - texto: "Um apontamento para uma conexão, trocado em cada ambiente."
        correta: true
        explicacao: "O fluxo cita a referência, e a referência aponta para a conexão daquele ambiente. Na importação, você escolhe qual usar."
  - tipo: pratico
    enunciado: |
      Crie uma solução `Estudo Solicitações` com:

      - uma variável de ambiente para o site e outra para a lista "Solicitações";
      - um fluxo com o gatilho **Quando um item é criado** usando as duas variáveis;
      - uma ação **Compor** com o título do item.

      Está pronto quando o fluxo disparar com um item novo e nenhum endereço estiver escrito diretamente nele. Se você não tiver acesso a um ambiente com soluções, peça ao mentor.
    solucao: |
      1. Em **Soluções**, crie a solução com um fornecedor próprio.
      2. **Novo > Mais > Variável de ambiente**. Tipo **Fonte de dados**, conector SharePoint, parâmetro de site. Repita para a lista, que depende do site.
      3. **Novo > Automação > Fluxo da nuvem > Automatizado**. No gatilho, em **Endereço do Site**, vá ao fim da lista e escolha inserir um valor personalizado. Depois selecione a variável no conteúdo dinâmico. Repita em **Nome da Lista**.
      4. Salve, publique e crie um item.

      Para conferir, abra a **Exibição de Código** do gatilho: os dois campos devem citar parâmetros, e não um endereço `https`. Se a variável não aparecer no conteúdo dinâmico, feche e reabra o designer.
---

Você melhora o fluxo de aprovação na quinta à tarde, direto no que está em uso. Um caso do Switch fica pela metade, alguém cria uma solicitação nesse minuto e ela se perde. Editar em produção é mexer no motor com o carro andando. A saída é ter onde errar.

## Três ambientes, três finalidades

Um **ambiente** é um espaço separado, com os próprios fluxos, apps, conexões e dados.

| Ambiente | Para quê | Quem mexe |
|---|---|---|
| Desenvolvimento | Criar e alterar | Quem desenvolve |
| Teste | Conferir com dados fictícios | Quem valida |
| Produção | Uso real | Ninguém edita, só recebe versões |

O **ambiente padrão** existe em toda empresa, e todos os usuários licenciados podem criar nele. A Microsoft o indica para experimentação e diz que não deve ser usado para cargas de produção.

Nem toda empresa tem os três prontos. Pergunte ao mentor quais existem e onde você pode criar. Vale um cuidado com tutoriais antigos: os ambientes de desenvolvedor gratuitos não gerenciados foram descontinuados e, desde novembro de 2026, não podem mais ser criados. Os ambientes gerenciados exigem licença premium.

## A solução é a caixa de transporte

Uma **solução** é um pacote que reúne fluxos, apps e configurações, para movê-los juntos. Ela exige um ambiente com Dataverse.

- **Não gerenciada**: pode ser editada. É a que fica no desenvolvimento.
- **Gerenciada**: não se edita diretamente. É a que vai para teste e produção.

Um fluxo dentro de uma solução ganha também **rascunho** e **publicação**. Você salva o rascunho quantas vezes quiser, e a versão publicada continua rodando. O histórico de versões permite restaurar uma anterior. Só a versão publicada é exportada.

## O que muda de um ambiente para outro

O fluxo é o mesmo, mas o site do SharePoint e a conta mudam. Dois componentes cuidam disso.

A **variável de ambiente** guarda um valor que varia, como o endereço do site ou o e-mail de quem recebe alertas. Ela tem um **valor padrão** e um **valor atual**, que vence quando existe.

A **referência de conexão** aponta para uma conexão. O fluxo usa a referência, e em cada ambiente ela aponta para uma conta diferente.

Para o SharePoint você precisa das duas coisas. A conexão diz com qual conta entrar, e as variáveis dizem em qual site e em qual lista.

## Exemplo completo: do desenvolvimento ao teste

**No desenvolvimento**

1. Em **Soluções**, selecione **Nova solução**. Crie um **fornecedor** (publisher) com o nome da equipe, em vez de usar o padrão. O prefixo dele entra no nome dos componentes.
2. Dentro da solução, vá em **Novo**, **Mais**, **Variável de ambiente**. Crie `Site Solicitações` com o tipo **Fonte de dados**, conector SharePoint. Crie `Lista Solicitações` da mesma forma.
3. Crie `Email de alerta`, do tipo **Texto**.
4. Vá em **Novo**, **Automação**, **Fluxo da nuvem**. Monte o fluxo dentro da solução. Assim, as referências de conexão são criadas sozinhas.
5. Nos campos de site e lista, escolha inserir um valor personalizado e selecione a variável no conteúdo dinâmico.
6. Teste e publique.

**Exportar**

7. Em cada variável, no menu do **Valor atual**, use **Remover da solução**. O valor continua no desenvolvimento, mas não viaja.
8. Volte à solução, selecione **Exportar**, publique as alterações e escolha **Gerenciada**. O resultado é um arquivo zip com um número de versão.

**No teste**

9. Troque de ambiente no topo da página. Em **Soluções**, selecione **Importar** e escolha o arquivo.
10. A importação pede uma conexão para cada referência e um valor para cada variável. Informe os de teste.
11. Confira se o fluxo está ligado, crie um item e veja a execução.

Aprovado no teste, o **mesmo arquivo** vai para a produção. Não exporte de novo, porque o desenvolvimento pode ter mudado nesse meio tempo.

A lista precisa existir no destino com as mesmas colunas e os mesmos nomes internos. A solução não cria a lista do SharePoint.

A plataforma também tem **pipelines**, que automatizam a passagem entre ambientes. O caminho manual ajuda a entender o que eles fazem. Confirme com o mentor qual dos dois a equipe usa.

## Erros comuns

**Criar o fluxo fora da solução.** Dá para adicioná-lo depois, mas ele continua usando conexões diretas. O verificador de fluxo oferece a troca por referências, ação por ação.

**Mudar a variável e o fluxo não perceber.** Se você altera o valor direto no ambiente, o fluxo usa o antigo até ser salvo, ou desligado e ligado de novo.

**Fluxo desligado após a importação.** Quem o liga precisa ter permissão em todas as conexões que ele usa.

**Importar com aprovações pendentes.** A importação desliga e religa os fluxos da solução. Combine um horário de pouco uso.

**Guardar senha em variável de texto.** Para segredos existe um tipo próprio, ligado ao Azure Key Vault, o cofre de senhas da Microsoft.

## O que levar daqui

- Alterações nascem no desenvolvimento e chegam à produção por importação.
- A solução não gerenciada se edita, e a gerenciada se instala.
- Variável de ambiente guarda o endereço, e referência de conexão guarda o apontamento para a conta.
- Tire o valor atual antes de exportar.
- O arquivo testado é o mesmo que vai para a produção.
