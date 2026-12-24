---
titulo: "Git e GitHub: o que cada um faz"
resumo: Entender o que é versionamento, separar o Git do GitHub e saber como um commit identifica quem o fez.
nivel: basico
tipo: aula
duracaoMin: 50
objetivos:
  - Explicar que problema o versionamento resolve
  - Diferenciar o que o Git faz do que o GitHub faz
  - Reconhecer o que fica gravado em um commit
  - Diferenciar a identidade gravada no commit do acesso à conta
videos:
  - youtubeId: "DqTITcMq68k"
    titulo: "O QUE É GIT E GITHUB? - definição e conceitos importantes 1/2"
    canal: "Rafaella Ballerini"
    idioma: pt
    duracaoSeg: 942
    descricao: "Explica o que é versionamento e qual o papel do Git e do GitHub, antes de qualquer comando. Comece por ele se os dois nomes ainda se confundem."
  - youtubeId: "mmcOw2ynWEs"
    titulo: "Como instalar e configurar Git / GitHub no Windows (passo a passo)"
    canal: "influentech"
    idioma: pt
    duracaoSeg: 650
    descricao: "Opcional: mostra a instalação no Windows, para quem tem curiosidade de ver como é. Não é preciso instalar nada para estudar este módulo. É de 2022, e algumas telas mudaram."
referencias:
  - titulo: Pro Git - Sobre controle de versão
    url: https://git-scm.com/book/pt-br/v2/Primeiros-Passos-Sobre-Controle-de-Vers%C3%A3o
    descricao: Capítulo do livro oficial que compara os tipos de controle de versão e explica por que o Git é distribuído.
    tipo: documentacao
  - titulo: O que é o GitHub
    url: https://docs.github.com/pt/get-started/start-your-journey/what-is-github
    descricao: A explicação oficial do que o site oferece e de como ele usa o Git.
    tipo: documentacao
  - titulo: Learn Git Branching
    url: https://learngitbranching.js.org/?locale=pt_BR
    descricao: Exercícios visuais em português, direto no navegador e sem cadastro. Faça o primeiro nível, "Introdução aos commits no Git", para ver o histórico crescer.
    tipo: ferramenta
exercicios:
  - tipo: quiz
    enunciado: "Um colega diz: \"sem internet eu não consigo usar o Git\". O que está errado na frase?"
    opcoes:
      - texto: "O Git grava versões no próprio computador. A rede só entra para trocar commits com um servidor."
        correta: true
        explicacao: "O histórico fica em uma pasta local. A internet é necessária para enviar ou receber commits de um lugar como o GitHub."
      - texto: "Nada. O Git é um site, e sites precisam de internet."
        explicacao: "Você descreveu o GitHub. Releia o que cada um dos dois é."
      - texto: "O Git funciona sem internet, desde que o acesso seja por SSH, e não por HTTPS."
        explicacao: "SSH e HTTPS são duas formas de falar com um servidor, e as duas usam a rede."
      - texto: "O Git guarda tudo no GitHub e baixa uma cópia temporária quando a rede cai."
        explicacao: "Não existe essa cópia temporária. Pense em onde o histórico mora desde o começo."
  - tipo: quiz
    enunciado: |
      Este é um trecho do histórico de um projeto:

      ```text
      commit 9f2c1ab
      Author: Ana Souza <ana@exemplo.com>
      Date:   Tue Mar 10 14:22:05 2026 -0300

          Corrige o filtro de status no relatório
      ```

      Qual pergunta ele **não** responde sozinho?
    opcoes:
      - texto: "Quem fez a alteração?"
        explicacao: "A linha `Author` traz o nome e o e-mail de quem fez o commit."
      - texto: "Quando a alteração foi gravada?"
        explicacao: "A linha `Date` traz a data, a hora e o fuso."
      - texto: "Alguém revisou a alteração?"
        correta: true
        explicacao: "A revisão acontece no GitHub, em um pull request. O commit guarda autor, data, mensagem e conteúdo, e não a conversa do time."
      - texto: "Qual foi a intenção da alteração?"
        explicacao: "A mensagem do commit diz isso: corrigir o filtro de status."
  - tipo: quiz
    enunciado: "Os commits de Bruno aparecem no GitHub com o nome certo, mas sem ligação com o perfil dele. Qual é a causa mais provável?"
    opcoes:
      - texto: "Bruno não tem permissão para gravar no repositório."
        explicacao: "Sem permissão, os commits nem chegariam ao GitHub. Eles chegaram."
      - texto: "O e-mail gravado nos commits não está cadastrado na conta dele."
        correta: true
        explicacao: "O GitHub liga o commit ao perfil pelo e-mail. O nome é só um texto e não serve para encontrar a conta."
      - texto: "A senha do GitHub foi trocada depois dos commits."
        explicacao: "A senha controla o acesso à conta. Ela não fica gravada no commit e não muda o que já foi enviado."
      - texto: "Ele fez os commits sem internet."
        explicacao: "Commits são feitos no computador, com ou sem rede. Isso não altera a identificação."
  - tipo: quiz
    enunciado: "Carla configurou no Git o nome e o e-mail da Ana. O que isso permite que ela faça?"
    opcoes:
      - texto: "Entrar na conta da Ana no GitHub."
        explicacao: "O acesso à conta depende de login ou de chave. Nome e e-mail são só textos gravados no commit."
      - texto: "Ler os repositórios privados da Ana."
        explicacao: "Quem decide o que cada pessoa lê é o GitHub, depois de confirmar o acesso. A configuração local não participa disso."
      - texto: "Nada: o Git confere o e-mail e recusa o commit."
        explicacao: "O Git não confere se o e-mail é seu. Ele grava o texto que recebeu."
      - texto: "Fazer commits que aparecem com o nome da Ana."
        correta: true
        explicacao: "O Git grava a identidade que foi informada, sem conferir. Por isso identidade no commit e acesso à conta são coisas separadas."
  - tipo: quiz
    enunciado: "O time guarda um script em uma pasta compartilhada, com cópias chamadas `v1`, `v2` e `v2_final`. O que o Git acrescenta que essa pasta **não** oferece?"
    opcoes:
      - texto: "Um lugar para guardar mais de uma versão do arquivo."
        explicacao: "A pasta já faz isso, com as cópias. O ganho está em outra coisa."
      - texto: "A ligação entre cada versão, seu autor, seu motivo e o que mudou."
        correta: true
        explicacao: "As cópias guardam o conteúdo, mas não dizem o que mudou entre elas, quem mudou nem por quê. O histórico do Git guarda os quatro."
      - texto: "A garantia de que duas pessoas não vão alterar o mesmo trecho."
        explicacao: "Isso continua podendo acontecer. O Git ajuda a perceber e a juntar as alterações, mas não impede."
      - texto: "Uma cópia de segurança automática na nuvem."
        explicacao: "O Git sozinho grava no computador. A cópia fora dele depende de enviar os commits a um servidor."
---

Você altera um script, ele para de funcionar e ninguém lembra como era ontem. Ou a pasta tem `relatorio_final.sql`, `relatorio_final2.sql` e `relatorio_agora_vai.sql`. O Git resolve isso guardando a história do projeto: o que mudou, quando, por quem e por quê.

## O que é versionar

Versionar é registrar o estado de um projeto em momentos escolhidos, de um jeito que permita comparar e voltar.

As cópias com nomes diferentes são uma forma de versionar, só que ruim. Elas guardam o conteúdo e perdem o resto. Olhando para `relatorio_final2.sql`, você não sabe o que mudou em relação ao anterior, quem mudou nem por qual motivo. Com três pessoas no projeto, também não sabe qual é a mais recente.

O Git guarda a mesma informação de outra forma. O arquivo tem um nome só, `relatorio.sql`, e a história fica ao lado dele:

```text
9f2c1ab  Ana    10/03  Corrige o filtro de status no relatório
4d7e0c3  Bruno  09/03  Acrescenta a coluna de área
a1b2c3d  Ana    06/03  Cria o relatório de solicitações
```

Cada linha é um **commit**: uma versão gravada do projeto. A pasta que tem esse histórico se chama **repositório**. O código no começo de cada linha é o identificador do commit, e é com ele que se pede ao Git para mostrar ou recuperar aquele ponto.

## Git e GitHub são coisas diferentes

O **Git** é um programa que roda no computador de cada pessoa. Ele observa uma pasta e grava versões dela quando alguém pede.

O **GitHub** é um site que hospeda repositórios Git. Ele guarda uma cópia do projeto fora das máquinas do time e acrescenta ferramentas de trabalho em grupo.

| Tarefa | Quem faz | Precisa de internet |
|---|---|---|
| Gravar uma versão do projeto | Git | Não |
| Ver o histórico e comparar versões | Git | Não |
| Guardar uma cópia fora do computador | GitHub | Sim |
| Comentar e aprovar a alteração de um colega | GitHub | Sim |
| Decidir quem pode ver o projeto | GitHub | Sim |

O Git funciona sem o GitHub. O contrário não faz sentido, porque o GitHub existe para hospedar repositórios Git. Há outros serviços que fazem o mesmo papel, como o GitLab e o Azure DevOps, e o Git é igual em todos.

Uma consequência importante: o Git é **distribuído**. Quem copia o repositório recebe a história inteira, e não só a versão mais recente. Se o site sair do ar, o time continua gravando commits e envia tudo depois.

## O que um commit guarda

Veja um commit por dentro:

```text
commit 9f2c1ab
Author: Ana Souza <ana@exemplo.com>
Date:   Tue Mar 10 14:22:05 2026 -0300

    Corrige o filtro de status no relatório

-WHERE Status = 'Aberto'
+WHERE Status = 'Aberta'
```

São quatro informações:

- **Quem**: o nome e o e-mail do autor.
- **Quando**: a data, a hora e o fuso.
- **Por quê**: a mensagem que a pessoa escreveu.
- **O quê**: as linhas que saíram, com `-`, e as que entraram, com `+`.

A mensagem é a única parte que depende de cuidado. "Ajustes" não ajuda ninguém daqui a três meses. "Corrige o filtro de status no relatório" explica a intenção sem que seja preciso ler o código.

Repare no que **não** está ali: se alguém revisou, quem aprovou, o que foi discutido. Isso acontece no GitHub, em volta dos commits, e é assunto da aula de pull requests.

## Identidade não é acesso

Duas informações parecem a mesma coisa e não são.

A **identidade** é o nome e o e-mail gravados em cada commit. O Git recebe esses textos uma vez, na configuração, e os repete em tudo o que a pessoa grava. Ele não confere se são verdadeiros. O GitHub usa o e-mail para ligar o commit a um perfil: se o endereço estiver cadastrado em uma conta, o commit aparece com a foto e o link dela.

O **acesso** é a prova de que você pode entrar na sua conta e enviar código. Ele é conferido pelo GitHub a cada envio, por um destes caminhos:

- **HTTPS**: a pessoa entra pelo navegador, e um programa guarda a autorização no computador.
- **SSH**: usa um par de chaves. A **privada** fica no computador e nunca sai dele. A **pública** é cadastrada no GitHub. O site consegue verificar que as duas combinam sem nunca ver a privada.

| | Identidade | Acesso |
|---|---|---|
| Para que serve | Dizer quem é o autor | Permitir ler e enviar código |
| Onde aparece | Dentro de cada commit | Só na conversa com o GitHub |
| Alguém confere? | Não | Sim, a cada envio |
| Se estiver errada | O commit fica com o autor errado | O envio é recusado |

## Confusões comuns

- **"Fiz o commit, então o time já tem a alteração."** O commit está só no seu computador. Para o time receber, ele precisa ser enviado, e essa é uma etapa separada.
- **"O e-mail do Git é o meu login."** Ele não abre conta nenhuma. É um texto que assina os commits.
- **"O GitHub salva sozinho, como o OneDrive."** Nada é gravado sem alguém pedir. Essa é a vantagem: cada versão tem um motivo.
- **"Posso mandar minha chave privada para o suporte testar."** A chave privada vale como senha. Quem tiver uma cópia envia código no seu nome. Só a pública pode ser compartilhada.

## O que levar daqui

- Versionar é guardar o que mudou, quando, por quem e por quê. Cópias de arquivo guardam só o conteúdo.
- O Git grava versões no computador. O GitHub hospeda uma cópia e organiza o trabalho em grupo.
- Um commit traz autor, data, mensagem e alterações. Revisão e aprovação ficam no GitHub.
- Nome e e-mail identificam o autor, sem conferência. Login ou chave é que dão acesso.
