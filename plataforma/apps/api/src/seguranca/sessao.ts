import { createHash, randomBytes } from 'node:crypto';
import { and, eq, gt, lt, ne } from 'drizzle-orm';
import type { Request, Response } from 'express';
import type { UsuarioSessao } from '@plataforma/compartilhado';
import type { Executor } from '../banco/conexao.ts';
import { sessoes, usuarios } from '../banco/esquema.ts';
import { config } from '../config.ts';

const DIA_MS = 24 * 60 * 60 * 1000;
const DURACAO_MS = 7 * DIA_MS;
/** Só grava o último acesso quando mudou de forma relevante, para não escrever a cada requisição. */
const INTERVALO_ACESSO_MS = 5 * 60 * 1000;

/** O prefixo __Host- faz o navegador recusar o cookie fora de HTTPS ou com outro domínio. */
export const NOME_COOKIE = config.producao && config.naVercel ? '__Host-sessao' : 'sessao';

const resumir = (token: string) => createHash('sha256').update(token).digest('hex');

export async function criarSessao(banco: Executor, usuarioId: string) {
  const token = randomBytes(32).toString('base64url');
  const expiraEm = new Date(Date.now() + DURACAO_MS);
  await banco.delete(sessoes).where(lt(sessoes.expiraEm, new Date()));
  await banco.insert(sessoes).values({ tokenHash: resumir(token), usuarioId, expiraEm });
  return { token, expiraEm };
}

export interface SessaoValida {
  usuario: UsuarioSessao;
  /** Preenchido quando a sessão foi renovada e o cookie precisa ser reenviado. */
  renovadaAte: Date | null;
}

export async function lerSessao(banco: Executor, token: string): Promise<SessaoValida | null> {
  const tokenHash = resumir(token);
  const [linha] = await banco
    .select({
      id: usuarios.id,
      nome: usuarios.nome,
      email: usuarios.email,
      perfil: usuarios.perfil,
      senhaProvisoria: usuarios.senhaProvisoria,
      ultimoAcessoEm: usuarios.ultimoAcessoEm,
      expiraEm: sessoes.expiraEm,
    })
    .from(sessoes)
    .innerJoin(usuarios, eq(usuarios.id, sessoes.usuarioId))
    .where(and(eq(sessoes.tokenHash, tokenHash), gt(sessoes.expiraEm, new Date()), eq(usuarios.situacao, 'ativo')));
  if (!linha) return null;

  const agora = Date.now();
  let renovadaAte: Date | null = null;
  if (linha.expiraEm.getTime() - agora < DURACAO_MS / 2) {
    renovadaAte = new Date(agora + DURACAO_MS);
    await banco.update(sessoes).set({ expiraEm: renovadaAte }).where(eq(sessoes.tokenHash, tokenHash));
  }
  if (!linha.ultimoAcessoEm || agora - linha.ultimoAcessoEm.getTime() > INTERVALO_ACESSO_MS) {
    // Mantém "atualizado_em" como está: acessar não é editar a conta.
    await banco
      .update(usuarios)
      .set({ ultimoAcessoEm: new Date(agora), atualizadoEm: usuarios.atualizadoEm })
      .where(eq(usuarios.id, linha.id));
  }
  const { id, nome, email, perfil, senhaProvisoria } = linha;
  return { usuario: { id, nome, email, perfil, senhaProvisoria }, renovadaAte };
}

export async function encerrarSessao(banco: Executor, token: string): Promise<void> {
  await banco.delete(sessoes).where(eq(sessoes.tokenHash, resumir(token)));
}

/** Encerra as sessões da pessoa. Com tokenAtual, preserva a que ela está usando. */
export async function encerrarSessoesDoUsuario(banco: Executor, usuarioId: string, tokenAtual?: string): Promise<void> {
  const daPessoa = eq(sessoes.usuarioId, usuarioId);
  await banco
    .delete(sessoes)
    .where(tokenAtual ? and(daPessoa, ne(sessoes.tokenHash, resumir(tokenAtual))) : daPessoa);
}

export function lerTokenDoCookie(req: Request): string | undefined {
  for (const parte of (req.headers.cookie ?? '').split(';')) {
    const separador = parte.indexOf('=');
    if (separador > 0 && parte.slice(0, separador).trim() === NOME_COOKIE) {
      return parte.slice(separador + 1).trim() || undefined;
    }
  }
  return undefined;
}

const opcoesCookie = () =>
  ({
    httpOnly: true,
    sameSite: 'lax',
    // Fora da Vercel, "npm start" roda em http://localhost, onde nem todo navegador aceita Secure.
    secure: config.producao && config.naVercel,
    path: '/',
  }) as const;

export function gravarCookie(res: Response, token: string, expiraEm: Date): void {
  res.cookie(NOME_COOKIE, token, { ...opcoesCookie(), expires: expiraEm });
}

export function apagarCookie(res: Response): void {
  res.clearCookie(NOME_COOKIE, opcoesCookie());
}
