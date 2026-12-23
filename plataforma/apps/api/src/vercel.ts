/** Entrada da função na Vercel. A conexão abre na primeira requisição e é reaproveitada. */
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Express } from 'express';
import { criarApp } from './app.ts';
import { obterConexao } from './banco/conexao.ts';

let app: Express | undefined;

export default async function tratar(req: IncomingMessage, res: ServerResponse): Promise<void> {
  try {
    app ??= criarApp({ banco: (await obterConexao()).banco });
  } catch (erro) {
    console.error('[api] falha ao iniciar:', erro);
    res.writeHead(503, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
    res.end(JSON.stringify({ erro: { codigo: 'INDISPONIVEL', mensagem: 'A plataforma está temporariamente indisponível.' } }));
    return;
  }
  app(req, res);
}
