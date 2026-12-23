/** Servidor para uso local e para "npm start". Na Vercel, a entrada é vercel.ts. */
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { criarApp } from './app.ts';
import { obterConexao } from './banco/conexao.ts';
import { config } from './config.ts';

const conexao = await obterConexao();
if (!config.urlBanco) await conexao.migrar();

const app = criarApp({ banco: conexao.banco });

if (config.producao) {
  const site = path.resolve(import.meta.dirname, '../../web/dist');
  if (fs.existsSync(site)) {
    app.use(express.static(site));
    app.get('/{*caminho}', (_req, res) => res.sendFile(path.join(site, 'index.html')));
  }
}

const servidor = app.listen(config.porta, '127.0.0.1', (erro?: Error) => {
  if (erro) {
    console.error(`Não foi possível abrir a porta ${config.porta}: ${erro.message}`);
    void conexao.encerrar().finally(() => process.exit(1));
    return;
  }
  console.log(`API em http://localhost:${config.porta}/api (${conexao.descricao})`);
});

let encerrando = false;
function encerrar(): void {
  if (encerrando) return;
  encerrando = true;
  servidor.close(() => void conexao.encerrar().finally(() => process.exit(0)));
  servidor.closeAllConnections();
}
process.on('SIGTERM', encerrar);
process.on('SIGINT', encerrar);
