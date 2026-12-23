---
titulo: "Projeto: apresentar a solução ao time"
resumo: Demonstrar a solução funcionando, explicar as escolhas e receber a avaliação do time com critérios conhecidos.
nivel: avancado
tipo: projeto
duracaoMin: 480
objetivos:
  - Demonstrar uma solicitação do começo ao fim, em até sete minutos
  - Explicar cada escolha técnica e o que foi descartado
  - Responder a perguntas separando fato, hipótese e desconhecimento
  - Registrar os próximos passos combinados com o time
videos: []
referencias:
  - titulo: Manter um registro de decisão de arquitetura
    url: https://learn.microsoft.com/pt-br/azure/well-architected/architect-role/architecture-decision-record
    descricao: Um bom roteiro para explicar o contexto, as opções e as concessões de cada escolha.
    tipo: documentacao
  - titulo: Lista de verificação de segurança do Power Platform
    url: https://learn.microsoft.com/pt-br/power-platform/well-architected/security/checklist
    descricao: Ajuda a antecipar as perguntas de segurança do time.
    tipo: documentacao
exercicios: []
---

A solução está integrada, testada e documentada. Falta a parte que decide se ela será usada: mostrar ao time que o problema foi resolvido e explicar por que você escolheu cada peça. Quem assiste não viu as suas semanas de trabalho. Vai julgar pelos próximos vinte minutos.

## O que entregar

- **Apresentação ao vivo** de 20 minutos: 12 de fala e demonstração, 8 de perguntas.
- **Demonstração** de uma solicitação percorrendo app, lista, fluxo e relatório.
- **Repositório** com `plano.md`, `testes.md`, `README.md` e os arquivos permitidos de cada peça.
- **Gravação curta** da demonstração, feita antes, como plano B.
- **Registro de próximos passos**, escrito depois das perguntas.

Slides são opcionais. Se usar, no máximo cinco.

## Um roteiro de 12 minutos

| Tempo | Parte | O que dizer ou mostrar |
|---|---|---|
| 0–1 | Problema | A frase do plano e quem sofre com ele |
| 1–2 | Desenho | O diagrama e o papel de cada peça |
| 2–9 | Demonstração | Uma história, com pessoas e um pedido |
| 9–11 | Escolhas | Duas decisões, com o que foi descartado |
| 11–12 | Limites e próximos passos | O que não faz e o que você faria a seguir |

Comece pelo problema, e não por "eu usei o Power Apps para…". O time quer saber o que melhorou.

## Caminho sugerido

### Etapa 1: transformar a demonstração em uma história

"Ana precisa de um monitor novo. Está no corredor e abre o app no celular." Siga o pedido, trocando de tela na ordem em que ele anda. Mostre também **uma recusa ou um erro tratado**. É o que diferencia um sistema de um protótipo.

### Etapa 2: preparar o ambiente

- Dados fictícios e variados, com itens nos quatro status.
- Uma solicitação já adiantada em cada etapa. O fluxo pode levar alguns minutos para começar, e ninguém quer assistir a uma espera.
- Contas conectadas, abas abertas na ordem, notificações desligadas e zoom aumentado.
- Relatório atualizado minutos antes.

### Etapa 3: preparar as escolhas

Para cada decisão, tenha quatro frases prontas: qual era a necessidade, que opções havia, o que você escolheu e o que perdeu com isso. Por exemplo:

> Precisávamos guardar poucos pedidos por mês, com licenças padrão. Comparei a lista do SharePoint e uma tabela no SQL Server. Fiquei com a lista. Perdi regras de integridade mais fortes, e eu revisaria a escolha se surgirem mais tabelas relacionadas.

Prepare também respostas para: quem mantém isso quando você sair? Quem consegue ver os dados? O que acontece se o fluxo parar? Quanto custa em licença?

### Etapa 4: ensaiar

Ensaie duas vezes em voz alta, com relógio. Na segunda, chame alguém e peça que interrompa com uma pergunta. Se passou do tempo, corte conteúdo em vez de falar mais rápido.

### Etapa 5: apresentar e ouvir

Se algo falhar ao vivo, diga o que era esperado, abra a gravação e continue. Investigar na frente do time gasta o tempo de todos.

Nas perguntas, separe três respostas: "testei, e o resultado foi este", "acredito que sim, mas não testei" e "não sei, vou verificar". A terceira é aceitável. Inventar não é.

## Critérios de avaliação

| Critério | Insuficiente | Bom | Excelente |
|---|---|---|---|
| Funcionamento | O caminho principal falha, ou só há telas soltas | Uma solicitação percorre app, lista, fluxo e relatório | Também mostra um erro tratado e o que acontece sem resposta |
| Qualidade dos dados | Totais do relatório diferentes da lista, ou status fora do padrão | Totais conferem, e os quatro status são usados corretamente | Validação na entrada e conferência documentada em `testes.md` |
| Segurança | Segredo ou dado real exposto, ou todos como donos | Acesso mínimo por papel e nenhum segredo no repositório | Também testado com conta comum e com plano para a troca de responsável |
| Documentação | Falta README, ou ele não explica o uso | Problema, decisões, operação e limitações escritos | Outra pessoa operou a solução só com o README |
| Clareza da apresentação | Não se entende o problema, ou passa muito do tempo | Problema, demonstração e escolhas no tempo previsto | Escolhas com alternativas e perdas, e respostas honestas às perguntas |

O projeto é aprovado com **todos os critérios em Bom ou acima**. Um critério insuficiente não reprova a jornada: combine com o mentor a correção e mostre de novo só aquela parte. Falha de segurança se corrige antes de qualquer outra coisa.

Antes do dia, faça a sua própria avaliação na mesma tabela. Depois compare com a do mentor. As diferenças são a melhor parte da conversa.

## Como entregar

1. No repositório `estudos-da-stack`, crie a branch `projeto-final` e reúna tudo na pasta `projeto-final/`.
2. Faça commits por assunto, como `Adiciona roteiro de testes` e `Documenta decisão de dados`.
3. Atualize a tabela de projetos do README da raiz, com links para os projetos dos módulos.
4. Abra o **pull request** pelo menos dois dias antes, para o mentor ler com calma. Na descrição, inclua a autoavaliação e a data da apresentação.
5. Confira as capturas e a gravação: só dados fictícios, sem endereços internos. Pergunte ao mentor onde a gravação pode ficar.
6. Depois de apresentar, acrescente ao README a seção **Próximos passos**, com o que foi combinado, quem faz e até quando. Então peça a aprovação final.

## Depois da aprovação

Combine com o mentor o destino da solução. Se ela vai ser usada de verdade, precisa de ambiente de produção, um responsável e uma data para a primeira revisão. Se era só estudo, desligue o fluxo e a atualização agendada e apague os dados de teste. Automação esquecida continua rodando e confunde quem a encontra.

Por fim, escreva três linhas para você: o que faria diferente, o que quer aprender em seguida e de qual decisão tem mais orgulho. Daqui a um ano, essa anotação vai dizer mais que o código.
