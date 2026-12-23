---
titulo: "Testar de ponta a ponta e documentar"
resumo: Montar um roteiro de testes com casos de sucesso e de erro, revisar a segurança e escrever um README que dispense você.
nivel: avancado
tipo: aula
duracaoMin: 180
objetivos:
  - Escrever casos de teste com preparação, ação e resultado esperado
  - Cobrir falhas de permissão, de prazo e de dados, além do caminho feliz
  - Revisar permissões, segredos e dados reais antes da entrega
  - Escrever um README com decisões, operação e limitações
videos:
  - youtubeId: "XCkbZIeOU1k"
    titulo: "Aprenda na prática: Cenário, caso e script de Teste"
    canal: "Priscilla de Araujo"
    idioma: pt
    duracaoSeg: 595
    descricao: "Diferencia cenário, caso e script de teste com um exemplo prático. Curto e direto, bom para antes de montar o roteiro."
  - youtubeId: "ef-78uxqFig"
    titulo: "Como fazer uma boa documentação (README.md) nos seus projetos do GitHub"
    canal: "Stephanie Cardoso"
    idioma: pt
    duracaoSeg: 2123
    descricao: "Constrói um README do começo ao fim e mostra o que cada seção deve responder. Assista antes de escrever o seu."
referencias:
  - titulo: Lista de verificação de segurança do Power Platform
    url: https://learn.microsoft.com/pt-br/power-platform/well-architected/security/checklist
    descricao: Recomendações oficiais de segurança, com um artigo para cada item.
    tipo: documentacao
  - titulo: Tratamento de erros no Power Automate
    url: https://learn.microsoft.com/pt-br/power-automate/guidance/coding-guidelines/error-handling
    descricao: O que configurar no fluxo para que os casos de erro tenham destino.
    tipo: documentacao
  - titulo: Sobre READMEs
    url: https://docs.github.com/pt/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes
    descricao: O que um README costuma responder e como o GitHub o exibe.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Qual destes é um caso de teste completo?"
    opcoes:
      - texto: "Testar se a recusa funciona corretamente em todas as situações possíveis do fluxo de aprovação."
        explicacao: "Não diz o que fazer nem o que esperar. Duas pessoas testariam coisas diferentes."
      - texto: "Bruno recusa a solicitação."
        explicacao: "É só a ação. Falta o estado inicial e o que deveria acontecer."
      - texto: "Com uma solicitação `Em análise`, Bruno recusa com comentário. Esperado: Status `Recusada` e Ana recebe o comentário."
        correta: true
        explicacao: "Tem a preparação, a ação e um resultado que se confere. Quem nunca viu o projeto consegue executar."
  - tipo: quiz
    enunciado: "Uma senha foi enviada por engano em um commit do repositório. Você apagou a linha e fez outro commit. Está resolvido?"
    opcoes:
      - texto: "Não. A senha continua no histórico e precisa ser trocada."
        correta: true
        explicacao: "Qualquer pessoa com acesso ao repositório lê commits antigos. Troque a senha primeiro e avise o mentor. Limpar o histórico vem depois."
      - texto: "Sim, porque o arquivo atual não mostra mais a senha a ninguém."
        explicacao: "O arquivo atual é só a última versão. O Git guarda todas."
      - texto: "Sim, desde que o repositório seja privado."
        explicacao: "Privado reduz quem vê, mas não elimina. Todos os colaboradores e clones têm a senha."
  - tipo: quiz
    enunciado: "Todos os testes passaram com a sua conta, que é dona do app, da lista e do fluxo. O que ainda não foi testado?"
    opcoes:
      - texto: "O desempenho do app em redes lentas."
        explicacao: "Pode valer a pena testar, mas há uma lacuna bem maior e mais provável."
      - texto: "O que acontece com quem tem menos permissão."
        correta: true
        explicacao: "A dona vê e pode tudo. Erros de acesso e dados expostos só aparecem com uma conta comum."
      - texto: "Se as fórmulas do app têm a sintaxe certa."
        explicacao: "Se o app abriu e salvou, a sintaxe está certa."
  - tipo: pratico
    enunciado: |
      Monte o arquivo `testes.md` com pelo menos **dez** casos, sendo no mínimo **cinco** de erro ou exceção. Peça a outra pessoa que execute o roteiro sem a sua ajuda e registre o resultado de cada caso.

      Está pronto quando todos os casos tiverem resultado e data, e cada falha tiver uma correção ou uma limitação escrita no README.
    solucao: |
      Um roteiro possível:

      | Nº | Preparação e ação | Resultado esperado |
      |---|---|---|
      | 1 | Ana cria um pedido completo no app | Item na lista, Status `Aberta` |
      | 2 | Aguardar o fluxo | Status `Em análise` e um único pedido a Bruno |
      | 3 | Bruno aprova | Status `Aprovada`, e Ana é avisada |
      | 4 | Bruno recusa outro, com comentário | Status `Recusada`, e Ana lê o comentário |
      | 5 | Atualizar o relatório | Totais por status iguais aos da lista |
      | 6 | Salvar sem Título | O app não salva e diz o que falta |
      | 7 | Tocar duas vezes rápido em Salvar | Um item só |
      | 8 | Ninguém responde no prazo (use 5 minutos) | O responsável é avisado, e o Status segue `Em análise` |
      | 9 | Solicitante sem gerente cadastrado | O pedido vai ao aprovador reserva |
      | 10 | Pessoa sem acesso à lista abre o app | Mensagem clara, sem dados à mostra |
      | 11 | Celular sem internet ao salvar | Aviso de falha, e o texto digitado continua na tela |

      Ao entregar o roteiro, não explique nada. Cada pergunta que a pessoa fizer é uma frase que falta no documento.
---

Você criou uma solicitação, aprovou, viu no relatório. Funciona. Na apresentação, alguém recusa sem comentário, ou o gestor está de férias, ou o celular perde a rede. Você testou o caminho feliz, e o time vai usar todos os outros.

## Um caso de teste tem três partes

- **Preparação**: em que estado as coisas começam.
- **Ação**: o que a pessoa faz, uma coisa só.
- **Resultado esperado**: o que se vê se deu certo.

O resultado se escreve **antes** de testar. Quem escreve depois descreve o que aconteceu, e tudo parece correto.

Seus critérios de pronto já são metade do roteiro. Para cada "quando… então…", crie o caso. Depois pergunte: e se não?

## Onde procurar os casos que faltam

Percorra o diagrama e provoque uma falha em cada seta:

| Ligação | Caso feliz | Casos que quebram |
|---|---|---|
| Pessoa e app | Preenche e salva | Campo vazio, toque duplo, sem internet |
| App e lista | O item é criado | Sem permissão, área apagada |
| Lista e fluxo | Dispara uma vez | Fluxo desligado, item criado com outro status |
| Fluxo e gestor | Aprova | Recusa, não responde, não tem gerente |
| Lista e relatório | Os totais batem | Carga falhou, status sem nenhum item |

Não é preciso cobrir tudo. Dê prioridade ao que é provável e ao que causa mais dano. Um pedido que some é pior que um texto desalinhado.

## Executar e registrar

1. Limpe os dados de teste e crie um conjunto conhecido, com uns 15 itens distribuídos entre os quatro status.
2. Use **duas contas**: uma dona e uma comum. Se não tiver, peça ajuda a um colega.
3. Encurte o prazo da aprovação para 5 minutos nos testes. Anote para devolver o valor real depois.
4. Execute na ordem e anote na hora:

```text
| Nº | Resultado | Data | Quem | Observação |
|----|-----------|-------|-------|------------|
| 1  | Passou    | 14/12 | Bruno |            |
| 8  | Falhou    | 14/12 | Bruno | Sem aviso; faltava tratar o tempo limite |
| 8  | Passou    | 15/12 | Bruno | Corrigido no Switch |
```

Mantenha a linha que falhou. Ela mostra que o teste serve para alguma coisa.

Depois de corrigir, repita o caso **e os vizinhos**. Uma correção no fluxo pode ter mudado a recusa sem você notar.

## Checklist de segurança

Responda a cada item com "sim", "não" ou "confirmar com o mentor":

**Permissões**
- Cada pessoa tem só o acesso de que precisa na lista, no app, no fluxo e no workspace?
- Alguém do time tem acesso de dono além de você?
- O que está escondido no app também está protegido na lista? Ocultar um botão não protege o dado.
- Se o relatório usa RLS, os leitores são Visualizadores?

**Segredos**
- Não há senha, chave ou cadeia de conexão no código, no README ou em capturas?
- O `.env` está no `.gitignore`, e existe um `.env.example` sem valores?
- Se algo vazou, foi **trocado**, e não só apagado?

**Dados**
- Os dados de teste são fictícios, inclusive nas imagens?
- O relatório mostra nomes só onde é necessário?
- O arquivo versionado não carrega dados reais? Um `.pbix` importado leva os dados junto.

**Plataforma**
- Os conectores usados são permitidos pela política de dados do ambiente?
- O fluxo e as conexões usam uma conta que sobrevive à sua saída?

## Um README que dispense você

Escreva para quem vai manter a solução daqui a seis meses, sem poder perguntar nada:

```text
# Solicitações internas

## O problema
Uma frase. Quem usa e para quê.

## Como funciona
O diagrama e um parágrafo.

## Onde está cada peça
| Peça | Onde | Responsável |

## Decisões
Contexto, opções, escolha, o que se perde, quando revisar.

## Como operar
O que fazer se a aprovação não chegar.
O que fazer se o relatório estiver desatualizado.
Como trocar o aprovador reserva.

## Testes
Link para testes.md e a data da última execução.

## Limitações conhecidas
O que não faz e o que pode falhar.
```

As seções que mais ajudam são as que mais faltam: **Decisões**, **Como operar** e **Limitações**. Escrever uma limitação não diminui o trabalho. Mostra que você sabe onde ele termina.

Endereços internos e nomes reais podem não ser permitidos no repositório. Confirme com o mentor o que vai para o README e o que fica em um local interno.

## Erros comuns

**Testar e corrigir ao mesmo tempo.** Você perde a noção do que já foi testado. Execute o roteiro inteiro, anote e depois corrija.

**Dizer que passou porque "não deu erro".** Falta de mensagem não é prova. Confira o resultado esperado na lista, no histórico do fluxo e no relatório.

**Documentar os cliques.** "Clique em Novo, depois em Salvar" envelhece na próxima mudança de tela. Documente o porquê, e deixe o como para o que não é óbvio.

**Deixar o README para a última hora.** As razões das decisões são as primeiras coisas que se esquecem. Escreva no dia em que decidir.

## O que levar daqui

- Preparação, ação e resultado esperado, escrito antes de executar.
- Provoque uma falha em cada ligação do diagrama.
- Teste com uma conta comum, e não só com a sua.
- Segredo que vazou se troca. Apagar não basta.
- O README bom responde por que, como operar e o que não funciona.
