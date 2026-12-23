---
titulo: Instalar e configurar o Git
resumo: Instalar o Git, dizer a ele quem você é, criar a conta no GitHub e confirmar que os dois conversam.
nivel: basico
tipo: aula
duracaoMin: 75
objetivos:
  - Explicar a diferença entre Git e GitHub
  - Instalar o Git no Windows ou no macOS e conferir a versão
  - Configurar nome, e-mail e branch inicial, e ler a configuração de volta
  - Autenticar no GitHub por HTTPS ou por SSH e provar que funcionou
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
    descricao: "Instalação e configuração no Windows, passo a passo. É de 2022, então algumas telas do instalador podem estar diferentes. Nas dúvidas, siga a tabela desta aula."
referencias:
  - titulo: Configurar o Git
    url: https://docs.github.com/pt/get-started/git-basics/set-up-git
    descricao: Roteiro oficial do GitHub para instalar, configurar e autenticar.
    tipo: documentacao
  - titulo: Pro Git - Configuração inicial do Git
    url: https://git-scm.com/book/pt-br/v2/Primeiros-Passos-Configura%C3%A7%C3%A3o-inicial-do-Git
    descricao: Capítulo do livro oficial sobre os níveis de configuração e o comando git config.
    tipo: documentacao
  - titulo: Armazenar suas credenciais do GitHub no Git
    url: https://docs.github.com/pt/get-started/git-basics/caching-your-github-credentials-in-git
    descricao: Como o Git Credential Manager guarda o seu acesso por HTTPS.
    tipo: documentacao
  - titulo: Gerar uma nova chave SSH e adicioná-la ao ssh-agent
    url: https://docs.github.com/pt/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent
    descricao: Caminho completo da alternativa por SSH, separado por sistema operacional.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Um colega diz: \"sem internet eu não consigo usar o Git\". O que está errado na frase?"
    opcoes:
      - texto: "O Git roda no seu computador e registra versões sem rede. A internet só entra para trocar dados com o GitHub."
        correta: true
        explicacao: "O histórico fica em uma pasta do seu computador. A rede é necessária para enviar ou receber commits de um servidor, como o GitHub."
      - texto: "Nada. O Git é um site, e sites precisam de internet."
        explicacao: "O site é o GitHub. O Git é um programa instalado na sua máquina."
      - texto: "O Git funciona sem internet, desde que você use SSH no lugar de HTTPS."
        explicacao: "SSH e HTTPS são duas formas de falar com o servidor remoto, e as duas usam a rede."
  - tipo: quiz
    enunciado: "Para que serve o `user.email` que você configura no Git?"
    opcoes:
      - texto: "É o login usado para entrar no GitHub."
        explicacao: "O login é feito pelo Git Credential Manager ou pela chave SSH. O `user.email` não dá acesso a nada."
      - texto: "É o endereço que recebe um aviso a cada commit."
        explicacao: "O Git não envia mensagens. O e-mail fica gravado dentro do commit."
      - texto: "Ele identifica o autor em cada commit, e o GitHub o usa para ligar o commit ao seu perfil."
        correta: true
        explicacao: "Nome e e-mail são gravados em cada commit. Se o e-mail não estiver na sua conta do GitHub, o commit aparece sem ligação com o seu perfil."
  - tipo: pratico
    enunciado: |
      Configure o seu computador e reúna as provas de que ficou certo.

      Está pronto quando você conseguir mostrar, no terminal:

      1. a versão do Git;
      2. o seu nome, o seu e-mail e `init.defaultbranch=main` na lista de configurações;
      3. o arquivo de onde cada uma dessas configurações veio.
    solucao: |
      ```bash
      git --version
      git config --global --list --show-origin
      ```

      O primeiro comando mostra a versão. O segundo lista só as configurações do seu usuário, e `--show-origin` coloca na frente de cada linha o arquivo de origem, que é o `.gitconfig` da sua pasta de usuário.

      Procure as linhas `user.name=`, `user.email=` e `init.defaultbranch=main`. O Git mostra a chave em minúsculas, mesmo que você tenha digitado `defaultBranch`.

      Se faltar alguma, repita o `git config --global` correspondente. Se uma estiver errada, rode o mesmo comando com o valor certo: ele substitui o anterior.
---

Você altera um script, ele para de funcionar e ninguém lembra como era ontem. Ou a pasta tem `relatorio_final.sql`, `relatorio_final2.sql` e `relatorio_agora_vai.sql`. O Git resolve isso guardando a história do projeto: o que mudou, quando, por quem e por quê.

## Git e GitHub são coisas diferentes

O **Git** é um programa que roda no seu computador. Ele observa uma pasta e grava versões dela quando você pede. Essa pasta com histórico se chama **repositório**. Cada versão gravada é um **commit**.

O **GitHub** é um site que hospeda repositórios Git. Ele guarda uma cópia do projeto fora da sua máquina e oferece ferramentas para o time revisar código.

Você pode usar o Git sem o GitHub. O contrário não faz sentido: o GitHub existe para guardar repositórios Git.

## Instalar no Windows

Baixe o instalador na [página oficial do Git para Windows](https://git-scm.com/install/windows). Se o computador for da empresa e pedir senha de administrador, confirme com o mentor como instalar programas.

O instalador faz muitas perguntas, em inglês. Aceite o padrão em quase todas. Estas merecem atenção:

| Tela | Escolha | Por quê |
|---|---|---|
| Default editor | Visual Studio Code, se já estiver instalado | O Git abre um editor quando precisa de um texto seu |
| Initial branch name | Override, com o nome `main` | É o nome que o GitHub usa para o branch principal |
| PATH environment | A opção marcada como recomendada | Permite usar `git` em qualquer terminal |
| Credential helper | Git Credential Manager | Ele cuida do login no GitHub |

Junto com o Git vem o **Git Bash**, um terminal que aceita os mesmos comandos do macOS e do Linux. Use-o nas aulas deste módulo, para que os exemplos funcionem igual.

## Instalar no macOS

No Terminal, use uma destas opções:

```bash
# com o Homebrew instalado
brew install git
brew install --cask git-credential-manager

# sem o Homebrew: ferramentas de linha de comando da Apple
xcode-select --install
```

A segunda linha do Homebrew instala o Git Credential Manager, que no Windows já vem junto. Se você ficar com as ferramentas da Apple, sem o Homebrew, use o caminho por SSH mostrado adiante.

Nos dois sistemas, feche o terminal, abra outro e confira:

```bash
git --version
```

Se aparecer `git version` seguido de um número, está instalado.

## Dizer ao Git quem você é

Cada commit grava o nome e o e-mail do autor. Configure uma vez:

```bash
git config --global user.name "Ana Souza"
git config --global user.email "ana@exemplo.com"
git config --global init.defaultBranch main
git config --global pull.rebase false
```

Troque pelos seus dados. O que cada linha faz:

- `user.name` e `user.email` identificam você. Use o mesmo e-mail da conta do GitHub.
- `init.defaultBranch main` define o nome do branch principal em repositórios novos.
- `pull.rebase false` diz ao Git para juntar os históricos com merge quando o seu e o do servidor tiverem avançado. Você verá isso na próxima aula.

O `--global` vale para todos os projetos do seu usuário. Sem ele, a configuração vale só para o repositório em que você está, o que é útil quando um projeto usa outro e-mail.

## Criar a conta no GitHub

Crie a conta em [github.com/signup](https://github.com/signup) e confirme o e-mail. Antes, **confirme com o mentor** se você deve usar uma conta pessoal ou uma criada pela empresa. Algumas organizações criam as contas dos funcionários, e a pessoal não teria acesso.

Ative a autenticação em dois fatores em **Settings > Password and authentication**. Com ela, uma senha descoberta não basta para entrar na sua conta.

Se você não quer o seu e-mail visível em commits públicos, o GitHub oferece um endereço `noreply` em **Settings > Emails**. Nesse caso, é ele que vai no `user.email`.

## Autenticar: HTTPS ou SSH

O GitHub precisa saber quem está enviando código. Há dois caminhos, e você só precisa de um.

### HTTPS com o Git Credential Manager

É o que o GitHub recomenda e o mais simples para começar. Não há nada a fazer agora: na primeira vez que o Git precisar da sua conta, uma janela do navegador se abre, você entra e autoriza. O acesso fica guardado no Gerenciador de Credenciais do Windows ou nas Chaves do macOS.

A prova de que funcionou vem na próxima aula, quando você clonar um repositório privado e enviar o primeiro commit.

### SSH

Aqui você cria um par de chaves. A **privada** fica no seu computador e nunca sai dele. A **pública** vai para o GitHub.

```bash
ssh-keygen -t ed25519 -C "ana@exemplo.com"
```

Aceite o local sugerido e crie uma senha para a chave. Depois copie a parte pública, a que termina em `.pub`:

```bash
# Windows, no Git Bash
clip < ~/.ssh/id_ed25519.pub

# macOS
pbcopy < ~/.ssh/id_ed25519.pub
```

No GitHub, abra **Settings > SSH and GPG keys > New SSH key**, cole e salve. Para testar:

```bash
ssh -T git@github.com
```

Na primeira conexão, o terminal mostra a impressão digital do servidor e pergunta se você confia. Compare com a que o GitHub publica para ED25519, `SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU`, e responda `yes` se for igual. A resposta certa é uma saudação com o seu usuário:

```text
Hi ana-exemplo! You've successfully authenticated, but GitHub does not provide shell access.
```

O fim da frase parece erro, mas não é. O GitHub só está dizendo que aceita comandos do Git, e não uma sessão de terminal.

## Erros comuns

- **`git` não é reconhecido.** O terminal foi aberto antes da instalação. Feche e abra de novo. Se continuar, reinstale e confira a tela do PATH.
- **`Please tell me who you are` ao commitar.** Faltou configurar `user.name` e `user.email`.
- **Commits que não aparecem no seu perfil.** O `user.email` é diferente do cadastrado no GitHub.
- **`Permission denied (publickey)` no teste do SSH.** A chave pública não está na conta, ou é a de outro computador. Copie de novo o arquivo `.pub`.
- **O Git entra com a conta errada.** No Windows, apague a entrada do GitHub no Gerenciador de Credenciais e tente outra vez.

## O que levar daqui

- O Git grava versões no seu computador. O GitHub hospeda uma cópia e ajuda o time a revisar.
- Nome e e-mail ficam gravados em cada commit, então configure antes do primeiro.
- HTTPS com o Git Credential Manager é o caminho mais simples. SSH é a alternativa.
- A chave SSH privada nunca sai do seu computador. Só o arquivo `.pub` vai para o GitHub.
