/** Roda na publicação da Vercel, antes de gerar o site. Só mexe no banco de produção. */
import { prepararBanco } from './banco/semear.ts';

if (process.env.VERCEL_ENV !== 'production') {
  console.log('Banco: nada a fazer fora da publicação de produção.');
} else if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL não está definida. Conecte um banco PostgreSQL ao projeto da Vercel e publique de novo.');
  process.exitCode = 1;
} else {
  await prepararBanco();
}
