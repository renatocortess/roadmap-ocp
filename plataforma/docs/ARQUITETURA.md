# Arquitetura

```text
Navegador ── site em React (arquivos estáticos na CDN)
    └── /api ── uma função Node.js com Express ── PostgreSQL (Neon)
```

Site e API ficam no mesmo endereço, então o cookie de sessão não precisa atravessar domínios.

## Decisões

| Decisão | Motivo |
|---|---|
| Uma função com Express, em vez de uma por rota | A mesma API roda na Vercel, no computador e nos testes |
| PostgreSQL | Módulos, trilhas, aulas, usuários e progresso são relacionais, e o banco garante a coerência |
| PGlite no computador | É PostgreSQL embutido: ninguém precisa instalar servidor, e as migrações são as mesmas |
| Validação com Zod em `packages/compartilhado` | A regra é escrita uma vez, e a API e o site usam os mesmos tipos |
| Sessão no banco, não JWT | Sair, trocar a senha ou suspender alguém vale na hora |
| Conteúdo em Markdown | Pode ser revisado no Git e editado no painel |

## Dados

`modulos` → `trilhas` → `aulas` → `videos`, `referencias` e `exercicios`. Excluir um item exclui o que está abaixo dele.

`progresso` tem uma linha por pessoa e aula aberta; aula sem linha está pendente. `respostas` guarda a última resposta de cada pergunta. `configuracoes` guarda a opção de cadastro aberto e a lista do conteúdo já carregado.

## Segurança

- Senhas com scrypt. O banco nunca guarda a senha.
- O cookie é `HttpOnly`, `SameSite=Lax` e, na Vercel, `Secure` com prefixo `__Host-`. O banco guarda só o resumo do token.
- Há limite de tentativas de login, cadastro e troca de senha.
- Alterações vindas de outros sites são recusadas.
- Toda rota de `/api/admin` exige perfil de administrador no servidor. O site só esconde os menus.
- O gabarito dos quizzes não vai para o navegador antes da resposta, e os 70% de acertos para concluir a aula são conferidos no servidor.
- A plataforma nunca fica sem um administrador ativo.
- O Markdown não interpreta HTML, e a política de segurança (CSP) só libera o player e as miniaturas do YouTube.

## Para crescer

- **Novo tipo de recurso:** crie uma pasta em `apps/api/src/recursos` e registre as rotas em `app.ts`.
- **Nova tabela ou coluna:** edite `apps/api/src/banco/esquema.ts` e rode `npm run db:gerar`.
- **Novo perfil:** acrescente em `PERFIS` (`packages/compartilhado/src/constantes.ts`), gere a migração e use `exigirPerfil`.
- **Envio de e-mail:** ainda não existe. A senha esquecida é resolvida pelo administrador.
