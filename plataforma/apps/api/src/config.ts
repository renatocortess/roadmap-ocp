import { z } from 'zod';

const textoOpcional = z
  .string()
  .trim()
  .optional()
  .transform((v) => v || undefined);

const esquema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  VERCEL: textoOpcional,
  PORTA: z.coerce.number().int().min(1).max(65_535).default(3333),
  DATABASE_URL: textoOpcional,
  DATABASE_URL_UNPOOLED: textoOpcional,
  PASTA_BANCO_LOCAL: textoOpcional,
});

function carregar() {
  const lido = esquema.safeParse({ ...process.env, NODE_ENV: process.env.NODE_ENV });
  if (!lido.success) {
    const detalhes = lido.error.issues.map((i) => `  ${i.path.join('.')}: ${i.message}`).join('\n');
    throw new Error(`Variáveis de ambiente inválidas:\n${detalhes}`);
  }
  const env = lido.data;
  return {
    producao: env.NODE_ENV === 'production',
    naVercel: env.VERCEL !== undefined,
    porta: env.PORTA,
    /** Conexão usada pela aplicação. Na Neon, é a que passa pelo pool. */
    urlBanco: env.DATABASE_URL,
    /** Conexão direta, usada nas migrações quando existir. */
    urlBancoDireta: env.DATABASE_URL_UNPOOLED ?? env.DATABASE_URL,
    pastaBancoLocal: env.PASTA_BANCO_LOCAL,
  };
}

export const config = carregar();
