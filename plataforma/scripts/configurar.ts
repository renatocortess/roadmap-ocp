/** Primeira configuração local: cria o .env com senhas aleatórias e prepara o banco. */
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { prepararBanco } from './banco/semear.ts';

const raiz = path.resolve(import.meta.dirname, '..');
const destino = path.join(raiz, '.env');

if (fs.existsSync(destino)) {
  console.log('O arquivo .env já existe e foi mantido.');
} else {
  const modelo = fs.readFileSync(path.join(raiz, '.env.example'), 'utf8');
  const texto = modelo.replace(/^(\w+_SENHA)=$/gm, (_t, nome: string) => `${nome}=${randomBytes(12).toString('base64url')}`);
  fs.writeFileSync(destino, texto, { mode: 0o600 });
  console.log('Arquivo .env criado, com senhas aleatórias.');
}

process.loadEnvFile(destino);
await prepararBanco();
console.log('\nPronto. E-mails e senhas das 3 contas iniciais estão no arquivo .env.\nInicie com: npm run dev');
