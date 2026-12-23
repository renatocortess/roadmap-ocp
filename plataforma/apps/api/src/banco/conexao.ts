/**
 * Conexão com o banco.
 *
 * Com DATABASE_URL, usa PostgreSQL (Neon, em produção). Sem ela, usa o PGlite: um PostgreSQL
 * completo embutido no Node.js, gravado em .dados/, que dispensa instalar servidor para
 * desenvolver. O mesmo esquema e as mesmas migrações valem para os dois.
 */
import fs from 'node:fs';
import path from 'node:path';
import { drizzle as drizzlePg } from 'drizzle-orm/node-postgres';
import type { PgDatabase, PgQueryResultHKT } from 'drizzle-orm/pg-core';
import pg from 'pg';
import { config } from '../config.ts';
import * as esquema from './esquema.ts';

export type Banco = PgDatabase<PgQueryResultHKT, typeof esquema>;
export type Transacao = Parameters<Parameters<Banco['transaction']>[0]>[0];
/** Aceita o banco ou uma transação em andamento. */
export type Executor = Banco | Transacao;

export interface Conexao {
  banco: Banco;
  descricao: string;
  migrar: () => Promise<void>;
  encerrar: () => Promise<void>;
}

/** Definido na geração do pacote da Vercel, para deixar o PGlite de fora dele. */
declare const __SEM_BANCO_LOCAL__: boolean | undefined;
const permiteBancoLocal = typeof __SEM_BANCO_LOCAL__ === 'undefined' || !__SEM_BANCO_LOCAL__;

function pastaDeMigracoes(): string {
  for (const relativo of ['../../drizzle', '../drizzle']) {
    const pasta = path.resolve(import.meta.dirname, relativo);
    if (fs.existsSync(path.join(pasta, 'meta/_journal.json'))) return pasta;
  }
  throw new Error('Pasta de migrações não encontrada. Rode "npm run db:gerar".');
}

export async function conectarPostgres(url: string): Promise<Conexao> {
  const pool = new pg.Pool({
    connectionString: url,
    max: config.naVercel ? 5 : 10,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 10_000,
  });
  // Uma conexão ociosa derrubada pelo servidor não pode encerrar o processo.
  pool.on('error', (erro) => console.error('[banco] conexão ociosa encerrada:', erro.message));
  if (config.naVercel) {
    const { attachDatabasePool } = await import('@vercel/functions');
    attachDatabasePool(pool);
  }
  const banco = drizzlePg({ client: pool, schema: esquema });
  return {
    banco,
    descricao: `PostgreSQL em ${new URL(url).hostname}`,
    migrar: async () => {
      const { migrate } = await import('drizzle-orm/node-postgres/migrator');
      await migrate(banco, { migrationsFolder: pastaDeMigracoes() });
    },
    encerrar: () => pool.end(),
  };
}

/** O PGlite aceita um processo por vez. A trava evita corromper os dados. */
function travar(pasta: string): () => void {
  const arquivo = `${pasta}.trava`;
  if (fs.existsSync(arquivo)) {
    const pid = Number(fs.readFileSync(arquivo, 'utf8'));
    let emUso = false;
    if (pid && pid !== process.pid) {
      try {
        process.kill(pid, 0);
        emUso = true;
      } catch {
        // O processo que criou a trava não existe mais.
      }
    }
    if (emUso) {
      throw new Error(
        `O banco local já está em uso pelo processo ${pid}. Encerre o "npm run dev" antes de rodar este comando.`,
      );
    }
  }
  fs.writeFileSync(arquivo, String(process.pid));
  return () => fs.rmSync(arquivo, { force: true });
}

/** Sem pasta, o banco fica só na memória, como nos testes. */
export async function conectarPGlite(pasta?: string): Promise<Conexao> {
  const [{ PGlite }, { drizzle }] = await Promise.all([
    import('@electric-sql/pglite'),
    import('drizzle-orm/pglite'),
  ]);
  let destravar = () => {};
  if (pasta) {
    fs.mkdirSync(path.dirname(pasta), { recursive: true });
    destravar = travar(pasta);
  }
  const cliente = await PGlite.create(pasta);
  const banco = drizzle({ client: cliente, schema: esquema });
  return {
    banco,
    descricao: pasta ? `PostgreSQL embutido em ${path.relative(process.cwd(), pasta) || pasta}` : 'PostgreSQL em memória',
    migrar: async () => {
      const { migrate } = await import('drizzle-orm/pglite/migrator');
      await migrate(banco, { migrationsFolder: pastaDeMigracoes() });
    },
    encerrar: async () => {
      if (!cliente.closed) await cliente.close();
      destravar();
    },
  };
}

function pastaLocalPadrao(): string {
  // apps/api/src/banco e apps/api/dist ficam em profundidades diferentes da raiz.
  let pasta = import.meta.dirname;
  while (!fs.existsSync(path.join(pasta, 'conteudo')) && path.dirname(pasta) !== pasta) pasta = path.dirname(pasta);
  return path.join(pasta, '.dados', 'banco');
}

export async function conectar({ direta = false } = {}): Promise<Conexao> {
  const url = direta ? config.urlBancoDireta : config.urlBanco;
  if (url) return conectarPostgres(url);
  if (config.naVercel || !permiteBancoLocal) {
    throw new Error('DATABASE_URL não está definida. Conecte um banco PostgreSQL ao projeto da Vercel.');
  }
  return conectarPGlite(config.pastaBancoLocal ?? pastaLocalPadrao());
}

let conexao: Promise<Conexao> | undefined;

/** Conexão compartilhada pelo processo, aberta no primeiro uso. */
export function obterConexao(): Promise<Conexao> {
  conexao ??= conectar().catch((erro: unknown) => {
    conexao = undefined;
    throw erro;
  });
  return conexao;
}
