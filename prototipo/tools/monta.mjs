import fs from 'node:fs';
import path from 'node:path';
import { AQUI, dados, claro, IC, Y, pagina } from './base.mjs';
import { app } from './telas.mjs';
const RAIZ = process.argv[2], P = path.join(RAIZ, 'project'); fs.mkdirSync(P, { recursive: true });
export const escreve = (n, t) => fs.writeFileSync(path.join(P, n), t);
const usados = Object.fromEntries(['inicio', 'trilhas', 'progresso', 'perfil', 'circulo', 'okc', 'andando', 'relogio', 'editar', 'cadeado', 'enviar', 'check', 'copiar'].map((k) => [k, IC[k]]));
const logica = fs.readFileSync(path.join(AQUI, 'app-logica.js'), 'utf8')
  .replace('__DADOS__', () => JSON.stringify(dados)).replace('__CLARO__', () => JSON.stringify(claro)).replace('__IC__', () => JSON.stringify(usados)).replace('__Y__', () => JSON.stringify(Y));
if (/__[A-Z]+__/.test(logica)) throw new Error('marcador não trocado');
if (/<\/script|<!--/i.test(logica)) throw new Error('texto que fecharia o script');
const nulo = { editor: null };
escreve('App.dc.html', pagina({ titulo: 'App do protótipo', css: false, corpo: app, logica: logica.trimEnd(), props: { tema: nulo, fluxo: nulo, tela: nulo, mod: nulo, aula: nulo, estado: nulo, entrega: nulo, busca: nulo, modo: nulo, $preview: { width: 1360, height: 900 } } }));
export const prancheta = (arq, titulo, props, w, h, tema = 'claro') => escreve(arq + '.dc.html', pagina({
  titulo, corpo: `<div style="min-height: 100vh"><dc-import name="App" tema="{{ tema }}"${Object.entries(props).map(([k, x]) => ` ${k}="${x}"`).join('')} hint-size="100%,${h}px"></dc-import></div>`,
  props: { tema: { editor: 'enum', options: ['claro', 'escuro'], default: tema }, $preview: { width: w, height: h } },
  logica: `class Component extends DCLogic {\n  renderVals() {\n    return { tema: this.props.tema ?? '${tema}' };\n  }\n}`
}));
console.log('App.dc.html', (fs.statSync(path.join(P, 'App.dc.html')).size / 1024).toFixed(0) + ' KB');
