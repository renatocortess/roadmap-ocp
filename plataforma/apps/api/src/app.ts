import { sql } from 'drizzle-orm';
import express, { type Express } from 'express';
import helmet from 'helmet';
import type { Banco } from './banco/conexao.ts';
import { config } from './config.ts';
import { rotaInexistente, tratarErros } from './erros.ts';
import { rotasAdminAcompanhamento } from './recursos/admin/acompanhamento.ts';
import { rotasAdminConteudo } from './recursos/admin/conteudo.ts';
import { rotasAdminUsuarios } from './recursos/admin/usuarios.ts';
import { rotasAutenticacao } from './recursos/autenticacao/rotas.ts';
import { rotasCatalogo } from './recursos/catalogo/rotas.ts';
import { rotasProgresso } from './recursos/progresso/rotas.ts';
import { exigirPerfil, exigirSessao, identificar } from './seguranca/acesso.ts';
import { exigirMesmaOrigem } from './seguranca/origem.ts';
import { consultarVideo as consultarNoYoutube, type ConsultarVideo } from './servicos/youtube.ts';

export interface Dependencias {
  banco: Banco;
  /** Substituível nos testes, para não depender da internet. */
  consultarVideo?: ConsultarVideo;
}

export function criarApp({ banco, consultarVideo = consultarNoYoutube }: Dependencias): Express {
  const app = express();
  app.disable('x-powered-by');
  // Na Vercel, o IP real chega em x-forwarded-for, escrito pela própria plataforma.
  if (config.naVercel) app.set('trust proxy', 1);

  const api = express.Router();
  api.use(helmet({ contentSecurityPolicy: false }));
  api.use((_req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });

  api.get('/saude', async (_req, res) => {
    await banco.execute(sql`select 1`);
    res.json({ situacao: 'ok' });
  });

  api.use(exigirMesmaOrigem);
  api.use(express.json({ limit: '1mb' }));
  api.use(identificar(banco));

  api.use('/auth', rotasAutenticacao(banco));
  api.use(
    '/admin',
    exigirPerfil('admin'),
    rotasAdminConteudo(banco, consultarVideo),
    rotasAdminUsuarios(banco),
    rotasAdminAcompanhamento(banco),
  );
  api.use(exigirSessao, rotasCatalogo(banco), rotasProgresso(banco));
  api.use(rotaInexistente);

  app.use('/api', api);
  app.use('/api', tratarErros);
  return app;
}
