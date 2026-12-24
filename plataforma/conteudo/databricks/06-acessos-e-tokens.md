---
titulo: Acessos, tokens e OAuth
resumo: Entender quais permissões uma consulta exige, o que torna um pedido de acesso claro e por que um token vale como senha.
nivel: intermediario
tipo: aula
duracaoMin: 50
objetivos:
  - Identificar a permissão que falta para ler uma tabela no Unity Catalog
  - Prever o alcance de uma permissão concedida em um esquema
  - Avaliar se um pedido de acesso está completo e pede só o necessário
  - Escolher entre login OAuth, entidade de serviço e token pessoal
  - Decidir o que fazer primeiro quando um token vaza
videos:
  - youtubeId: "zyj1h2mNJqI"
    titulo: "Databricks Unity Catalog Permissions"
    canal: "Pragmatic Works"
    idioma: en
    duracaoSeg: 778
    descricao: "Explica por que ter SELECT não basta para ler uma tabela e como descobrir a permissão que falta. Em inglês, de outubro de 2026; não encontramos um equivalente em português."
  - youtubeId: "yKukvolqn7w"
    titulo: "Request Access in Unity Catalog: A Self-Service Workflow"
    canal: "NextGenLakehouse"
    idioma: en
    duracaoSeg: 201
    descricao: "Mostra em 3 minutos o pedido de acesso feito pela própria tela do Databricks. Em inglês."
  - youtubeId: "Qmwe9uZJf4A"
    titulo: "Connect Power BI to Databricks using single sign-on"
    canal: "Databricks"
    idioma: en
    duracaoSeg: 178
    descricao: "Vídeo oficial, de 3 minutos, sobre a conexão do Power BI com login único por OAuth. Em inglês, de 2023."
referencias:
  - titulo: Conceitos de permissões no Unity Catalog
    url: https://learn.microsoft.com/pt-br/azure/databricks/data-governance/unity-catalog/access-control/permissions-concepts
    descricao: Hierarquia, herança de privilégios e o papel de USE CATALOG e USE SCHEMA.
    tipo: documentacao
  - titulo: Pedidos de acesso
    url: https://learn.microsoft.com/pt-br/azure/databricks/data-governance/unity-catalog/manage-privileges/access-requests
    descricao: Como funciona o pedido de permissão feito pela própria tela do catálogo.
    tipo: documentacao
  - titulo: Tokens de acesso pessoal (legado)
    url: https://learn.microsoft.com/pt-br/azure/databricks/dev-tools/auth/pat
    descricao: Validade, escopos e revogação, com a recomendação de preferir OAuth.
    tipo: documentacao
  - titulo: Proteger objetos do Catálogo do Unity
    url: https://learn.microsoft.com/pt-br/training/modules/secure-unity-catalog-objects/
    descricao: Módulo do Microsoft Learn em português, mais avançado. Para este assunto, leia as unidades sobre ciclo de vida da consulta, controle de acesso e entidades de serviço. A avaliação no fim cobre também o que não vimos, e o exercício pede um ambiente do Azure; pule os dois se preferir.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Você recebeu `SELECT` na tabela `vendas.ouro.pedidos` e já usa um SQL warehouse em outras consultas. Mesmo assim, a leitura falha por falta de permissão. O que provavelmente falta?"
    opcoes:
      - texto: "`MODIFY` na tabela `vendas.ouro.pedidos`."
        explicacao: "Essa permissão serve para alterar dados. A consulta só lê."
      - texto: "`USE CATALOG` em `vendas` e `USE SCHEMA` em `vendas.ouro`."
        correta: true
        explicacao: "Ler exige passar pelos níveis de cima. O `SELECT` abre a tabela, e os outros dois abrem o caminho até ela."
      - texto: "`CAN USE` em um segundo SQL warehouse."
        explicacao: "O warehouse que já é usado serve para qualquer tabela. O impedimento está do lado dos dados."
      - texto: "Ser administrador do ambiente do Databricks."
        explicacao: "Seria um acesso muito maior que o necessário. Pessoas sem esse papel leem tabelas todos os dias."
  - tipo: quiz
    enunciado: "Um script roda toda noite, sem ninguém na frente, e lê duas tabelas do Databricks. Qual identidade faz mais sentido para ele?"
    opcoes:
      - texto: "O token pessoal de quem escreveu o script."
        explicacao: "Pense no que acontece com o script quando essa pessoa muda de área, e em tudo o que o token dela alcança."
      - texto: "O login de um colega que já tem acesso às duas tabelas."
        explicacao: "Usar a identidade de outra pessoa quebra o registro de quem fez o quê e, em geral, a política da empresa."
      - texto: "O login OAuth de quem escreveu, com o navegador aberto."
        explicacao: "Esse fluxo é para quando há uma pessoa presente. O script roda de madrugada."
      - texto: "Uma entidade de serviço, com leitura só nas duas tabelas."
        correta: true
        explicacao: "É uma identidade feita para automação. Não depende de uma pessoa e pode ter apenas o acesso necessário."
  - tipo: quiz
    enunciado: "Você percebeu que um token seu foi enviado ao GitHub em um commit de ontem. O que fazer primeiro?"
    opcoes:
      - texto: "Revogar o token e avisar o responsável."
        correta: true
        explicacao: "Só a revogação tira o valor do token. Depois vêm a troca nos lugares que o usavam e a limpeza do repositório."
      - texto: "Apagar a linha e fazer um novo commit."
        explicacao: "O histórico do Git guarda a versão anterior, e o token continua funcionando. Isso pode vir depois."
      - texto: "Tornar o repositório privado."
        explicacao: "Quem já copiou o token segue com ele. Fechar a porta não troca a chave."
      - texto: "Esperar para ver se há algum acesso estranho."
        explicacao: "Durante a espera, quem tiver a cópia age como se fosse você. O tempo joga contra."
  - tipo: quiz
    enunciado: "Quem cuida dos dados recebeu quatro pedidos. Qual deles dá para aprovar ou recusar sem fazer nenhuma pergunta?"
    opcoes:
      - texto: "\"Preciso de acesso ao Databricks para um relatório urgente do Financeiro.\""
        explicacao: "Tem o motivo e a urgência. Veja se dá para saber o que exatamente seria liberado."
      - texto: "\"Preciso das mesmas permissões da Ana, que faz um trabalho parecido com o meu.\""
        explicacao: "A Ana pode ter muito mais acesso que o necessário para esta tarefa, e o pedido não diz qual é a tarefa."
      - texto: "\"Leitura em `operacoes.ouro.solicitacoes`, para o relatório semanal por área, via Power BI, até 30/06.\""
        correta: true
        explicacao: "Diz o objeto, a permissão, o motivo, a forma de uso e o prazo. É o mínimo necessário, e dá para decidir."
      - texto: "\"Todas as permissões em `operacoes.ouro.solicitacoes`, para o relatório semanal por área, até 30/06.\""
        explicacao: "O objeto, o motivo e o prazo estão claros. Compare o que foi pedido com o que um relatório faz com a tabela."
  - tipo: quiz
    enunciado: |
      O grupo `analistas` recebeu só isto:

      ```sql
      GRANT USE CATALOG ON CATALOG vendas TO `analistas`;
      GRANT USE SCHEMA, SELECT ON SCHEMA vendas.ouro TO `analistas`;
      ```

      Já existem `vendas.ouro.pedidos` e `vendas.prata.clientes`. Amanhã será criada `vendas.ouro.devolucoes`. O que o grupo poderá ler amanhã?
    opcoes:
      - texto: "Só `vendas.ouro.pedidos`"
        explicacao: "Ela está incluída. Veja se uma permissão dada no esquema vale apenas para o que existia no dia."
      - texto: "`vendas.ouro.pedidos` e `vendas.ouro.devolucoes`"
        correta: true
        explicacao: "O `SELECT` foi dado no esquema `ouro` e é herdado por todas as tabelas dele, inclusive as futuras."
      - texto: "As três tabelas, porque o grupo entra no catálogo"
        explicacao: "Entrar no catálogo não é ler o que há dentro. Confira em qual esquema o `SELECT` foi concedido."
      - texto: "Nenhuma, porque falta um `SELECT` em cada tabela"
        explicacao: "Seria preciso se a permissão não descesse. Reveja o que acontece quando ela é dada em um nível mais alto."
  - tipo: quiz
    enunciado: "Carla abre a página de uma tabela no catálogo. Ela vê o nome e a descrição, mas não consegue ver a amostra de dados. Qual é a explicação mais provável?"
    opcoes:
      - texto: "Ela tem `BROWSE`, que mostra que a tabela existe, sem abrir os dados."
        correta: true
        explicacao: "É uma forma de deixar as pessoas descobrirem o que há e pedirem acesso. Para ler, falta o `SELECT` e os níveis de cima."
      - texto: "Ela tem `SELECT`, mas a tabela está vazia desde a última carga."
        explicacao: "Uma tabela vazia mostraria uma amostra sem linhas, e não um impedimento. Pense em quem vê a página e não os dados."
      - texto: "Ela tem `MODIFY`, que permite alterar os dados, mas não ver."
        explicacao: "Essa permissão trata de gravação. Ela não explica por que a página aparece só com a descrição."
      - texto: "Ela é dona da tabela, e o dono não vê a amostra."
        explicacao: "O dono tem todos os direitos sobre o objeto dele. A situação da Carla é a de quem tem pouco acesso."
---

Você acha a tabela certa, escreve a consulta e recebe uma mensagem de permissão negada. Ou o contrário: alguém resolve o seu problema mandando um token pelo chat. O primeiro caso é o sistema funcionando. O segundo é um incidente de segurança. Saber como o acesso é organizado evita as duas dores.

## Três permissões para ler uma tabela

No Unity Catalog, ler `vendas.ouro.pedidos` exige passar por três portas:

| Permissão | Onde | O que libera |
|---|---|---|
| `USE CATALOG` | `vendas` | Entrar no catálogo |
| `USE SCHEMA` | `vendas.ouro` | Entrar no esquema |
| `SELECT` | `vendas.ouro.pedidos` | Ler os dados |

As duas primeiras não mostram dado nenhum. Elas só abrem o caminho. Por isso alguém pode ter `SELECT` em uma tabela e ainda assim receber uma negativa: a porta do quarto está aberta, e a da rua, não.

Há uma quarta permissão, de outra natureza: `CAN USE` em um **SQL warehouse**. Ela diz em que computação a pessoa pode rodar consultas, e não quais dados pode ler.

Existe ainda a `BROWSE`, que deixa ver que uma tabela existe, com nome e descrição, sem mostrar os dados. Ela serve para que as pessoas descubram o que há e peçam acesso. Quem abre a página de uma tabela e não vê a amostra provavelmente está nesse caso.

## Uma permissão desce para o que está dentro

É assim que o dono dos dados concede acesso:

```sql
GRANT USE CATALOG ON CATALOG vendas TO `analistas`;
GRANT USE SCHEMA ON SCHEMA vendas.ouro TO `analistas`;
GRANT SELECT ON TABLE vendas.ouro.pedidos TO `analistas`;
```

Duas coisas para reparar.

**O destino é um grupo**, e não uma pessoa. Quando alguém muda de time, basta sair do grupo. Com permissões dadas nome a nome, sempre sobra alguma esquecida.

**O nível importa**, porque as permissões são herdadas de cima para baixo, e valem também para o que ainda não existe:

| `SELECT` concedido em | O grupo lê |
|---|---|
| Tabela `vendas.ouro.pedidos` | Só essa tabela |
| Esquema `vendas.ouro` | Todas as tabelas do esquema, inclusive as criadas depois |
| Catálogo `vendas` | Todas as tabelas de todos os esquemas, inclusive as futuras |

A tabela pressupõe que o grupo também tem `USE CATALOG` e `USE SCHEMA` no caminho. Conceder em um nível alto dá menos trabalho e abre mais do que talvez se queira. Uma tabela de salários criada amanhã no esquema já nasceria visível.

## O que um bom pedido diz

Quando falta permissão, o caminho é pedir. Compare dois pedidos para a mesma necessidade:

```text
Pedido A
Preciso de acesso ao Databricks para um relatório. É urgente.

Pedido B
Preciso de leitura em operacoes.ouro.solicitacoes para o relatório
semanal de solicitações por área, pedido pelo Financeiro.
Permissões: USE CATALOG em operacoes, USE SCHEMA em operacoes.ouro,
SELECT na tabela e CAN USE em um SQL warehouse (qual vocês indicam?).
Uso: Power BI, em modo Import, uma vez por semana. Prazo: até 30/06.
O relatório não mostra nomes de pessoas.
```

O pedido A começa uma troca de mensagens. O B pode ser aprovado ou recusado na hora, porque responde a cinco perguntas:

1. **O quê**: o nome completo da tabela.
2. **Qual permissão**: leitura, quase sempre.
3. **Para quê**: o relatório ou a pergunta.
4. **Como**: consulta manual, Power BI, aplicação.
5. **Até quando**.

O B também pede só o mínimo. É o princípio do **menor privilégio**: quem só lê não precisa poder alterar. Se algo der errado com aquela conta, o estrago fica do tamanho do acesso dela.

Pedir "o mesmo acesso da Ana" parece prático e falha nesse ponto. Ninguém sabe de cabeça tudo o que a Ana acumulou em três anos.

O próprio Databricks tem um pedido de acesso na tela, mas algumas empresas usam outro caminho, como um chamado. O mentor diz qual é o da sua.

## Como uma ferramenta prova quem você é

No navegador, você faz login. O Power BI ou um script precisa de outra forma de provar a identidade:

| Forma | O que é | Serve para |
|---|---|---|
| **OAuth do usuário** | A pessoa entra pelo navegador, e a ferramenta recebe uma credencial curta, renovada sozinha | Power BI, editor de código, linha de comando |
| **Entidade de serviço** (service principal) | Uma identidade de máquina, com permissões próprias | APIs, tarefas agendadas, integrações |
| **Token de acesso pessoal** (PAT) | Um texto longo que vale como a senha da pessoa | Só quando a ferramenta não aceita OAuth |

A pergunta que separa as duas primeiras é: **há uma pessoa presente quando isso roda?** Se há, OAuth do usuário. Se não há, entidade de serviço. Um script noturno preso à conta de alguém para no dia em que essa pessoa sai da empresa.

O token pessoal é tratado pela Databricks como **legado**, isto é, ainda funciona e deixou de ser recomendado. O motivo é o tempo. A credencial do OAuth vale uma hora e é renovada automaticamente. Um token pessoal pode valer por meses, e nesse período quem tiver o texto age como se fosse o dono dele.

## O que reduz o risco de um token

Alguns casos ainda exigem um. Nesses casos, e só se a empresa permitir, três decisões diminuem o estrago possível:

- **Validade curta.** Um token de 7 dias que vaza hoje é um problema de uma semana, no máximo.
- **Escopo limitado.** O escopo diz o que o token pode fazer. Um token feito para ferramentas de relatório pode servir apenas para consultas de leitura.
- **Guardado em um cofre de senhas** ou em uma variável de ambiente, que é um valor mantido fora do código.

Um token não vai para código, notebook, planilha, e-mail, chat, captura de tela nem repositório Git. E não se empresta. Tudo o que o colega fizer com o seu token fica registrado no seu nome.

## Quando um token vaza

A ordem das ações importa mais que a velocidade de cada uma:

1. **Revogar.** É o único passo que faz o token parar de funcionar.
2. **Avisar** o mentor ou a segurança, com o horário e o lugar onde ele apareceu.
3. **Trocar** a credencial nos lugares que a usavam.
4. **Limpar** o rastro no código ou na conversa.

A tentação é começar pelo quarto. Apagar a linha e fazer um novo commit deixa o token no histórico do Git, ainda válido, e dá a sensação de problema resolvido. Avisar em cinco minutos é um contratempo. Descobrir em cinco semanas é um incidente.

## Confusões comuns

**"Tenho `SELECT`, então leio."** Só se os níveis de cima também estiverem abertos.

**"Vou pedir para um colega rodar a consulta."** Você receberia dados que talvez não pudesse ver, e o registro mostraria outra pessoa.

**"Exporto para uma planilha e compartilho."** O dado sai do controle. Ninguém mais sabe quem leu, e a cópia envelhece.

**"O relatório usa o meu token, e funciona."** Funciona até o token vencer ou você mudar de área.

## O que levar daqui

- Ler exige `USE CATALOG`, `USE SCHEMA` e `SELECT`, mais o uso de um warehouse.
- Uma permissão no esquema vale para todas as tabelas dele, inclusive as futuras.
- Um pedido claro diz tabela, permissão, motivo, forma de uso e prazo.
- Com uma pessoa presente, OAuth. Para automação, entidade de serviço.
- Token pessoal é senha. Se vazou, a primeira ação é revogar.
