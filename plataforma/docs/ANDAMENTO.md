# Andamento do desenvolvimento

Registro de 23/12/2026, para retomar o trabalho sem perder contexto. Apagar na entrega.

## Pronto, mas ainda não executado
- Contratos compartilhados: `packages/compartilhado` (validação e tipos).
- API em `apps/api/src`: banco, segurança, autenticação, catálogo, progresso, administração e `app.ts`.
- Migração inicial em `apps/api/drizzle` (12 tabelas).
- Ferramentas de conteúdo em `scripts/conteudo` (testadas) e os 14 `modulo.yaml`.

## Em produção
- As 118 aulas, em `conteudo/<módulo>/`. Regras em `conteudo/GUIA-DE-AUTORIA.md` e
  `docs/instrucoes-producao-de-aulas.md`. O que falta: `node scripts/conteudo/validar.ts`.

## Erros de tipo conhecidos
- `recursos/admin/acompanhamento.ts`: `conclusoes()` já aplica `.where`, e `/resumo` aplica outro.
  Correção: receber a condição extra como parâmetro.
- `recursos/progresso/rotas.ts`: importação `proximaPendente` sem uso.

## Falta fazer
1. API: `servidor.ts`, `vercel.ts`, `construir.ts`, `banco/migrar.ts`, `banco/semear.ts`.
2. `scripts/configurar.ts`, `scripts/publicar-banco.ts`, `api/index.js`, `vercel.json`, `.env.example`.
3. Site em React (`apps/web`): todas as telas do aluno e do administrador.
4. Os 3 usuários iniciais (2 alunos e 1 administrador), com senhas vindas do ambiente.
5. Testes (Vitest e Playwright), lint, build e `vercel dev --local`.
6. Conferência final de vídeos e links: `node scripts/conteudo/validar.ts --online`.
7. README e documentação de arquitetura, API e administração.
8. Vercel: nenhum projeto, banco ou publicação foi criado. Publicar depende de autorização.
