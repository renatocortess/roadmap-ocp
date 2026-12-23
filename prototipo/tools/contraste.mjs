import { claro, escuro, IC } from './base.mjs';
const L = (h) => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
export const R = (a, b) => { const [x, y] = [L(a), L(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
const pares = [
  ['tinta', ['fundo', 'suave', 'cartao', 'acao-suave', 'ok-suave', 'rev-suave', 'erro-suave'], 4.5],
  ['tinta2', ['fundo', 'suave', 'cartao', 'acao-suave', 'ok-suave', 'rev-suave', 'erro-suave'], 4.5],
  ['acao', ['fundo', 'suave', 'cartao', 'acao-suave'], 4.5], ['acao-tinta', ['acao'], 4.5],
  ['mar-tinta', ['mar'], 4.5], ['mar-tinta2', ['mar', 'palco'], 4.5], ['coral-tinta', ['coral'], 4.5],
  ['ok', ['fundo', 'suave', 'ok-suave', 'acao-suave'], 4.5], ['rev', ['fundo', 'suave', 'rev-suave', 'acao-suave'], 4.5], ['erro', ['fundo', 'suave', 'erro-suave', 'acao-suave'], 4.5],
  ['fundo', ['ok'], 4.5], ['linha-forte', ['fundo', 'suave', 'cartao'], 3], ['coral', ['palco'], 3],
  ...['fontes', 'integ', 'apps', 'viz', 'ia', 'base'].flatMap(c => [['c-' + c, ['fundo', 'suave'], 4.5], ['c-tinta', ['c-' + c], 4.5]])
];
let ruim = 0;
for (const [nome, t] of [['claro', claro], ['escuro', escuro]]) for (const [a, bs, min] of pares) for (const b of bs) { const r = R(t[a], t[b]); if (r < min) { ruim++; console.log('ABAIXO', nome, a, 'sobre', b, r.toFixed(2), 'mín', min); } }
console.log(ruim ? ruim + ' pares abaixo' : 'todos os pares passam');
console.log('originais do roadmap com texto branco:', Object.entries({ fontes: '#0f8b8d', integração: '#d97706', aplicações: '#2563eb', visualização: '#db2777', ia: '#0891b2', base: '#64748b', coral: '#ff5a36' }).map(([k, h]) => k + ' ' + R('#ffffff', h).toFixed(2)).join(' | '));
console.log('branco sobre mar + 12% branco', R('#ffffff', '#1f6bc1').toFixed(2));
console.log('nav ativo #00489a em branco', R('#00489a', '#ffffff').toFixed(2));
