// Interpreta um .dc.html fora do canvas: resolve {{campos}}, sc-if, sc-for, dc-import e cliques. Não desenha nada.
import fs from 'node:fs';
import path from 'node:path';
const VAZIOS = new Set(['br', 'img', 'input', 'link', 'meta', 'hr']);
export function analisa(html, nome = '') {
  const raiz = { tag: '#raiz', attrs: {}, filhos: [] }, pilha = [raiz];
  let i = 0;
  const topo = () => pilha[pilha.length - 1];
  while (i < html.length) {
    if (html.startsWith('<!--', i)) { i = html.indexOf('-->', i) + 3; continue; }
    if (/^<!doctype/i.test(html.slice(i, i + 9))) { i = html.indexOf('>', i) + 1; continue; }
    if (html[i] === '<') {
      const fim = /^<\/([a-zA-Z0-9-]+)\s*>/.exec(html.slice(i, i + 60));
      if (fim) { const t = pilha.pop(); if (t.tag !== fim[1]) throw new Error(`${nome}: </${fim[1]}> fecha <${t.tag}> perto de …${html.slice(Math.max(0, i - 120), i + 20)}`); i += fim[0].length; continue; }
      const m = /^<([a-zA-Z][a-zA-Z0-9-]*)/.exec(html.slice(i, i + 60));
      if (!m) throw new Error(`${nome}: "<" solto perto de ${html.slice(i, i + 40)}`);
      let j = i + m[0].length; const attrs = {};
      for (;;) {
        while (/\s/.test(html[j])) j++;
        if (html[j] === '>') { j++; break; }
        if (html.startsWith('/>', j)) throw new Error(`${nome}: tag fechada em si <${m[1]}/>`);
        const a = /^([^\s=>]+)(=("([^"]*)"|'([^']*)'))?/.exec(html.slice(j, j + 60000));
        if (!a) throw new Error(`${nome}: atributo inválido em <${m[1]}> ${html.slice(j, j + 40)}`);
        if (a[2] === undefined && !['data-dc-script'].includes(a[1])) throw new Error(`${nome}: atributo sem aspas ${a[1]} em <${m[1]}>`);
        if (a[1] in attrs) throw new Error(`${nome}: atributo repetido ${a[1]} em <${m[1]}>`);
        attrs[a[1]] = a[4] ?? a[5] ?? ''; j += a[0].length;
      }
      const no = { tag: m[1], attrs, filhos: [] }; topo().filhos.push(no);
      if (['script', 'style'].includes(m[1])) { const f = html.indexOf(`</${m[1]}>`, j); no.filhos.push({ texto: html.slice(j, f) }); i = f + m[1].length + 3; continue; }
      if (!VAZIOS.has(m[1])) pilha.push(no);
      i = j; continue;
    }
    const p = html.indexOf('<', i), t = html.slice(i, p < 0 ? html.length : p); topo().filhos.push({ texto: t }); i = p < 0 ? html.length : p;
  }
  if (pilha.length > 1) throw new Error(`${nome}: <${topo().tag}> sem fechamento`);
  return raiz;
}
const acha = (n, t) => { if (n.tag === t) return n; for (const f of n.filhos || []) { const r = acha(f, t); if (r) return r; } return null; };
const achaTodos = (n, t, a = []) => { if (n.tag === t) a.push(n); (n.filhos || []).forEach((f) => achaTodos(f, t, a)); return a; };
const cache = {};
export function carrega(arq) {
  const html = fs.readFileSync(arq, 'utf8');
  if (cache[arq]?.html === html) return cache[arq];
  if (!html.includes('<script src="./support.js"></script>')) throw new Error(arq + ': falta support.js');
  const doc = analisa(html, path.basename(arq)), xdc = acha(doc, 'x-dc');
  const scr = achaTodos(doc, 'script').find((s) => 'data-dc-script' in s.attrs);
  const props = JSON.parse(scr.attrs['data-props'].replace(/&#39;/g, "'").replace(/&amp;/g, '&'));
  return (cache[arq] = { html, modelo: { tag: 'x', attrs: {}, filhos: xdc.filhos.filter((f) => f.tag !== 'helmet') }, codigo: scr.filhos[0].texto, props, css: acha(acha(xdc, 'helmet'), 'style').filhos[0].texto });
}
class DCLogic {
  constructor(p) { this.props = p; }
  setState(p, cb) { this.state = Object.assign({}, this.state, typeof p === 'function' ? p(this.state, this.props) : p); if (cb) cb(); }
  forceUpdate() {}
}
export const relogio = { t: 0, fila: new Map(), n: 1, avanca(ms) { const ate = this.t + ms; for (;;) { let pr = null; for (const [id, x] of this.fila) if (x.em <= ate && (!pr || x.em < pr[1].em)) pr = [id, x]; if (!pr) break; const [id, x] = pr; this.t = x.em; if (x.cada) x.em += x.cada; else this.fila.delete(id); x.f(); } this.t = ate; } };
const cria = (arq, props) => {
  const c = carrega(arq);
  const f = new Function('DCLogic', 'setInterval', 'clearInterval', 'setTimeout', 'clearTimeout', 'window', 'navigator', 'ResizeObserver', c.codigo + '\nreturn Component;');
  const K = f(DCLogic, (g, ms) => { relogio.fila.set(relogio.n, { em: relogio.t + ms, cada: ms, f: g }); return relogio.n++; }, (id) => relogio.fila.delete(id), (g, ms) => { relogio.fila.set(relogio.n, { em: relogio.t + ms, f: g }); return relogio.n++; }, (id) => relogio.fila.delete(id), { scrollTo() {} }, {}, undefined);
  return new K(props);
};
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const LIVRE = new Set(['aria-current', 'aria-invalid']);
export class Tela {
  constructor(arq, props = {}) { this.arq = arq; this.dir = path.dirname(arq); this.props = props; this.inst = new Map(); this.avisos = new Set(); this.desenha(); }
  valor(exp, esc, onde) {
    const e = exp.trim();
    if (e === 'true') return true; if (e === 'false') return false;
    if (!/^[$\w]+(\.[$\w]+)*$/.test(e)) throw new Error('expressão não permitida: {{' + exp + '}}');
    let x = esc; for (const k of e.split('.')) { if (x === undefined || x === null) { this.avisos.add(`sem valor: {{${e}}} em ${onde}`); return undefined; } x = x[k]; }
    if (x === undefined && !LIVRE.has(onde)) this.avisos.add(`sem valor: {{${e}}} em ${onde}`);
    return x;
  }
  texto_(t, esc, onde) { return t.replace(/\{\{([^}]*)\}\}/g, (_, e) => { const x = this.valor(e, esc, onde); if (typeof x === 'object' || typeof x === 'function') this.avisos.add(`objeto no texto: {{${e.trim()}}}`); return x === undefined || x === null || x === false || x === true ? '' : String(x); }); }
  expande(n, esc, chave) {
    if (n.texto !== undefined) return [{ texto: this.texto_(n.texto, esc, 'texto') }];
    const filhos = (e = esc, k = '') => n.filhos.flatMap((f, i) => this.expande(f, e, chave + '/' + i + k));
    if (n.tag === 'sc-if') { const c = this.valor(/^\{\{(.*)\}\}$/.exec(n.attrs.value)[1], esc, 'sc-if'); return c ? filhos() : []; }
    if (n.tag === 'sc-for') {
      const l = this.valor(/^\{\{(.*)\}\}$/.exec(n.attrs.list)[1], esc, 'sc-for');
      if (!Array.isArray(l)) { this.avisos.add('sc-for sem lista: ' + n.attrs.list); return []; }
      return l.flatMap((x, j) => { const e = Object.assign(Object.create(null), esc); e[n.attrs.as] = x; e.$index = j; return filhos(e, '#' + j); });
    }
    const attrs = {};
    for (const [k, t] of Object.entries(n.attrs)) { const m = /^\s*\{\{([^}]*)\}\}\s*$/.exec(t); attrs[k] = m && k !== 'style' ? this.valor(m[1], esc, k) : this.texto_(t, esc, k); if (k === 'style' && /undefined|NaN|\[object/.test(attrs[k])) this.avisos.add('estilo inválido: ' + attrs[k].slice(0, 90)); }
    if (n.tag === 'dc-import') {
      const p = {}; for (const [k, x] of Object.entries(attrs)) if (!['name', 'hint-size'].includes(k)) p[camel(k)] = x;
      return this.componente(path.join(this.dir, attrs.name + '.dc.html'), p, chave);
    }
    return [{ tag: n.tag, attrs, filhos: filhos() }];
  }
  componente(arq, props, chave) {
    let c = this.inst.get(chave); if (!c) { c = cria(arq, props); this.inst.set(chave, c); } c.props = props;
    const vals = c.renderVals(); return carrega(arq).modelo.filhos.flatMap((f, i) => this.expande(f, vals, chave + '>' + i));
  }
  desenha() { this.arvore = { tag: 'body', attrs: {}, filhos: this.componente(this.arq, this.props, 'r') }; for (const c of this.inst.values()) if (c.componentDidUpdate) c.componentDidUpdate(); return this; }
  static txt(n) { return n.texto !== undefined ? n.texto : (n.filhos || []).map(Tela.txt).join(' '); }
  get texto() { return Tela.txt(this.arvore).replace(/\s+/g, ' ').trim(); }
  todos(f, n = this.arvore, a = []) { if (n.tag && f(n)) a.push(n); (n.filhos || []).forEach((x) => this.todos(f, x, a)); return a; }
  get h1() { return this.todos((n) => n.tag === 'h1').map((n) => Tela.txt(n).replace(/\s+/g, ' ').trim()).join(' | '); }
  clicar(rot, i = 0) {
    const c = this.todos((n) => typeof n.attrs.onClick === 'function' && (Tela.txt(n) + ' ' + (n.attrs['aria-label'] || '')).replace(/\s+/g, ' ').includes(rot));
    if (!c[i]) throw new Error(`nada para clicar com "${rot}" em "${this.h1}"`);
    c[i].attrs.onClick({ target: {} }); return this.desenha();
  }
  digitar(i, valor) { const c = this.todos((n) => ['input', 'textarea'].includes(n.tag) && n.attrs.type !== 'radio' && n.attrs.type !== 'range')[i]; c.attrs.onChange({ target: { value: valor } }); return this.desenha(); }
  marcar(rot) { const l = this.todos((n) => n.tag === 'label' && Tela.txt(n).includes(rot))[0]; this.todos((n) => n.tag === 'input', l)[0].attrs.onChange({ target: {} }); return this.desenha(); }
  arrastar(t) { this.todos((n) => n.attrs.type === 'range')[0].attrs.onChange({ target: { value: String(t) } }); return this.desenha(); }
  passar(seg) { relogio.avanca(seg * 1000); return this.desenha(); }
}
