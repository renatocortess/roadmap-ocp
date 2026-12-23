import type { RequestHandler } from 'express';
import { ErroHttp } from '../erros.ts';

const LEITURA = new Set(['GET', 'HEAD', 'OPTIONS']);

/**
 * Proteção contra requisições forjadas por outros sites (CSRF). Complementa o cookie SameSite:
 * toda alteração vinda de um navegador precisa ter partido da própria plataforma.
 */
export const exigirMesmaOrigem: RequestHandler = (req, _res, next) => {
  if (LEITURA.has(req.method)) return next();
  const contexto = req.headers['sec-fetch-site'];
  const origem = req.headers.origin;
  let permitido = contexto === undefined || contexto === 'same-origin' || contexto === 'none';
  if (permitido && origem) {
    const servidor = req.headers['x-forwarded-host'] ?? req.headers.host;
    permitido = URL.canParse(origem) && new URL(origem).host === servidor;
  }
  if (!permitido) throw new ErroHttp(403, 'ORIGEM_RECUSADA', 'Requisição recusada: origem não permitida.');
  next();
};
