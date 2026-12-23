import { medir } from './telas-medidas.mjs';
import { percorre, resumo, altura, maxC, minC } from './mede.mjs';
const r = medir({ fluxo: 5 }, 1360, 100);
percorre(r.c, (c) => { if (c.no.attrs['aria-label'] === 'Etapas da trilha') { console.log('ol w', c.w, 'h', c.h); c.filhos.forEach((li) => { if (li.t !== undefined) return; li.filhos.forEach((k) => { if (k.t === undefined && k.s.top === '102px') { console.log(li.w, li.d, resumo(k), 'k.d', k.d, k.s['flex-direction'], Math.round(altura(k, li.w - 6)), k.filhos.map((f) => [f.d, Math.round(maxC(f)), f.n, f.st.alt].join('/'))); } }); }); } });
