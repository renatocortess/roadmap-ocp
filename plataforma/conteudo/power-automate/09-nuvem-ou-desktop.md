---
titulo: Fluxos de nuvem ou de área de trabalho
resumo: Decidir entre conectores e automação de tela (RPA) olhando para o sistema, a manutenção e a licença.
nivel: avancado
tipo: aula
duracaoMin: 85
objetivos:
  - Diferenciar fluxo de nuvem e fluxo da área de trabalho
  - Aplicar uma ordem de decisão antes de recorrer à automação de tela
  - Explicar a diferença entre execução assistida e não assistida
  - Apontar os riscos de manutenção de um fluxo de RPA
videos:
  - youtubeId: "Z5YKae5bcgg"
    titulo: "Curso de Introdução ao Power Automate - Desktop ou Online? Qual utilizar?"
    canal: "Vagner Junior | Programação e Tecnologia"
    idioma: pt
    duracaoSeg: 443
    descricao: "Compara as duas versões em sete minutos e mostra como instalar o aplicativo. É de 2024 e tem poucas visualizações, mas responde à pergunta da aula. Comece por ele."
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
  - titulo: Disparar fluxos da área de trabalho pela nuvem
    url: https://learn.microsoft.com/pt-br/power-automate/desktop-flows/trigger-desktop-flows
    descricao: Pré-requisitos, passagem de dados e limites da integração.
    tipo: documentacao
  - titulo: Recursos premium de RPA
    url: https://learn.microsoft.com/pt-br/power-automate/desktop-flows/premium-features
    descricao: O que exige licença, incluindo o disparo pela nuvem e a execução não assistida.
    tipo: documentacao
  - titulo: Execução não assistida
    url: https://learn.microsoft.com/pt-br/power-automate/desktop-flows/run-unattended-desktop-flows
    descricao: Condições da máquina e da sessão do Windows.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Um sistema interno tem uma tela e também uma API documentada. É preciso cadastrar 50 pedidos por dia nele. Qual caminho avaliar primeiro?"
    opcoes:
      - texto: "Gravar os cliques na tela com um fluxo da área de trabalho."
        explicacao: "Funciona, mas fica preso ao layout da tela. Com uma API disponível, há opção mais estável."
      - texto: "Chamar a API a partir de um fluxo de nuvem."
        correta: true
        explicacao: "A API é um contrato entre sistemas e muda menos que a tela. Pode exigir licença premium, o que entra na avaliação."
      - texto: "Manter o cadastro manual, porque 50 é pouco."
        explicacao: "São 50 repetições diárias, com risco de erro de digitação. É um bom candidato a automação."
  - tipo: quiz
    enunciado: "Um fluxo da área de trabalho precisa rodar às 3h em um computador sem ninguém usando. O que isso exige?"
    opcoes:
      - texto: "Execução assistida, com alguém deixando a sessão aberta antes de sair."
        explicacao: "Execução assistida pressupõe uma pessoa conectada. No Windows 10 e 11, uma sessão aberta, mesmo bloqueada, impede a não assistida."
      - texto: "Apenas o aplicativo gratuito, com um lembrete no calendário."
        explicacao: "O aplicativo sozinho depende de alguém iniciar o fluxo. Agendar pela nuvem é recurso premium."
      - texto: "Execução não assistida, com licença Process e a máquina sem sessões abertas."
        correta: true
        explicacao: "O Power Automate entra no Windows, executa e sai. A documentação indica o plano Process para esse modo."
  - tipo: pratico
    enunciado: |
      Classifique cada caso como **nuvem**, **área de trabalho** ou **os dois combinados**, e justifique em uma frase:

      1. Avisar no Teams quando um arquivo chega a uma biblioteca do SharePoint.
      2. Digitar pedidos em um programa de Windows antigo, sem API.
      3. Quando uma solicitação é aprovada na lista, lançá-la nesse programa antigo.
      4. Renomear 300 arquivos de uma pasta do seu computador.
      5. Copiar dados de uma tabela do SQL Server para uma lista do SharePoint.

      Está pronto quando cada justificativa citar o que existe de acesso ao sistema: conector, API ou só a tela.
    solucao: |
      1. **Nuvem.** SharePoint e Teams têm conectores padrão.
      2. **Área de trabalho.** Só existe a tela.
      3. **Os dois.** O gatilho e o status estão na nuvem, e o lançamento depende da tela. O fluxo de nuvem chama o da área de trabalho e passa os dados.
      4. **Área de trabalho.** Os arquivos estão no computador, e o aplicativo tem ações de pastas e arquivos. Nem é preciso simular cliques.
      5. **Nuvem.** Os dois têm conectores. O do SQL Server é premium, então a licença precisa ser confirmada.

      O caso 3 é o que mais aparece em empresas com sistemas antigos, e é o mais caro de manter: tem duas partes, uma máquina e licença premium.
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

O aplicativo Power Automate para área de trabalho funciona no Windows 10, no 11 e em versões do Windows Server. Não há versão para Mac.

## A ordem de decisão

Antes de automatizar uma tela, percorra estas perguntas e pare no primeiro "sim":

1. **O sistema tem conector?** Use um fluxo de nuvem.
2. **Tem API?** Use a nuvem com um conector personalizado ou uma chamada HTTP, confirmando a licença.
3. **Exporta ou importa arquivo?** Um CSV em uma pasta costuma ser mais estável que cliques.
4. **Só tem tela?** Aí sim, fluxo da área de trabalho.

A tela fica por último porque foi feita para pessoas. Você percebe na hora que o botão mudou de lugar. O fluxo procura o botão, não encontra e falha. Uma atualização do programa pode derrubar a automação sem que ninguém tenha tocado nela.

## Assistido ou não assistido

Na execução **assistida** (attended), há uma pessoa conectada ao computador. O fluxo usa a sessão dela, e ela vê tudo acontecer.

Na **não assistida** (unattended), o Power Automate entra sozinho no Windows, executa e sai. Serve para madrugadas e grandes volumes. Nos Windows 10 e 11, a máquina não pode ter nenhuma sessão aberta, nem mesmo bloqueada.

A licença acompanha essa divisão. Conforme a documentação atual:

- criar fluxos no aplicativo e executá-los à mão está disponível sem licença premium;
- disparar ou agendar pela nuvem exige **Power Automate Premium**;
- a execução não assistida exige **Power Automate Process**.

O Windows na edição Home permite criar, mas não aceita disparo pela nuvem. Preço e disponibilidade dependem do contrato da empresa, então confirme com o mentor.

## Exemplo: ligar a lista ao programa antigo

Veja como os dois se combinam no caso do começo da aula. Este é um desenho para acompanhar, e não para montar agora, porque exige máquina registrada e licença.

1. **Nuvem:** o gatilho percebe que uma solicitação da lista mudou para `Aprovada`, com uma condição de gatilho sobre o Status.
2. **Nuvem:** a ação **Executar um fluxo criado com o Power Automate para desktop** (Run a flow built with Power Automate for desktop) chama o outro fluxo. Ela passa título, solicitante e área como **variáveis de entrada**.
3. **Área de trabalho:** o fluxo abre o programa, preenche os campos, salva e lê o número gerado na tela.
4. **Área de trabalho:** esse número volta como **variável de saída**.
5. **Nuvem:** o fluxo grava o número no item da lista e avisa o solicitante.
6. **Nuvem:** se o passo 2 falhar, o Catch da aula 7 avisa a equipe.

Repare na divisão: a parte da tela faz só o que depende da tela. Decisões, avisos e tratamento de erro ficam na nuvem, onde são mais fáceis de acompanhar.

## Experimentar com arquivos

Se você usa Windows, crie no aplicativo um fluxo que renomeia arquivos de uma pasta de teste:

1. Crie a pasta `C:\Estudo` com três arquivos de texto.
2. No aplicativo, crie um fluxo e procure a ação que obtém os arquivos de uma pasta.
3. Adicione um laço que percorre os arquivos e, dentro dele, a ação de renomear, acrescentando a data.
4. Execute e confira a pasta.

Esse fluxo não simula nenhum clique. As ações de arquivo falam direto com o Windows e são bem mais confiáveis do que gravar o mouse na janela de pastas. Quando houver uma ação própria, prefira-a à gravação.

## Erros comuns

**Começar pela gravação de tela porque parece mais fácil.** A gravação sai em minutos, e a manutenção dura meses. Siga a ordem de decisão.

**Clicar por posição.** Coordenadas mudam com a resolução e com o tamanho da janela. Use os elementos de interface, que identificam o botão em si.

**Desenvolver em uma máquina e executar em outra.** A sessão não assistida pode ter resolução diferente. Teste na máquina definitiva.

**Automatizar um sistema de terceiros sem perguntar.** Alguns contratos proíbem robôs. Confirme com o mentor antes.

**Senha escrita no fluxo.** Use as credenciais gerenciadas da plataforma ou uma entrada marcada como confidencial.

## O que levar daqui

- Fluxo de nuvem usa conectores, e fluxo da área de trabalho usa a tela e o Windows.
- Conector, API, arquivo e só então tela: essa é a ordem.
- Execução não assistida dispensa a pessoa, mas pede licença própria e máquina livre.
- Ao combinar os dois, deixe na área de trabalho apenas o que depende dela.
