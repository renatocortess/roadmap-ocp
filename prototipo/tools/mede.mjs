// Calcula tamanhos a partir do código das telas e da largura real das letras. Só lê, não abre nem desenha a página.
import fs from 'node:fs';
import path from 'node:path';
const AQUI = path.dirname(new URL(import.meta.url).pathname);
const lerFonte = (nome) => {
  const b = fs.readFileSync(path.join(AQUI, '..', 'fontes', nome + '.ttf')), t = {};
  for (let i = 0; i < b.readUInt16BE(4); i++) { const o = 12 + i * 16; t[b.toString('latin1', o, o + 4)] = b.readUInt32BE(o + 8); }
  const upm = b.readUInt16BE(t.head + 18), nh = b.readUInt16BE(t.hhea + 34), c = t.cmap; let s4 = 0, s12 = 0;
  for (let i = 0; i < b.readUInt16BE(c + 2); i++) { const o = c + b.readUInt32BE(c + 8 + i * 8), f = b.readUInt16BE(o); if (f === 4) s4 = o; if (f === 12) s12 = o; }
  const glifo = (cp) => {
    if (s12) { const n = b.readUInt32BE(s12 + 12); for (let i = 0; i < n; i++) { const o = s12 + 16 + i * 12, a = b.readUInt32BE(o), z = b.readUInt32BE(o + 4); if (cp >= a && cp <= z) return b.readUInt32BE(o + 8) + cp - a; } return 0; }
    const sx = b.readUInt16BE(s4 + 6);
    for (let i = 0; i < sx; i += 2) {
      const fim = b.readUInt16BE(s4 + 14 + i); if (cp > fim) continue;
      const ini = b.readUInt16BE(s4 + 16 + sx + i); if (cp < ini) return 0;
      const d = b.readUInt16BE(s4 + 16 + 2 * sx + i), po = s4 + 16 + 3 * sx + i, r = b.readUInt16BE(po);
      if (!r) return (cp + d) & 65535; const g = b.readUInt16BE(po + r + (cp - ini) * 2); return g ? (g + d) & 65535 : 0;
    }
    return 0;
  };
  const m = new Map();
  return (ch) => { if (!m.has(ch)) { const g = glifo(ch.codePointAt(0)); m.set(ch, g ? b.readUInt16BE(t.hmtx + Math.min(g, nh - 1) * 4) / upm : 0.62); } return m.get(ch); };
};
const F = {}; for (const n of ['Inter-400', 'Inter-500', 'Inter-600', 'Inter-700', 'Outfit-600', 'Outfit-700']) F[n] = lerFonte(n);
const larguraTxt = (t, st) => { const f = F[(st.ff === 'Outfit' ? 'Outfit-' + (st.fw >= 700 ? 700 : 600) : 'Inter-' + (st.fw >= 700 ? 700 : st.fw >= 600 ? 600 : st.fw >= 500 ? 500 : 400))]; let x = 0; for (const ch of t) x += f(ch) * st.fs + st.ls * st.fs; return x; };

const BLOCO = new Set(['div', 'section', 'header', 'nav', 'main', 'p', 'h1', 'h2', 'h3', 'ul', 'ol', 'li', 'dl', 'dt', 'dd', 'fieldset', 'legend', 'body', 'footer', 'table', 'aside', 'article', 'tbody', 'thead', 'tr', 'details', 'summary']);
const parte = (s) => { const o = {}; let prof = 0, ini = 0; const l = []; for (let i = 0; i <= s.length; i++) { if (s[i] === '(') prof++; if (s[i] === ')') prof--; if (i === s.length || (s[i] === ';' && !prof)) { l.push(s.slice(ini, i)); ini = i + 1; } } l.forEach((x) => { const k = x.indexOf(':'); if (k > 0) o[x.slice(0, k).trim()] = x.slice(k + 1).trim(); }); return o; };
const espaco = (s) => { const l = []; let p = 0, a = ''; for (const c of s) { if (c === '(') p++; if (c === ')') p--; if (c === ' ' && !p) { if (a) l.push(a); a = ''; } else a += c; } if (a) l.push(a); return l; };
let VW = 1360, VH = 900;
const px = (s, ref, st) => {
  if (s === undefined || s === null || s === 'auto' || s === 'none') return undefined; s = String(s).trim(); let m;
  if ((m = /^min\((.*)\)$/.exec(s))) return Math.min(...m[1].split(',').map((x) => px(x, ref, st)));
  if ((m = /^calc\((.*)\)$/.exec(s))) { const q = /^(.*?)\s([-+])\s(.*)$/.exec(m[1]); return px(q[1], ref, st) + (q[2] === '-' ? -1 : 1) * px(q[3], ref, st); }
  const n = parseFloat(s); if (Number.isNaN(n)) return undefined;
  if (s.endsWith('%')) return ref === undefined ? undefined : n / 100 * ref; if (s.endsWith('vh')) return n / 100 * VH; if (s.endsWith('ch')) return n * larguraTxt('0', { ...st, ls: 0 }); if (s.endsWith('em')) return n * st.fs; return n;
};
const lados = (s, ref, st) => { const l = espaco(s || '0').map((x) => px(x, ref, st) ?? 0); return [l[0], l[1] ?? l[0], l[2] ?? l[0], l[3] ?? l[1] ?? l[0]]; };
const PAIZERO = { fs: 16, lh: 1.2, fw: 400, ff: 'Inter', ls: 0, ws: 'normal' };
export function caixa(no, pai = PAIZERO) {
  const s = parte(no.attrs.style || ''), ctl = ['button', 'input', 'textarea'].includes(no.tag);
  const st = ctl ? { fs: 13.333, lh: 1.2, fw: 400, ff: 'Inter', ls: 0, ws: 'normal' } : { fs: pai.fs, lh: pai.lh, fw: pai.fw, ff: pai.ff, ls: pai.ls, ws: pai.ws };
  if (['b', 'strong', 'h1', 'h2', 'h3', 'th'].includes(no.tag)) st.fw = 700;
  if (s.font) { const m = /^(\d+)\s+([\d.]+)px\/([\d.]+)(px)?\s+([\w-]+)/.exec(s.font); if (!m) throw new Error('fonte: ' + s.font); st.fw = +m[1]; st.fs = +m[2]; st.lh = m[4] ? m[3] + 'px' : +m[3]; st.ff = m[5]; }
  if (s['font-size']) st.fs = parseFloat(s['font-size']); if (s['font-weight']) st.fw = +s['font-weight']; if (s['line-height']) st.lh = s['line-height'].endsWith('px') ? s['line-height'] : +s['line-height'];
  if (s['font-family']) st.ff = /^Outfit/.test(s['font-family']) ? 'Outfit' : 'Inter'; if (s['letter-spacing']) st.ls = parseFloat(s['letter-spacing']); if (s['white-space']) st.ws = s['white-space'];
  st.alt = typeof st.lh === 'string' ? parseFloat(st.lh) : st.lh * st.fs;
  let d = s.display || (BLOCO.has(no.tag) ? 'block' : ctl ? 'inline-block' : no.tag === 'svg' ? 'inline-block' : 'inline');
  const c = { no, s, st, d, abs: s.position === 'absolute' || s.position === 'fixed', filhos: [], memo: {} };
  if (no.tag === 'svg') { c.fixo = [px(s.width, undefined, st) ?? +no.attrs.width ?? 24, px(s.height, undefined, st) ?? +no.attrs.height ?? 24]; if (/%$/.test(s.width || '')) c.fixo[0] = null; return c; }
  if (no.tag === 'input') { c.fixo = [s.width && !/%/.test(s.width) ? parseFloat(s.width) : s.width ? null : 170, px(s.height, undefined, st) ?? 22]; if (!s.height && s['min-height']) c.fixo[1] = parseFloat(s['min-height']); return c; }
  if (no.tag === 'textarea') { const [a, , b] = lados(s.padding, 0, st); c.fixo = [null, Math.max(parseFloat(s['min-height'] || 0), (+no.attrs.rows || 2) * st.alt + a + b + 4)]; return c; }
  for (const f of no.tag === 'details' && !('open' in no.attrs) ? no.filhos.filter((x) => x.tag === 'summary') : no.filhos) { if (f.texto !== undefined) { c.filhos.push({ t: f.texto, st }); } else c.filhos.push(caixa(f, st)); }
  return c;
}
const flexivel = (c) => c.d === 'flex' || c.d === 'inline-flex', nivelLinha = (c) => c.t !== undefined || /^inline/.test(c.d);
const borda = (c) => { const s = c.s, u = parseFloat(s.border) || 0, g = (k) => (s['border-' + k] !== undefined ? parseFloat(s['border-' + k]) || 0 : u); return [g('top'), g('right'), g('bottom'), g('left')]; };
const enche = (c, ref) => { const p = lados(c.s.padding || (c.no.tag === 'button' && c.s.padding === undefined ? '1px 6px' : '0'), ref, c.st); ['top', 'right', 'bottom', 'left'].forEach((k, i) => { if (c.s['padding-' + k]) p[i] = px(c.s['padding-' + k], ref, c.st); }); const b = borda(c); return { p, b, h: p[1] + p[3] + b[1] + b[3], v: p[0] + p[2] + b[0] + b[2] }; };
const margem = (c, ref) => { if (c.t !== undefined) return [0, 0, 0, 0]; const m = lados(c.s.margin, ref, c.st); if (c.s.margin === undefined && ['p', 'h1', 'h2', 'h3', 'ul', 'ol', 'dl', 'fieldset'].includes(c.no.tag)) avisa('margem padrão do navegador em <' + c.no.tag + '> ' + resumo(c)); ['top', 'right', 'bottom', 'left'].forEach((k, i) => { if (c.s['margin-' + k]) m[i] = px(c.s['margin-' + k], ref, c.st) ?? 0; }); return m; };
const cb = (c) => c.s['box-sizing'] === 'border-box' || c.no.tag === 'button';
const gaps = (c) => { const l = espaco(c.s.gap || '0').map(parseFloat); return [l[0], l[1] ?? l[0]]; };
export const resumo = (c) => { const f = (n) => (n.t !== undefined ? n.t : n.texto !== undefined ? n.texto : (n.no ? n.no.filhos : n.filhos).map(f).join(' ')); return '“' + f(c).replace(/\s+/g, ' ').trim().slice(0, 60) + '”'; };
let avisos = new Set(); const avisa = (x) => avisos.add(x);

// palavras e caixas de uma linha de texto
const fichas = (l) => {
  const out = []; let esp = null;
  const anda = (c) => {
    if (c.t !== undefined) {
      const x = c.t.replace(/\s+/g, ' ');
      for (const w of x.split(/( )/)) { if (w === ' ') { if (out.length && !esp) esp = larguraTxt(' ', c.st); } else if (w) { const ped = w.split(/(?<=[-–—\/])(?=.)/); ped.forEach((q, i) => { out.push({ w: larguraTxt(q, c.st), h: c.st.alt, e: i ? 0 : esp || 0, q: i ? true : !!esp || !out.length, t: q, st: c.st }); }); esp = null; } }
    } else if (c.abs) { /* fora do fluxo */ } else if (c.no.tag === 'br') { out.push({ br: 1 }); esp = null; } else if (c.d === 'inline') { c.filhos.forEach(anda); } else {
      const w = c.fixo ? c.fixo[0] ?? 0 : larguraDe(c); out.push({ w, h: c.fixo ? c.fixo[1] : altura(c, w), e: esp || 0, q: true, cx: c }); esp = null;
    }
  };
  l.forEach(anda); return out;
};
const larguraDe = (c, ref) => { const w = px(c.s.width, ref, c.st); if (w !== undefined) return cb(c) ? w : w + enche(c).h; return limita(c, maxC(c), ref); };
const limita = (c, w, ref) => { const e = cb(c) ? 0 : enche(c).h, M = px(c.s['max-width'], ref, c.st), m = px(c.s['min-width'], ref, c.st); if (M !== undefined) w = Math.min(w, M + e); if (m !== undefined) w = Math.max(w, m + e); return w; };
const juntaLinhas = (fi, W, alt) => {
  let x = 0, h = alt, tot = 0, n = 1; const linhas = [[]];
  for (const f of fi) {
    if (f.br) { tot += h; x = 0; h = alt; n++; linhas.push([]); continue; }
    const e = x ? f.e : 0; if (x && x + e + f.w > W + 0.5 && f.q) { tot += h; h = alt; x = 0; n++; linhas.push([]); x = f.w; } else x += e + f.w;
    if (f.w > W + 1 && f.t) avisa(`palavra maior que a caixa (${Math.round(f.w)} > ${Math.round(W)}): “${f.t}”`);
    h = Math.max(h, f.h); linhas[linhas.length - 1].push(f);
  }
  return { h: tot + h, n, linhas };
};
export const maxC = (c) => { if (c.t !== undefined) return fichas([c]).reduce((a, f) => a + f.w + f.e, 0); if (c.memo.M !== undefined) return c.memo.M; return (c.memo.M = intr(c, 'M')); };
export const minC = (c) => { if (c.t !== undefined) return Math.max(0, ...fichas([c]).map((f) => f.w || 0)); if (c.memo.m !== undefined) return c.memo.m; return (c.memo.m = intr(c, 'm')); };
const parteItem = (k, q) => { if (k.t !== undefined) return q === 'M' ? maxC(k) : minC(k); if (k.fixo) return (k.fixo[0] ?? 0); const w = px(k.s.width, undefined, k.st); const m = margem(k); let v = w !== undefined ? (cb(k) ? w : w + enche(k).h) : q === 'M' ? maxC(k) : minC(k); const M = px(k.s['max-width'], undefined, k.st); if (M !== undefined) v = Math.min(v, M); return v + m[1] + m[3]; };
const intr = (c, q) => {
  if (c.fixo) return c.fixo[0] ?? 0;
  const e = enche(c).h, fl = c.filhos.filter((f) => !f.abs && !(f.t !== undefined && !f.t.trim() && (flexivel(c) || c.d === 'grid')));
  if (!fl.length) return e;
  if (flexivel(c) && c.s['flex-direction'] !== 'column') { const g = gaps(c)[1] * (fl.length - 1), v = fl.map((k) => parteItem(k, q)); return e + (q === 'm' && c.s['flex-wrap'] === 'wrap' ? Math.max(...v) : v.reduce((a, b) => a + b, 0) + g); }
  if (flexivel(c) || c.d === 'grid' || !fl.every(nivelLinha)) return e + Math.max(...fl.map((k) => parteItem(k, q)));
  const f = fichas(fl); if (c.st.ws === 'nowrap' || q === 'M') return e + f.reduce((a, x) => a + (x.w || 0) + (x.e || 0), 0); return e + Math.max(0, ...f.map((x) => x.w || 0));
};
// item de fluxo de bloco: largura que ele ocupa em W
const largBloco = (k, W, estica = true) => { if (k.fixo) return k.fixo[0] ?? (/%/.test(k.s.width || '') ? px(k.s.width, W, k.st) : W); const m = margem(k, W), w = px(k.s.width, W, k.st); if (w !== undefined) return limita(k, cb(k) ? w : w + enche(k, W).h, W); return limita(k, estica && !/^inline/.test(k.d) ? W - m[1] - m[3] : Math.min(W - m[1] - m[3], Math.max(minC(k), Math.min(maxC(k), W))), W); };
export const altura = (c, w) => {
  const h = altura_(c, w);
  if (c.t === undefined && !c.fixo) c.filhos.filter((k) => k.abs).forEach((k) => { const l = px(k.s.left, w, k.st), r = px(k.s.right, w, k.st), lw = px(k.s.width, w, k.st), kw = lw !== undefined ? lw : l !== undefined && r !== undefined ? w - l - r : Math.min(maxC(k), w); k.x = l; k.y = px(k.s.top, h, k.st); if (k.fixo) { k.w = kw; k.h = k.fixo[1]; } else altura(k, kw); });
  return h;
};
const altura_ = (c, w) => {
  if (c.t !== undefined) return juntaLinhas(fichas([c]), w, c.st.alt).h;
  if (c.fixo) return c.fixo[1];
  const e = enche(c, w), W = Math.max(0, w - e.h); let h = conteudo(c, W) + e.v; c.w = w;
  if (c.s['aspect-ratio']) { const [a, b] = c.s['aspect-ratio'].split('/').map(parseFloat); const q = w * b / a; if (h > q + 1) avisa(`conteúdo passa da proporção (${Math.round(h)} > ${Math.round(q)}): ${resumo(c)}`); h = Math.max(h, q); }
  const fh = px(c.s.height, undefined, c.st); if (fh !== undefined) { const t = cb(c) ? fh : fh + e.v; if (h > t + 1.5 && c.s['overflow-y'] !== 'auto' && c.s.overflow !== 'hidden') avisa(`conteúdo passa da altura fixa (${Math.round(h)} > ${t}): ${resumo(c)}`); c.h = t; c.hc = h; return t; }
  const mh = px(c.s['min-height'], undefined, c.st); if (mh !== undefined) h = Math.max(h, cb(c) ? mh : mh + e.v);
  c.h = h; return h;
};
const conteudo = (c, W) => {
  const vivos = c.filhos.filter((f) => !f.abs), semVazio = vivos.filter((f) => !(f.t !== undefined && !f.t.trim()));
  if (c.d === 'grid') {
    const g = gaps(c), t = c.s['grid-template-columns'] || '1fr'; let n, m;
    if ((m = /^repeat\(auto-fit, minmax\(min\(([\d.]+)px, 100%\), 1fr\)\)$/.exec(t))) { const b = Math.min(+m[1], W); n = Math.max(1, Math.floor((W + g[1]) / (b + g[1]))); n = Math.min(n, semVazio.length); } else if ((m = /^repeat\((\d+), minmax\(0, 1fr\)\)$/.exec(t))) n = +m[1]; else throw new Error('grade: ' + t);
    const lc = (W - g[1] * (n - 1)) / n; let tot = 0, lin = 0; c.pos = [];
    for (let i = 0; i < semVazio.length; i += n) { tot += Math.max(...semVazio.slice(i, i + n).map((k) => { const q = minC(k); if (q > lc + 1) avisa(`coluna estreita (${Math.round(q)} > ${Math.round(lc)}): ${resumo(k)}`); const hk = altura(k, limita(k, lc, lc)); c.pos.push({ k, x: (c.pos.length % n) * (lc + g[1]), y: tot + g[0] * lin, w: lc, h: hk }); return hk; })); lin++; }
    c.cols = n; return tot + g[0] * (lin - 1);
  }
  if (flexivel(c)) {
    const [gr, gc] = gaps(c);
    if (c.s['flex-direction'] === 'column') { const est = !c.s['align-items'] || c.s['align-items'] === 'stretch'; c.pos = []; return semVazio.reduce((a, k) => { const wk = k.t !== undefined ? W : largBloco(k, W, est && !(k.no.tag === 'button' && k.s.width)); if (k.t === undefined && !k.fixo && minC(k) > W + 1 && k.s['min-width'] !== '0' && c.s.overflow !== 'hidden') avisa(`mais largo que a coluna (${Math.round(minC(k))} > ${Math.round(W)}): ${resumo(k)}`); const hk = altura(k, wk); c.pos.push({ k, x: c.s['align-items'] === 'center' ? (W - wk) / 2 : c.s['text-align'] === 'center' ? (W - wk) / 2 : 0, y: a + gr * c.pos.length, w: wk, h: hk }); return a + hk + (k.t === undefined ? margem(k, W)[0] + margem(k, W)[2] : 0); }, 0) + gr * Math.max(0, semVazio.length - 1); }
    const it = semVazio.map((k) => {
      if (k.t !== undefined) return { k, g: 0, s: 1, b: maxC(k), min: minC(k), max: Infinity, m: 0 };
      const f = k.s.flex ? (k.s.flex === 'none' ? ['0', '0', 'auto'] : espaco(k.s.flex)) : ['0', '1', 'auto'], e2 = k.fixo ? 0 : enche(k, W).h; if (f.length === 1) f.push('1', '0%');
      let b = f[2] === 'auto' ? undefined : px(f[2], W, k.st); b = b === undefined ? (k.fixo ? k.fixo[0] ?? 0 : larguraDe(k, W)) : cb(k) ? Math.max(b, e2) : b + e2;
      const mw = px(k.s['min-width'], W, k.st), Mw = px(k.s['max-width'], W, k.st), x = cb(k) || k.fixo ? 0 : e2, esc = /hidden|auto/.test((k.s.overflow || '') + (k.s['overflow-x'] || ''));
      const sw = px(k.s.width, W, k.st); let min = mw !== undefined ? mw + x : esc ? e2 : k.fixo ? k.fixo[0] ?? 0 : Math.min(minC(k), sw !== undefined ? sw + x : Infinity); const max = Mw !== undefined ? Mw + x : Infinity; min = Math.min(min, max);
      const mg = margem(k, W); return { k, g: +f[0], s: +f[1], b, min, max, m: mg[1] + mg[3] };
    });
    it.forEach((x) => { x.hip = Math.max(x.min, Math.min(x.max, x.b)); });
    const lins = [[]]; let u = 0; for (const x of it) { const l = lins[lins.length - 1], q = x.hip + x.m; if (c.s['flex-wrap'] === 'wrap' && l.length && u + gc + q > W + 0.5) { lins.push([x]); u = q; } else { u += (l.length ? gc : 0) + q; l.push(x); } }
    c.linhas = lins.length; let tot = 0; c.pos = [];
    for (const [il, l] of lins.entries()) {
      const G = gc * (l.length - 1); const livre0 = W - G - l.reduce((a, x) => a + x.hip + x.m, 0), cresce = livre0 > 0; l.forEach((x) => { x.w = x.b; x.ok = cresce ? x.g === 0 || x.b > x.hip : x.s === 0 || x.b < x.hip; if (x.ok) x.w = x.hip; });
      for (let volta = 0; volta < 20 && l.some((x) => !x.ok); volta++) {
        const livre = W - G - l.reduce((a, x) => a + (x.ok ? x.w : x.b) + x.m, 0), ab = l.filter((x) => !x.ok), sg = ab.reduce((a, x) => a + x.g, 0), ss = ab.reduce((a, x) => a + x.s * x.b, 0); let viol = 0;
        ab.forEach((x) => { x.w = cresce ? x.b + (sg ? livre * x.g / Math.max(1, sg) : 0) : x.b + (ss ? livre * x.s * x.b / ss : 0); const z = Math.max(x.min, Math.min(x.max, x.w)); x.v = z - x.w; x.w = z; viol += x.v; });
        if (Math.abs(viol) < 0.01) { ab.forEach((x) => { x.ok = true; }); } else ab.forEach((x) => { if (viol > 0 ? x.v > 0 : x.v < 0) x.ok = true; });
      }
      const usado = l.reduce((a, x) => a + x.w + x.m, 0) + G; if (usado > W + 1.5) avisa(`linha mais larga que a caixa (${Math.round(usado)} > ${Math.round(W)}): ${resumo(c)}`);
      const hs = l.map((x) => (x.k.t !== undefined ? altura(x.k, x.w) : altura(x.k, x.w) + margem(x.k, W)[0] + margem(x.k, W)[2])), H = Math.max(...hs), jc = c.s['justify-content'], sobra = Math.max(0, W - usado); let xx = jc === 'center' ? sobra / 2 : jc === 'flex-end' ? sobra : 0; const extra = jc === 'space-between' && l.length > 1 ? sobra / (l.length - 1) : 0; l.forEach((x, i) => { if (x.k.s && x.k.s['margin-left'] === 'auto') xx += sobra; c.pos.push({ k: x.k, x: xx, y: tot + gr * il + (c.s['align-items'] === 'center' ? (H - hs[i]) / 2 : c.s['align-items'] === 'baseline' ? 0 : 0), w: x.w, h: hs[i] }); xx += x.w + x.m + gc + extra; });
      tot += H;
    }
    return tot + gr * (lins.length - 1);
  }
  if (!semVazio.length) return 0;
  let tot = 0, run = []; c.pos = []; c.txt = [];
  const solta = () => { if (run.some((f) => f.t === undefined || f.t.trim())) { const r = juntaLinhas(fichas(run), c.st.ws === 'nowrap' ? 1e6 : W, c.st.alt); c.txt.push({ y: tot, linhas: r.linhas, n: r.n }); tot += r.h; c.n = r.n; } run = []; };
  for (const k of vivos) { if (nivelLinha(k)) run.push(k); else { solta(); const m = margem(k, W), wk = largBloco(k, W), hk = altura(k, wk); c.pos.push({ k, x: /auto/.test(c.s.margin || '') ? 0 : /0 auto/.test(k.s.margin || '') ? (W - wk) / 2 : m[3], y: tot + m[0], w: wk, h: hk }); tot += hk + m[0] + m[2]; } } solta(); return tot;
};
export const mede = (arvore, vw, vh = 900) => { VW = vw; VH = vh; avisos = new Set(); const c = caixa({ tag: 'body', attrs: { style: 'margin: 0' }, filhos: arvore.filhos }); const h = altura(c, vw); return { h, avisos: [...avisos], c }; };
export const percorre = (c, f, prof = 0) => { if (c.t !== undefined) return; f(c, prof); c.filhos.forEach((k) => percorre(k, f, prof + 1)); };

// lista cada texto com sua posição na página
export const mapa = (c, x = 0, y = 0, out = [], prof = 0) => {
  if (c.t !== undefined || c.fixo) { if (c.fixo && c.no.tag !== 'svg') out.push({ x, y, w: c.w ?? c.fixo[0] ?? 0, h: c.fixo[1], tag: c.no.tag, l: ['‹' + c.no.tag + '›'], prof }); return out; }
  const e = enche(c, c.w || 0), ix = x + e.p[3] + e.b[3], iy = y + e.p[0] + e.b[0]; c.ax = x; c.ay = y;
  if (c.s.background && !/transparent/.test(c.s.background) && (c.h || 0) > 40 && c.w > 100) out.push({ x, y, w: c.w, h: c.h, tag: c.no.tag, caixa: 1, l: [], prof });
  (c.txt || []).forEach((t) => { const l = t.linhas.map((f) => f.map((q, i) => (i && q.e ? ' ' : '') + (q.t ?? '▣')).join('')); const lw = t.linhas.map((f) => f.reduce((a, q, i) => a + q.w + (i ? q.e || 0 : 0), 0)); out.push({ x: ix, y: iy + t.y, w: Math.max(...lw), h: t.n * c.st.alt, W: (c.w || 0) - e.h, tag: c.no.tag, fs: c.st.fs, fw: c.st.fw, l, lw, prof }); t.linhas.forEach((f) => { let q = ix; f.forEach((z) => { q += z.e || 0; if (z.cx && !z.cx.fixo) mapa(z.cx, q, iy + t.y, out, prof + 1); q += z.w; }); }); });
  (c.pos || []).forEach((p) => { if (p.k.t !== undefined) { const r = juntaLinhas(fichas([p.k]), p.w, p.k.st.alt); out.push({ x: ix + p.x, y: iy + p.y, w: p.w, h: p.h, W: p.w, tag: 'txt', fs: p.k.st.fs, fw: p.k.st.fw, l: r.linhas.map((f) => f.map((q, i) => (i && q.e ? ' ' : '') + q.t).join('')), prof }); } else mapa(p.k, ix + p.x, iy + p.y, out, prof + 1); });
  c.filhos.filter((k) => k.abs && !k.fixo).forEach((k) => mapa(k, x + (k.x || 0), y + (k.y || 0), out, prof + 1)); return out;
};
