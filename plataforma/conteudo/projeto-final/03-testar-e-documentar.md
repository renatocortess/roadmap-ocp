---
titulo: "Teste e documentação: provar que funciona e deixar explicado"
resumo: Analisar o roteiro de testes do caso, as falhas que ele revelou, a revisão de segurança e o README que permite manter a solução.
nivel: avancado
tipo: aula
duracaoMin: 75
objetivos:
  - Reconhecer as três partes de um caso de teste
  - Escolher os casos de falha que mais importam em cada ligação
  - Explicar por que testar com uma conta comum revela o que a do dono esconde
  - Identificar riscos de segredo, permissão e dado pessoal antes da entrega
  - Diferenciar um README que ajuda a manter de um que só descreve telas
videos:
  - youtubeId: "XCkbZIeOU1k"
    titulo: "Aprenda na prática: Cenário, caso e script de Teste"
    canal: "Priscilla de Araujo"
    idioma: pt
    duracaoSeg: 595
    descricao: "Diferencia cenário, caso e script de teste com um exemplo. Curto e direto, bom para ver antes do roteiro do caso."
  - youtubeId: "ef-78uxqFig"
    titulo: "Como fazer uma boa documentação (README.md) nos seus projetos do GitHub"
    canal: "Stephanie Cardoso"
    idioma: pt
    duracaoSeg: 2123
    descricao: "Constrói um README do começo ao fim e mostra o que cada seção responde. Assista comparando com as seções do README deste caso."
referencias:
  - titulo: Lista de verificação de segurança do Power Platform
    url: https://learn.microsoft.com/pt-br/power-platform/well-architected/security/checklist
    descricao: Recomendações oficiais de segurança, com um artigo para cada item.
    tipo: documentacao
  - titulo: Tratamento de erros no Power Automate
    url: https://learn.microsoft.com/pt-br/power-automate/guidance/coding-guidelines/error-handling
    descricao: Como um fluxo dá destino aos casos de erro que o roteiro de testes provoca.
    tipo: documentacao
  - titulo: Remover dados confidenciais de um repositório
    url: https://docs.github.com/pt/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository
    descricao: Por que trocar o segredo vem antes de mexer no histórico do Git.
    tipo: documentacao
  - titulo: Sobre READMEs
    url: https://docs.github.com/pt/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes
    descricao: O que um README costuma responder e como o GitHub o exibe.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Qual destes é um caso de teste completo?"
    opcoes:
      - texto: "Testar se a recusa funciona em todas as situações do fluxo."
        explicacao: "Não diz o que fazer nem o que esperar. Duas pessoas testariam coisas diferentes."
      - texto: "Com um pedido `Em análise`, Bruno recusa com comentário."
        explicacao: "Tem o estado inicial e a ação. Quem executa ainda não sabe como decidir se passou."
      - texto: "O Status deve ficar `Recusada`, e Ana deve ser avisada."
        explicacao: "É só o resultado. Falta dizer de onde se parte e o que se faz."
      - texto: "Com um pedido `Em análise`, Bruno recusa. Esperado: Status `Recusada`."
        correta: true
        explicacao: "Tem a preparação, a ação e um resultado que se confere. Quem nunca viu o projeto consegue executar."
  - tipo: quiz
    enunciado: "Todos os testes passaram com a conta de quem construiu, dona do app, da lista e do fluxo. Que falha **ainda** pode estar escondida?"
    opcoes:
      - texto: "Uma pessoa comum não consegue gravar na lista."
        correta: true
        explicacao: "A dona pode tudo, então nunca encontra um erro de permissão. Só uma conta comum mostra o que falta, ou o que sobra."
      - texto: "O fluxo grava o status com a grafia errada."
        explicacao: "Isso aconteceria com qualquer conta, e o teste da dona já teria mostrado."
      - texto: "O relatório soma uma coluna no grão errado."
        explicacao: "O total errado apareceria para todos. A conta usada não muda essa soma."
  - tipo: quiz
    enunciado: |
      Este é um trecho do registro de testes:

      ```text
      | Nº | Resultado | Data  | Observação                          |
      |----|-----------|-------|-------------------------------------|
      | 3  | Passou    | 23/11 | Aprovação                           |
      | 5  | Falhou    | 23/11 | Sem resposta: ninguém foi avisado   |
      | 5  | Passou    | 24/11 | Corrigido no Switch                 |
      ```

      O que falta fazer antes de confiar na correção?
    opcoes:
      - texto: "Apagar a linha da falha, que já foi resolvida."
        explicacao: "A linha mostra o que o teste encontrou e quando. Apagá-la não aumenta a confiança em nada."
      - texto: "Repetir o caso 5 com a conta de quem fez a correção."
        explicacao: "O caso 5 já passou depois da mudança. Pense no que mais passa pela etapa que foi alterada."
      - texto: "Repetir o caso 3, que passa pelo mesmo Switch."
        correta: true
        explicacao: "A aprovação foi testada antes da mudança. Como as duas usam a mesma etapa, a correção de uma pode ter estragado a outra."
  - tipo: quiz
    enunciado: "Uma senha do banco foi enviada por engano em um commit de um repositório privado. Alguém apagou a linha e fez outro commit. O que fazer primeiro?"
    opcoes:
      - texto: "Nada: o repositório é privado, e o arquivo atual está limpo."
        explicacao: "Privado reduz quem vê, mas todos os colaboradores e clones têm o commit antigo."
      - texto: "Trocar a senha."
        correta: true
        explicacao: "Ela continua no histórico, ao alcance de quem tem acesso. Trocada, o texto que vazou deixa de abrir qualquer coisa."
      - texto: "Reescrever o histórico do Git para remover o commit."
        explicacao: "Isso não alcança as cópias que já foram feitas, e a senha continua valendo enquanto isso."
      - texto: "Adicionar o arquivo ao `.gitignore`."
        explicacao: "Evita que o arquivo seja enviado de novo. Não muda o que já foi."
  - tipo: quiz
    enunciado: "No app, o botão Excluir foi escondido de quem não é gestor. Ana abre a lista direto no SharePoint e consegue excluir um item. O que o caso mostra?"
    opcoes:
      - texto: "Que esconder na tela não substitui a permissão na lista."
        correta: true
        explicacao: "O app é só uma das portas. A regra precisa estar onde o dado mora, porque é lá que todas as portas chegam."
      - texto: "Que o app precisa ser publicado de novo."
        explicacao: "O app funcionou como foi desenhado. A exclusão aconteceu fora dele."
      - texto: "Que a lista deveria ficar oculta para todos."
        explicacao: "Ocultar o endereço também é esconder. Quem tem o link e a permissão continua podendo excluir."
      - texto: "Que o fluxo deveria recriar os itens excluídos."
        explicacao: "Isso trata o efeito. A causa é alguém poder fazer o que não deveria."
  - tipo: quiz
    enunciado: "Seis meses depois, outra pessoa assume a solução. O relatório está com dados velhos. Qual trecho do README ajuda mais?"
    opcoes:
      - texto: "\"Clique em Página Inicial, depois em Obter dados e depois em SQL Server.\""
        explicacao: "Descreve a montagem, que já foi feita, e envelhece quando a tela muda."
      - texto: "\"O relatório foi feito com Power BI, uma ferramenta de análise da Microsoft.\""
        explicacao: "É verdade e não ajuda quem precisa resolver o problema hoje."
      - texto: "\"O relatório usa cores neutras, com destaque para as pendências.\""
        explicacao: "Registra uma escolha visual. Quem está com dados velhos precisa de outra informação."
      - texto: "\"Carga às 7h, pelo gateway. Se falhar, veja o histórico e fale com quem cuida dele.\""
        correta: true
        explicacao: "Diz quando deveria funcionar, por onde passa, onde olhar e com quem falar. É a parte de operação, que costuma faltar."
---

Um pedido foi criado, aprovado e apareceu no relatório. Funciona. Aí alguém recusa sem comentário, o gestor está de férias ou o celular perde a rede. O time do caso Solicitações tinha testado o **caminho feliz**, e as pessoas usariam todos os outros. Esta aula mostra o roteiro que veio depois e o que ele encontrou.

## Um caso de teste tem três partes

- **Preparação**: em que estado as coisas começam.
- **Ação**: o que a pessoa faz, uma coisa só.
- **Resultado esperado**: o que se vê se deu certo.

| | Exemplo |
|---|---|
| Preparação | Um pedido da Ana está `Em análise` |
| Ação | Bruno recusa, com o comentário "Sem verba neste mês" |
| Resultado esperado | Status `Recusada` na lista e no banco, e Ana recebe o comentário |

O resultado se escreve **antes** de testar. Quem escreve depois descreve o que aconteceu, e tudo parece correto.

Metade do roteiro já existia: eram os seis critérios de pronto do plano. Para cada "quando… então…", um caso. A outra metade veio da pergunta "e se não?".

## Uma falha para cada ligação

Para achar os casos que faltavam, o time percorreu o desenho da solução e imaginou uma falha em cada seta:

| Ligação | Caso feliz | Casos que quebram |
|---|---|---|
| Ana e app | Preenche e salva | Título vazio, toque duplo, sem internet |
| App e lista | O item é criado | Pessoa sem permissão |
| Lista e fluxo | Dispara uma vez | Fluxo desligado |
| Fluxo e Bruno | Aprova | Recusa, não responde, pessoa sem gestor cadastrado |
| Fluxo e banco | Grava uma linha | Gravação repetida, banco fora do ar |
| Banco e API | Devolve a lista | Nenhum pedido, status que não existe |
| Banco e relatório | Os totais batem | A carga falhou |

Não dá para cobrir tudo, e nem é preciso. A prioridade vai para o que é **provável** e para o que causa **mais dano**. Um pedido que some é pior que um texto desalinhado.

## O que o roteiro encontrou

Este é um trecho do registro:

| Nº | Caso | Esperado | Resultado |
|---|---|---|---|
| 1 | Ana cria um pedido | Um item, Status `Aberta` | Passou |
| 2 | Toque duplo em Salvar | Um item só | Passou |
| 3 | Bruno aprova | `Aprovada`, e Ana é avisada | Passou |
| 4 | Bruno recusa sem comentário | `Recusada`, e Ana é avisada | Falhou: a mensagem chegou com o motivo vazio |
| 5 | Ninguém responde no prazo | O responsável é avisado | Falhou: a execução parou sem aviso |
| 6 | A gravação no banco é repetida | Uma linha | Falhou: duas linhas |
| 7 | Diego, sem acesso à lista, abre o app | Mensagem clara | Falhou: tela vazia, sem explicação |
| 8 | A carga do relatório falha | A página mostra a data dos dados | Passou |

Repare que os casos 1 e 3, os do caminho feliz, passaram de primeira. As quatro falhas estavam nos outros.

Três hábitos do time aparecem nesse registro:

**A linha que falhou fica.** Depois da correção, entra uma nova linha com o novo resultado. O histórico mostra o que o teste encontrou e serve de aviso para a próxima mudança.

**Depois de corrigir, repetem-se os vizinhos.** O caso 5 foi corrigido no Switch do fluxo, a mesma etapa por onde passam a aprovação e a recusa. Por isso, os casos 3 e 4 foram executados de novo. Uma correção que estraga outra coisa se chama **regressão**.

**"Não deu erro" não é resultado.** No caso 6, nenhuma mensagem apareceu. A falha só foi vista porque alguém contou as linhas no banco.

O caso 7 só existiu porque o teste usou **outra conta**. Quem construiu é dono do app, da lista e do fluxo. Essa pessoa nunca vê um erro de permissão e também não percebe quando alguém enxerga demais.

## A revisão de segurança

Antes da entrega, o time respondeu a uma lista curta. Cada item tem um engano comum por trás:

| Pergunta | O engano |
|---|---|
| Cada pessoa tem só o acesso de que precisa? | Dar edição a todos "para facilitar" |
| O que está escondido no app está protegido na lista? | Achar que ocultar um botão é segurança |
| Há senha ou chave no código, no README ou em imagens? | Achar que apagar a linha resolve |
| Os dados de teste são fictícios? | Usar uma cópia dos dados reais "só para testar" |
| O arquivo do relatório está em lugar controlado? | Esquecer que um `.pbix` importado leva os dados dentro |
| A conta usada nas conexões sobrevive à saída de alguém? | Deixar tudo na conta de quem construiu |

O item do segredo merece atenção. O Git guarda todas as versões. Se uma senha entrou em um commit, um segundo commit sem ela não a remove do histórico. A orientação do GitHub é **trocar o segredo primeiro**. Trocada a senha, o texto antigo deixa de abrir qualquer coisa, e em geral nem é preciso reescrever o histórico.

Na API, o usuário do banco tem só permissão de leitura, porque o painel só lê. Se a credencial vazasse, ninguém conseguiria alterar um pedido com ela. Isso é **acesso mínimo**: dar a cada peça o necessário para o papel dela.

## Um README para quem não pode perguntar

O README foi escrito para quem vai manter a solução daqui a seis meses. Um resumo dele:

```text
# Solicitações internas

## O problema
Pedidos por mensagem se perdiam, e ninguém sabia quantos estavam parados.

## Como funciona
App -> lista -> fluxo -> banco -> API e relatório. (desenho)

## Decisões
Lista na entrada: conector padrão para 60 pessoas.
Tabela para consulta: o painel web lê pela API.
Rever se o painel for desligado.

## Como operar
Aprovação não chegou: ver o histórico do fluxo pelo ID do pedido.
Relatório com dados velhos: carga às 7h; ver o histórico de atualização.
Aprovador reserva: variável de ambiente do fluxo.

## Limitações
Se ninguém responder no prazo, o pedido não é reenviado sozinho.
Sem anexos. Pedido enviado não pode ser editado.
```

As seções que mais ajudam são as que mais faltam nos projetos: **Decisões**, **Como operar** e **Limitações**. Escrever uma limitação não diminui o trabalho. Mostra que o time sabe onde ele termina.

Repare no que não está ali: a sequência de cliques para montar o app. Telas mudam. O motivo de uma escolha não muda, e é a primeira coisa que se esquece.

## Confusões comuns

**"Corrijo enquanto testo."** Perde-se a noção do que já foi testado e em qual versão. Executar tudo, anotar e só depois corrigir dá um retrato confiável.

**"Testo no fim, se sobrar tempo."** Os casos nascem dos critérios de pronto. Se um critério não pode ser testado, o problema está no plano, e é melhor descobrir cedo.

**"O teste falhou, então o projeto está ruim."** Quatro falhas no roteiro são quatro falhas que ninguém vai encontrar em uso. Um roteiro que nunca falha provavelmente só cobre o caminho feliz.

## O que levar daqui

- Preparação, ação e resultado esperado, escrito antes de executar.
- Provoque uma falha em cada ligação, começando pelo mais provável e pelo mais grave.
- Depois de corrigir, repita os casos que passam pela mesma etapa.
- Teste com uma conta comum, porque a do dono esconde erros de permissão.
- Segredo que vazou se troca. O README bom diz por que, como operar e o que não funciona.
