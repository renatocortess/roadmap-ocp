import type { RequestHandler } from 'express';
import type { Perfil, UsuarioSessao } from '@plataforma/compartilhado';
import type { Banco } from '../banco/conexao.ts';
import { ErroHttp } from '../erros.ts';
import { apagarCookie, gravarCookie, lerSessao, lerTokenDoCookie } from './sessao.ts';

declare global {
  // eslint-disable-next-line typescript/no-namespace -- forma prevista pelo Express para tipar res.locals
  namespace Express {
    interface Locals {
      usuario?: UsuarioSessao;
      token?: string;
    }
  }
}

/** Identifica quem está fazendo a requisição, sem exigir que haja sessão. */
export const identificar =
  (banco: Banco): RequestHandler =>
  async (req, res, next) => {
    const token = lerTokenDoCookie(req);
    if (token) {
      const sessao = await lerSessao(banco, token);
      if (sessao) {
        res.locals.usuario = sessao.usuario;
        res.locals.token = token;
        if (sessao.renovadaAte) gravarCookie(res, token, sessao.renovadaAte);
      } else {
        apagarCookie(res);
      }
    }
    next();
  };

export const exigirSessao: RequestHandler = (_req, res, next) => {
  if (!res.locals.usuario) throw new ErroHttp(401, 'SEM_SESSAO', 'Entre na sua conta para continuar.');
  next();
};

export const exigirPerfil =
  (perfil: Perfil): RequestHandler =>
  (_req, res, next) => {
    if (!res.locals.usuario) throw new ErroHttp(401, 'SEM_SESSAO', 'Entre na sua conta para continuar.');
    if (res.locals.usuario.perfil !== perfil) {
      throw new ErroHttp(403, 'SEM_PERMISSAO', 'Seu perfil não tem acesso a esta área.');
    }
    next();
  };

/** Usuário da sessão, em rotas que já passaram por exigirSessao ou exigirPerfil. */
export function usuarioAtual(locals: Express.Locals): UsuarioSessao {
  if (!locals.usuario) throw new ErroHttp(401, 'SEM_SESSAO', 'Entre na sua conta para continuar.');
  return locals.usuario;
}
