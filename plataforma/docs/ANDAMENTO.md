# Andamento do desenvolvimento

Registro de 23/12/2026, para retomar o trabalho sem perder contexto. Apagar na entrega.

## Pronto
- Contratos compartilhados: `packages/compartilhado` (validação e tipos).
- API em `apps/api/src`: banco, segurança, autenticação, catálogo, progresso, administração e `app.ts`.
- Entradas do servidor local e da Vercel, migração, seed com as 3 contas, `.env.example` e `vercel.json`.
- Testes da API em `apps/api/testes` (`npm test`). O do conteúdo só passa com as aulas numeradas em sequência.
- Migração inicial em `apps/api/drizzle` (12 tabelas).
- Ferramentas de conteúdo em `scripts/conteudo` (testadas) e os 14 `modulo.yaml`.

## Em produção
- As 118 aulas, em `conteudo/<módulo>/`. Regras em `conteudo/GUIA-DE-AUTORIA.md` e
  `docs/instrucoes-producao-de-aulas.md`. O que falta: `node scripts/conteudo/validar.ts`.

## Falta fazer
1. Site em React (`apps/web`): todas as telas do aluno e do administrador.
2. Testar `npm run configurar`, `npm start` e `vercel dev --local`.
3. Testes de tela (Playwright), em celular, tablet e computador.
4. Conferência final de vídeos e links: `node scripts/conteudo/validar.ts --online`.
5. README e documentação de arquitetura, API e administração.
6. Vercel: nenhum projeto, banco ou publicação foi criado. Publicar depende de autorização.
