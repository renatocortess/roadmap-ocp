---
titulo: Acessos, tokens e OAuth
resumo: Entender quais permissões uma consulta exige, pedir acesso do jeito certo e tratar tokens como senhas.
nivel: intermediario
tipo: aula
duracaoMin: 65
objetivos:
  - Listar as permissões necessárias para ler uma tabela no Unity Catalog
  - Escrever um pedido de acesso completo e com o mínimo necessário
  - Escolher entre login OAuth, entidade de serviço e token pessoal
  - Agir corretamente quando um token vaza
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
    descricao: Como solicitar uma permissão pela tela e acompanhar a resposta.
    tipo: documentacao
  - titulo: Tokens de acesso pessoal (legado)
    url: https://learn.microsoft.com/pt-br/azure/databricks/dev-tools/auth/pat
    descricao: Validade, escopos e revogação, com a recomendação de preferir OAuth.
    tipo: documentacao
  - titulo: Autorizar o acesso do usuário com OAuth
    url: https://learn.microsoft.com/pt-br/azure/databricks/dev-tools/auth/oauth-u2m
    descricao: Como funciona o login pelo navegador para ferramentas e linha de comando.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Você recebeu `SELECT` na tabela `vendas.ouro.pedidos`, mas a consulta falha por falta de permissão. O que provavelmente falta?"
    opcoes:
      - texto: "`MODIFY` na tabela."
        explicacao: "`MODIFY` serve para alterar dados. Não é preciso para ler."
      - texto: "`USE CATALOG` em `vendas` e `USE SCHEMA` em `vendas.ouro`."
        correta: true
        explicacao: "Ler exige passar pelos níveis de cima. O `SELECT` abre a tabela, e os outros dois abrem o caminho até ela."
      - texto: "Ser administrador do ambiente."
        explicacao: "Não é necessário, e pedir isso para ler uma tabela seria um excesso."
  - tipo: quiz
    enunciado: "Um script noturno, sem ninguém na frente, precisa ler dados do Databricks. Qual identidade usar?"
    opcoes:
      - texto: "O token pessoal de quem escreveu o script."
        explicacao: "O script para quando a pessoa sai ou o token vence, e roda com tudo o que ela pode ver."
      - texto: "O login de um colega que tem mais acesso."
        explicacao: "Usar a identidade de outra pessoa quebra o registro de quem fez o quê e, em geral, a política da empresa."
      - texto: "O seu login OAuth, deixando o navegador aberto."
        explicacao: "Esse fluxo é para quando há uma pessoa presente. Não serve para uma tarefa automática."
      - texto: "Uma entidade de serviço, com permissão só no que o script lê."
        correta: true
        explicacao: "É uma identidade feita para automação. Não depende de uma pessoa e pode ter apenas o acesso necessário."
  - tipo: quiz
    enunciado: "Você percebeu que um token seu foi enviado ao GitHub em um commit de ontem. O que fazer primeiro?"
    opcoes:
      - texto: "Revogar o token e avisar o responsável."
        correta: true
        explicacao: "Só a revogação tira o valor do token. Depois vêm a troca nos lugares que o usavam e a limpeza do repositório."
      - texto: "Apagar a linha e fazer um novo commit."
        explicacao: "O token continua no histórico do Git e continua válido. Isso pode vir depois, mas não resolve."
      - texto: "Tornar o repositório privado."
        explicacao: "Quem já copiou o token segue com acesso. Fechar a porta não troca a chave."
  - tipo: pratico
    enunciado: |
      Escreva o pedido de acesso para este caso: você vai montar um relatório semanal no Power BI com o total de solicitações por área, e a tabela é `operacoes.ouro.solicitacoes`.

      Está pronto quando quem aprova puder responder "sim" ou "não" sem fazer nenhuma pergunta.
    solucao: |
      Um exemplo que funciona:

      ```text
      Assunto: acesso de leitura a operacoes.ouro.solicitacoes

      Preciso de leitura na tabela operacoes.ouro.solicitacoes para montar o
      relatório semanal de solicitações por área, pedido por Bruno (Financeiro).

      Permissões:
      - USE CATALOG em operacoes
      - USE SCHEMA em operacoes.ouro
      - SELECT em operacoes.ouro.solicitacoes
      - CAN USE em um SQL warehouse (qual vocês indicam?)

      Uso: leitura pelo Power BI, em modo Import, uma vez por semana.
      Prazo: até 30/06. O relatório não mostra nomes de pessoas.
      ```

      Repare no que torna o pedido fácil de aprovar: o objeto exato, o motivo, o mínimo necessário, a forma de uso e um prazo. "Preciso de acesso ao Databricks" não permite decidir nada.
---

Você acha a tabela certa, escreve a consulta e recebe uma mensagem de permissão negada. Ou o contrário: alguém resolve o seu problema mandando um token pelo chat. O primeiro caso é o sistema funcionando. O segundo é um incidente de segurança. Saber como o acesso é organizado evita as duas dores.

## Três permissões para ler uma tabela

No Unity Catalog, ler `vendas.ouro.pedidos` exige passar por três portas:

| Permissão | Onde | O que libera |
|---|---|---|
| `USE CATALOG` | `vendas` | Entrar no catálogo |
| `USE SCHEMA` | `vendas.ouro` | Entrar no esquema |
| `SELECT` | `vendas.ouro.pedidos` | Ler os dados |

Para rodar a consulta, você também precisa de permissão para usar um **SQL warehouse** (`CAN USE`), que é controlada à parte.

As permissões são herdadas de cima para baixo: um `SELECT` no esquema vale para todas as tabelas dele, inclusive as futuras. Existe ainda a `BROWSE`, que deixa ver que a tabela existe, com nome e descrição, sem mostrar os dados. Se você consegue abrir a página da tabela mas não a amostra, provavelmente é esse o caso.

Para ver as permissões de um objeto:

```sql
SHOW GRANTS ON TABLE workspace.default.solicitacoes_treino;
```

E é assim que o dono concede acesso. Repare que o destino é um **grupo**:

```sql
GRANT USE CATALOG ON CATALOG vendas TO `analistas`;
GRANT USE SCHEMA ON SCHEMA vendas.ouro TO `analistas`;
GRANT SELECT ON TABLE vendas.ouro.pedidos TO `analistas`;
```

Os nomes são fictícios: o bloco serve para leitura, e não para execução. Conceder para grupos facilita a vida de todos. Quando alguém muda de time, basta tirar a pessoa do grupo.

## Pedir acesso

Quando uma consulta falha por permissão, a mensagem pode trazer a opção de **solicitar acesso**, com as tabelas já preenchidas. Ela também existe na página da tabela, no Catálogo. Algumas empresas usam outro caminho, como um chamado. Confirme com o mentor qual é o da sua.

Um bom pedido diz cinco coisas:

1. **O quê**: o nome completo da tabela.
2. **Qual permissão**: leitura, quase sempre.
3. **Para quê**: o relatório ou a pergunta.
4. **Como**: consulta manual, Power BI, aplicação.
5. **Até quando**.

Peça o mínimo. É o princípio do **menor privilégio**: quem só lê não precisa poder alterar. Se algo der errado com a sua conta, o estrago fica do tamanho do seu acesso.

## Como uma ferramenta prova quem você é

No navegador, você faz login. Já o Power BI ou um script precisa de outra forma de provar a identidade:

| Forma | O que é | Use para |
|---|---|---|
| **OAuth do usuário** | Você entra pelo navegador, e a ferramenta recebe uma credencial curta, renovada sozinha | Power BI, editor de código, linha de comando |
| **Entidade de serviço** (service principal) | Uma identidade de máquina, com permissões próprias | APIs, tarefas agendadas, integrações |
| **Token de acesso pessoal** (PAT) | Um texto longo que vale como a sua senha | Só quando a ferramenta não aceita OAuth |

A Databricks trata o token pessoal como método **legado** e recomenda OAuth sempre que possível. O motivo é simples: uma credencial OAuth vence em cerca de uma hora, e um token pessoal pode valer por meses. Quem o encontrar age como se fosse você.

## Se precisar mesmo de um token

Alguns casos ainda exigem. Confirme com o mentor se a empresa permite. Depois:

1. No Databricks, clique no seu nome, **Settings**, **Desenvolvedor**, **Tokens de acesso**, **Gerenciar**.
2. Dê um nome que diga onde ele será usado, como `power-bi-relatorio-semanal`.
3. Defina a **menor validade** que atenda. Não deixe no máximo.
4. Limite o **escopo**. Para Power BI e similares, a opção **BI Tools** permite apenas consultas de leitura.
5. Copie na hora e guarde em um cofre de senhas ou em uma variável de ambiente.

Um token **nunca** vai para código, notebook, planilha, e-mail, chat, captura de tela ou repositório Git. Também não se empresta: se um colega precisa de acesso, ele pede o dele. Com o seu token, tudo o que ele fizer fica registrado no seu nome.

## Se um token vazar

Aja nesta ordem, sem tentar esconder:

1. **Revogue** o token na mesma tela em que o criou.
2. **Avise** o mentor ou a segurança, com o horário e o lugar onde ele apareceu.
3. **Troque** a credencial nos lugares que a usavam.
4. **Limpe** o rastro. Apagar a mensagem ou a linha do código não substitui a revogação.

Avisar em cinco minutos é um contratempo. Descobrir em cinco semanas é um incidente.

## Erros comuns

**Pedir "acesso ao Databricks".** Quem aprova não sabe o que liberar. Diga a tabela.

**Pedir para um colega rodar a consulta para você.** Você recebe dados que talvez não pudesse ver. Peça o seu acesso.

**Token pessoal em relatório de produção.** O relatório para quando o token vence ou quando a pessoa muda de área. Use OAuth ou uma entidade de serviço.

**Copiar dados para contornar a permissão.** Exportar para uma planilha e compartilhar tira o dado do controle. Se outra pessoa precisa, ela pede acesso à tabela.

## O que levar daqui

- Ler exige `USE CATALOG`, `USE SCHEMA` e `SELECT`, mais o uso de um warehouse.
- Peça o mínimo, com tabela, motivo, forma de uso e prazo.
- Prefira OAuth; para automação, entidade de serviço.
- Token pessoal é senha: validade curta, escopo limitado e nunca compartilhado.
- Vazou? Revogue primeiro, avise em seguida.
