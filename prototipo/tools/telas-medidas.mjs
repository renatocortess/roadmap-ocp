import { Tela } from './simula.mjs';
import { mede, percorre, resumo, altura } from './mede.mjs';
const A = '../canvas/project/App.dc.html';
const { LISTA } = await import('./lista.mjs');
export const medir = (props, vw, vh) => { const t = new Tela(A, Object.fromEntries(Object.entries(props).map(([k, v]) => [k, String(v)]))); const r = mede(t.arvore, vw, vh); return { ...r, t }; };
if (process.argv[1]?.endsWith('telas-medidas.mjs')) {
  const larg = +(process.argv[2] || 1360);
  for (const [a, t, , , props] of LISTA) {
    const cel = !!props.modo, r = medir(props, cel ? 390 : larg, cel ? 844 : 100);
    let main = 0, rota = []; percorre(r.c, (c) => { if (c.no.tag === 'main') main = c.hc || c.h; if (c.no.attrs['aria-label'] === 'Etapas da trilha') rota.push(Math.round(c.h)); });
    console.log(String(Math.round(cel ? main : r.h)).padStart(5), a.padEnd(20), rota.length ? 'rota ' + Math.max(...rota) : '', r.t.avisos.size ? 'CAMPOS: ' + [...r.t.avisos].join('; ') : ''); r.avisos.forEach((x) => console.log('        !', x));
  }
}
