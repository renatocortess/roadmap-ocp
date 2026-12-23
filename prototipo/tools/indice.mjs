// Lista de pranchetas, notas e o canvas.json.
import fs from 'node:fs';
import path from 'node:path';
import { prancheta } from './monta.mjs';
import { LISTA } from './lista.mjs';
const RAIZ = process.argv[2], P = path.join(RAIZ, 'project');
const so = process.argv[3] ? process.argv[3].split(',') : null;
const AQUI = path.dirname(new URL(import.meta.url).pathname);
const alt = fs.existsSync(path.join(AQUI, 'alturas.json')) ? JSON.parse(fs.readFileSync(path.join(AQUI, 'alturas.json'), 'utf8')) : {};
const W = 1360;
const EXTRA = [['Mapa', 'Mapa de telas', 'telas', 0, 1496, 672, 1], ['Componentes', 'Componentes e estilo', 'componentes', 0, 1360, 2000], ['App', 'App (base de todas as telas)', 'componentes', 0, 1360, 900]];
const tam = (a, props) => (props.modo ? [390, a === 'Celular' ? 844 : alt[a] || 844] : [W, alt[a] || 1000]);
for (const [a, t, , , props, , tema] of LISTA) { if (so && !so.includes(a)) continue; const [w, h] = tam(a, props); prancheta(a, t, props, w, h, tema); }
const itens = [...LISTA.map(([a, t, pg, l, props, int]) => { const [w, h] = tam(a, props); return { a, t, pg, l, w, h, int, tela: !props.modo, cel: !!props.modo }; }), ...EXTRA.map(([a, t, pg, l, w, h, int]) => ({ a, t, pg, l, w, h: alt[a] || h, int, tela: a !== 'Mapa' }))]
  .filter((x) => fs.existsSync(path.join(P, x.a + '.dc.html')) && (!so || so.includes(x.a) || x.a === 'App'));
const boards = {}, order = [], notes = {}, fimLinha = {};
for (const pg of ['prototipo', 'telas', 'celular', 'estados', 'componentes']) {
  let y = 0;
  for (const l of [...new Set(itens.filter((x) => x.pg === pg).map((x) => x.l))].sort()) {
    let x = 0; const linha = itens.filter((k) => k.pg === pg && k.l === l);
    for (const k of linha) { boards[k.a + '.dc.html'] = { x, y, w: k.w, h: k.h, title: k.t, page: pg, ...(k.tela ? { expand: 'fill' } : {}), ...(k.cel ? { radius: 28 } : {}), ...(k.int ? { is_interactive: true } : {}) }; order.push(k.a + '.dc.html'); x += k.w + 80; }
    y += Math.max(...linha.map((k) => k.h)); fimLinha[pg] = { y, larg: x - 80 }; y += 120;
  }
}
order.sort((a, b) => (a === 'Main.dc.html' ? -1 : b === 'Main.dc.html' ? 1 : 0));
const titulo = (id, pg, text) => { if (fimLinha[pg]) notes[id] = { x: 0, y: -320, text, kind: 'title1', maxW: Math.max(1360, Math.min(fimLinha[pg].larg, 4000)), page: pg }; };
titulo('t-prototipo', 'prototipo', 'Protótipo navegável: aperte Play em cada fluxo');
titulo('t-telas', 'telas', 'Mapa e telas no desktop'); titulo('t-celular', 'celular', 'Telas no celular');
titulo('t-estados', 'estados', 'Estados importantes'); titulo('t-componentes', 'componentes', 'Componentes e base do protótipo');
const passo = (id, arq, text, w = 900, fill = 'blue') => { const b = boards[arq + '.dc.html']; if (b) notes[id] = { x: b.x, y: b.y + b.h + 70, w, text, size: 'l', fill, page: b.page }; };
passo('p1', 'Main', 'Fluxo 1. Clique em: Ver trilhas e módulos, Ver trilha, Começar pela etapa 1, Começar pela aula 1.\n\nNa tela Trilhas e módulos, teste a busca com JOIN.');
passo('p2', 'Fluxo2', 'Fluxo 2. Clique em: Continuar aula (retoma em 2:45) e no botão de reproduzir. Depois volte ao Início pelo menu: o ponto salvo mudou.');
passo('p3', 'Fluxo3', 'Fluxo 3. Responda à verificação rápida, errando e acertando. Depois abra Mini-projeto do módulo, cole qualquer link, envie e simule a resposta do mentor.');
passo('p4', 'Fluxo4', 'Fluxo 4. Clique em: Concluir aula e Ver meu progresso. O total passa de 4 para 5 aulas e o módulo entra no histórico.');
passo('p5', 'Celular', 'O mesmo protótipo no celular, com os quatro fluxos.', 390);
if (boards['Main.dc.html']) notes['p0'] = { x: -760, y: 0, w: 640, size: 'l', fill: 'orange', page: 'prototipo', text: 'O que é de exemplo: vídeos, tempos, datas, progresso, a pergunta da verificação rápida e os comentários do mentor.\n\nO que vem do roadmap: etapas, módulos, aulas, links, termos, certificações e enunciados dos mini-projetos.' };
if (boards['App.dc.html']) notes['c1'] = { x: boards['App.dc.html'].x, y: boards['App.dc.html'].h + 70, w: 900, size: 'l', fill: 'gray', page: 'componentes', text: 'Todas as telas usam este app. Um texto ou uma cor mudados aqui mudam em todos os fluxos.' };
const nomes = { prototipo: 'Protótipo', telas: 'Telas', celular: 'Celular', estados: 'Estados', componentes: 'Componentes' };
const pags = Object.keys(nomes).filter((p) => fimLinha[p]);
const antes = path.join(P, 'canvas.json'), criado = fs.existsSync(antes) ? JSON.parse(fs.readFileSync(antes, 'utf8')).createdOnFiles : { v: 1, at: new Date().toISOString().replace(/\.\d+Z/, 'Z') };
fs.writeFileSync(antes, JSON.stringify({ v: 3, createdOnFiles: criado, title: 'Plataforma de aprendizado: protótipo', launch: { view: 'canvas', page: 'prototipo' }, pages: pags.map((id) => ({ id, name: nomes[id] })), boards, order, notes, designSystems: [] }, null, 1));
console.log(Object.keys(boards).length, 'pranchetas,', Object.keys(notes).length, 'notas, páginas:', pags.join(', '));
