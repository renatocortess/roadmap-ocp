---
titulo: Fluxos de nuvem ou de área de trabalho
resumo: Decidir entre conectores e automação de tela (RPA) olhando para o acesso ao sistema, a manutenção e a licença.
nivel: avancado
tipo: aula
duracaoMin: 45
objetivos:
  - Diferenciar fluxo de nuvem e fluxo da área de trabalho
  - Escolher a forma de automatizar conforme o acesso que o sistema oferece
  - Explicar a diferença entre execução assistida e não assistida
  - Apontar os riscos de manutenção de um fluxo de RPA
videos:
  - youtubeId: "Z5YKae5bcgg"
    titulo: "Curso de Introdução ao Power Automate - Desktop ou Online? Qual utilizar?"
    canal: "Vagner Junior | Programação e Tecnologia"
    idioma: pt
    duracaoSeg: 443
    descricao: "Compara as duas versões em sete minutos. A parte em que mostra a instalação do aplicativo é opcional. É de 2024 e tem poucas visualizações, mas responde à pergunta da aula. Comece por ele."
  - youtubeId: "Wf4MDnDYP8M"
    titulo: "Introdução ao Power Automate Desktop (RPA) - Automação Simplificada para Todos"
    canal: "Automate TECH | HENRIQUE MARTINS"
    idioma: pt
    duracaoSeg: 358
    descricao: "Apresenta o aplicativo de área de trabalho e a ideia de RPA em seis minutos. É de 2023, e a tela pode ter mudado."
referencias:
  - titulo: Introdução aos fluxos da área de trabalho
    url: https://learn.microsoft.com/pt-br/power-automate/desktop-flows/introduction
    descricao: O que são, para quem servem e exemplos de tarefas.
    tipo: documentacao
  - titulo: Recursos premium de RPA
    url: https://learn.microsoft.com/pt-br/power-automate/desktop-flows/premium-features
    descricao: O que exige licença, incluindo o disparo pela nuvem e a execução não assistida.
    tipo: documentacao
  - titulo: Execução não assistida
    url: https://learn.microsoft.com/pt-br/power-automate/desktop-flows/run-unattended-desktop-flows
    descricao: Condições da máquina e da sessão do Windows.
    tipo: documentacao
  - titulo: Explorar a automação robótica de processos
    url: https://learn.microsoft.com/pt-br/training/modules/robotic-process-automation/
    descricao: Módulo em português do Microsoft Learn, só de leitura. O teste no fim traz casos de sistema com API, sem conector e com tela antiga, para escolher a forma de automatizar.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Um sistema interno tem uma tela e também uma API documentada, mas nenhum conector pronto. É preciso cadastrar 50 pedidos por dia nele. Qual caminho avaliar primeiro?"
    opcoes:
      - texto: "Gravar os cliques na tela com um fluxo da área de trabalho."
        explicacao: "Funciona, mas fica preso ao layout da tela. Há um acesso mais estável disponível."
      - texto: "Manter o cadastro manual, porque não existe conector."
        explicacao: "A falta de conector pronto não encerra a busca. São 50 repetições diárias, com risco de erro de digitação."
      - texto: "Combinar os dois: a nuvem dispara, e a área de trabalho digita na tela."
        explicacao: "Essa combinação serve para sistemas que só têm tela. Não é o caso aqui."
      - texto: "Chamar a API a partir de um fluxo de nuvem."
        correta: true
        explicacao: "A API é um contrato entre sistemas e muda menos que a tela. Pode exigir licença premium, o que entra na avaliação."
  - tipo: quiz
    enunciado: "Quando uma solicitação é aprovada na lista do SharePoint, ela precisa ser lançada em um programa de Windows antigo, que só tem tela. Qual desenho atende?"
    opcoes:
      - texto: "Só um fluxo de nuvem, com o gatilho na lista e uma ação para o programa."
        explicacao: "O gatilho está certo, mas o programa não tem conector nem API para a ação chamar."
      - texto: "Um fluxo de nuvem com o gatilho na lista, que chama um fluxo da área de trabalho."
        correta: true
        explicacao: "A aprovação está na nuvem, e o lançamento depende da tela. O primeiro passa os dados ao segundo como variáveis de entrada."
      - texto: "Só um fluxo da área de trabalho, que abre a lista no navegador a cada minuto."
        explicacao: "Isso automatiza pela tela uma parte que já tem conector, e ainda ocupa a máquina o tempo todo."
      - texto: "Um fluxo de nuvem que envia um e-mail para o programa antigo."
        explicacao: "Nada no caso indica que o programa leia e-mails. O único acesso descrito é a tela."
  - tipo: quiz
    enunciado: "Um fluxo da área de trabalho precisa rodar às 3h em um computador com Windows 11, sem ninguém usando. O que isso exige?"
    opcoes:
      - texto: "Execução não assistida, com a máquina sem sessões abertas."
        correta: true
        explicacao: "O Power Automate entra sozinho no Windows, executa e sai. A documentação indica a licença Process para esse modo."
      - texto: "Execução assistida, com alguém deixando a tela bloqueada antes de sair."
        explicacao: "Execução assistida pressupõe uma pessoa conectada. E no Windows 11 a sessão bloqueada atrapalha o outro modo."
      - texto: "Um fluxo de nuvem com Recorrência às 3h, sem depender do computador."
        explicacao: "A Recorrência pode dar a hora, mas a parte da tela continua precisando de uma máquina com Windows."
  - tipo: quiz
    enunciado: "Um fluxo da área de trabalho funcionava havia meses e passou a falhar na etapa que clica em \"Salvar\". Ninguém mexeu no fluxo. Qual é a causa mais provável?"
    opcoes:
      - texto: "A conexão do SharePoint expirou."
        explicacao: "Isso quebraria uma etapa de conector. Aqui a falha é em um clique."
      - texto: "O limite de chamadas do conector foi atingido."
        explicacao: "Cliques na tela não passam por conector, então não contam nesse limite."
      - texto: "O programa foi atualizado, e a tela mudou."
        correta: true
        explicacao: "O fluxo procura um botão que mudou de lugar ou de identificação. É o risco típico de automatizar pela tela."
      - texto: "A licença premium venceu, e a plataforma bloqueou o clique."
        explicacao: "A licença decide se o fluxo pode ser disparado. Aqui ele começa e avança até um botão específico."
  - tipo: quiz
    enunciado: "É preciso renomear 300 arquivos de uma pasta local, acrescentando a data. No aplicativo de área de trabalho, qual abordagem é mais confiável?"
    opcoes:
      - texto: "Gravar o mouse renomeando os arquivos na janela de pastas e repetir 300 vezes."
        explicacao: "Depende da posição da janela, da ordem dos arquivos e da resolução da tela. Há como evitar os cliques."
      - texto: "Clicar por coordenadas, com uma pausa longa entre um arquivo e outro."
        explicacao: "A pausa reduz atropelos, mas a coordenada continua mudando com a janela e a resolução."
      - texto: "Usar as ações de arquivos e pastas dentro de um laço."
        correta: true
        explicacao: "Elas falam direto com o Windows, sem simular mouse nem teclado. Quando há uma ação própria, ela é mais estável que a gravação."
  - tipo: quiz
    enunciado: |
      Uma equipe precisa decidir como automatizar quatro tarefas. Em qual delas a automação de tela é a escolha adequada?
    opcoes:
      - texto: "Avisar no Teams quando um arquivo chega a uma biblioteca do SharePoint."
        explicacao: "Os dois serviços têm conector padrão. A primeira pergunta da ordem de decisão já resolve."
      - texto: "Lançar notas em um programa sem conector, sem API e sem importação de arquivos."
        correta: true
        explicacao: "As três primeiras perguntas da ordem de decisão dão \"não\". Resta a tela."
      - texto: "Carregar dados em um sistema que importa um CSV deixado em uma pasta."
        explicacao: "O arquivo é um acesso mais estável que os cliques, e aparece antes da tela na ordem de decisão."
      - texto: "Copiar linhas do SQL Server para uma lista do SharePoint, sem licença premium."
        explicacao: "A falta de licença é uma questão a resolver com a empresa. Os dois lados têm conector, e imitar cliques seria contornar o problema."
---

A solicitação foi aprovada na lista, e agora alguém precisa digitá-la em um programa de Windows de quinze anos atrás. Não há conector nem API. Tudo o que você viu até aqui fala com serviços pela internet, e esse programa só tem uma tela. Para isso existe a outra metade do Power Automate.

## Duas formas de automatizar

O **fluxo de nuvem** roda nos servidores da Microsoft e conversa com serviços por conectores. Ele não vê tela nenhuma: pede ao SharePoint para criar um item, e o SharePoint responde.

O **fluxo da área de trabalho** (desktop flow) roda em um computador com Windows e imita uma pessoa: abre programas, clica, digita, lê o que está escrito. Essa técnica se chama **RPA** (robotic process automation, ou automação robótica de processos).

| | Nuvem | Área de trabalho |
|---|---|---|
| Onde roda | Servidores da Microsoft | Um computador com Windows |
| Como acessa | Conectores e APIs | Tela, arquivos e programas locais |
| Se o computador desligar | Continua | Para |
| O que costuma quebrar | Conexão, permissão, limite | Mudança de tela, janela inesperada, resolução |

Os fluxos vistos nas aulas anteriores, com gatilho, conector e aprovação, são todos de nuvem.

## A ordem de decisão

Antes de automatizar uma tela, percorra estas perguntas e pare no primeiro "sim":

1. **O sistema tem conector?** Use um fluxo de nuvem.
2. **Tem API?** Use a nuvem com um conector personalizado ou uma chamada HTTP, confirmando a licença.
3. **Exporta ou importa arquivo?** Um CSV em uma pasta costuma ser mais estável que cliques.
4. **Só tem tela?** Aí sim, fluxo da área de trabalho.

A tela fica por último porque foi feita para pessoas. Você percebe na hora que o botão mudou de lugar. O fluxo procura o botão, não encontra e falha. Uma atualização do programa pode derrubar a automação sem que ninguém tenha tocado nela.

A ordem aplicada a cinco tarefas:

| Tarefa | Onde a pergunta deu "sim" | Escolha |
|---|---|---|
| Avisar no Teams quando chega um arquivo no SharePoint | 1, conector | Nuvem |
| Cadastrar pedidos em um sistema interno com API | 2, API | Nuvem |
| Carregar dados em um sistema que importa CSV | 3, arquivo | Arquivo em uma pasta |
| Digitar em um programa antigo, sem nenhum outro acesso | 4, tela | Área de trabalho |
| Lançar no programa antigo cada solicitação aprovada na lista | 1 para a lista, 4 para o programa | Os dois combinados |

## Assistido ou não assistido

Na execução **assistida** (attended), há uma pessoa conectada ao computador. O fluxo usa a sessão dela, e ela vê tudo acontecer.

Na **não assistida** (unattended), o Power Automate entra sozinho no Windows, executa e sai. Serve para madrugadas e grandes volumes. No Windows 10 e no 11, a máquina não pode ter nenhuma sessão aberta, nem mesmo bloqueada.

A licença acompanha essa divisão. Conforme a documentação:

- criar fluxos no aplicativo e executá-los à mão está disponível sem licença premium;
- disparar ou agendar pela nuvem exige **Power Automate Premium**;
- a execução não assistida exige **Power Automate Process**.

O que a empresa tem contratado é uma pergunta para o mentor.

## Os dois juntos: a lista e o programa antigo

O caso do começo da aula, desenhado etapa por etapa:

```text
NUVEM              1. Gatilho: a solicitação mudou para "Aprovada"
NUVEM              2. Chama o fluxo da área de trabalho
                      entrada: título, solicitante, área
ÁREA DE TRABALHO   3. Abre o programa, preenche os campos e salva
ÁREA DE TRABALHO   4. Lê na tela o número gerado e devolve
                      saída: número do lançamento
NUVEM              5. Grava o número no item da lista e avisa o solicitante
NUVEM              6. Se a etapa 2 falhar, o Catch avisa a equipe
```

Para o pedido 42, a etapa 2 envia "Trocar monitor", "Ana" e "TI". A etapa 4 devolve, por exemplo, `88120`, e a etapa 5 grava esse número na lista.

Repare na divisão: a parte da tela faz só o que depende da tela. Decisões, avisos e tratamento de erro ficam na nuvem, onde são mais fáceis de acompanhar. Se o programa antigo ganhar uma API um dia, só as etapas 2 a 4 mudam.

Esse desenho também é o mais caro de manter. Tem duas partes, uma máquina que precisa estar disponível e uma licença premium.

## Nem tudo na área de trabalho é clique

O aplicativo tem ações que falam direto com o Windows: listar os arquivos de uma pasta, renomear, copiar, abrir uma planilha. Um fluxo que renomeia 300 arquivos pode usar só essas ações, sem mover o mouse nenhuma vez.

Dentro da automação de tela também há níveis. Clicar por **coordenada** ("no ponto 340, 512") quebra quando a janela muda de tamanho. Usar o **elemento de interface** ("o botão Salvar") identifica o botão em si e resiste melhor.

| Forma | Estabilidade |
|---|---|
| Ação própria (arquivos, pastas) | Maior |
| Elemento de interface | Média |
| Coordenada na tela | Menor |

## Confusões comuns

**"Gravar a tela é mais rápido, então é melhor."** A gravação sai em minutos, e a manutenção dura meses. A ordem de decisão existe para comparar as duas contas.

**"Se funciona no meu computador, funciona no outro."** Uma sessão não assistida pode ter outra resolução, e a tela se arruma de outro jeito.

**"Não assistida é só deixar a tela bloqueada."** No Windows 10 e no 11, é o contrário: uma sessão bloqueada impede esse modo.

**Automatizar um sistema de terceiros sem perguntar.** Alguns contratos proíbem robôs. Também não se escreve senha dentro do fluxo: a plataforma tem credenciais gerenciadas para isso.

## O que levar daqui

- Fluxo de nuvem usa conectores, e fluxo da área de trabalho usa a tela e o Windows.
- Conector, API, arquivo e só então tela: essa é a ordem.
- Execução não assistida dispensa a pessoa, mas pede licença própria e máquina livre.
- Automação de tela quebra quando a tela muda, mesmo sem ninguém mexer no fluxo.
- Ao combinar os dois, deixe na área de trabalho apenas o que depende dela.
