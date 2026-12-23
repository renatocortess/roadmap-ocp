---
titulo: "Segurança em nível de linha (RLS)"
resumo: Mostrar a cada pessoa só as linhas que ela pode ver, com regra fixa ou pelo e-mail de quem abre o relatório.
nivel: avancado
tipo: aula
duracaoMin: 110
objetivos:
  - Criar uma função de RLS estática e uma dinâmica
  - Testar o relatório como outra pessoa no Desktop e no service
  - Explicar a quem a RLS se aplica em um workspace
  - Reconhecer o que a RLS não protege
videos:
  - youtubeId: "DvzajT_EgdE"
    titulo: "Como Fazer Segurança Dinâmica no Power BI (RLS)"
    canal: "FOCO ANALÍTICO"
    idioma: pt
    duracaoSeg: 550
    descricao: "Cria a regra dinâmica com USERPRINCIPALNAME, a mesma função usada nesta aula."
  - youtubeId: "iOlwt1rJ_f4"
    titulo: "Como restringir ACESSO POR USUÁRIO no Power BI com RLS (passo a passo)"
    canal: "Lean Solutions"
    idioma: pt
    duracaoSeg: 352
    descricao: "Usa uma tabela que liga gestor e vendedor, parecida com a nossa tabela de acesso. Ele usa USERNAME; aqui preferimos USERPRINCIPALNAME, que tem o mesmo formato no Desktop e no service."
referencias:
  - titulo: RLS (segurança em nível de linha) com o Power BI
    url: https://learn.microsoft.com/pt-br/fabric/security/service-admin-row-level-security
    descricao: Como criar funções, atribuir pessoas, testar e quais são as limitações.
    tipo: documentacao
  - titulo: Diretrizes de RLS no Power BI Desktop
    url: https://learn.microsoft.com/pt-br/power-bi/guidance/rls-guidance
    descricao: Boas práticas de desenho, desempenho e quando evitar a RLS.
    tipo: documentacao
  - titulo: Função USERPRINCIPALNAME
    url: https://learn.microsoft.com/pt-br/dax/userprincipalname-function-dax
    descricao: O que a função devolve e em que formato.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Você criou a função `Europa`, publicou e adicionou Bruno a ela. Bruno é **Colaborador** do workspace e continua vendo todos os territórios. Por quê?"
    opcoes:
      - texto: "Porque a regra só passa a valer depois da próxima atualização agendada dos dados."
        explicacao: "A regra é aplicada na consulta. Não depende de nova carga."
      - texto: "Porque a RLS não restringe quem pode editar o conteúdo."
        correta: true
        explicacao: "Ela vale para Visualizador. Administrador, Membro e Colaborador enxergam tudo. Bruno deveria ser Visualizador ou acessar pelo aplicativo."
      - texto: "Porque uma pessoa só pode estar em uma função."
        explicacao: "Pode estar em várias, e aí vê a união do que cada uma permite."
  - tipo: quiz
    enunciado: "Carla está em duas funções: `Europa` e `Pacífico`. O que ela vê?"
    opcoes:
      - texto: "As linhas da Europa e as do Pacífico."
        correta: true
        explicacao: "Funções se somam. É o contrário da ideia de que uma negação sempre vence, e por isso uma função ampla demais anula as outras."
      - texto: "Nada, porque nenhuma linha é dos dois grupos."
        explicacao: "Seria assim se as regras fossem cruzadas. O Power BI faz a união."
      - texto: "Só as da primeira função em ordem alfabética."
        explicacao: "A ordem das funções não importa."
  - tipo: quiz
    enunciado: "A coluna `CustoPadrao` não pode ser vista pela equipe de vendas. A RLS resolve?"
    opcoes:
      - texto: "Sim, com a regra `[CustoPadrao] = BLANK()` aplicada na tabela `Produto`."
        explicacao: "Essa regra esconderia os produtos que têm custo, com as vendas deles. Ela filtra linhas, e não a coluna."
      - texto: "Sim, basta ocultar a coluna no modelo."
        explicacao: "Ocultar tira a coluna da lista de campos. Não é um controle de segurança, e quem tem permissão de criação pode chegar a ela."
      - texto: "Não. A RLS filtra linhas, e não colunas, tabelas ou medidas."
        correta: true
        explicacao: "Se a informação não pode ser vista, o caminho mais seguro é não colocá-la no modelo que esse público usa."
  - tipo: pratico
    enunciado: |
      Implemente a RLS dinâmica por território com a tabela `AcessoTerritorio`. Cadastre dois e-mails fictícios: `ana@exemplo.com` com o território 6 e `bruno@exemplo.com` com os territórios 7 e 8.

      Está pronto quando, em **Exibir como**:

      - Ana vê 16.355.770,45 em `[Total vendas]`;
      - Bruno vê 12.166.963,24;
      - um e-mail que não está na tabela não vê venda nenhuma.
    solucao: |
      A tabela `AcessoTerritorio`, criada em **Inserir dados**, tem três linhas:

      | Email | TerritorioID |
      |---|---|
      | ana@exemplo.com | 6 |
      | bruno@exemplo.com | 7 |
      | bruno@exemplo.com | 8 |

      Na função `PorTerritorio`, a regra em `Territorio`:

      ```dax
      [TerritorioID]
          IN CALCULATETABLE(
              VALUES(AcessoTerritorio[TerritorioID]),
              AcessoTerritorio[Email] = USERPRINCIPALNAME()
          )
      ```

      E a regra em `AcessoTerritorio`:

      ```dax
      [Email] = USERPRINCIPALNAME()
      ```

      Para testar: **Modelagem > Exibir como**, marque **Outro usuário**, digite o e-mail e marque também a função `PorTerritorio`. Sem marcar a função, a regra não é aplicada.

      O território 6 é Canada. Os territórios 7 e 8 são France (7.251.555,65) e Germany (4.915.407,60).

      O terceiro teste é o mais importante. Se um e-mail desconhecido vê tudo, a regra está aberta por padrão, e isso precisa ser corrigido antes de publicar.
---

O relatório de vendas agradou, e agora cada gerente regional quer o seu, vendo só a própria região. Dez cópias do arquivo significam dez lugares para corrigir. Com **segurança em nível de linha** (RLS, de *row-level security*), o relatório é um só, e o modelo entrega a cada pessoa as linhas que ela pode ver.

## Como funciona: um filtro que a pessoa não tira

Você cria uma **função**, que é um nome com uma regra em DAX aplicada a uma tabela. A regra é testada linha a linha, e só fica o que der verdadeiro. Depois, associa pessoas à função.

O filtro entra no contexto de todas as medidas, antes de qualquer cálculo, e nenhuma fórmula o remove. Nem `REMOVEFILTERS` traz de volta o que a RLS escondeu.

Aplique a regra na **dimensão**, e não no fato. O relacionamento leva o filtro até `Vendas`, como em qualquer seleção, e a regra é avaliada em dez territórios em vez de 121 mil itens.

## RLS estática: a regra tem o valor escrito

1. **Modelagem > Gerenciar funções > Novo**. Nome: `Europa`.
2. Selecione a tabela `Territorio` e mude para o editor DAX.
3. Escreva a regra e salve:

```dax
[Grupo] = "Europe"
```

4. Para testar, **Modelagem > Exibir como** e marque `Europa`. O total deve cair de 109.846.381,40 para 19.837.684,28. Clique em **Parar exibição** para voltar.

É simples e fica trabalhosa rápido: dez regiões pedem dez funções. Use quando houver poucos grupos, que quase não mudam.

## RLS dinâmica: a regra descobre quem está olhando

`USERPRINCIPALNAME()` devolve o identificador de quem abriu o relatório, no formato de e-mail. Com uma tabela que diz quem vê o quê, uma única função atende todos.

Crie `AcessoTerritorio` com as colunas `Email` e `TerritorioID`. Uma pessoa pode ter várias linhas. Não ligue essa tabela a nenhuma outra. A regra vai em `Territorio`:

```dax
[TerritorioID]
    IN CALCULATETABLE(
        VALUES(AcessoTerritorio[TerritorioID]),
        AcessoTerritorio[Email] = USERPRINCIPALNAME()
    )
```

Leia assim: mantenha o território se ele estiver na lista de territórios do e-mail de quem está olhando.

Acrescente na mesma função uma regra em `AcessoTerritorio`, para que uma pessoa não consiga listar os acessos das outras:

```dax
[Email] = USERPRINCIPALNAME()
```

Quem não está na tabela não vê nada. É esse o comportamento que você quer: na dúvida, fechado.

Em um projeto real, essa tabela vem de um banco ou de uma lista do SharePoint que alguém mantém. Digitada no Desktop, cada mudança de equipe exigiria nova publicação.

## Associar pessoas no service

As regras vão junto com a publicação. As pessoas, não:

1. No workspace, abra **Mais opções** do modelo semântico e escolha **Segurança**.
2. Selecione a função e adicione e-mails ou grupos. Grupos de segurança e listas de distribuição funcionam. Grupos do Microsoft 365 não são aceitos.
3. Em **Mais opções** ao lado da função, use **Testar como função**.

Mesmo na RLS dinâmica é preciso adicionar as pessoas à função. O mais prático é um grupo com todos os leitores. A tabela de acesso decide as linhas de cada um.

## A quem a RLS se aplica

| Como a pessoa acessa | A RLS restringe? |
|---|---|
| Visualizador do workspace | Sim |
| Aplicativo, só leitura | Sim |
| Visualizador com permissão de criação no modelo | Sim |
| Colaborador, Membro ou Administrador | **Não** |
| Quem recebeu o arquivo `.pbix` | **Não** |

As duas últimas linhas explicam a maior parte dos vazamentos. Quem edita o modelo pode ler tudo, e quem tem o arquivo tem os dados.

## O que a RLS não protege

- **Colunas, tabelas e medidas.** Ela só filtra linhas.
- **Informação deduzida.** Se um texto fixo traz o total da empresa, e a pessoa vê o da região dela, a diferença conta o resto.
- **Dados que já saíram.** Exportações e capturas de tela não têm filtro.
- **O banco de origem.** Quem tem acesso ao SQL Server lê tudo por lá.

Se o dado é realmente sigiloso para aquele público, não o coloque no modelo.

## Erros comuns

**Regra que libera o inesperado.** Uma expressão como `IF(condição, filtro, TRUE())` mostra tudo a quem não foi previsto. Escreva a regra de modo que o caso não previsto devolva falso.

**Somar funções sem querer.** Quem está em duas funções vê a união. Uma função ampla de teste, esquecida em produção, anula a restrição.

**Medidas com `USERELATIONSHIP`.** A documentação avisa que, com RLS, essa função pode causar erros inesperados. Se você tem a medida `Vendas por envio`, teste-a com a função ativa. A alternativa é uma segunda tabela de datas.

**E-mail diferente do identificador.** `USERPRINCIPALNAME()` devolve o login, que pode não ser igual ao e-mail. Coloque a função em um cartão de teste e veja o que aparece no service.

**Testar só com a sua conta.** Você costuma ser administrador, então verá tudo e concluirá que não funciona. Use **Testar como função** e, antes de liberar, peça a uma pessoa real que confira.

## O que levar daqui

- RLS é um filtro por linha, aplicado antes de qualquer medida, que o leitor não remove.
- Coloque a regra na dimensão e deixe o relacionamento levá-la ao fato.
- Com `USERPRINCIPALNAME()` e uma tabela de acesso, uma função atende todos.
- Ela só vale para quem lê. Quem edita ou tem o `.pbix` vê tudo.
- Teste também com quem não deveria ver nada.
