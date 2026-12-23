import { createHash } from 'node:crypto';
import { eq, lt, sql } from 'drizzle-orm';
import type { Executor } from '../banco/conexao.ts';
import { limites } from '../banco/esquema.ts';
import { ErroHttp } from '../erros.ts';

export interface Regra {
  nome: string;
  maximo: number;
  janelaMin: number;
}

const chaveDe = (regra: Regra, identidade: string) =>
  createHash('sha256').update(`${regra.nome}:${identidade}`).digest('hex');

/**
 * Conta uma tentativa e recusa quando o limite da janela é ultrapassado.
 * Fica no banco porque, na Vercel, cada requisição pode cair em uma instância diferente.
 */
export async function contarTentativa(banco: Executor, regra: Regra, identidade: string): Promise<void> {
  const agora = new Date();
  const reinicia = new Date(agora.getTime() + regra.janelaMin * 60_000);
  const [linha] = await banco
    .insert(limites)
    .values({ chave: chaveDe(regra, identidade), contagem: 1, reiniciaEm: reinicia })
    .onConflictDoUpdate({
      target: limites.chave,
      set: {
        contagem: sql`case when ${limites.reiniciaEm} <= now() then 1 else ${limites.contagem} + 1 end`,
        reiniciaEm: sql`case when ${limites.reiniciaEm} <= now() then excluded.reinicia_em else ${limites.reiniciaEm} end`,
      },
    })
    .returning();
  if (linha && linha.contagem > regra.maximo) {
    const minutos = Math.max(1, Math.ceil((linha.reiniciaEm.getTime() - Date.now()) / 60_000));
    throw new ErroHttp(
      429,
      'MUITAS_TENTATIVAS',
      `Muitas tentativas. Aguarde ${minutos} ${minutos === 1 ? 'minuto' : 'minutos'} e tente de novo.`,
    );
  }
}

export async function zerarTentativas(banco: Executor, regra: Regra, identidade: string): Promise<void> {
  await banco.delete(limites).where(eq(limites.chave, chaveDe(regra, identidade)));
  await banco.delete(limites).where(lt(limites.reiniciaEm, new Date()));
}
