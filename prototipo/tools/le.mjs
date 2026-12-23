import { medir } from './telas-medidas.mjs'; import { LISTA } from './lista.mjs'; import { mapa } from './mede.mjs';
const [, , nomes, larg] = process.argv;
for (const a of nomes.split(',')) { const L = LISTA.find((x) => x[0] === a), cel = !!L[4].modo, r = medir(L[4], +(larg || (cel ? 390 : 1360)), 100); console.log(`\n#### ${a} (${Math.round(r.h)})`);
  for (const o of mapa(r.c).sort((p, q) => p.y - q.y || p.x - q.x)) { if (!cel && o.x < 232 && !o.caixa) continue; const b = o.caixa ? `[caixa ${Math.round(o.w)}×${Math.round(o.h)}]` : `${o.tag} ${o.fs || ''}/${o.fw || ''} ${o.l.map((t) => '“' + t + '”').join(' ⏎ ')}`; console.log(`${String(Math.round(o.y)).padStart(5)} ${String(Math.round(o.x)).padStart(5)} ${b}`); } }
