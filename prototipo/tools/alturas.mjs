import fs from 'node:fs';
import { LISTA } from './lista.mjs';
import { medir } from './telas-medidas.mjs';
import { mede, percorre } from './mede.mjs';
import { Tela } from './simula.mjs';
import { montaComponentes } from './pecas.mjs';
const arred = (h, m) => Math.max(m, Math.ceil((h + 24) / 20) * 20), alt = {};
for (const [a, , pg, , props] of LISTA) { const cel = !!props.modo, r = medir(props, cel ? 390 : 1360, 100); let h = r.h; if (cel) percorre(r.c, (c) => { if (c.no.attrs['data-tema']) h = c.hc; }); alt[a] = cel ? Math.ceil((h + 12) / 4) * 4 : arred(h, pg === 'prototipo' ? 900 : 760); }
const comp = new Tela(process.argv[2] + '/project/Componentes.dc.html', {}); alt.Componentes = arred(mede(comp.arvore, 1360, 100).h, 900); montaComponentes(alt.Componentes);
fs.writeFileSync(new URL('./alturas.json', import.meta.url), JSON.stringify(alt)); console.log(JSON.stringify(alt));
