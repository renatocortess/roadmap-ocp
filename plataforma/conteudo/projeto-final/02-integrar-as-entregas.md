---
titulo: "Integrar lista, app, fluxo e relatório"
resumo: Ligar as entregas dos módulos em uma ordem segura, testando cada ligação antes de passar à próxima.
nivel: intermediario
tipo: aula
duracaoMin: 180
objetivos:
  - Seguir uma ordem de integração em que cada passo pode ser testado sozinho
  - Ligar o app e o fluxo pela lista, sem aprovações em dobro
  - Conectar o Power BI à lista do SharePoint e modelar os status
  - Localizar em qual ligação uma falha aconteceu
videos:
  - youtubeId: "0e3jS1_lSFg"
    titulo: "Como Criar Apps no Power Apps e Integrar ao Power BI! + Power Automate para atualizar seu dataset"
    canal: "Rudimar | Microsoft MVP"
    idioma: pt
    duracaoSeg: 2848
    descricao: "Junta as três ferramentas em um exemplo só. O cenário é outro e a gravação é de 2022, mas ajuda a ver como uma peça passa o trabalho para a outra."
referencias:
  - titulo: Conector de lista do SharePoint Online no Power Query
    url: https://learn.microsoft.com/pt-br/power-query/connectors/sharepoint-online-list
    descricao: Como informar o endereço do site, autenticar e escolher a implementação 2.0.
    tipo: documentacao
  - titulo: Referências de conexão em uma solução
    url: https://learn.microsoft.com/pt-br/power-apps/maker/data-platform/create-connection-reference
    descricao: Como o app e o fluxo guardam a ligação com cada conector sem prender à conta de quem criou.
    tipo: documentacao
  - titulo: Configurar a atualização agendada
    url: https://learn.microsoft.com/pt-br/power-bi/connect-data/refresh-scheduled-refresh
    descricao: Para manter o relatório em dia depois de publicado.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Depois da integração, o gestor recebe **dois** pedidos de aprovação para cada solicitação. Qual é a causa mais provável?"
    opcoes:
      - texto: "O app chama um fluxo, e o gatilho da lista dispara outro."
        correta: true
        explicacao: "São duas portas de entrada para a mesma aprovação. Escolha uma. Neste projeto, a recomendada é o gatilho da lista."
      - texto: "O relatório do Power BI está atualizando a lista a cada carga agendada."
        explicacao: "O Power BI só lê a lista. A atualização dele não cria nem altera itens."
      - texto: "O status começa como `Aberta`."
        explicacao: "Esse é o valor esperado, e é ele que faz a aprovação começar uma vez."
  - tipo: quiz
    enunciado: "A solicitação foi aprovada, a lista mostra `Aprovada`, mas o relatório publicado ainda mostra `Em análise`. O que verificar primeiro?"
    opcoes:
      - texto: "Se o fluxo falhou na etapa de atualização do item."
        explicacao: "A lista já está certa, então essa etapa funcionou."
      - texto: "Se o app tem permissão de leitura."
        explicacao: "O relatório não passa pelo app. Os dois leem a lista de forma independente."
      - texto: "Se é preciso refazer o relacionamento entre as tabelas do modelo no Desktop."
        explicacao: "Um relacionamento errado afetaria os totais, e não o status de um item recém-mudado."
      - texto: "Quando foi a última atualização do modelo."
        correta: true
        explicacao: "Em modo Importar, o relatório mostra a cópia da última carga. Atualize e confira a data exibida na página."
  - tipo: quiz
    enunciado: "Você vai trocar o nome da coluna `Área` da lista, com tudo já integrado. Qual é a atitude mais segura?"
    opcoes:
      - texto: "Trocar direto, porque as ferramentas acompanham o nome novo automaticamente em todas as peças."
        explicacao: "O SharePoint tem um nome interno e um nome de exibição, e cada ferramenta usa um deles. Parte pode continuar funcionando, e parte não."
      - texto: "Listar quem usa a coluna, trocar em teste e conferir cada peça."
        correta: true
        explicacao: "A lista é o contrato entre as peças. Mudar o contrato exige verificar todos os lados."
      - texto: "Excluir a coluna e criar outra com o nome certo."
        explicacao: "Os dados da coluna antiga se perderiam, e todas as ligações quebrariam de uma vez."
  - tipo: pratico
    enunciado: |
      Integre as quatro peças na ordem desta aula e faça uma solicitação percorrer o caminho inteiro. Registre em uma tabela o horário em que ela passou por cada etapa.

      Está pronto quando **uma** solicitação criada no app gerar **um** pedido de aprovação, mudar de status na lista e aparecer com o status final no relatório, depois de atualizado.
    solucao: |
      Exemplo de registro (os seus horários serão outros):

      | Etapa | Onde olhar | Horário | Resultado |
      |---|---|---|---|
      | Criação no app | Mensagem de sucesso | 10:02 | Salva |
      | Item na lista | Lista "Solicitações" | 10:02 | Status `Aberta` |
      | Início do fluxo | Histórico de execuções | 10:04 | Uma execução |
      | Status intermediário | Lista | 10:04 | `Em análise` |
      | Resposta do gestor | Teams | 10:09 | Aprovada, com comentário |
      | Status final | Lista | 10:09 | `Aprovada` |
      | Relatório | Página de visão geral | 10:15 | Contada em `Aprovada` após atualizar |

      Guarde a tabela: ela entra no README e responde à pergunta "quanto tempo demora?".

      Se o fluxo teve duas execuções, procure outro fluxo ligado à mesma lista ou uma chamada `.Run(` no app. Se não teve nenhuma, confira a condição de gatilho e se o Status chegou como `Aberta`.
---

Separadas, as quatro peças funcionam. Juntas, o gestor recebe dois e-mails, o status não muda e o relatório mostra outro total. O problema raramente está em uma peça. Está na ligação entre elas, e só dá para achar a ligação ruim se você ligou uma de cada vez.

## A lista é o contrato

Todas as peças combinam o que existe na lista "Solicitações": nomes das colunas, tipos e valores de status. Antes de ligar qualquer coisa, confira:

| Coluna | Tipo | Quem grava | Quem lê |
|---|---|---|---|
| Título | Texto | App | Todos |
| Solicitante | Pessoa | App | Fluxo e relatório |
| Área | Pesquisa em "Áreas" | App | Relatório |
| Data | Data | App | Relatório |
| Status | Escolha | App só na criação, depois o fluxo | Todos |

Os valores de Status são `Aberta`, `Em análise`, `Aprovada` e `Recusada`, com o mesmo acento e a mesma maiúscula em todos os lugares. `Em analise` sem acento é outro valor.

A coluna "Quem grava" evita conflito. Depois da criação, **só o fluxo muda o status**. Se o app também mudasse, ninguém saberia quem está certo.

## Uma ordem em que cada passo se testa

1. **Lista e permissões.** Crie um item à mão, com outra conta. Se Ana não consegue criar direto na lista, também não conseguirá pelo app.
2. **App com a lista.** Crie pelo app e veja o item chegar com Status `Aberta`. O fluxo ainda está **desligado**.
3. **Fluxo com a lista.** Ligue o fluxo e crie um item **direto na lista**. Assim você testa o fluxo sem depender do app.
4. **App, lista e fluxo.** Agora crie pelo app e acompanhe até o fim.
5. **Relatório com a lista.** Conecte, modele e compare os totais.
6. **Tudo junto.** Uma solicitação do começo ao fim, com horários anotados.

Se o passo 4 falha e o 3 funcionou, o problema está entre o app e a lista. Essa certeza é o que a ordem compra.

## Ligar o app ao fluxo pela lista

Como no projeto do módulo Power Automate, a ligação é pela própria lista: o app salva o item, e o gatilho **Quando um item é criado** faz o resto. No app, confira três pontos:

- o Status inicial é `Aberta`, porque a condição do gatilho depende disso;
- não há nenhuma chamada `.Run(` para o mesmo fluxo, que duplicaria a aprovação;
- a tela de detalhe tem um botão de atualizar:

```powerfx
Refresh('Solicitações')
```

O início não é instantâneo. Avise na mensagem de sucesso: "Pedido enviado. O gestor receberá em alguns minutos."

## Ligar o relatório à lista

1. No Power BI Desktop, **Obter dados > Lista do SharePoint Online**.
2. Informe o endereço do **site**, e não o da lista: `https://contoso.sharepoint.com/sites/estudos`.
3. Escolha a implementação **2.0** e entre com a conta da organização.
4. Marque "Solicitações" e "Áreas" e abra **Transformar Dados**.

Escolha as colunas logo no começo, porque a lista traz várias de sistema. Colunas de pessoa e de pesquisa podem vir como registro ou tabela dentro da célula: expanda e fique só com o nome.

O modelo é uma estrela pequena: `Solicitacoes` no centro, com `Calendario` e `Areas` em volta. Duas medidas já respondem à coordenação:

```dax
Solicitações = COUNTROWS(Solicitacoes)
```

```dax
Pendentes =
CALCULATE(
    [Solicitações],
    KEEPFILTERS(Solicitacoes[Status] IN {"Aberta", "Em análise"})
)
```

Compare o total por status com o que a lista mostra agrupada por Status. Precisa ser igual.

Uma decisão a tomar: a lista tem o nome das pessoas. O relatório precisa mostrar quem pediu, ou basta a área? Leve só o necessário.

**Se você escolheu a tabela no SQL Server**, a ordem é a mesma. Mudam o conector, a licença, o gateway para um banco na rede interna e o gatilho, que passa a ser o de item criado do conector SQL Server.

## Uma conta que não seja só sua

Cada ligação usa a credencial de alguém. Se for a sua, tudo para quando você troca a senha ou sai de férias. Coloque o app e o fluxo em uma **solução**, com referências de conexão e variáveis de ambiente para o site e a lista. Pergunte ao mentor se existe uma conta de serviço para o time e adicione uma segunda pessoa como coproprietária do fluxo.

## O que costuma quebrar

| Sintoma | Onde procurar |
|---|---|
| O app salva, mas nenhum fluxo inicia | Status inicial, condição do gatilho, fluxo desligado |
| Aprovações em dobro | Dois fluxos na mesma lista, ou `.Run(` no app |
| O fluxo dispara de novo ao atualizar o item | Gatilho de "criado **ou modificado**" sem condição |
| O app mostra status antigo | Falta `Refresh` |
| O relatório mostra status antigo | Data da última atualização do modelo |
| Funciona para você e não para Ana | Permissão na lista, no app ou na conexão |
| O total do relatório é menor | Filtro esquecido no Power Query ou itens que a conta não vê |

## Erros comuns

**Ligar tudo e testar no fim.** Uma falha com quatro suspeitos leva uma tarde. Com um suspeito, leva minutos.

**Testar só com a sua conta.** Você é dono de tudo e nunca vê erro de permissão. Peça a outra pessoa, ou use uma conta de teste.

**Corrigir na peça errada.** Se a lista está com o dado errado, não conserte no relatório. Vá até quem gravou.

**Mudar a estrutura da lista no meio.** Renomear coluna ou status afeta todas as peças. Se precisar, refaça os passos 1 a 6.

## O que levar daqui

- A lista é o contrato: nomes, tipos e valores combinados antes de ligar.
- Integre uma ligação por vez, com o fluxo desligado até o app estar certo.
- Cada dado tem um único dono. Depois da criação, o status é do fluxo.
- App atualizado com `Refresh`, relatório atualizado com nova carga.
- Teste com outra conta antes de dizer que funciona.
