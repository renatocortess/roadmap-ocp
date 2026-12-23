---
titulo: Ações, conectores e licenças
resumo: Entender conectores, conexões e ações, e descobrir antes de construir se o fluxo vai exigir licença premium.
nivel: basico
tipo: aula
duracaoMin: 110
objetivos:
  - Diferenciar conector, conexão e ação
  - Identificar se um conector é padrão, premium ou personalizado
  - Explicar de quem é a licença verificada em cada tipo de fluxo
  - Corrigir uma conexão quebrada
videos:
  - youtubeId: "DcBsRczFpRw"
    titulo: "Curso Básico de Power Automate [Aula 1] - Conhecendo o Ambiente do Power Automate"
    canal: "Hashtag Treinamentos"
    idioma: pt
    duracaoSeg: 1506
    descricao: "Passeio pelo portal e pelos conceitos básicos, de 2024. Ajuda a localizar conectores, conexões e fluxos. Alguns menus podem ter mudado de lugar."
  - youtubeId: "e77qsHw7LjM"
    titulo: "TUDO SOBRE LICENÇAS E LICENCIAMENTO DO POWER AUTOMATE E PAD - O GUIA ABSOLUTAMENTE COMPLETO"
    canal: "Ronan Vico"
    idioma: pt
    duracaoSeg: 1591
    descricao: "Explica a lógica das licenças com exemplos. É de 2022: os nomes dos planos mudaram, então use o vídeo para o raciocínio e a documentação para os nomes atuais."
referencias:
  - titulo: Visão geral dos conectores
    url: https://learn.microsoft.com/pt-br/connectors/overview
    descricao: O que é um conector, seus componentes e os tipos existentes.
    tipo: documentacao
  - titulo: Tipos de licença do Power Automate
    url: https://learn.microsoft.com/pt-br/power-platform/admin/power-automate-licensing/types
    descricao: O que cada licença inclui, com a separação entre conectores padrão e premium.
    tipo: documentacao
  - titulo: Gerenciar conexões
    url: https://learn.microsoft.com/pt-br/power-automate/add-manage-connections
    descricao: Como criar, corrigir e excluir conexões.
    tipo: documentacao
  - titulo: Conector do SQL Server
    url: https://learn.microsoft.com/pt-br/connectors/sql/
    descricao: Exemplo de conector premium no Power Automate, com a classe indicada no começo da página.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Um fluxo **automatizado** grava em uma tabela do SQL Server quando um item é criado no SharePoint. Vinte pessoas criam itens. Quem precisa de licença premium?"
    opcoes:
      - texto: "As vinte pessoas que criam itens na lista."
        explicacao: "Isso valeria para um fluxo instantâneo, em que cada pessoa executa o fluxo. No automatizado, quem cria o item não é quem executa."
      - texto: "Quem é proprietário do fluxo."
        correta: true
        explicacao: "Em fluxos automatizados e agendados, vale a licença do proprietário. A alternativa é atribuir uma licença Process ao próprio fluxo."
      - texto: "Ninguém, porque o gatilho do SharePoint é padrão."
        explicacao: "Basta um conector premium em qualquer etapa para o fluxo exigir licença. O SQL Server é premium no Power Automate."
  - tipo: quiz
    enunciado: "A senha da conta usada no Outlook mudou e o fluxo passou a falhar com erro 401. O que fazer primeiro?"
    opcoes:
      - texto: "Aumentar o número de tentativas da ação."
        explicacao: "Repetir ajuda em falha passageira. Uma credencial recusada continua recusada em cada tentativa."
      - texto: "Excluir a ação e criar outra igual."
        explicacao: "A ação nova usaria a mesma conexão com problema. O defeito está na conexão."
      - texto: "Comprar uma licença premium."
        explicacao: "O erro 401 fala de autenticação. Falta de licença aparece com outra mensagem, e o Outlook é conector padrão."
      - texto: "Corrigir a conexão, entrando de novo com a conta."
        correta: true
        explicacao: "A conexão guarda a autenticação. Refeito o login, todos os fluxos que usam essa conexão voltam a funcionar."
  - tipo: pratico
    enunciado: |
      A equipe quer três automações. Para cada uma, liste os conectores, diga se são padrão ou premium e conclua se o Microsoft 365 basta:

      1. Salvar em uma biblioteca do SharePoint os anexos de e-mails recebidos no Outlook.
      2. Gravar as solicitações aprovadas em uma tabela do SQL Server.
      3. Pedir aprovação e avisar o resultado no Teams.

      Consulte a página de cada conector. Está pronto quando você tiver uma tabela com o link que comprova cada classe.
    solucao: |
      | Automação | Conectores | Classe | Microsoft 365 basta? |
      |---|---|---|---|
      | 1 | Office 365 Outlook e SharePoint | padrão | Sim |
      | 2 | SharePoint e SQL Server | padrão e **premium** | Não |
      | 3 | Aprovações e Microsoft Teams | padrão | Sim |

      A classe aparece na tabela do começo da página de cada conector, na linha **Power Automate**. Não olhe a linha de outro produto: o SQL Server é Standard nos Aplicativos Lógicos e Premium no Power Automate.

      A segunda automação exige licença porque basta um conector premium. Antes de construir, leve a questão ao mentor.
---

Você monta um fluxo durante dois dias, tudo funciona no seu teste, e na hora de entregar descobre que a empresa não tem a licença exigida por uma das etapas. Dá para evitar isso com cinco minutos de consulta, desde que você saiba o que procurar.

## Conector, conexão e ação são coisas diferentes

O **conector** é a ponte entre o Power Automate e um serviço: SharePoint, Outlook, Teams, SQL Server. Ele oferece gatilhos e ações.

A **ação** é uma operação do conector, como **Criar item** (Create item) ou **Enviar um email (V2)** (Send an email (V2)).

A **conexão** é o seu acesso autenticado ao serviço. Quando você adiciona a primeira ação do Outlook, o Power Automate pede login e guarda essa autenticação. Dali em diante, a ação faz o que a sua conta pode fazer, nem mais nem menos.

Essa última frase explica muita coisa. Se o fluxo usa a sua conexão do SharePoint, ele cria itens em seu nome e só enxerga as listas que você enxerga. Se a sua conta for desativada, o fluxo para.

Há também ações internas, que não falam com serviço nenhum: **Compor**, **Condição**, variáveis e laços. Elas não usam conexão.

## Padrão, premium e personalizado

- **Padrão** (standard): incluído nas licenças do Microsoft 365. SharePoint, Outlook, Teams e Aprovações estão aqui.
- **Premium**: exige licença própria. O SQL Server é premium no Power Automate.
- **Personalizado** (custom): um conector que a sua equipe cria para uma API que não tem conector pronto, como uma API interna. Também exige licença premium.

Para conferir, abra `https://make.powerautomate.com/connectors`. Os conectores premium trazem essa marca junto do nome. A página do conector na documentação informa a classe por produto, porque o mesmo conector pode ser padrão em um e premium em outro.

O acesso a um banco dentro da empresa passa ainda pelo **gateway**, um programa instalado na rede interna que faz a ponte com a nuvem. Fluxos que usam gateway também pedem licença premium.

## De quem é a licença

A regra muda com o tipo de gatilho:

| Fluxo | Licença verificada |
|---|---|
| Automatizado ou agendado | A do proprietário do fluxo |
| Instantâneo | A de cada pessoa que executa |

Os nomes atuais dos planos são **Power Automate Premium**, atribuído a uma pessoa, e **Power Automate Process**, atribuído ao próprio fluxo. Com a licença Process, não importa quem executa, mas o fluxo precisa estar em uma solução, assunto da aula 8.

Fluxos usados dentro de um app podem ser cobertos pela licença do Power Apps, conforme o caso. E há uma exceção que surpreende: em um **ambiente gerenciado**, a licença premium é exigida até em fluxos só com conectores padrão.

Para ver o que você tem, abra **Configurações** no portal e escolha **Exibir minhas licenças**. Licença e ambiente dependem da empresa: confirme com o mentor antes de prometer uma entrega.

## Exemplo: um botão que cria uma solicitação

Este fluxo usa só conectores padrão.

1. Crie um fluxo da nuvem instantâneo chamado `Estudo - Criar solicitação`, com o gatilho **Acionar um fluxo manualmente**.
2. No gatilho, adicione uma entrada de texto chamada `Título`. Quem apertar o botão vai preencher esse campo.
3. Adicione a ação **Criar item**, do SharePoint. Se for a primeira vez, entre com a sua conta: você acaba de criar uma conexão.
4. Escolha o site e a lista "Solicitações". Os campos da lista aparecem no painel. Em **Título**, use a entrada do gatilho. Em **Status**, escolha `Aberta`.
5. Adicione **Enviar um email (V2)**, do Office 365 Outlook. Envie para você mesmo, com o ID do item criado no assunto.
6. Salve e selecione **Testar**, depois **Manualmente**.

O ID só existe depois que o item é criado, e por isso o e-mail vem na etapa 5. Cada ação enxerga apenas as saídas das anteriores.

Se você adicionar uma coluna à lista depois, a ação já configurada pode não mostrá-la. Remova a ação e adicione outra vez.

## Cuidar das conexões

As conexões ficam no menu lateral, em **Conexões** (conforme a tela, dentro de **Dados** ou de **Mais**). Uma conexão com problema mostra a opção **Corrigir conexão**. Na página dela, você também vê quais fluxos a usam. Consulte essa lista antes de excluir qualquer uma: a exclusão derruba todos eles.

Os códigos de erro ajudam a separar as causas:

- **401 ou 403**: acesso. A conexão expirou ou a conta não tem permissão.
- **400 ou 404**: configuração. Um campo inválido, ou um item que não existe.
- **429**: chamadas demais em pouco tempo. É o limite do conector.
- **500 ou 502**: falha passageira do serviço. Tente reenviar a execução.

## Erros comuns

**Descobrir a licença no fim.** Liste os conectores no papel antes de abrir o designer.

**Deixar fluxo de equipe preso à conta de uma pessoa.** Quando ela sai de férias ou da empresa, a conexão quebra. Inclua um coproprietário e pergunte ao mentor se há uma conta de serviço, que é uma conta criada para automações.

**Testar só com a própria conta.** Você talvez seja dono da lista. Peça a um colega que execute também.

**Achar que a conexão resolve a licença.** São verificações independentes. Dá para ter uma conexão válida com o SQL Server e o fluxo ser barrado pela licença.

## O que levar daqui

- Conector é a ponte, conexão é o seu acesso e ação é a operação.
- O fluxo age com as permissões da conta conectada.
- Um único conector premium torna o fluxo inteiro premium.
- Em fluxo automatizado ou agendado conta a licença do proprietário. No instantâneo, a de quem executa.
- 401 e 403 pedem que você olhe a conexão antes de mexer no fluxo.
