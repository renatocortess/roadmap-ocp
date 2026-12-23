---
titulo: ".gitignore e segredos: o que nunca vai para o repositório"
resumo: Impedir que senhas e arquivos gerados entrem no Git, e saber o que fazer, na ordem certa, quando um segredo vaza.
nivel: intermediario
tipo: aula
duracaoMin: 70
objetivos:
  - Separar o que deve e o que não deve ir para o repositório
  - Escrever um .gitignore e testar se ele pega os arquivos certos
  - Tirar do Git um arquivo que já estava sendo acompanhado
  - Executar, na ordem certa, os passos depois do vazamento de um segredo
videos:
  - youtubeId: "9rElHOJT-qY"
    titulo: "Curso de Git - Ignorar arquivos com arquivo gitignore -12"
    canal: "Bóson Treinamentos"
    idioma: pt
    duracaoSeg: 878
    descricao: "Apresenta o arquivo .gitignore e como usá-lo para deixar arquivos de fora. É de 2020, e a sintaxe não mudou."
  - youtubeId: "uHu0F8VJdag"
    titulo: "Como detectar senhas e secrets no Git com Gitleaks"
    canal: "Diário Devops"
    idioma: pt
    duracaoSeg: 918
    descricao: "Mostra uma ferramenta que procura senhas em repositórios, assunto que complementa a aula. É de 2026. Antes de instalar algo no computador da empresa, fale com o mentor."
referencias:
  - titulo: Manual do gitignore
    url: https://git-scm.com/docs/gitignore/pt_BR
    descricao: Regras completas dos padrões, com exemplos.
    tipo: documentacao
  - titulo: Ignorar arquivos
    url: https://docs.github.com/pt/get-started/git-basics/ignoring-files
    descricao: Como ignorar arquivos em um repositório ou em todos os do seu computador.
    tipo: documentacao
  - titulo: Remover dados confidenciais de um repositório
    url: https://docs.github.com/pt/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository
    descricao: O que fazer depois de um vazamento e os efeitos de reescrever o histórico.
    tipo: documentacao
  - titulo: Proteção de push
    url: https://docs.github.com/pt/code-security/concepts/secret-security/push-protection
    descricao: Como o GitHub bloqueia o envio de segredos que ele reconhece.
    tipo: documentacao
exercicios:
  - tipo: quiz
    enunciado: "Você enviou ao GitHub um commit com a senha do banco. O que fazer primeiro?"
    opcoes:
      - texto: "Apagar o arquivo, fazer outro commit e enviar."
        explicacao: "A senha continua no commit anterior, e qualquer pessoa com acesso ao histórico consegue ler."
      - texto: "Reescrever o histórico para remover o commit."
        explicacao: "Pode ser necessário em alguns casos, mas demora e não alcança as cópias já feitas. Enquanto isso, a senha ainda abre o banco."
      - texto: "Tornar o repositório privado."
        explicacao: "Reduz quem vê daqui para a frente. Quem já copiou a senha continua com ela, e ela continua valendo."
      - texto: "Trocar a senha e avisar o responsável."
        correta: true
        explicacao: "Uma senha trocada não serve para mais nada, esteja onde estiver. É a única ação que encerra o risco. O resto vem depois."
  - tipo: quiz
    enunciado: "O arquivo `.env` já foi commitado. Você acrescenta `.env` ao `.gitignore`. O que acontece?"
    opcoes:
      - texto: "O Git deixa de acompanhar o arquivo no próximo commit."
        explicacao: "O `.gitignore` não tira nada que já esteja sendo acompanhado."
      - texto: "O Git continua acompanhando o arquivo."
        correta: true
        explicacao: "O `.gitignore` só vale para arquivos ainda não acompanhados. Use `git rm --cached .env` e faça um commit."
      - texto: "O arquivo é apagado do seu computador."
        explicacao: "O `.gitignore` nunca apaga arquivos."
  - tipo: pratico
    enunciado: |
      Em um branch novo do `estudos-da-stack`:

      1. crie um `.env` com um valor **inventado**, como `SENHA_BANCO=valor-de-teste`;
      2. crie um arquivo `teste.log` e uma pasta `saida/` com um arquivo dentro;
      3. escreva um `.gitignore` que deixe os três de fora;
      4. crie um `.env.example` que mostre quais variáveis existem, sem valores.

      Está pronto quando o `git status` listar apenas `.gitignore` e `.env.example`, e o `git check-ignore -v` apontar a regra que pegou cada um dos outros.
    solucao: |
      Conteúdo do `.gitignore`:

      ```text
      # segredos
      .env

      # arquivos gerados
      *.log
      saida/
      ```

      Conteúdo do `.env.example`:

      ```text
      SENHA_BANCO=
      ```

      Conferência:

      ```bash
      git status --short
      git check-ignore -v .env teste.log saida/resultado.csv
      ```

      O primeiro comando mostra só `?? .env.example` e `?? .gitignore`. O segundo mostra, para cada arquivo, o `.gitignore`, o número da linha e o padrão que o ignorou:

      ```text
      .gitignore:2:.env	.env
      .gitignore:5:*.log	teste.log
      .gitignore:6:saida/	saida/resultado.csv
      ```

      Se um arquivo não aparecer na resposta, nenhuma regra o pegou. Faça o commit só depois de conferir.
---

O Git foi feito para não esquecer. Isso é ótimo para código e péssimo para uma senha: mesmo que você apague o arquivo no commit seguinte, ela continua no histórico, em cada clone. É mais fácil impedir a entrada do que limpar depois.

## O que fica de fora

| Tipo | Exemplos | Motivo |
|---|---|---|
| Segredos | `.env`, chaves privadas, tokens, senhas em scripts | Quem lê o repositório ganha o acesso |
| Dados reais | Planilhas de clientes, extrações do banco | Privacidade, e o histórico não esquece |
| Dependências | `node_modules/`, `.venv/` | São baixadas de novo a partir de uma lista |
| Arquivos gerados | `dist/`, `*.log` | Mudam o tempo inteiro e podem ser recriados |
| Lixo do sistema | `.DS_Store`, `Thumbs.db` | Não têm relação com o projeto |

Um **segredo** é qualquer valor que dá acesso a algo: senha, chave de API, token, texto de conexão com senha. Repositório privado não muda a regra. Pessoas entram e saem do time, e o repositório pode ser copiado.

A regra prática para o que entra: código, documentação e configuração **sem valores secretos**.

## Escrever o .gitignore

O `.gitignore` é um arquivo de texto na raiz do repositório. Cada linha é um padrão de arquivos que o Git deve deixar de fora:

```text
# segredos
.env
.env.*
!.env.example

# dependências e arquivos gerados
node_modules/
dist/
*.log

# só o config.json da raiz
/config.json
```

Como ler:

- `#` começa um comentário.
- `node_modules/`, com a barra no fim, vale para a pasta inteira, em qualquer nível.
- `*.log` vale para qualquer nome com essa extensão.
- `/config.json`, com a barra no início, vale só para a raiz.
- `!.env.example` abre uma exceção à regra anterior.

A exceção tem um limite: se a **pasta** está ignorada, não dá para resgatar um arquivo de dentro dela.

Crie o `.gitignore` no primeiro commit e envie para o repositório, para valer para todos. O GitHub mantém [modelos por linguagem](https://github.com/github/gitignore) que servem de ponto de partida.

## Testar em vez de supor

Um padrão com erro de digitação não dá aviso nenhum. Pergunte ao Git:

```bash
git check-ignore -v .env
```

```text
.gitignore:2:.env	.env
```

A resposta traz o arquivo, a linha e o padrão que ignorou o `.env`. Se não aparecer nada, ele **não** está ignorado. Rode também `git status` e leia a lista antes de cada `git add`.

## O arquivo que já entrou

O `.gitignore` só age sobre arquivos que o Git ainda não acompanha. Se o arquivo já foi commitado, tire-o do controle:

```bash
git rm --cached config-local.json
echo "config-local.json" >> .gitignore
git add .gitignore
git commit -m "Deixa de versionar a configuração local"
```

O `--cached` remove só do Git e mantém o arquivo no seu disco. Cuidado com o efeito nos colegas: quando eles fizerem `git pull`, o arquivo some da pasta deles. Avise antes.

Isso não limpa o passado. O conteúdo continua nos commits antigos, e se havia um segredo, siga a próxima seção.

## Onde o segredo deve ficar

O código lê o valor de uma **variável de ambiente**, e o valor fica em um `.env` que não vai para o Git. No repositório vai um `.env.example`, só com os nomes:

```text
SENHA_BANCO=
URL_DA_API=
```

Quem clona o projeto copia o `.env.example` para `.env` e preenche. Os valores chegam por um canal seguro, como um cofre de senhas, e nunca por e-mail ou chat. Pergunte ao mentor qual é o canal usado.

## Vazou: o que fazer, nesta ordem

**1. Troque a credencial.** Gere outra senha ou token e invalide o anterior. Faça isso antes de mexer no Git. Se você não tem permissão para trocar, chame agora quem tem.

**2. Avise.** Conte ao mentor o que vazou, onde e desde quando. Avisar rápido vale mais do que tentar consertar em silêncio. Alguém pode precisar verificar se a credencial foi usada.

**3. Tire do código.** Mova o valor para o `.env`, ajuste o `.gitignore` e faça o commit.

**4. Decida sobre o histórico, com o mentor.** Se a credencial foi trocada, o valor antigo não abre mais nada, e reescrever o histórico costuma ser desnecessário. A reescrita faz sentido para o que não pode ser trocado, como dados pessoais. Ela muda os commits de todos, exige coordenação e não alcança clones já feitos. Não tente sozinho.

A ordem importa. Quem começa limpando o histórico passa horas com uma senha válida exposta.

## As proteções do GitHub

O GitHub ajuda, mas não substitui o cuidado:

- **Proteção de push**: bloqueia o envio quando reconhece um segredo. Para a sua conta, vem ligada e vale em envios para repositórios **públicos**.
- **Verificação de segredos**: procura segredos no que já foi enviado. É gratuita nos públicos. Nos privados de uma organização, depende de um recurso pago.

As duas reconhecem formatos conhecidos, como tokens de serviços. Uma senha comum, como `inverno2026`, pode passar.

Se o push for bloqueado, não procure um jeito de contornar. Tire o segredo do commit. Se ele está só no último, que ainda não foi enviado:

```bash
# remova o valor do arquivo e depois:
git add configuracao.js
git commit --amend --no-edit
git push
```

O `--amend` refaz o último commit. Use apenas em commits que ainda não saíram do seu computador.

## Erros comuns

- **Apagar o arquivo e achar que resolveu.** O commit anterior ainda tem o segredo.
- **Criar o `.gitignore` depois do primeiro `git add .`.** O que já entrou continua acompanhado.
- **Colocar valores reais no `.env.example`.** Ele é público para o time. Deixe só os nomes.
- **Esconder o vazamento.** O tempo de exposição é o que mais aumenta o estrago.

## O que levar daqui

- Segredos, dados reais, dependências e arquivos gerados não entram no repositório.
- O `.gitignore` vale só para o que ainda não é acompanhado. Para o resto, `git rm --cached`.
- `git check-ignore -v` mostra se a regra funciona e qual linha a aplicou.
- Se vazou, troque a credencial **primeiro**, avise e só depois cuide do código.
