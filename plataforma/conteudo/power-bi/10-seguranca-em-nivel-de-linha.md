---
titulo: "Segurança em nível de linha (RLS)"
resumo: Entender como o modelo entrega a cada pessoa só as linhas que ela pode ver, com regra fixa ou pelo login, e o que essa proteção não cobre.
nivel: avancado
tipo: aula
duracaoMin: 60
objetivos:
  - Diferenciar uma regra de RLS estática de uma dinâmica
  - Prever o que cada pessoa vê a partir da regra e da tabela de acesso
  - Explicar a quem a RLS se aplica em um workspace
  - Reconhecer o que a RLS não protege
videos:
  - youtubeId: "DvzajT_EgdE"
    titulo: "Como Fazer Segurança Dinâmica no Power BI (RLS)"
    canal: "FOCO ANALÍTICO"
    idioma: pt
    duracaoSeg: 550
    descricao: "Mostra a regra dinâmica com USERPRINCIPALNAME, a mesma função explicada nesta aula. Repare no que muda na tela quando a pessoa que olha é outra."
  - youtubeId: "iOlwt1rJ_f4"
    titulo: "Como restringir ACESSO POR USUÁRIO no Power BI com RLS (passo a passo)"
    canal: "Lean Solutions"
    idioma: pt
    duracaoSeg: 352
    descricao: "Usa uma tabela que liga gestor e vendedor, parecida com a tabela de acesso desta aula. Ele usa USERNAME; aqui preferimos USERPRINCIPALNAME, que tem o mesmo formato no Desktop e no service."
referencias:
  - titulo: RLS (segurança em nível de linha) com o Power BI
    url: https://learn.microsoft.com/pt-br/fabric/security/service-admin-row-level-security
    descricao: Como funcionam as funções, a quem se aplicam e quais são as limitações.
    tipo: documentacao
  - titulo: Diretrizes de RLS no Power BI Desktop
    url: https://learn.microsoft.com/pt-br/power-bi/guidance/rls-guidance
    descricao: Boas práticas de desenho, desempenho e quando evitar a RLS.
    tipo: documentacao
  - titulo: Função USERPRINCIPALNAME
    url: https://learn.microsoft.com/pt-br/dax/userprincipalname-function-dax
    descricao: O que a função devolve e em que formato.
    tipo: documentacao
  - titulo: Proteger o acesso a dados no Power BI (Microsoft Learn)
    url: https://learn.microsoft.com/pt-br/training/modules/row-level-security-power-bi/
    descricao: Unidades em português sobre o método estático, o dinâmico e a segurança de objetos, que esconde colunas e tabelas. Termina com "Teste seus conhecimentos". Pule a unidade de exercício, que pede o Desktop.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: |
      A regra dinâmica da aula está publicada, e os três são leitores, incluídos na função. A tabela de acesso e as vendas por território são estas:

      | Email | TerritorioID |
      |---|---|
      | ana@exemplo.com | 1 |
      | bruno@exemplo.com | 2 |
      | bruno@exemplo.com | 3 |

      | TerritorioID | Vendas |
      |---|---|
      | 1 | 1.400 |
      | 2 | 1.600 |
      | 3 | 1.000 |

      Carla, `carla@exemplo.com`, abre o relatório. Que total ela vê?
    opcoes:
      - texto: "4.000, porque nenhuma linha da tabela a restringe."
        explicacao: "A tabela diz o que cada pessoa pode ver, e não o que ela não pode. Aplique a regra com o e-mail da Carla."
      - texto: "1.400, porque o primeiro território é o padrão."
        explicacao: "Não existe território padrão na regra. Ela procura o e-mail de quem está olhando."
      - texto: "Um erro de acesso negado ao abrir a página."
        explicacao: "Ela tem acesso ao relatório, e a página abre. A RLS age sobre as linhas."
      - texto: "Nada: os visuais ficam vazios."
        correta: true
        explicacao: "O e-mail dela não tem território na lista, então nenhuma linha passa na regra. É o comportamento desejado: na dúvida, fechado."
  - tipo: quiz
    enunciado: "A função `Sul` está publicada com Bruno dentro dela. Bruno é **Colaborador** do workspace e continua vendo todos os territórios. Por quê?"
    opcoes:
      - texto: "A regra só vale depois da próxima atualização dos dados."
        explicacao: "A regra é aplicada na consulta. Não depende de nova carga."
      - texto: "A RLS não restringe quem pode editar o conteúdo."
        correta: true
        explicacao: "Ela vale para quem só lê. Administrador, Membro e Colaborador enxergam tudo. Bruno deveria ser Visualizador ou entrar pelo aplicativo."
      - texto: "A regra deveria estar em `Vendas`, e não em `Territorio`."
        explicacao: "Colocar a regra na dimensão é o recomendado: o relacionamento leva o filtro ao fato."
      - texto: "Bruno precisa de uma licença maior para a regra valer."
        explicacao: "A licença decide se ele abre o conteúdo. Ela não liga nem desliga a regra."
  - tipo: quiz
    enunciado: "Carla está em duas funções: uma libera o Sudeste (1.400) e a outra, o Sul (1.600). Que total ela vê?"
    opcoes:
      - texto: "3.000"
        correta: true
        explicacao: "Funções se somam: 1.400 + 1.600. Por isso uma função ampla demais, esquecida em produção, anula as outras."
      - texto: "0"
        explicacao: "Seria assim se as duas regras precisassem valer ao mesmo tempo. O Power BI combina funções de outro jeito."
      - texto: "1.400"
        explicacao: "Não há uma função que vença a outra pela ordem ou pelo nome."
      - texto: "4.000"
        explicacao: "Isso incluiria o Nordeste, que nenhuma das duas funções libera."
  - tipo: quiz
    enunciado: "A coluna `CustoPadrao` não pode ser vista pela equipe de vendas. A RLS resolve?"
    opcoes:
      - texto: "Sim, com a regra `[CustoPadrao] = BLANK()` em `Produto`."
        explicacao: "Essa regra esconderia os produtos que têm custo, com as vendas deles."
      - texto: "Sim, desde que a coluna também seja ocultada no modelo."
        explicacao: "Ocultar tira a coluna da lista de campos, e isso não é controle de segurança. A RLS também não age sobre ela."
      - texto: "Não: a RLS filtra linhas, e não colunas."
        correta: true
        explicacao: "O caminho mais seguro é não ter o custo no modelo que esse público usa. Existe também a segurança de objetos, que é outro recurso."
  - tipo: quiz
    enunciado: "Ana só pode ver Santos, que vendeu 1.400 de um total de 4.000. Para ela, quanto mostra `DIVIDE([Total vendas], CALCULATE([Total vendas], REMOVEFILTERS(Territorio)))`?"
    opcoes:
      - texto: "35%"
        explicacao: "Isso é 1.400 / 4.000. O denominador só seria 4.000 se a medida enxergasse os outros territórios."
      - texto: "100%"
        correta: true
        explicacao: "`REMOVEFILTERS` não traz de volta o que a RLS escondeu. Para Ana, o total da empresa é 1.400, e a divisão dá 100%."
      - texto: "Em branco"
        explicacao: "O denominador existe: são as vendas que ela pode ver."
      - texto: "Erro, porque a medida tenta remover a segurança."
        explicacao: "A medida é válida e é calculada. O que muda é o alcance dela."
  - tipo: quiz
    enunciado: "O time quer dar a cada gerente a própria região. São 12 regiões, e os gerentes mudam de região com frequência. Qual desenho dá menos trabalho?"
    opcoes:
      - texto: "Doze cópias do relatório, uma por região."
        explicacao: "Cada correção teria que ser feita doze vezes. É o problema que a RLS veio resolver."
      - texto: "Doze funções estáticas, uma por região."
        explicacao: "Funciona, mas são doze regras para manter, e cada troca de gerente exige mexer nas pessoas de duas funções."
      - texto: "Uma função que libera todas as regiões, com filtros salvos por gerente."
        explicacao: "Um filtro que a pessoa pode tirar não é segurança."
      - texto: "Uma função dinâmica, com uma tabela de quem vê o quê."
        correta: true
        explicacao: "A regra é uma só e lê o login de quem olha. Quando um gerente muda, muda uma linha da tabela."
---

O relatório de vendas agradou, e agora cada gerente regional quer o seu, vendo só a própria região. Dez cópias do arquivo significam dez lugares para corrigir. Com **segurança em nível de linha** (RLS, de *row-level security*), o relatório é um só, e o modelo entrega a cada pessoa as linhas que ela pode ver.

## Um filtro que a pessoa não tira

No modelo se cria uma **função**, que é um nome com uma regra em DAX aplicada a uma tabela. A regra é testada linha a linha, e só fica o que der verdadeiro. Depois, pessoas são associadas à função.

O filtro entra no contexto de todas as medidas, antes de qualquer cálculo, e nenhuma fórmula o remove. Nem `REMOVEFILTERS` traz de volta o que a RLS escondeu.

A regra vai na **dimensão**, e não no fato. O relacionamento leva o filtro até `Vendas`, como em qualquer seleção. Na loja das aulas anteriores, a regra é avaliada em três territórios em vez de em cada venda.

## RLS estática: o valor está escrito na regra

A regra da função `Sul`, na tabela `Territorio`:

```dax
[Regiao] = "Sul"
```

O efeito, testado linha a linha:

| TerritorioID | Territorio | Regiao | Regra | Vendas |
|---|---|---|---|---|
| 1 | Santos | Sudeste | falso | 1.400 |
| 2 | Curitiba | Sul | verdadeiro | 1.600 |
| 3 | Recife | Nordeste | falso | 1.000 |

Quem está na função `Sul` vê um total de 1.600. Para essa pessoa, é como se Santos e Recife não existissem.

É simples e fica trabalhosa rápido: dez regiões pedem dez funções. Serve quando há poucos grupos, que quase não mudam.

## RLS dinâmica: a regra descobre quem está olhando

`USERPRINCIPALNAME()` devolve o login de quem abriu o relatório, no formato de e-mail. Com uma tabela que diz quem vê o quê, uma única função atende todos. A tabela `AcessoTerritorio`:

| Email | TerritorioID |
|---|---|
| ana@exemplo.com | 1 |
| bruno@exemplo.com | 2 |
| bruno@exemplo.com | 3 |

A regra, em `Territorio`:

```dax
[TerritorioID]
    IN CALCULATETABLE(
        VALUES(AcessoTerritorio[TerritorioID]),
        AcessoTerritorio[Email] = USERPRINCIPALNAME()
    )
```

Leia assim: mantenha o território se ele estiver na lista de territórios do e-mail de quem está olhando. O mesmo relatório, aberto por três pessoas:

| Quem abre | Territórios que passam | Total vendas |
|---|---|---|
| ana@exemplo.com | 1 | 1.400 |
| bruno@exemplo.com | 2 e 3 | 1.600 + 1.000 = 2.600 |
| carla@exemplo.com | nenhum | vazio |

A terceira linha é a mais importante. Quem não está na tabela não vê nada, e é esse o comportamento desejado: na dúvida, fechado.

A mesma função costuma ter uma segunda regra, na própria `AcessoTerritorio`, para que ninguém consiga listar os acessos dos outros:

```dax
[Email] = USERPRINCIPALNAME()
```

Em um caso real, essa tabela vem de um banco ou de uma lista que alguém mantém. Quando um gerente muda de região, muda uma linha.

## Regras no modelo, pessoas no service

As regras são publicadas junto com o modelo. A associação de pessoas às funções é feita no service. Mesmo na RLS dinâmica as pessoas precisam estar na função. O mais prático é um grupo com todos os leitores: a função aplica a regra, e a tabela decide as linhas de cada um.

Se uma pessoa está em **duas funções**, ela vê a união do que as duas liberam. Funções somam, nunca subtraem.

## A quem a RLS se aplica

| Como a pessoa acessa | A RLS restringe? |
|---|---|
| Visualizador do workspace | Sim |
| Aplicativo, só leitura | Sim |
| Colaborador, Membro ou Administrador | **Não** |
| Quem recebeu o arquivo `.pbix` | **Não** |

As duas últimas linhas explicam a maior parte dos vazamentos. Quem edita o modelo pode ler tudo, e quem tem o arquivo tem os dados.

## O que a RLS não protege

- **Colunas, tabelas e medidas.** Ela só filtra linhas. Para esconder um objeto existe outro recurso, a segurança em nível de objeto.
- **Informação deduzida.** Se um texto fixo na página traz o total da empresa, 4.000, e Ana vê 1.400, a diferença conta o resto.
- **Dados que já saíram.** Exportações e capturas de tela não têm filtro.
- **O banco de origem.** Quem tem acesso ao SQL Server lê tudo por lá.

Se o dado é realmente sigiloso para aquele público, o lugar dele não é esse modelo.

## Confusões comuns

**"Testei com a minha conta e a regra não funciona."** Quem criou o relatório costuma ser administrador do workspace e vê tudo. O teste precisa ser feito como outra pessoa, e o Power BI tem uma visualização para isso.

**"Se a pessoa não estiver prevista, mostro tudo."** Uma regra como `IF(condição, filtro, TRUE())` libera o que ninguém planejou. O caso não previsto deve devolver falso.

**"O e-mail está certo na tabela, mas ela não vê nada."** `USERPRINCIPALNAME()` devolve o **login**, que pode ser diferente do e-mail que a pessoa usa.

**"Ocultei a página, então ninguém vê os dados."** Ocultar página ou coluna muda a aparência. Segurança é o que o modelo se recusa a entregar.

## O que levar daqui

- RLS é um filtro por linha, aplicado antes de qualquer medida, que o leitor não remove.
- A regra fica na dimensão, e o relacionamento a leva ao fato.
- Com `USERPRINCIPALNAME()` e uma tabela de acesso, uma função atende todos.
- Ela só vale para quem lê. Quem edita ou tem o `.pbix` vê tudo.
- O teste que mais importa é o de quem não deveria ver nada.
