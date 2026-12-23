# API

Todas as rotas ficam em `/api` e trocam JSON. A sessão vai em um cookie `HttpOnly`, criado no login. Os formatos de entrada e de resposta estão em `packages/compartilhado/src`.

## Erros

```json
{ "erro": { "codigo": "VALIDACAO", "mensagem": "Informe o nome.", "campos": { "nome": "Informe o nome." } } }
```

`campos` só aparece em erros de formulário. Códigos HTTP: 400 dados inválidos, 401 sem sessão, 403 sem permissão, 404 não encontrado, 409 conflito, 429 muitas tentativas.

## Contas

| Método | Rota |
|---|---|
| GET | `/api/auth/sessao` |
| POST | `/api/auth/cadastro` |
| POST | `/api/auth/login` |
| POST | `/api/auth/logout` |
| PATCH | `/api/auth/perfil` |
| POST | `/api/auth/senha` |

## Aluno (exige sessão)

| Método | Rota |
|---|---|
| GET | `/api/modulos` |
| GET | `/api/modulos/:slug` |
| GET | `/api/modulos/:slug/aulas/:aula` |
| GET | `/api/busca` |
| GET | `/api/painel` |
| GET | `/api/progresso` |
| POST | `/api/aulas/:id/acesso` |
| PUT | `/api/aulas/:id/conclusao` |
| DELETE | `/api/aulas/:id/conclusao` |
| POST | `/api/exercicios/:id/resposta` |

## Administrador (exige perfil de administrador)

| Método | Rota |
|---|---|
| GET | `/api/admin/modulos` |
| POST | `/api/admin/modulos` |
| PUT | `/api/admin/modulos/ordem` |
| GET | `/api/admin/modulos/:id` |
| PATCH | `/api/admin/modulos/:id` |
| DELETE | `/api/admin/modulos/:id` |
| POST | `/api/admin/modulos/:id/trilhas` |
| PUT | `/api/admin/modulos/:id/trilhas/ordem` |
| PATCH | `/api/admin/trilhas/:id` |
| DELETE | `/api/admin/trilhas/:id` |
| POST | `/api/admin/trilhas/:id/aulas` |
| PUT | `/api/admin/trilhas/:id/aulas/ordem` |
| GET | `/api/admin/aulas/:id` |
| PUT | `/api/admin/aulas/:id` |
| PATCH | `/api/admin/aulas/:id/publicacao` |
| DELETE | `/api/admin/aulas/:id` |
| GET | `/api/admin/videos/consulta` |
| GET | `/api/admin/usuarios` |
| POST | `/api/admin/usuarios` |
| GET | `/api/admin/usuarios/:id` |
| PATCH | `/api/admin/usuarios/:id` |
| POST | `/api/admin/usuarios/:id/senha` |
| DELETE | `/api/admin/usuarios/:id` |
| GET | `/api/admin/configuracoes` |
| PUT | `/api/admin/configuracoes` |
| GET | `/api/admin/resumo` |
| GET | `/api/admin/progresso` |
| GET | `/api/admin/usuarios/:id/progresso` |

`GET /api/saude` não exige sessão e confere se o banco responde.
