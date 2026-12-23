import { eq } from 'drizzle-orm';
import { esquemaConfiguracoes, type Configuracoes } from '@plataforma/compartilhado';
import type { Executor } from '../banco/conexao.ts';
import { configuracoes } from '../banco/esquema.ts';

const CHAVE = 'geral';
const PADRAO: Configuracoes = { cadastroAberto: true };

export async function lerConfiguracoes(banco: Executor): Promise<Configuracoes> {
  const [linha] = await banco.select().from(configuracoes).where(eq(configuracoes.chave, CHAVE));
  const lido = esquemaConfiguracoes.safeParse(linha?.valor);
  return lido.success ? lido.data : PADRAO;
}

export async function gravarConfiguracoes(banco: Executor, valor: Configuracoes): Promise<Configuracoes> {
  await banco
    .insert(configuracoes)
    .values({ chave: CHAVE, valor })
    .onConflictDoUpdate({ target: configuracoes.chave, set: { valor, atualizadoEm: new Date() } });
  return valor;
}
