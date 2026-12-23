class Component extends DCLogic {
  // Textos do roadmap (index.html), copiados sem alteração.
  dados() {
    if (!this._d) {
      const d = __DADOS__;
      d.por = {};
      d.mods.forEach((m) => { d.por[m.id] = m; });
      d.ordem = d.etapas.reduce((a, e) => a.concat(e.s), []);
      this._d = d;
    }
    return this._d;
  }

  // Ponto de partida de cada prancheta. O que a pessoa faz depois fica em this.state.
  base() {
    const p = this.props || {};
    const chave = [p.fluxo, p.tela, p.mod, p.aula, p.estado, p.entrega, p.busca].join('|');
    if (this._chave === chave) return this._base;
    const d = this.dados();
    const f = String(p.fluxo ?? '1');
    const b = {
      tela: 'inicio', mod: 'git', aula: 0, ultima: null,
      feitas: {}, video: {}, proj: {}, hist: [],
      tocando: false, retomou: false, erroVideo: p.estado === 'erro-video',
      busca: p.busca || '', filtro: 'tudo',
      opcao: null, conferido: false, pedeOpcao: false,
      link: '', nota: '', erroForm: p.estado === 'erro-form',
      legenda: true, vel: 1, avisos: true, copiado: ''
    };
    const conclui = (mod, n) => { for (let i = 0; i < n; i++) b.feitas[mod + ':' + i] = 1; };
    const aprova = (mod) => { b.proj[mod] = { st: 'aprovado', envios: [{ link: '[link da entrega]', r: 'aprovado' }] }; };
    const aula = (q, mod, i) => ({ q, t: 'aula', s: 'Aula concluída', x: d.por[mod].aulas[i][0], m: d.por[mod].nome });
    const projeto = (q, mod) => ({ q, t: 'projeto', s: 'Mini-projeto aprovado', x: d.por[mod].nome, m: '' });
    const modulo = (q, mod) => ({ q, t: 'modulo', s: 'Módulo concluído', x: d.por[mod].nome, m: '' });

    if (f === '2') {
      conclui('git', 2);
      b.video['git:2'] = 165;
      b.ultima = { mod: 'git', aula: 2 };
      b.hist = [aula('Ontem', 'git', 1), aula('Ontem', 'git', 0)];
    }
    if (f === '3') {
      conclui('git', 3);
      b.video['git:3'] = 480;
      b.ultima = { mod: 'git', aula: 3 };
      b.tela = 'aula'; b.aula = 3;
      b.hist = [aula('Hoje', 'git', 2), aula('Ontem', 'git', 1), aula('Ontem', 'git', 0)];
    }
    if (f === '4') {
      conclui('git', 4); aprova('git');
      b.video['git:4'] = 452;
      b.ultima = { mod: 'git', aula: 4 };
      b.tela = 'aula'; b.aula = 4; b.retomou = true;
      b.hist = [projeto('Hoje', 'git'), aula('Ontem', 'git', 3), aula('Ontem', 'git', 2), aula('Há 2 dias', 'git', 1), aula('Há 2 dias', 'git', 0)];
    }
    if (f === '5') {
      ['git', 'sharepoint', 'sql-server'].forEach((id) => { conclui(id, d.por[id].aulas.length); aprova(id); });
      conclui('power-apps', 11); conclui('power-automate', 3);
      b.ultima = { mod: 'power-automate', aula: 3 };
      b.mod = 'power-automate'; b.aula = 3;
      b.hist = [aula('Hoje', 'power-automate', 2), aula('Hoje', 'power-automate', 1), aula('Ontem', 'power-automate', 0), aula('Ontem', 'power-apps', 10), aula('Há 2 dias', 'power-apps', 9), modulo('Há 2 semanas', 'sql-server'), projeto('Há 2 semanas', 'sql-server')];
    }
    if (f === '6') {
      conclui('git', 5); aprova('git');
      b.ultima = { mod: 'git', aula: 4 };
      b.hist = [modulo('Hoje', 'git'), aula('Hoje', 'git', 4), projeto('Hoje', 'git'), aula('Ontem', 'git', 3), aula('Ontem', 'git', 2), aula('Há 2 dias', 'git', 1), aula('Há 2 dias', 'git', 0)];
    }
    if (p.mod) b.mod = p.mod;
    if (p.aula !== undefined && p.aula !== null && p.aula !== '') b.aula = Number(p.aula);
    if (p.tela) b.tela = p.tela;
    if (b.tela === 'aula') { const t = b.video[b.mod + ':' + b.aula] || 0; b.retomou = t > 0 && t < 480; }
    if (p.estado === 'carregando') b.tela = 'carregando';
    if (p.entrega) {
      const r = p.entrega === 'revisao' ? undefined : p.entrega;
      b.proj[b.mod] = { st: p.entrega, envios: [{ link: '[link da entrega]', r }] };
      b.link = '[link da entrega]';
    }
    this._chave = chave;
    this._base = b;
    return b;
  }

  tudo() { return Object.assign({}, this.base(), this.state || {}); }

  // ---------- navegação ----------
  ir(tela, extra) {
    clearInterval(this._rel);
    this._foco = true;
    this.setState(Object.assign({ tela, tocando: false, copiado: '' }, extra || {}));
  }
  abrirModulo(mod) { this.ir('modulo', { mod }); }
  abrirAula(mod, aula) {
    const t = this.tudo().video[mod + ':' + aula] || 0;
    this.ir('aula', { mod, aula, ultima: { mod, aula }, opcao: null, conferido: false, pedeOpcao: false, erroVideo: false, retomou: t > 0 && t < 480 });
  }
  abrirProjeto(mod) {
    const e = this.tudo().proj[mod];
    const ult = e && e.envios.length ? e.envios[e.envios.length - 1].link : '';
    this.ir('projeto', { mod, link: ult, nota: '', erroForm: false });
  }
  componentDidUpdate() {
    if (!this._foco) return;
    this._foco = false;
    const el = this._raiz;
    if (!el) return;
    if (this._rolador) this._rolador.scrollTop = 0;
    try { window.scrollTo(0, 0); } catch (e) { /* sem janela própria */ }
    const h = el.querySelector('h1');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }
  componentWillUnmount() {
    clearInterval(this._rel);
    clearTimeout(this._cop);
    if (this._obs) this._obs.disconnect();
  }

  // Em janela estreita, o protótipo passa sozinho para o layout de celular.
  refRaiz() {
    if (!this._refRaiz) {
      this._refRaiz = (el) => {
        this._raiz = el;
        if (this._obs) { this._obs.disconnect(); this._obs = null; }
        if (el && typeof ResizeObserver !== 'undefined') {
          this._obs = new ResizeObserver(() => {
            const l = el.clientWidth;
            const estreito = l > 0 && l < 1000;
            if (estreito !== !!this.tudo().estreito) this.setState({ estreito });
          });
          this._obs.observe(el);
        }
      };
    }
    return this._refRaiz;
  }
  refRolador() {
    if (!this._refRolador) this._refRolador = (el) => { this._rolador = el; };
    return this._refRolador;
  }

  // ---------- vídeo ----------
  mover(t) {
    const st = this.tudo(), k = st.mod + ':' + st.aula;
    this.setState({ retomou: false, video: Object.assign({}, st.video, { [k]: Math.max(0, Math.min(480, t)) }) });
  }
  tocar() {
    const st = this.tudo(), k = st.mod + ':' + st.aula;
    clearInterval(this._rel);
    if (st.tocando) { this.setState({ tocando: false }); return; }
    const t = st.video[k] || 0;
    this.setState({ tocando: true, retomou: false, ultima: { mod: st.mod, aula: st.aula }, video: Object.assign({}, st.video, { [k]: t >= 480 ? 0 : t }) });
    this._rel = setInterval(() => {
      const s = this.tudo();
      if (!s.tocando) { clearInterval(this._rel); return; }
      const n = Math.min(480, (s.video[k] || 0) + s.vel);
      if (n >= 480) clearInterval(this._rel);
      this.setState({ video: Object.assign({}, s.video, { [k]: n }), tocando: n < 480 });
    }, 1000);
  }

  // ---------- aulas e mini-projetos ----------
  concluirAula() {
    const st = this.tudo(), d = this.dados(), m = d.por[st.mod];
    clearInterval(this._rel);
    const feitas = Object.assign({}, st.feitas, { [st.mod + ':' + st.aula]: 1 });
    let hist = [{ q: 'Hoje', t: 'aula', s: 'Aula concluída', x: m.aulas[st.aula][0], m: m.nome, novo: 1 }].concat(st.hist);
    const todas = m.aulas.every((_, i) => feitas[st.mod + ':' + i]);
    const aprovado = (st.proj[st.mod] || {}).st === 'aprovado';
    if (todas && aprovado) {
      hist = [{ q: 'Hoje', t: 'modulo', s: 'Módulo concluído', x: m.nome, m: '', novo: 1 }].concat(hist);
      this.ir('concluido', { feitas, hist });
    } else {
      this.setState({ feitas, hist, tocando: false });
    }
  }
  desfazerAula() {
    const st = this.tudo(), feitas = Object.assign({}, st.feitas);
    delete feitas[st.mod + ':' + st.aula];
    const x = this.dados().por[st.mod].aulas[st.aula][0];
    const i = st.hist.findIndex((h) => h.t === 'aula' && h.x === x);
    this.setState({ feitas, hist: st.hist.filter((_, j) => j !== i) });
  }
  enviar() {
    const st = this.tudo();
    if (!st.link.trim()) { this.setState({ erroForm: true }); return; }
    const antes = (st.proj[st.mod] || {}).envios || [];
    const nome = st.mod === 'final' ? 'Projeto final' : this.dados().por[st.mod].nome;
    this.setState({
      erroForm: false, nota: '',
      proj: Object.assign({}, st.proj, { [st.mod]: { st: 'revisao', envios: antes.concat([{ link: st.link.trim(), nota: st.nota.trim() }]) } }),
      hist: [{ q: 'Hoje', t: 'projeto', s: 'Mini-projeto enviado', x: nome, m: '', novo: 1 }].concat(st.hist)
    });
  }
  responder(r) {
    const st = this.tudo(), d = this.dados(), e = st.proj[st.mod];
    const envios = e.envios.map((v, i) => (i === e.envios.length - 1 ? Object.assign({}, v, { r }) : v));
    const nome = st.mod === 'final' ? 'Projeto final' : d.por[st.mod].nome;
    let hist = [{ q: 'Hoje', t: 'projeto', s: r === 'aprovado' ? 'Mini-projeto aprovado' : 'Mentor pediu ajustes', x: nome, m: '', novo: 1 }].concat(st.hist);
    if (r === 'aprovado' && st.mod !== 'final' && d.por[st.mod].aulas.every((_, i) => st.feitas[st.mod + ':' + i])) {
      hist = [{ q: 'Hoje', t: 'modulo', s: 'Módulo concluído', x: nome, m: '', novo: 1 }].concat(hist);
    }
    this.setState({ proj: Object.assign({}, st.proj, { [st.mod]: { st: r, envios } }), hist });
  }
  copiar(t) {
    try { if (navigator.clipboard) navigator.clipboard.writeText(t).catch(() => {}); } catch (e) { /* bloqueado */ }
    clearTimeout(this._cop);
    this.setState({ copiado: t });
    this._cop = setTimeout(() => this.setState({ copiado: '' }), 1600);
  }

  // Aula sugerida em "Continuar": a última aberta, ou a primeira pendente na ordem da trilha.
  alvo(st) {
    const d = this.dados(), u = st.ultima;
    if (u && !st.feitas[u.mod + ':' + u.aula]) return u;
    const ini = u ? u.mod : d.ordem[0];
    const fila = [ini].concat(d.ordem.filter((x) => x !== ini));
    for (const mod of fila) {
      const aula = d.por[mod].aulas.findIndex((_, i) => !st.feitas[mod + ':' + i]);
      if (aula >= 0) return { mod, aula };
    }
    return { mod: ini, aula: 0 };
  }

  renderVals() {
    const d = this.dados(), st = this.tudo(), p = this.props || {};
    const CL = __CLARO__;
    const V = (n) => 'var(--' + n + ', ' + CL[n] + ')';
    const IC = __IC__;
    const celular = p.modo === 'celular' || !!st.estreito;
    const tema = st.tema || p.tema || 'claro';
    const mmss = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    const qtd = (n, um, varios) => n + ' ' + (n === 1 ? um : varios);
    const corDe = (m) => V('c-' + m.camada);
    const camada = (id) => d.camadas.find((c) => c.id === id);

    // ---------- situação dos módulos e etapas ----------
    const info = (id) => {
      const m = d.por[id], n = m.aulas.length;
      const f = m.aulas.filter((_, i) => st.feitas[id + ':' + i]).length;
      const pj = (st.proj[id] || {}).st || 'novo';
      return { m, n, f, pj, ok: f === n && pj === 'aprovado', pct: Math.round(f / n * 100) };
    };
    const aprovado = (id) => (st.proj[id] || {}).st === 'aprovado';
    const nAulas = d.mods.reduce((a, m) => a + m.aulas.length, 0);
    const fAulas = Object.keys(st.feitas).length;
    const pctTotal = Math.round(fAulas / nAulas * 100);
    const nProj = d.mods.filter((m) => aprovado(m.id)).length;
    const nMods = d.mods.filter((m) => info(m.id).ok).length;
    const alvo = this.alvo(st);
    const etapaAtual = d.etapas.findIndex((e) => e.s.includes(alvo.mod));
    const primeiro = fAulas === 0 && !st.ultima;

    const SIT = {
      novo: { txt: 'Não enviado', ic: IC.circulo, cor: V('tinta2') },
      revisao: { txt: 'Em revisão', ic: IC.relogio, cor: V('rev') },
      ajustes: { txt: 'Ajustes pedidos', ic: IC.editar, cor: V('erro') },
      aprovado: { txt: 'Aprovado', ic: IC.okc, cor: V('ok') },
      bloqueado: { txt: 'Bloqueado', ic: IC.cadeado, cor: V('tinta2') }
    };
    // O mini-projeto só bloqueia quando parte da entrega de outro módulo.
    const faltaPara = (alvoId) => {
      if (alvoId === 'final') {
        return d.final.dep.filter((x) => !x.ids.some(aprovado)).map((x) => ({ txt: x.txt, onde: x.onde, abrir: () => this.abrirModulo(x.ids[0]) }));
      }
      return d.por[alvoId].dep.filter((x) => !aprovado(x.id)).map((x) => ({ txt: x.txt, onde: 'Mini-projeto de ' + d.por[x.id].nome, abrir: () => this.abrirModulo(x.id) }));
    };
    const sitProj = (id) => {
      const s = (st.proj[id] || {}).st;
      return SIT[s || (faltaPara(id).length ? 'bloqueado' : 'novo')];
    };

    const cartao = (id) => {
      const x = info(id), m = x.m;
      let sit = qtd(x.n, 'aula', 'aulas'), ic = IC.circulo, cs = V('tinta2');
      if (x.ok) { sit = 'Concluído'; ic = IC.okc; cs = V('ok'); }
      else if (x.f === x.n) { sit = 'Falta o mini-projeto'; ic = IC.editar; cs = V('rev'); }
      else if (x.f > 0) { sit = x.f + ' de ' + x.n + ' aulas'; ic = IC.andando; cs = V('acao'); }
      return { ab: m.ab, nome: m.nome, sub: m.sub, cor: corDe(m), sit, ic, cs, abrir: () => this.abrirModulo(id) };
    };

    // ---------- rota da trilha ----------
    const Y = __Y__;
    const X = (i) => 50 + i * 100;
    let feito = 'M' + X(0) + ' ' + Y[0];
    for (let i = 1; i <= etapaAtual; i++) feito += ' C' + (X(i - 1) + 50) + ' ' + Y[i - 1] + ' ' + (X(i) - 50) + ' ' + Y[i] + ' ' + X(i) + ' ' + Y[i];
    const etapas = d.etapas.map((e, i) => {
      const xs = e.s.map(info);
      const n = xs.reduce((a, x) => a + x.n, 0), f = xs.reduce((a, x) => a + x.f, 0);
      const ok = xs.length > 0 && xs.every((x) => x.ok);
      const atual = i === etapaAtual;
      const pend = !ok && n > 0 && f === n;
      const pct = n ? Math.round(f / n * 100) : 0;
      const faltaFinal = e.s.length ? [] : faltaPara('final');
      let sit = n ? f + ' de ' + n + ' aulas' : 'Bloqueado', cs = V('tinta2'), ic = n ? IC.circulo : IC.cadeado;
      if (!n && !faltaFinal.length) { sit = 'Liberado'; ic = IC.circulo; }
      if (f > 0) { cs = V('acao'); ic = IC.andando; }
      if (pend) { sit = 'Falta o mini-projeto'; cs = V('rev'); ic = IC.editar; }
      if (ok) { sit = 'Etapa concluída'; cs = V('ok'); ic = IC.okc; }
      return {
        semana: e.w, nome: e.t, desc: e.d, n, f, ok, atual, sit, cs, ic, pct: pct + '%', temAulas: n > 0, final: n === 0,
        projetos: xs.filter((x) => x.pj === 'aprovado').length + ' de ' + qtd(xs.length, 'mini-projeto', 'mini-projetos'),
        y: Y[i] + 'px', yTag: (Y[i] - 44) + 'px', d: atual ? '30px' : '22px',
        fundo: ok ? '#ffffff' : atual ? V('coral') : V('mar'),
        borda: ok || atual ? '#ffffff' : 'rgba(255,255,255,.75)',
        segB: ok ? '#ffffff' : atual ? V('coral') : 'rgba(255,255,255,.35)',
        seg: ok ? V('acao') : atual ? V('coral') : V('linha'),
        fundoLinha: atual ? V('acao-suave') : 'transparent',
        barra: ok ? V('ok') : V('acao'),
        mods: e.s.map((id) => { const c = cartao(id); return { nome: c.nome, ic: c.ic, cs: c.cs, abrir: c.abrir }; }),
        abrirFinal: () => this.abrirProjeto('final')
      };
    });
    const ea = etapas[etapaAtual];

    // ---------- início ----------
    const cm = d.por[alvo.mod], cv = st.video[alvo.mod + ':' + alvo.aula] || 0;
    const passos = [];
    const passoProjeto = (id, t, s, ic, cor) => passos.push({ t, s, ic, cor, abrir: () => this.abrirProjeto(id) });
    d.ordem.forEach((id) => {
      const x = info(id);
      if (x.pj === 'ajustes') passoProjeto(id, 'Ajustes pedidos no mini-projeto de ' + x.m.nome, 'Veja o retorno do mentor e reenvie', IC.editar, V('erro'));
      if (x.pj === 'revisao') passoProjeto(id, 'Mini-projeto de ' + x.m.nome + ' em revisão', 'Está com o seu mentor', IC.relogio, V('rev'));
      if (x.f === x.n && x.pj === 'novo') passoProjeto(id, 'Enviar o mini-projeto de ' + x.m.nome, 'As aulas já estão concluídas', IC.enviar, V('acao'));
    });
    const seg = cm.aulas.findIndex((_, i) => i > alvo.aula && !st.feitas[alvo.mod + ':' + i]);
    if (seg >= 0) passos.push({ t: 'Depois desta: ' + cm.aulas[seg][0], s: 'Aula ' + (seg + 1) + ' de ' + cm.aulas.length, ic: IC.andando, cor: V('acao'), abrir: () => this.abrirAula(alvo.mod, seg) });
    if (info(alvo.mod).pj === 'novo') passoProjeto(alvo.mod, 'Mini-projeto de ' + cm.nome, sitProj(alvo.mod).txt, sitProj(alvo.mod).ic, V('tinta2'));
    const proxId = d.ordem.find((id) => id !== alvo.mod && info(id).f < info(id).n);
    if (proxId) { const c = info(proxId); passos.push({ t: 'Próximo módulo: ' + c.m.nome, s: c.m.sub + ', ' + qtd(c.n, 'aula', 'aulas'), ic: IC.trilhas, cor: V('tinta2'), abrir: () => this.abrirModulo(proxId) }); }

    // ---------- catálogo ----------
    const limpo = (x) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const q = limpo(st.busca.trim());
    const achados = [];
    if (q.length >= 2) {
      d.mods.forEach((m) => {
        const item = (t, s, abrir) => achados.push({ ab: m.ab, cor: corDe(m), t, s, abrir });
        if (limpo(m.nome + ' ' + m.sub).includes(q)) item(m.nome, 'Módulo: ' + m.sub, () => this.abrirModulo(m.id));
        m.aulas.forEach((a, i) => { if (limpo(a[0] + ' ' + a[1]).includes(q)) item(a[0], 'Aula ' + (i + 1) + ' de ' + m.nome, () => this.abrirAula(m.id, i)); });
        m.termos.forEach((t) => { if (limpo(t).includes(q)) item(t, 'Termo para pesquisar, em ' + m.nome, () => this.abrirModulo(m.id)); });
      });
    }
    const coluna = (id, i) => ({ nome: camada(id).nome, cor: V('c-' + id), seta: i < 3, mods: d.mods.filter((m) => m.camada === id).map((m) => cartao(m.id)) });

    // ---------- módulo ----------
    const m = d.por[st.mod] || d.por.git, mi = info(m.id), msp = sitProj(m.id);
    const itemAula = (x, i) => {
      const k = m.id + ':' + i, feita = !!st.feitas[k], t = st.video[k] || 0;
      const aqui = st.tela === 'aula' && i === st.aula;
      let sit = 'Não iniciada', cs = V('tinta2');
      if (t > 0 && !feita) { sit = t >= 480 ? 'Vídeo assistido' : 'Parou em ' + mmss(t); cs = V('acao'); }
      if (feita) { sit = 'Concluída'; cs = V('ok'); }
      return {
        n: i + 1, t: x[0], s: x[1], feita, pend: !feita, sit, cs, aqui: aqui ? 'true' : undefined,
        fundo: aqui ? V('acao-suave') : 'transparent',
        bFundo: feita ? V('ok') : t > 0 || aqui ? V('acao') : 'transparent',
        bCor: feita ? V('fundo') : t > 0 || aqui ? V('acao-tinta') : V('tinta2'),
        bBorda: feita ? V('ok') : t > 0 || aqui ? V('acao') : V('linha-forte'),
        abrir: () => this.abrirAula(m.id, i)
      };
    };
    const lista = m.aulas.map(itemAula);
    let prox = m.aulas.findIndex((_, i) => !st.feitas[m.id + ':' + i]);
    if (st.ultima && st.ultima.mod === m.id && !st.feitas[m.id + ':' + st.ultima.aula]) prox = st.ultima.aula;
    let acaoMod, agirMod;
    if (mi.ok) { acaoMod = 'Rever aulas'; agirMod = () => this.abrirAula(m.id, 0); }
    else if (prox < 0) { acaoMod = mi.pj === 'novo' ? 'Fazer o mini-projeto' : 'Ver o mini-projeto'; agirMod = () => this.abrirProjeto(m.id); }
    else { acaoMod = mi.f === 0 && !(st.video[m.id + ':' + prox] > 0) ? 'Começar pela aula 1' : 'Continuar na aula ' + (prox + 1); agirMod = () => this.abrirAula(m.id, prox); }
    const termos = m.termos.map((t) => ({ t: st.copiado === t ? 'Copiado: ' + t : t, ic: st.copiado === t ? IC.check : IC.copiar, cor: st.copiado === t ? V('ok') : V('tinta'), copiar: () => this.copiar(t) }));

    // ---------- aula ----------
    const ai = Math.min(st.aula, m.aulas.length - 1), ak = m.id + ':' + ai, vt = st.video[ak] || 0;
    const feita = !!st.feitas[ak], ultimaAula = ai === m.aulas.length - 1;
    const temVideo = m.id === 'git';
    const quiz = d.quiz[ak];
    const op = quiz && st.opcao !== null ? quiz.op[st.opcao] : null;

    // ---------- mini-projeto ----------
    const ehFinal = st.mod === 'final';
    const pr = ehFinal ? d.final : m;
    const pe = st.proj[st.mod] || { st: 'novo', envios: [] };
    const falta = pe.st === 'novo' ? faltaPara(st.mod) : [];
    const bloq = falta.length > 0;
    const ps = bloq ? SIT.bloqueado : SIT[pe.st];
    const ret = d.retorno[st.mod] || d.retorno.outro;
    const entrega = pr.entrega.map((t, i) => {
      const ajustar = pe.st === 'ajustes' && i === Math.min(ret.item, pr.entrega.length - 1);
      const certo = pe.st === 'aprovado' || (pe.st === 'ajustes' && !ajustar);
      return {
        t, certo, ajustar, nota: ajustar ? ret.ajuste : '', sit: ajustar ? 'Ajustar' : certo ? 'Certo' : '',
        ic: ajustar ? IC.editar : certo ? IC.okc : IC.circulo, cor: ajustar ? V('erro') : certo ? V('ok') : V('tinta2')
      };
    });
    const passoFaixa = { novo: 0, ajustes: 0, revisao: 1, aprovado: 3 }[pe.st];
    const faixa = ['Entrega', 'Revisão do mentor', 'Aprovação'].map((t, i) => ({
      t, n: i + 1, ok: i < passoFaixa, pend: i >= passoFaixa,
      fundo: i < passoFaixa ? V('ok') : i === passoFaixa ? V('acao') : 'transparent',
      cor: i < passoFaixa ? V('fundo') : i === passoFaixa ? V('acao-tinta') : V('tinta2'),
      borda: i < passoFaixa ? V('ok') : i === passoFaixa ? V('acao') : V('linha-forte'),
      peso: i === passoFaixa ? '600' : '400'
    }));

    // ---------- conclusão e progresso ----------
    const pos = d.ordem.indexOf(m.id);
    const depoisId = d.ordem.slice(pos + 1).concat(d.ordem.slice(0, pos)).find((id) => !info(id).ok);
    const depois = depoisId ? d.por[depoisId] : null;
    const em = etapas[d.etapas.findIndex((e) => e.s.includes(m.id))];
    const hist = st.hist.filter((h) => st.filtro === 'tudo' || (st.filtro === 'aula' ? h.t === 'aula' : h.t !== 'aula'));
    const dias = [];
    hist.forEach((h) => {
      let g = dias.find((x) => x.q === h.q);
      if (!g) { g = { q: h.q, itens: [] }; dias.push(g); }
      g.itens.push({ s: h.s, x: h.m ? h.x + ', em ' + h.m : h.x, novo: !!h.novo, ic: h.t === 'modulo' ? IC.trilhas : h.t === 'projeto' ? IC.enviar : IC.check, cor: h.t === 'modulo' ? V('ok') : h.s === 'Mentor pediu ajustes' ? V('erro') : V('acao') });
    });
    const opcoes = (lista2, atual, aplicar) => lista2.map(([id, rot]) => ({
      rot, sel: id === atual, fundo: id === atual ? V('acao') : V('cartao'), cor: id === atual ? V('acao-tinta') : V('tinta'), borda: id === atual ? V('acao') : V('linha-forte'), usar: () => aplicar(id)
    }));

    const onde = { inicio: 'inicio', progresso: 'progresso', perfil: 'perfil' }[st.tela] || 'catalogo';
    const nav = [['inicio', 'Início', 'Início', IC.inicio], ['catalogo', 'Trilhas e módulos', 'Trilhas', IC.trilhas], ['progresso', 'Progresso', 'Progresso', IC.progresso], ['perfil', 'Perfil', 'Perfil', IC.perfil]].map(([id, rot, curto, ic]) => ({
      rot, curto, ic, atual: onde === id ? 'page' : undefined, ir: () => this.ir(id, id === 'catalogo' ? { busca: '' } : {}),
      fundo: onde === id ? '#ffffff' : 'transparent', cor: onde === id ? '#00489a' : '#ffffff', corB: onde === id ? V('acao') : V('tinta2')
    }));
    const tela = {};
    ['inicio', 'catalogo', 'carregando', 'trilha', 'modulo', 'aula', 'projeto', 'concluido', 'progresso', 'perfil'].forEach((t) => { tela[t] = st.tela === t; });

    return {
      raiz: this.refRaiz(), rolador: this.refRolador(), tema, tela, nav,
      desktop: !celular, celular,
      u: celular
        ? { altura: '100vh', direcao: 'column', corta: 'hidden', rola: 'auto', h1: '30px', padBanda: '24px 20px 14px', gapBanda: '24px', pad: '12px 20px 36px', padTela: '20px 20px 36px', padVideo: '14px 16px', tituloVideo: '20px', ordemMat: '-1' }
        : { altura: 'auto', direcao: 'row', corta: 'visible', rola: 'visible', h1: '40px', padBanda: '40px 44px 20px', gapBanda: '36px', pad: '20px 44px 64px', padTela: '36px 44px 64px', padVideo: '20px 24px', tituloVideo: '30px', ordemMat: '0' },
      ir: {
        inicio: () => this.ir('inicio'), catalogo: () => this.ir('catalogo', { busca: '' }), trilha: () => this.ir('trilha'),
        progresso: () => this.ir('progresso', { filtro: 'tudo' }), modulo: () => this.abrirModulo(m.id), projeto: () => this.abrirProjeto(m.id)
      },
      total: { f: fAulas, n: nAulas, pct: pctTotal + '%', proj: nProj, nProj: d.mods.length, mods: nMods, txt: fAulas + ' de ' + nAulas + ' aulas' },
      primeiro, andamento: !primeiro,
      cont: {
        modulo: cm.nome, n: alvo.aula + 1, total: cm.aulas.length, titulo: cm.aulas[alvo.aula][0],
        situacao: cv > 0 ? 'Você parou em ' + mmss(cv) + ' de ' + mmss(480) + '.' : cm.aulas[alvo.aula][1] + '.',
        acao: cv > 0 ? 'Continuar aula' : 'Abrir aula', pct: cv / 480 * 100 + '%', temVideo: alvo.mod === 'git', semVideo: alvo.mod !== 'git',
        links: cm.links.slice(0, 2).map((l) => ({ t: l[0], u: l[1], s: l[2] })), temLinks: cm.links.length > 0, semLinks: cm.links.length === 0,
        abrir: () => this.abrirAula(alvo.mod, alvo.aula), verModulo: () => this.abrirModulo(alvo.mod)
      },
      passos: passos.slice(0, 3),
      rota: { etapas, feito, rotulo: primeiro ? 'Comece aqui' : 'Você está aqui', resumo: 'Etapa ' + (etapaAtual + 1) + ' de ' + etapas.length + ': ' + ea.nome },
      primeira: { nome: etapas[0].nome, desc: etapas[0].desc },
      busca: {
        texto: st.busca, digitar: (e) => this.setState({ busca: e.target.value }), limpar: () => this.setState({ busca: '' }),
        ativa: q.length >= 2, parada: q.length < 2, tem: achados.length > 0, vazia: q.length >= 2 && !achados.length, itens: achados.slice(0, 12),
        titulo: achados.length ? qtd(achados.length, 'resultado', 'resultados') + ' para “' + st.busca.trim() + '”' : 'Nada encontrado para “' + st.busca.trim() + '”'
      },
      trilha: {
        acao: primeiro ? 'Começar pela etapa 1' : 'Continuar a trilha', agir: () => (primeiro ? this.abrirModulo(d.ordem[0]) : this.abrirAula(alvo.mod, alvo.aula)),
        resumo: primeiro ? '9 etapas, 13 módulos e 99 aulas.' : '9 etapas, 13 módulos e 99 aulas. Você concluiu ' + qtd(fAulas, 'aula', 'aulas') + '.'
      },
      mapa: {
        leitura: celular ? 'Os dados fluem de cima para baixo.' : 'Os dados fluem da esquerda para a direita.',
        fluxo: ['fontes', 'integ', 'apps', 'viz'].map(coluna), ia: coluna('ia', 9), base: coluna('base', 9)
      },
      mo: {
        nome: m.nome, ab: m.ab, cor: corDe(m), camada: camada(m.camada).nome, porque: m.porque, acao: acaoMod, agir: agirMod,
        f: mi.f, n: mi.n, pct: mi.pct + '%', resumo: mi.f + ' de ' + qtd(mi.n, 'aula concluída', 'aulas concluídas'), ok: mi.ok,
        aulas: lista, projeto: m.projeto, sitProj: msp.txt, icProj: msp.ic, abrirProj: () => this.abrirProjeto(m.id),
        acaoProj: mi.pj === 'novo' ? 'Abrir mini-projeto' : mi.pj === 'ajustes' ? 'Ver o retorno' : 'Ver entrega',
        regra: [
          { t: 'Concluir as ' + mi.n + ' aulas', s: mi.f + ' de ' + mi.n, ic: mi.f === mi.n ? IC.okc : IC.circulo, cor: mi.f === mi.n ? V('ok') : V('tinta2') },
          { t: 'Ter o mini-projeto aprovado', s: msp.txt, ic: mi.pj === 'aprovado' ? IC.okc : msp.ic, cor: msp.cor }
        ],
        links: m.links.map((l) => ({ t: l[0], u: l[1], s: l[2] })), temLinks: m.links.length > 0, semLinks: m.links.length === 0,
        termos, cert: m.cert, liga: m.liga.map((id) => ({ nome: d.por[id].nome, cor: corDe(d.por[id]), abrir: () => this.abrirModulo(id) }))
      },
      au: {
        n: ai + 1, total: m.aulas.length, titulo: m.aulas[ai][0], sub: m.aulas[ai][1], feita, pend: !feita,
        temVideo: temVideo && !st.erroVideo, semVideo: !temVideo, erroVideo: temVideo && st.erroVideo,
        t: Math.floor(vt), tempo: mmss(vt), dur: mmss(480), falado: mmss(vt) + ' de ' + mmss(480), pct: vt / 480 * 100 + '%',
        tocando: st.tocando, parado: !st.tocando, rotTocar: st.tocando ? 'Pausar' : 'Reproduzir', tocar: () => this.tocar(),
        mover: (e) => this.mover(Number(e.target.value)), menos: () => this.mover(vt - 10), mais: () => this.mover(vt + 10),
        legenda: st.legenda && vt > 0, legOn: st.legenda, legTxt: st.legenda ? 'Legendas ligadas' : 'Legendas desligadas', trocaLeg: () => this.setState({ legenda: !st.legenda }),
        vel: String(st.vel).replace('.', ',') + '×', trocaVel: () => this.setState({ vel: st.vel === 1 ? 1.25 : st.vel === 1.25 ? 1.5 : 1 }),
        retomou: st.retomou && vt > 0 && vt < 480, doInicio: () => this.mover(0),
        tentar: () => this.setState({ erroVideo: false }),
        concluir: () => this.concluirAula(), desfazer: () => this.desfazerAula(),
        temProx: !ultimaAula, proxTit: ultimaAula ? '' : m.aulas[ai + 1][0], abrirProx: () => this.abrirAula(m.id, ai + 1),
        irProjeto: ultimaAula && mi.pj !== 'aprovado', irOutra: ultimaAula && mi.pj === 'aprovado' && !mi.ok && prox >= 0 && feita, abrirPend: () => this.abrirAula(m.id, prox),
        placar: mi.f + ' de ' + qtd(mi.n, 'aula concluída', 'aulas concluídas') + ' neste módulo'
      },
      quiz: {
        tem: !!quiz, pergunta: quiz ? quiz.p : '',
        op: quiz ? quiz.op.map((o, i) => ({ t: o.t, sel: st.opcao === i, borda: st.opcao === i ? V('acao') : V('linha-forte'), fundo: st.opcao === i ? V('acao-suave') : V('cartao'), usar: () => this.setState({ opcao: i, conferido: false, pedeOpcao: false }) })) : [],
        conferir: () => this.setState({ conferido: st.opcao !== null, pedeOpcao: st.opcao === null }), pede: st.pedeOpcao, mostra: !st.conferido,
        certo: st.conferido && !!op && !!op.ok, errado: st.conferido && !!op && !op.ok, porque: op ? op.r : '',
        denovo: () => this.setState({ opcao: null, conferido: false })
      },
      pj: {
        titulo: ehFinal ? 'Projeto final' : 'Mini-projeto de ' + m.nome, texto: pr.projeto, volta: ehFinal ? 'Trilha de 12 semanas' : m.nome,
        voltar: () => (ehFinal ? this.ir('trilha') : this.abrirModulo(m.id)), entrega, faixa,
        sit: ps.txt, ic: ps.ic, cor: ps.cor, bloq, falta,
        forma: !bloq && (pe.st === 'novo' || pe.st === 'ajustes'), revisao: pe.st === 'revisao', ajustes: pe.st === 'ajustes', aprovado: pe.st === 'aprovado',
        link: st.link, nota: st.nota, erro: st.erroForm, semErro: !st.erroForm, bordaLink: st.erroForm ? V('erro') : V('linha-forte'), invalido: st.erroForm ? 'true' : undefined,
        digLink: (e) => this.setState({ link: e.target.value, erroForm: false }), digNota: (e) => this.setState({ nota: e.target.value }),
        rotEnviar: pe.st === 'ajustes' ? 'Reenviar para revisão' : 'Enviar para revisão', enviar: () => this.enviar(),
        simAjustes: () => this.responder('ajustes'), simAprova: () => this.responder('aprovado'),
        elogio: ret.aprovado, completo: pe.st === 'aprovado' && !ehFinal && mi.ok, faltaAula: pe.st === 'aprovado' && !ehFinal && !mi.ok,
        faltaTxt: 'Para concluir o módulo, ' + (mi.n - mi.f === 1 ? 'falta 1 aula.' : 'faltam ' + (mi.n - mi.f) + ' aulas.'), verFim: () => this.ir('concluido'), verAula: () => (prox >= 0 ? this.abrirAula(m.id, prox) : this.abrirModulo(m.id)),
        envios: pe.envios.map((v, i) => ({ t: 'Envio ' + (i + 1), s: v.r === 'aprovado' ? 'Aprovado' : v.r === 'ajustes' ? 'Ajustes pedidos' : 'Em revisão', l: v.link })), temEnvios: pe.envios.length > 0
      },
      fim: {
        modulo: m.nome, resumo: qtd(mi.n, 'aula concluída', 'aulas concluídas') + ' e mini-projeto aprovado.',
        aulas: fAulas + ' de ' + nAulas, mods: nMods + ' de ' + d.mods.length, etapa: em.f + ' de ' + em.n, nomeEtapa: em.nome,
        temDepois: !!depois, depois: depois ? depois.nome : '', depoisSub: depois ? depois.sub + ', ' + qtd(depois.aulas.length, 'aula', 'aulas') : '', abrirDepois: () => this.abrirModulo(depoisId)
      },
      pg: {
        dias, vazio: hist.length === 0, filtros: opcoes([['tudo', 'Tudo'], ['aula', 'Aulas'], ['projeto', 'Projetos e módulos']], st.filtro, (id) => this.setState({ filtro: id })),
        comecar: () => this.ir('catalogo', { busca: '' })
      },
      pf: {
        temas: opcoes([['claro', 'Claro'], ['escuro', 'Escuro']], tema, (id) => this.setState({ tema: id })),
        vels: opcoes([[1, '1×'], [1.25, '1,25×'], [1.5, '1,5×']], st.vel, (id) => this.setState({ vel: id })),
        legendas: opcoes([[true, 'Ligadas'], [false, 'Desligadas']], st.legenda, (id) => this.setState({ legenda: id })),
        avisos: opcoes([[true, 'Avisar'], [false, 'Não avisar']], st.avisos, (id) => this.setState({ avisos: id }))
      }
    };
  }
}
