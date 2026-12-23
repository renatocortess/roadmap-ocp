---
titulo: "Projeto: o repositório da sua jornada"
resumo: Montar o repositório que vai receber os projetos de todos os módulos e entregar o primeiro por pull request.
nivel: intermediario
tipo: projeto
duracaoMin: 150
objetivos:
  - Criar um repositório organizado, com README, .gitignore e uma pasta por módulo
  - Entregar um projeto em um branch próprio, com commits claros
  - Abrir um pull request para o mentor e responder à revisão
referencias:
  - titulo: Sobre READMEs
    url: https://docs.github.com/pt/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes
    descricao: O que um README costuma responder e como usar links relativos.
    tipo: documentacao
  - titulo: Fluxo do GitHub
    url: https://docs.github.com/pt/get-started/using-github/github-flow
    descricao: O fluxo de branch, pull request e merge que você vai usar em cada entrega.
    tipo: documentacao
  - titulo: Solicitar uma revisão de pull request
    url: https://docs.github.com/pt/pull-requests/how-tos/create-pull-requests/requesting-a-pull-request-review
    descricao: Como escolher quem revisa e quem pode ser escolhido.
    tipo: documentacao
---

Nos próximos módulos você vai produzir consultas SQL, listas do SharePoint, aplicativos, painéis e código. Se cada entrega ficar em um lugar, ninguém consegue acompanhar a sua evolução, nem você. Neste projeto você monta o repositório que vai receber todas elas, e a primeira entrega é o próprio repositório.

## O que entregar

Um repositório privado no GitHub, chamado `estudos-da-stack`, com:

1. uma pasta por módulo, com nomes padronizados;
2. um `README.md` na raiz, com o índice dos projetos;
3. um `.gitignore` que deixe segredos e arquivos gerados de fora;
4. a pasta `git/` com o primeiro projeto: um resumo seu do que aprendeu neste módulo;
5. um pull request aberto para o mentor, revisado e juntado ao `main`.

Se você já criou o `estudos-da-stack` nas aulas, continue nele. Os arquivos de treino podem ir para `git/treino/`.

## A estrutura de pastas

```text
estudos-da-stack/
  README.md
  .gitignore
  git/
    README.md
    comandos.md
  sharepoint/
  sql-server/
  nodejs/
  react/
```

Cada pasta tem o nome do módulo, em minúsculas, sem acento e com hífen no lugar do espaço. Crie as pastas conforme chegar a cada módulo. O Git não guarda pastas vazias, então não adianta criar todas agora.

Dentro de cada uma, um `README.md` explica o projeto. O GitHub mostra esse arquivo automaticamente quando alguém abre a pasta.

Nem tudo é código. Para uma lista do SharePoint ou um aplicativo, a pasta guarda a descrição, as decisões e capturas de tela **com dados fictícios**. Antes de publicar uma imagem, confira se não aparecem nomes, e-mails ou endereços internos.

## Etapa 1: preparar a base

Com o repositório clonado, confira se o `main` está limpo e atualizado:

```bash
git switch main
git pull
git status
git switch -c projeto-git
```

Crie o `.gitignore` antes dos outros arquivos:

```text
# segredos
.env
.env.*
!.env.example

# dependências e arquivos gerados
node_modules/
dist/
.venv/
*.log

# arquivos do sistema
.DS_Store
Thumbs.db
```

```bash
git add .gitignore
git commit -m "Adiciona .gitignore da jornada"
```

## Etapa 2: escrever o README da raiz

Quem abre o repositório precisa entender em um minuto o que ele é e onde está cada coisa. Use este modelo:

```text
# Estudos da stack

Projetos que desenvolvi durante a jornada de aprendizagem.
Cada pasta corresponde a um módulo.

## Projetos

| Módulo | Projeto | Situação |
|---|---|---|
| Git | [Repositório da jornada](git/README.md) | Em revisão |

## Como está organizado

- Uma pasta por módulo, com um README próprio.
- Um branch e um pull request por projeto.
- Nenhum dado real: os exemplos usam nomes fictícios.
```

O link é **relativo** (`git/README.md`), sem o endereço do GitHub. Assim ele continua funcionando em qualquer branch e em qualquer clone. A cada módulo, acrescente uma linha à tabela.

## Etapa 3: escrever o README do projeto

Este é o modelo para **todos os módulos**. Copie para a pasta e responda a cada pergunta:

```text
# Nome do projeto

## O problema
O que o projeto resolve e para quem.

## O que foi feito
Os arquivos principais e o papel de cada um.

## Como ver funcionando
O passo a passo para outra pessoa abrir ou executar.

## Decisões
O que escolhi, que alternativa descartei e por quê.

## O que aprendi
O que foi difícil e o que faria diferente.
```

A seção de decisões é a mais importante para o mentor. Ela mostra o seu raciocínio, que o resultado final não mostra.

Para o projeto deste módulo, preencha o modelo em `git/README.md` e crie `git/comandos.md` com os comandos que você usa, **explicados com as suas palavras**. Inclua o relato de um conflito que você resolveu: o que cada lado dizia e o que você decidiu.

Grave em commits separados:

```bash
git add git/comandos.md
git commit -m "Adiciona resumo dos comandos do Git"
git add git/README.md README.md
git commit -m "Documenta o projeto do módulo Git"
```

## Etapa 4: dar acesso ao mentor

Um repositório privado só é visto por quem você convida. No GitHub, vá em **Settings > Collaborators** e adicione o usuário do mentor. Ele precisa aceitar o convite para aparecer na lista de revisores.

Se o repositório ficar em uma organização da empresa, o acesso pode ser dado de outra forma. Confirme com o mentor onde ele deve ser criado.

## Critérios de avaliação

| Critério | Atende quando |
|---|---|
| Organização | As pastas seguem o padrão e o README da raiz leva a cada projeto |
| Histórico | Há ao menos três commits, cada um com um assunto e uma mensagem clara |
| Segurança | O `.gitignore` está no primeiro commit do branch e não há segredo nem dado real em nenhum commit |
| Documentação | O README do projeto responde às cinco seções do modelo |
| Pull request | A descrição diz o que muda, por que e como conferir |
| Revisão | Cada comentário do mentor teve uma resposta ou uma correção |

## Como entregar

Este é o roteiro para **cada projeto da jornada**. Troque `git` pelo nome do módulo:

1. Atualize o `main` e crie o branch `projeto-git`.
2. Trabalhe dentro da pasta `git/`, com commits pequenos.
3. Atualize a tabela do README da raiz.
4. Confira o que vai sair, com `git status` e `git diff main`.
5. Envie o branch:

```bash
git push -u origin projeto-git
```

6. Abra o pull request de `projeto-git` para `main` e escolha o mentor em **Reviewers**.
7. Responda à revisão com novos commits no mesmo branch.
8. Depois da aprovação, faça o merge e apague o branch. Se o time tiver outra regra sobre quem faz o merge, siga a do time.

Modelo de descrição para o pull request:

```text
Projeto do módulo: Git

O que entrego: estrutura do repositório, README e resumo dos comandos.
Como conferir: abrir o README da raiz e seguir o link do projeto.
Onde quero sua opinião: a explicação sobre merge ficou clara?
```

Quando o merge estiver feito, atualize o `main` no computador. O próximo projeto começa dele.

```bash
git switch main
git pull
git branch -d projeto-git
```
