import fs from 'node:fs';
import path from 'node:path';
import { CONTAS } from './contas.ts';

const pasta = path.resolve(import.meta.dirname, '../.dados/e2e');
fs.rmSync(pasta, { recursive: true, force: true });
process.env.PASTA_BANCO_LOCAL = pasta;
process.env.DATABASE_URL = '';
process.env.DATABASE_URL_UNPOOLED = '';
for (const [chave, conta] of Object.entries(CONTAS)) {
  for (const [campo, valor] of Object.entries(conta)) process.env[`${chave}_${campo}`.toUpperCase()] = valor;
}
const { prepararBanco } = await import('../scripts/banco/semear.ts');
await prepararBanco();
await import(path.resolve(import.meta.dirname, '../apps/api/dist/servidor.js'));
