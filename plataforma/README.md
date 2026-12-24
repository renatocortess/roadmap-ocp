# Trilha Tech · Ocean CBO

Plataforma de ensino online com módulos, trilhas e aulas em português. O aluno estuda, assiste aos vídeos, responde às perguntas e acompanha o próprio progresso. O administrador cuida do conteúdo e dos usuários.

- **Site:** React 19 e Vite, em `apps/web`
- **API:** Node.js 24 e Express 5, em `apps/api`
- **Banco:** PostgreSQL com Drizzle ORM (Neon na Vercel, banco embutido no computador)
- **Conteúdo inicial:** 14 módulos, em `conteudo`

## Instalar e rodar no computador

Você precisa do [Node.js 24](https://nodejs.org). Não é preciso instalar banco de dados.

```bash
cd plataforma
npm install
npm run configurar
npm run dev
```

Abra <http://localhost:5173>.

O `npm run configurar` cria o arquivo `.env` com senhas aleatórias, monta o banco em `.dados/`, grava as aulas e cria as 3 contas iniciais. **Os e-mails e as senhas ficam no `.env`**, que não vai para o Git.

Para usar e-mails reais, rode `cp .env.example .env`, preencha nomes, e-mails e senhas, e só então rode `npm run configurar`.

### As 3 contas iniciais

| Variáveis | Perfil | Acesso |
|---|---|---|
| `ADMIN_NOME`, `ADMIN_EMAIL`, `ADMIN_SENHA` | Administrador | Tudo, inclusive o painel administrativo |
| `ALUNO1_NOME`, `ALUNO1_EMAIL`, `ALUNO1_SENHA` | Aluno | Trilhas, aulas e o próprio progresso |
| `ALUNO2_NOME`, `ALUNO2_EMAIL`, `ALUNO2_SENHA` | Aluno | Trilhas, aulas e o próprio progresso |

Essas variáveis só são lidas quando o banco ainda não tem contas. Mudá-las depois não muda as contas: use o painel. A plataforma pede que cada pessoa troque a senha inicial em **Perfil**.

## Publicar na Vercel

Você precisa de uma conta na Vercel e da CLI (`npm i -g vercel`). Rode os comandos dentro de `plataforma`.

1. **Crie o projeto.**

   ```bash
   vercel login
   vercel link
   ```

2. **Crie o banco**, na mesma região da API (São Paulo). A integração preenche `DATABASE_URL` e `DATABASE_URL_UNPOOLED`.

   ```bash
   vercel install neon --meta region=gru1 -e production
   ```

3. **Cadastre as contas iniciais.** Repita para as 9 variáveis da tabela acima. O valor é digitado no terminal, não no comando.

   ```bash
   vercel env add ADMIN_EMAIL production
   vercel env add ADMIN_SENHA production --sensitive
   ```

4. **Publique.**

   ```bash
   vercel --prod
   ```

   A publicação cria as tabelas, grava as aulas e cria as 3 contas. O arquivo `.vercelignore` define o que não é enviado: mantenha nele os `.env` e o banco local.

5. **Confira:** abra `https://SEU-ENDERECO/api/saude`, que deve responder `{"situacao":"ok"}`. Entre com as 3 contas e troque as senhas.
6. **Apague as senhas iniciais**, que não são mais usadas: `vercel env rm ADMIN_SENHA --environment production`, e o mesmo para as dos alunos.

**Pelo GitHub:** ao importar o repositório, defina **Root Directory** como `plataforma`. O resto já está em `vercel.json`.

Só a publicação de produção altera o banco. As de teste (preview) não têm banco, a menos que você conecte um.

## Variáveis de ambiente

| Variável | Obrigatória | Para quê |
|---|---|---|
| `DATABASE_URL` | Na Vercel | Conexão com o PostgreSQL. Vazia no computador, usa o banco embutido |
| `DATABASE_URL_UNPOOLED` | Não | Conexão direta, usada nas migrações |
| `PORTA` | Não | Porta da API no computador (3333) |
| `ADMIN_*`, `ALUNO1_*`, `ALUNO2_*` | Na primeira vez | Contas iniciais |

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Site e API, com recarga automática |
| `npm run build` e `npm start` | Gera e roda a versão de produção em <http://localhost:3333> |
| `npm run typecheck`, `npm run lint`, `npm test` | Tipos, regras de código e testes da API |
| `npm run build && npm run test:e2e` | Testes de tela, com o Google Chrome instalado |
| `npm run db:gerar` | Cria a migração depois de mudar `esquema.ts` |
| `npm run db:preparar` | Atualiza as tabelas e grava o conteúdo novo |
| `npm run conteudo:validar` | Confere o formato das aulas |
| `npm run conteudo:conferir` | Confere também se cada vídeo e link ainda existe |

## Pastas

```text
api/                    entrada da função na Vercel
apps/api/               API: rotas em src/recursos, banco em src/banco, segurança em src/seguranca
apps/api/drizzle/       migrações do banco
apps/web/               site: src/paginas, src/componentes e src/api
packages/compartilhado/ validações e tipos usados pelos dois lados
conteudo/               aulas em Markdown, uma pasta por módulo
scripts/                configuração, carga do banco e conferência do conteúdo
e2e/                    testes de tela
docs/                   arquitetura, API e guia do administrador
```

## Mudar o conteúdo

No dia a dia, use o painel administrativo. Os arquivos de `conteudo/` são a carga inicial: cada módulo e cada aula entram no banco uma única vez, então publicar de novo não desfaz o que foi editado ou excluído no painel.

Para substituir os textos do banco pelos dos arquivos, rode `npm run db:semear -- --atualizar`. Isso **apaga as edições do painel** nas aulas que existem nos arquivos, e também as respostas dos alunos nos exercícios. As aulas concluídas são mantidas.

No site publicado, o mesmo efeito vem de `vercel --prod --build-env ATUALIZAR_CONTEUDO=sim`. A opção vale só para essa publicação.

## Problemas comuns

- **"O banco local já está em uso":** encerre o `npm run dev` antes de rodar comandos de banco.
- **"Contas iniciais incompletas":** faltam variáveis `ADMIN_*`, `ALUNO1_*` ou `ALUNO2_*`. A mensagem diz quais.
- **A publicação falha com "DATABASE_URL não está definida":** conecte o banco ao projeto (passo 2) e publique de novo.
- **Esqueci a senha de administrador:** outro administrador pode gerar uma nova em **Usuários**. Sem outro, no computador, apague a pasta `.dados/` e rode `npm run configurar`. Isso apaga também o progresso.

Mais detalhes: [arquitetura](docs/ARQUITETURA.md), [API](docs/API.md) e [guia do administrador](docs/GUIA-DO-ADMINISTRADOR.md).
