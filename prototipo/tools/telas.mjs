// Marcação do app do protótipo: moldura, menu e as telas.
import { v, S, F, D, ic, svg, tocar, pausar, btn, barra, selo, placa, se, cada, caminho } from './base.mjs';

const MARCA = `<svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34" style="flex: none; fill: none; stroke-width: 3; stroke-linecap: round"><path d="M7 26c7 0 4-9 10-9s4-9 10-9" style="stroke: currentColor"></path><circle cx="7" cy="26" r="4" style="fill: currentColor"></circle><circle cx="27" cy="8" r="5" style="fill: ${v('coral')}"></circle></svg>`;

const FUNDO_MAR = 'M470 60C560 40 640 90 620 170S520 270 440 240 330 150 370 100 430 68 470 60Z';
const isobatas = (larg = '62%') => `<svg aria-hidden="true" viewBox="0 0 640 480" preserveAspectRatio="xMaxYMin slice" style="position: absolute; right: 0; top: 0; width: ${larg}; height: 100%; fill: none; stroke: rgba(255,255,255,.16); stroke-width: 1.5">${[0.45, 0.9, 1.45, 2.1, 2.9].map((k) => `<path d="${FUNDO_MAR}" transform="translate(485 155) scale(${k}) translate(-485 -155)" style="vector-effect: non-scaling-stroke"></path>`).join('')}</svg>`;
const onda = `<svg aria-hidden="true" viewBox="0 0 1200 40" preserveAspectRatio="none" style="display: block; width: 100%; height: 30px; margin-top: -1px"><path d="M0 0h1200v14c-100 18-200 18-300 0s-200-18-300 0-200 18-300 0S100-4 0 14z" style="fill: ${v('mar')}"></path></svg>`;

// ---------- moldura ----------
const lateral = se('desktop', `
<nav aria-label="Principal" style="flex: none; width: 232px; box-sizing: border-box; background: ${v('mar')}; color: #ffffff">
<div style="position: sticky; top: 0; box-sizing: border-box; padding: 28px 16px; ${S.col(28)}">
<div style="${S.lin(12)}; padding: 0 8px; font: 700 19px/1.1 ${D}">${MARCA}<span>Estudos da stack</span></div>
<div style="${S.col(4)}">
${cada('nav', 'n', `<button type="button" class="b" aria-current="{{ n.atual }}" onClick="{{ n.ir }}" style="min-height: 48px; padding: 8px 14px; border: 0; border-radius: 12px; ${S.lin(12)}; background: {{ n.fundo }}; color: {{ n.cor }}; font: 600 15px/1.25 ${F}; text-align: left; cursor: pointer">${svg('{{ n.ic }}', 20)}<span>{{ n.rot }}</span></button>`, 4)}
</div>
<div style="margin: 0 8px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,.3); ${S.col(8)}; font-size: 14px; line-height: 1.4">
<span>Trilha de 12 semanas</span>
${barra('{{ total.pct }}', '#ffffff', 'rgba(255,255,255,.3)')}
<span>{{ total.txt }}</span>
</div>
</div>
</nav>`, true);

const topo = se('celular', `<header style="flex: none; ${S.lin(10)}; padding: 10px 20px; background: ${v('mar')}; color: #ffffff; font: 700 18px/1.1 ${D}">${MARCA}<span>Estudos da stack</span></header>`);
const rodape = se('celular', `<nav aria-label="Principal" style="flex: none; display: flex; border-top: 1px solid ${v('linha')}; background: ${v('cartao')}">
${cada('nav', 'n', `<button type="button" aria-current="{{ n.atual }}" onClick="{{ n.ir }}" style="flex: 1 1 0%; min-width: 0; min-height: 64px; padding: 8px 2px; border: 0; background: transparent; color: {{ n.corB }}; ${S.col(4)}; align-items: center; justify-content: center; font: 600 13px/1.1 ${F}; cursor: pointer">${svg('{{ n.ic }}', 22)}<span>{{ n.curto }}</span></button>`, 4)}
</nav>`);

const trilhaDeMigalhas = (itens, clara = false) => `<nav aria-label="Você está em" style="display: flex; flex-wrap: wrap; align-items: center; gap: 0 10px; font-size: 14px; line-height: 1.3; color: ${clara ? '#ffffff' : v('tinta2')}">${itens.map(([rot, acao]) => (acao ? `<button type="button" onClick="{{ ${acao} }}" style="min-height: 44px; padding: 4px 0; border: 0; background: transparent; color: ${clara ? '#ffffff' : v('acao')}; font: 600 14px/1.3 ${F}; text-align: left; text-decoration: underline; text-underline-offset: 3px; cursor: pointer">${rot}</button>` : `<span aria-current="page">${rot}</span>`)).join('<span aria-hidden="true">/</span>')}</nav>`;

// ---------- rota ----------
const rotaMesa = `<div style="position: relative">
<svg aria-hidden="true" viewBox="0 0 900 100" preserveAspectRatio="none" style="position: absolute; left: 0; top: 0; width: 100%; height: 100px; fill: none; stroke-linecap: round">
<path d="${caminho}" style="stroke: rgba(255,255,255,.7); stroke-width: 3; stroke-dasharray: 1 9; vector-effect: non-scaling-stroke"></path>
<path d="{{ rota.feito }}" style="stroke: #ffffff; stroke-width: 4; vector-effect: non-scaling-stroke"></path>
</svg>
<ol aria-label="Etapas da trilha" style="position: relative; min-height: 158px; ${S.lista}; display: grid; grid-template-columns: repeat(9, minmax(0, 1fr))">
${cada('rota.etapas', 'e', `<li style="position: relative; box-sizing: border-box; padding: 102px 3px 4px; text-align: center">
${se('e.atual', `<span style="position: absolute; left: 50%; top: {{ e.yTag }}; transform: translateX(-50%); padding: 3px 9px; border-radius: 99px; background: ${v('coral')}; color: ${v('coral-tinta')}; font: 600 12px/16px ${F}; white-space: nowrap">{{ rota.rotulo }}</span>`)}
<span aria-hidden="true" style="position: absolute; left: 50%; top: {{ e.y }}; transform: translate(-50%, -50%); width: {{ e.d }}; height: {{ e.d }}; box-sizing: border-box; border: 3px solid {{ e.borda }}; border-radius: 50%; background: {{ e.fundo }}; color: #00489a; display: flex; align-items: center; justify-content: center">${se('e.ok', ic('check', 14, '; stroke-width: 4'))}</span>
<span style="${S.col(1)}; font-size: 13px; line-height: 17px"><span style="color: ${v('mar-tinta2')}">{{ e.semana }}</span><span style="font-weight: 600">{{ e.nome }}</span></span>
</li>`, 9)}
</ol>
</div>`;
const segmentos = (campo) => `<span aria-hidden="true" style="display: flex; gap: 4px">${cada('rota.etapas', 'e', `<span style="flex: 1 1 0%; height: 8px; border-radius: 99px; background: {{ e.${campo} }}"></span>`, 9)}</span>`;
const rota = `${se('desktop', rotaMesa, true)}${se('celular', `<div style="${S.col(10)}">${segmentos('segB')}<span style="font-size: 15px; font-weight: 600">{{ rota.resumo }}</span></div>`)}`;
const banda = (miolo) => `<section style="position: relative; overflow: hidden; background: ${v('mar')}; color: #ffffff; padding: {{ u.padBanda }}">${isobatas()}<div style="position: relative; max-width: 1120px; margin: 0 auto; display: flex; flex-direction: column; gap: {{ u.gapBanda }}">${miolo}${rota}</div></section>${onda}`;
const corpo = (pad, miolo, g = 36) => `<div style="box-sizing: border-box; max-width: 1208px; margin: 0 auto; padding: {{ u.${pad} }}; ${S.col(g)}">${miolo}</div>`;
const duas = (a, b, larg = 300, baseA = 520) => `<div style="display: flex; flex-wrap: wrap; gap: 36px; align-items: flex-start"><div style="flex: 999 1 ${baseA}px; min-width: 0; ${S.col(32)}">${a}</div><div style="flex: 1 1 ${larg}px; min-width: 0; ${S.col(20)}">${b}</div></div>`;

const item = (acao, icone, corIc, titulo, sub) => `<button type="button" class="r" onClick="{{ ${acao} }}" style="${S.linha}"><span style="flex: none; color: ${corIc}">${svg(icone, 24, '; display: block')}</span><span style="flex: 1 1 auto; min-width: 0; ${S.col(2)}"><span style="font-weight: 600">${titulo}</span><span style="${S.menor}">${sub}</span></span><span style="flex: none; color: ${v('tinta2')}">${ic('chev', 20, '; display: block')}</span></button>`;

// ---------- início ----------
const poster = `<button type="button" class="c" aria-label="Continuar aula: {{ cont.titulo }}" onClick="{{ cont.abrir }}" style="flex: 1 1 340px; max-width: 420px; box-sizing: border-box; padding: 0; border: 3px solid #ffffff; border-radius: 18px; overflow: hidden; background: ${v('palco')}; color: #ffffff; text-align: left; cursor: pointer">
<span style="position: relative; box-sizing: border-box; aspect-ratio: 16 / 9; padding: 16px 18px; display: flex; flex-direction: column; justify-content: space-between">
<span style="font: 500 14px/1.3 ${F}; color: ${v('mar-tinta2')}">Vídeo de exemplo</span>
<span style="position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 64px; height: 64px; border-radius: 50%; background: ${v('coral')}; color: ${v('coral-tinta')}; display: flex; align-items: center; justify-content: center">${tocar(30)}</span>
<span style="font: 600 18px/1.25 ${D}">{{ cont.titulo }}</span>
</span>
${barra('{{ cont.pct }}', v('coral'), 'rgba(255,255,255,.3)', 8)}
</button>`;
const leitura = `<div style="flex: 1 1 320px; max-width: 420px; box-sizing: border-box; padding: 20px 22px 12px; border-radius: 16px; background: rgba(255,255,255,.12); ${S.col(10)}"><h3 style="${S.h3}">Leia o conceito primeiro</h3>${se('cont.temLinks', `<ul style="${S.lista}">${cada('cont.links', 'l', `<li style="border-top: 1px solid rgba(255,255,255,.35)"><a href="{{ l.u }}" target="_blank" rel="noopener" style="min-height: 56px; box-sizing: border-box; padding: 8px 0; ${S.lin(12)}; justify-content: space-between; color: #ffffff; text-decoration: none"><span style="${S.col(1)}"><span style="font-weight: 600; font-size: 15px; line-height: 1.35">{{ l.t }}</span><span style="font-size: 14px; line-height: 1.4">{{ l.s }}</span></span>${ic('externo', 18)}</a></li>`, 2)}</ul>`, true)}${se('cont.semLinks', '<p style="margin: 0; padding-bottom: 8px; font-size: 15px">Material interno: peça ao seu mentor o acesso e a documentação da ferramenta.</p>')}</div>`;
const passo = (n, t, s) => `<li style="${S.caixa}; ${S.col(8)}"><span aria-hidden="true" style="font: 700 34px/1 ${D}; color: ${v('acao')}">${n}</span><h3 style="${S.h3}">${t}</h3><p style="margin: 0; font-size: 15px; color: ${v('tinta2')}">${s}</p></li>`;
const inicio = se('tela.inicio', `
${se('primeiro', banda(`<div style="display: flex; flex-wrap: wrap; gap: 28px 56px; align-items: center">
<div style="flex: 999 1 420px; min-width: 0; ${S.col(18)}; align-items: flex-start">
<h1 style="${S.h1}">Comece sua trilha de estudos</h1>
<p style="margin: 0; max-width: 56ch; font-size: 17px; color: ${v('mar-tinta2')}">Seu mapa de navegação pelas tecnologias que usamos: de onde vêm os dados, como eles se movem, onde viram aplicativos e onde viram análise.</p>
${btn(S.coral, 'ir.catalogo', `<span>Ver trilhas e módulos</span>${ic('seta')}`)}
</div>
<div style="flex: 1 1 320px; box-sizing: border-box; padding: 20px 22px; border-radius: 16px; background: rgba(255,255,255,.12); ${S.col(6)}">
<span style="font-size: 14px">Primeira etapa, semana 1</span>
<h2 style="${S.h2}">{{ primeira.nome }}</h2>
<p style="margin: 0; font-size: 15px">{{ primeira.desc }}</p>
<div style="padding-top: 10px">${btn(S.vazado, 'trilha.agir', '<span>{{ trilha.acao }}</span>')}</div>
</div>
</div>`) + corpo('pad', `<h2 style="${S.h2}">Como funciona</h2>
<ol style="${S.lista}; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 16px">
${passo(1, 'Estude as aulas', 'Leia o conceito, veja o passo a passo em vídeo e marque a aula como concluída.')}
${passo(2, 'Faça o mini-projeto', 'Cada módulo tem um. Você envia o link da entrega para o seu mentor.')}
${passo(3, 'Receba o retorno', 'O mentor aprova ou aponta o que ajustar, item por item.')}
</ol>`, 18))}
${se('andamento', banda(`<div style="display: flex; flex-wrap: wrap; gap: 28px 56px; align-items: center">
<div style="flex: 999 1 400px; min-width: 0; ${S.col(20)}; align-items: flex-start">
<h1 style="${S.h1}">Continue de onde parou</h1>
<div style="${S.col(6)}">
<p style="margin: 0; font-size: 15px; font-weight: 500; color: ${v('mar-tinta2')}">{{ cont.modulo }}, aula {{ cont.n }} de {{ cont.total }}</p>
<h2 style="margin: 0; font: 600 26px/1.2 ${D}">{{ cont.titulo }}</h2>
<p style="margin: 0; color: ${v('mar-tinta2')}">{{ cont.situacao }}</p>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 12px">
${btn(S.coral, 'cont.abrir', `${tocar(18)}<span>{{ cont.acao }}</span>`)}
${btn(S.vazado, 'cont.verModulo', '<span>Ver módulo</span>')}
</div>
</div>
${se('cont.temVideo', poster, true)}${se('cont.semVideo', leitura)}
</div>`) + corpo('pad', duas(`<section style="${S.col(12)}"><h2 style="${S.h2}">Próximos passos</h2><div>${cada('passos', 'x', item('x.abrir', '{{ x.ic }}', '{{ x.cor }}', '{{ x.t }}', '{{ x.s }}'))}</div></section>`,
  `<section style="${S.caixa}; ${S.col(16)}"><h2 style="${S.h2}">Seu progresso</h2>
<div style="${S.col(8)}"><span><b style="font: 700 34px/1 ${D}">{{ total.f }}</b> de {{ total.n }} aulas</span>${barra('{{ total.pct }}', v('acao'))}</div>
<span><b style="font: 700 34px/1 ${D}">{{ total.proj }}</b> de {{ total.nProj }} mini-projetos aprovados</span>
${btn(S.texto, 'ir.progresso', `<span>Ver progresso</span>`)}</section>`)), true)}`, true);

// ---------- trilhas e módulos ----------
export const cartaoModulo = (c, acao) => `<button type="button" class="c"${acao ? ` onClick="{{ ${acao} }}"` : ''} style="width: 100%; box-sizing: border-box; padding: 14px; border: 2px solid ${v('linha')}; border-radius: 14px; background: ${v('suave')}; color: ${v('tinta')}; ${S.col(12)}; text-align: left; cursor: pointer">
<span style="${S.lin(10)}">${placa(c.ab, c.cor)}<span style="min-width: 0; ${S.col(1)}"><span style="font: 600 15px/1.25 ${F}">${c.nome}</span><span style="font: 400 14px/1.3 ${F}; color: ${v('tinta2')}">${c.sub}</span></span></span>
${selo(c.ic, c.sit, c.cs)}
</button>`;
const cartaoVivo = cartaoModulo({ ab: '{{ m.ab }}', nome: '{{ m.nome }}', sub: '{{ m.sub }}', cor: '{{ m.cor }}', ic: '{{ m.ic }}', sit: '{{ m.sit }}', cs: '{{ m.cs }}' }, 'm.abrir');
const tituloCamada = (nome, cor, seta) => `<h3 style="${S.lin(8)}; justify-content: space-between; margin: 0; padding-bottom: 8px; border-bottom: 3px solid ${cor}; color: ${cor}; font: 600 15px/1.3 ${F}"><span>${nome}</span>${seta}</h3>`;
const cabeca = (t, s) => `<div style="${S.col(8)}"><h1 style="${S.h1}">${t}</h1><p style="margin: 0; max-width: 62ch; color: ${v('tinta2')}">${s}</p></div>`;
const catalogo = se('tela.catalogo', corpo('padTela', `
${cabeca('Trilhas e módulos', 'Siga a trilha na ordem sugerida ou abra direto o módulo de que precisa.')}
<label style="max-width: 560px; ${S.col(8)}"><span style="font: 600 15px/1.3 ${F}">Buscar aula ou termo</span>
<span style="${S.lin(10)}; box-sizing: border-box; min-height: 52px; padding: 2px 14px; border: 2px solid ${v('linha-forte')}; border-radius: 12px; background: ${v('cartao')}">${ic('busca', 20, `; color: ${v('tinta2')}`)}<input type="text" value="{{ busca.texto }}" onChange="{{ busca.digitar }}" placeholder="Ex.: delegação, DAX, JOIN, gatilho" style="flex: 1 1 auto; min-width: 0; height: 44px; box-sizing: border-box; padding: 0 4px; border: 0; border-radius: 6px; background: transparent; color: ${v('tinta')}; font: 400 16px/1.4 ${F}"></span></label>
${se('busca.ativa', `<section aria-live="polite" style="${S.col(12)}"><h2 style="${S.h2}">{{ busca.titulo }}</h2>
${se('busca.tem', `<div>${cada('busca.itens', 'r', `<button type="button" class="r" onClick="{{ r.abrir }}" style="${S.linha}">${placa('{{ r.ab }}', '{{ r.cor }}')}<span style="flex: 1 1 auto; min-width: 0; ${S.col(2)}"><span style="font-weight: 600">{{ r.t }}</span><span style="${S.menor}">{{ r.s }}</span></span>${ic('chev', 20, `; color: ${v('tinta2')}`)}</button>`, 4)}</div>`)}
${se('busca.vazia', `<div style="${S.caixa}; ${S.col(12)}; align-items: flex-start"><p style="margin: 0; max-width: 56ch">Tente outro termo ou uma palavra mais curta. A busca olha nomes de módulos, aulas e termos para pesquisar, em português e em inglês.</p>${btn(S.sec, 'busca.limpar', '<span>Limpar busca e ver tudo</span>')}</div>`)}
</section>`)}
${se('busca.parada', `
<section style="box-sizing: border-box; padding: 24px; border-radius: 16px; background: ${v('acao-suave')}; display: flex; flex-wrap: wrap; gap: 20px 40px; align-items: center">
<div style="flex: 999 1 420px; min-width: 0; ${S.col(10)}">
<p style="margin: 0; font: 600 14px/1.3 ${F}; color: ${v('acao')}">Trilha de 12 semanas</p>
<h2 style="margin: 0; font: 600 26px/1.15 ${D}">Doze semanas, do SQL ao projeto final</h2>
<p style="margin: 0; color: ${v('tinta2')}">Ordem sugerida: primeiro entender os dados, depois construir em cima deles.</p>
${segmentos('seg')}
<p style="margin: 0; font-size: 15px">{{ trilha.resumo }}</p>
</div>
${btn(S.prim, 'ir.trilha', `<span>Ver trilha</span>${ic('seta')}`)}
</section>
<section style="${S.col(20)}">
<div style="${S.col(4)}"><h2 style="${S.h2}">Módulos no mapa da stack</h2><p style="margin: 0; color: ${v('tinta2')}">{{ mapa.leitura }}</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 24px">
${cada('mapa.fluxo', 'c', `<div style="min-width: 0; ${S.col(10)}">${tituloCamada('{{ c.nome }}', '{{ c.cor }}', se('c.seta', ic('seta', 18)))}${cada('c.mods', 'm', cartaoVivo, 2)}</div>`, 4)}
</div>
<div style="display: flex; flex-wrap: wrap; gap: 24px">
<div style="flex: 1 1 calc(75% - 7px); min-width: min(100%, 420px); ${S.col(10)}">${tituloCamada('{{ mapa.ia.nome }}', '{{ mapa.ia.cor }}', '')}<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 10px 24px">${cada('mapa.ia.mods', 'm', cartaoVivo, 3)}</div></div>
<div style="flex: 1 1 calc(25% - 19px); min-width: min(100%, 200px); ${S.col(10)}">${tituloCamada('{{ mapa.base.nome }}', '{{ mapa.base.cor }}', '')}${cada('mapa.base.mods', 'm', cartaoVivo, 1)}</div>
</div>
</section>`, true)}`));

const osso = (l, a, r = 8) => `<span style="display: block; width: ${l}; height: ${a}px; max-width: 100%; border-radius: ${r}px; background: ${v('linha')}"></span>`;
const carregando = se('tela.carregando', corpo('padTela', `
${cabeca('Trilhas e módulos', 'Siga a trilha na ordem sugerida ou abra direto o módulo de que precisa.')}
<p role="status" style="margin: 0; font-weight: 600">Carregando módulos e o seu progresso…</p>
<div aria-hidden="true" style="box-sizing: border-box; padding: 24px; border-radius: 16px; background: ${v('suave')}; ${S.col(14)}">${osso('160px', 14)}${osso('440px', 28)}${osso('100%', 8, 99)}${osso('280px', 14)}</div>
<div aria-hidden="true" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 24px">${Array.from({ length: 4 }, () => `<div style="${S.col(10)}">${osso('130px', 16)}${osso('100%', 3)}${Array.from({ length: 2 }, () => `<div style="box-sizing: border-box; padding: 14px; border: 2px solid ${v('linha')}; border-radius: 14px; ${S.col(12)}"><div style="${S.lin(10)}">${osso('40px', 40, 20)}<div style="flex: 1 1 auto; ${S.col(6)}">${osso('90%', 14)}${osso('60%', 12)}</div></div>${osso('50%', 14)}</div>`).join('')}</div>`).join('')}</div>`));

// ---------- trilha ----------
const trilha = se('tela.trilha', banda(`<div style="${S.col(14)}; align-items: flex-start">
${trilhaDeMigalhas([['Trilhas e módulos', 'ir.catalogo'], ['Trilha de 12 semanas']], true)}
<h1 style="${S.h1}">Doze semanas, do SQL ao projeto final</h1>
<p style="margin: 0; max-width: 62ch; color: ${v('mar-tinta2')}">Ordem sugerida: primeiro entender os dados, depois construir em cima deles. Ajuste o ritmo com seu mentor.</p>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px">${btn(S.coral, 'trilha.agir', `<span>{{ trilha.acao }}</span>${ic('seta')}`)}<span style="font-size: 15px">{{ trilha.resumo }}</span></div>
</div>`) + corpo('pad', `<h2 style="${S.h2}">Etapas</h2>
<ol style="${S.lista}">
${cada('rota.etapas', 'e', `<li style="box-sizing: border-box; padding: 20px 16px; border-top: 1px solid ${v('linha')}; background: {{ e.fundoLinha }}; display: flex; flex-wrap: wrap; gap: 10px 28px">
<span style="flex: 0 0 116px; padding-top: 2px; font: 600 16px/1.3 ${D}; color: ${v('tinta2')}">{{ e.semana }}</span>
<div style="flex: 999 1 340px; min-width: 0; ${S.col(8)}">
<h3 style="margin: 0; font: 600 20px/1.2 ${D}">{{ e.nome }}</h3>
<p style="margin: 0; font-size: 15px; color: ${v('tinta2')}">{{ e.desc }}</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px">${cada('e.mods', 'm', `<button type="button" class="c" onClick="{{ m.abrir }}" style="${S.chip}"><span style="color: {{ m.cs }}">${svg('{{ m.ic }}', 18, '; display: block')}</span><span>{{ m.nome }}</span></button>`, 2)}${se('e.final', btn(S.chip, 'e.abrirFinal', `${ic('cadeado', 18)}<span>Ver o que falta para abrir</span>`))}</div>
</div>
<div style="flex: 1 1 190px; max-width: 260px; ${S.col(8)}">${selo('{{ e.ic }}', '{{ e.sit }}', '{{ e.cs }}')}${se('e.temAulas', `${barra('{{ e.pct }}', '{{ e.barra }}')}<span style="${S.menor}">{{ e.projetos }}</span>`)}</div>
</li>`, 9)}
</ol>`, 16));

// ---------- módulo ----------
const bola = (a) => `<span aria-hidden="true" style="flex: none; width: 34px; height: 34px; box-sizing: border-box; border: 2px solid {{ ${a}.bBorda }}; border-radius: 50%; background: {{ ${a}.bFundo }}; color: {{ ${a}.bCor }}; display: flex; align-items: center; justify-content: center; font: 600 14px/1 ${F}">${se(a + '.feita', ic('check', 18, '; stroke-width: 3'))}${se(a + '.pend', `{{ ${a}.n }}`, true)}</span>`;
const links = (nome = 'mo.links') => cada(nome, 'l', `<li style="border-top: 1px solid ${v('linha')}"><a href="{{ l.u }}" target="_blank" rel="noopener" style="min-height: 48px; padding: 10px 2px; ${S.lin(12)}; justify-content: space-between; color: ${v('tinta')}; text-decoration: none"><span style="${S.col(1)}"><span style="font-weight: 600; font-size: 15px; line-height: 1.35">{{ l.t }}</span><span style="${S.menor}">{{ l.s }}</span></span>${ic('externo', 18, `; color: ${v('acao')}`)}</a></li>`, 2);
const semMaterial = `<p style="margin: 0; font-size: 15px">Material interno: peça ao seu mentor o acesso e a documentação da ferramenta.</p>`;
const chipsTermos = `<div style="display: flex; flex-wrap: wrap; gap: 8px">${cada('mo.termos', 't', `<button type="button" class="c" onClick="{{ t.copiar }}" style="${S.chip}; color: {{ t.cor }}">${svg('{{ t.ic }}', 16)}<span>{{ t.t }}</span></button>`, 4)}</div>`;
const modulo = se('tela.modulo', corpo('padTela', `
<header style="${S.col(14)}; align-items: flex-start">
${trilhaDeMigalhas([['Trilhas e módulos', 'ir.catalogo'], ['{{ mo.nome }}']])}
<div style="${S.lin(16)}">${placa('{{ mo.ab }}', '{{ mo.cor }}', 56)}<div style="${S.col(4)}"><span style="font: 600 14px/1.3 ${F}; color: {{ mo.cor }}">{{ mo.camada }}</span><h1 style="${S.h1}">{{ mo.nome }}</h1></div></div>
<p style="margin: 0; max-width: 68ch; font-size: 17px">{{ mo.porque }}</p>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px">${btn(S.prim, 'mo.agir', `<span>{{ mo.acao }}</span>${ic('seta')}`)}<div style="width: 220px; ${S.col(6)}"><span style="font-size: 15px">{{ mo.resumo }}</span>${barra('{{ mo.pct }}', '{{ mo.cor }}')}</div></div>
</header>
${duas(`<section style="${S.col(12)}"><h2 style="${S.h2}">O que estudar, nesta ordem</h2><ol style="${S.lista}">${cada('mo.aulas', 'a', `<li><button type="button" class="r" onClick="{{ a.abrir }}" style="${S.linha}">${bola('a')}<span style="flex: 1 1 0%; min-width: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 2px 14px"><span style="flex: 999 1 220px; min-width: 0; ${S.col(2)}"><span style="font-weight: 600; overflow-wrap: anywhere">{{ a.t }}</span><span style="${S.menor}">{{ a.s }}</span></span><span style="flex: none; font: 600 14px/1.3 ${F}; color: {{ a.cs }}">{{ a.sit }}</span></span></button></li>`, 5)}</ol></section>
<section style="${S.col(12)}"><h2 style="${S.h2}">Materiais</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 24px 32px">
<div style="${S.col(8)}"><h3 style="${S.h3}">Links oficiais</h3>${se('mo.temLinks', `<ul style="${S.lista}">${links()}</ul>`, true)}${se('mo.semLinks', semMaterial)}</div>
<div style="${S.col(8)}"><h3 style="${S.h3}">Termos para pesquisar</h3><p style="${S.menor}; margin: 0">Toque para copiar e colar no buscador.</p>${chipsTermos}</div>
</div></section>`,
`<section style="box-sizing: border-box; padding: 20px; border-radius: 16px; background: {{ mo.cor }}; color: ${v('c-tinta')}; ${S.col(12)}; align-items: flex-start"><h2 style="${S.h2}">Mini-projeto</h2><p style="margin: 0">{{ mo.projeto }}</p><span style="${S.lin(8)}; font: 600 15px/1.3 ${F}">${svg('{{ mo.icProj }}', 20)}<span>{{ mo.sitProj }}</span></span>${btn(S.inverso, 'mo.abrirProj', '<span>{{ mo.acaoProj }}</span>')}</section>
<section style="${S.caixa}; ${S.col(12)}"><h2 style="${S.h2}">Para concluir</h2>${cada('mo.regra', 'g', `<div style="display: flex; gap: 10px; align-items: flex-start"><span style="flex: none; color: {{ g.cor }}">${svg('{{ g.ic }}', 22, '; display: block')}</span><span style="${S.col(1)}"><span style="font-weight: 600; line-height: 1.35">{{ g.t }}</span><span style="${S.menor}">{{ g.s }}</span></span></div>`, 2)}</section>
<section style="${S.caixa}; ${S.col(8)}"><h2 style="${S.h2}">Certificação</h2><p style="margin: 0; font-size: 15px">{{ mo.cert }}</p></section>
<section style="${S.caixa}; ${S.col(12)}"><h2 style="${S.h2}">Conecta com</h2><div style="display: flex; flex-wrap: wrap; gap: 8px">${cada('mo.liga', 'g', `<button type="button" class="c" onClick="{{ g.abrir }}" style="${S.chip}"><span aria-hidden="true" style="width: 10px; height: 10px; border-radius: 50%; background: {{ g.cor }}"></span><span>{{ g.nome }}</span></button>`)}</div></section>`)}`));

// ---------- aula ----------
const cb = `min-width: 44px; min-height: 44px; box-sizing: border-box; padding: 0 10px; border: 0; border-radius: 10px; background: rgba(255,255,255,.14); color: #ffffff; font: 600 14px/1.2 ${F}; display: inline-flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer`;
const player = `<section aria-label="Vídeo da aula" style="border-radius: 16px; overflow: hidden; background: ${v('palco')}; color: #ffffff">
<div style="position: relative; overflow: hidden; box-sizing: border-box; aspect-ratio: 16 / 9; padding: {{ u.padVideo }}; display: flex; flex-direction: column; justify-content: space-between">
${isobatas('80%')}
<span style="position: relative; font-size: 14px; color: ${v('mar-tinta2')}">Vídeo de exemplo: a gravação ainda não existe</span>
${se('au.parado', `<button type="button" class="b" aria-label="Reproduzir vídeo" onClick="{{ au.tocar }}" style="position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 76px; height: 76px; padding: 0; border: 0; border-radius: 50%; background: ${v('coral')}; color: ${v('coral-tinta')}; display: flex; align-items: center; justify-content: center; cursor: pointer">${tocar(36)}</button>`, true)}
<span style="position: relative; ${S.col(8)}; align-items: flex-start"><span style="max-width: 60%; font: 600 {{ u.tituloVideo }}/1.15 ${D}">{{ au.titulo }}</span>${se('au.legenda', '<span style="padding: 4px 10px; border-radius: 6px; background: rgba(0,0,0,.75); font-size: 15px">[Legenda da videoaula]</span>')}</span>
</div>
<div style="padding: 4px 16px 14px; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px">
<input type="range" min="0" max="480" step="1" value="{{ au.t }}" onChange="{{ au.mover }}" aria-label="Posição no vídeo" aria-valuetext="{{ au.falado }}" style="flex: 1 1 100%; min-width: 0; height: 36px; margin: 0; accent-color: ${v('coral')}; cursor: pointer">
<button type="button" class="b" aria-label="{{ au.rotTocar }}" onClick="{{ au.tocar }}" style="${cb}">${se('au.parado', tocar(20), true)}${se('au.tocando', pausar(20))}</button>
<button type="button" class="b" aria-label="Voltar 10 segundos" onClick="{{ au.menos }}" style="${cb}">−10 s</button>
<button type="button" class="b" aria-label="Avançar 10 segundos" onClick="{{ au.mais }}" style="${cb}">+10 s</button>
<span style="padding: 0 6px; font: 500 15px/1.2 ${F}; font-variant-numeric: tabular-nums">{{ au.tempo }} / {{ au.dur }}</span>
<button type="button" class="b" aria-pressed="{{ au.legOn }}" onClick="{{ au.trocaLeg }}" style="${cb}; margin-left: auto">{{ au.legTxt }}</button>
<button type="button" class="b" aria-label="Velocidade: {{ au.vel }}" onClick="{{ au.trocaVel }}" style="${cb}">{{ au.vel }}</button>
</div>
</section>`;
const materialDaAula = `${se('mo.temLinks', `<ul style="${S.lista}">${links()}</ul>`, true)}${se('mo.semLinks', semMaterial)}`;
const pergunta = `<section style="box-sizing: border-box; padding: 22px; border: 2px solid ${v('linha')}; border-radius: 16px; ${S.col(16)}">
<div style="${S.col(4)}"><h2 style="${S.h2}">Verificação rápida</h2><p style="${S.menor}; margin: 0">Pergunta de exemplo. Não conta para a conclusão da aula.</p></div>
<fieldset style="margin: 0; padding: 0; border: 0; min-width: 0; ${S.col(10)}"><legend style="padding: 0 0 10px; font-weight: 600; font-size: 17px">{{ quiz.pergunta }}</legend>
${cada('quiz.op', 'o', `<label style="min-height: 52px; box-sizing: border-box; padding: 10px 14px; border: 2px solid {{ o.borda }}; border-radius: 12px; background: {{ o.fundo }}; ${S.lin(12)}; cursor: pointer"><input type="radio" name="verificacao" checked="{{ o.sel }}" onChange="{{ o.usar }}" style="flex: none; width: 20px; height: 20px; margin: 0; accent-color: ${v('acao')}"><span style="font-weight: 500">{{ o.t }}</span></label>`)}
</fieldset>
<div aria-live="polite" style="${S.col(12)}; align-items: flex-start">
${se('quiz.mostra', `${se('quiz.pede', `<span style="font-weight: 600; font-size: 15px; color: ${v('erro')}">Escolha uma opção antes de conferir.</span>`)}<button type="button" class="b" onClick="{{ quiz.conferir }}" style="${S.prim}">Conferir resposta</button>`, true)}
${se('quiz.errado', `<div style="width: 100%; box-sizing: border-box; padding: 16px; border-radius: 12px; background: ${v('erro-suave')}; ${S.col(6)}; align-items: flex-start"><span style="${S.lin(8)}; font-weight: 600; color: ${v('erro')}">${ic('refazer', 20)}<span>Ainda não</span></span><p style="margin: 0">{{ quiz.porque }}</p>${btn(S.texto, 'quiz.denovo', 'Tentar de novo')}</div>`)}
${se('quiz.certo', `<div style="width: 100%; box-sizing: border-box; padding: 16px; border-radius: 12px; background: ${v('ok-suave')}; ${S.col(6)}"><span style="${S.lin(8)}; font-weight: 600; color: ${v('ok')}">${ic('okc', 20)}<span>Resposta certa</span></span><p style="margin: 0">{{ quiz.porque }}</p></div>`)}
</div></section>`;
const cod = (t) => `<code style="padding: 1px 5px; border-radius: 5px; background: ${v('acao-suave')}; font: 500 13px/1.5 ui-monospace, Menlo, Consolas, monospace; overflow-wrap: anywhere">${t}</code>`;
const guia = `<details style="border-top: 1px solid ${v('linha')}"><summary style="min-height: 44px; box-sizing: border-box; padding: 12px 0 8px; font: 600 15px/1.4 ${F}; color: ${v('acao')}; cursor: pointer">Como pesquisar por fora</summary><div style="padding: 4px 0; ${S.col(14)}; font-size: 15px"><p style="margin: 0">Pesquise em inglês, comece pela documentação oficial.</p><div style="${S.col(6)}"><h3 style="${S.h3}; font-size: 15px">Ordem de busca</h3><ol style="margin: 0; padding-left: 20px; ${S.col(6)}"><li>Documentação oficial (Microsoft Learn, react.dev, nodejs.org, docs da Databricks).</li><li>Fóruns: Power Platform Community, Microsoft Fabric Community (Power BI), Stack Overflow.</li><li>Vídeo para ver o passo a passo depois de ler o conceito.</li><li>IA para explicar um erro ou um trecho de código, sempre conferindo na documentação.</li></ol></div><div style="${S.col(6)}"><h3 style="${S.h3}; font-size: 15px">Como montar a pesquisa</h3><ul style="margin: 0; padding-left: 20px; ${S.col(6)}"><li>Tecnologia + verbo + objeto: ${cod('power automate send email with attachment')}</li><li>Cole o erro entre aspas: ${cod('"delegation warning" sharepoint filter')}</li><li>Filtre por data recente: Power Platform muda rápido, tutoriais antigos mostram telas que não existem mais.</li><li>Prefira ${cod('site:learn.microsoft.com')} para conceitos.</li></ul></div></div></details>`;
const aula = se('tela.aula', corpo('padTela', duas(`
<header style="${S.col(6)}">
${trilhaDeMigalhas([['{{ mo.nome }}', 'ir.modulo'], ['Aula {{ au.n }} de {{ au.total }}']])}
<h1 style="${S.h1}">{{ au.titulo }}</h1>
<p style="margin: 0; font-size: 17px; color: ${v('tinta2')}">{{ au.sub }}</p>
</header>
${se('au.temVideo', `<div style="${S.col(14)}">
<p style="margin: 0; ${S.lin(10)}; font-size: 15px">${ic('livro', 22, `; color: ${v('acao')}`)}<span>Leia o conceito na documentação antes do vídeo. Os links estão em Materiais.</span></p>
${se('au.retomou', `<div role="status" style="box-sizing: border-box; padding: 6px 16px; border-radius: 12px; background: ${v('acao-suave')}; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0 16px"><span>Retomado em <b>{{ au.tempo }}</b>, onde você parou.</span>${btn(S.texto, 'au.doInicio', 'Ver do início')}</div>`)}
${player}</div>`, true)}
${se('au.erroVideo', `<section role="alert" style="box-sizing: border-box; padding: 28px 24px; border-radius: 16px; background: ${v('erro-suave')}; ${S.col(12)}; align-items: flex-start"><span style="color: ${v('erro')}">${ic('alerta', 32, '; display: block')}</span><h2 style="${S.h2}">O vídeo não carregou</h2><p style="margin: 0; max-width: 56ch">Seu ponto está salvo em {{ au.tempo }}. Confira a conexão e tente de novo, ou siga pela documentação em Materiais.</p>${btn(S.prim, 'au.tentar', `${ic('refazer')}<span>Tentar de novo</span>`)}</section>`)}
${se('au.semVideo', `<section style="${S.caixa}; padding: 24px; ${S.col(14)}"><div style="${S.col(4)}"><h2 style="${S.h2}">Esta aula ainda não tem vídeo</h2><p style="margin: 0; max-width: 60ch">Leia o conceito na documentação oficial, pratique e marque a aula como concluída.</p></div>${materialDaAula}</section>`)}
${se('quiz.tem', pergunta)}
<div aria-live="polite" style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px">
${se('au.pend', btn(S.prim, 'au.concluir', `${ic('check')}<span>Concluir aula</span>`), true)}
${se('au.feita', `<span style="${S.lin(8)}; min-height: 48px; font-weight: 600; color: ${v('ok')}">${ic('okc', 24)}<span>Aula concluída</span></span>`)}
${se('au.temProx', btn(S.sec, 'au.abrirProx', `<span>Próxima: {{ au.proxTit }}</span>${ic('seta')}`), true)}
${se('au.irProjeto', btn(S.sec, 'ir.projeto', `<span>Fazer o mini-projeto</span>${ic('seta')}`))}
${se('au.irOutra', btn(S.sec, 'au.abrirPend', `<span>Ir para a aula que falta</span>${ic('seta')}`))}
${se('au.feita', btn(S.texto, 'au.desfazer', 'Desfazer'))}
<span style="flex: 1 1 100%; ${S.menor}">{{ au.placar }}</span>
</div>`,
`<section style="${S.caixa}; ${S.col(8)}"><h2 style="${S.h2}">Aulas do módulo</h2><ol style="${S.lista}">${cada('mo.aulas', 'a', `<li><button type="button" class="b" aria-current="{{ a.aqui }}" onClick="{{ a.abrir }}" style="width: 100%; box-sizing: border-box; min-height: 56px; padding: 8px; border: 0; border-radius: 12px; background: {{ a.fundo }}; color: ${v('tinta')}; ${S.lin(12)}; text-align: left; cursor: pointer">${bola('a')}<span style="min-width: 0; ${S.col(1)}"><span style="font: 600 15px/1.3 ${F}">{{ a.t }}</span><span style="font: 500 14px/1.3 ${F}; color: {{ a.cs }}">{{ a.sit }}</span></span></button></li>`, 5)}</ol>${btn(`${S.sec}; width: 100%; box-sizing: border-box`, 'ir.projeto', '<span>Mini-projeto do módulo</span>')}</section>
${se('au.temVideo', `<section style="${S.caixa}; ${S.col(8)}; order: {{ u.ordemMat }}"><h2 style="${S.h2}">Materiais</h2>${materialDaAula}</section>`, true)}
<section style="${S.caixa}; ${S.col(10)}"><h2 style="${S.lin(10)}; ${S.h2}">${ic('boia', 24, `; color: ${v('acao')}`)}<span>Travou?</span></h2><ul style="margin: 0; padding-left: 18px; ${S.col(8)}; font-size: 15px"><li>Tente por 30 minutos e anote o que testou.</li><li>Leve ao time: o que queria, o que fez, o erro exato e um print.</li><li>Nunca coloque senha, token ou dado de cliente em fórum público ou ferramenta de IA externa.</li><li>Registre a solução num lugar compartilhado.</li></ul>${guia}</section>`)));

// ---------- mini-projeto ----------
const soProto = `<div style="width: 100%; box-sizing: border-box; padding: 16px; border: 2px dashed ${v('linha-forte')}; border-radius: 12px; ${S.col(10)}"><p style="margin: 0; font-size: 15px"><b>Só no protótipo:</b> escolha a resposta do mentor para ver como ela chega.</p><div style="display: flex; flex-wrap: wrap; gap: 10px">${btn(S.sec, 'pj.simAjustes', 'Simular ajustes pedidos')}${btn(S.sec, 'pj.simAprova', 'Simular aprovação')}</div></div>`;
const projeto = se('tela.projeto', corpo('padTela', duas(`
<header style="${S.col(10)}">
${trilhaDeMigalhas([['{{ pj.volta }}', 'pj.voltar'], ['Entrega e retorno']])}
<h1 style="${S.h1}">{{ pj.titulo }}</h1>
<p style="margin: 0; max-width: 66ch; font-size: 17px">{{ pj.texto }}</p>
</header>
<div aria-live="polite" style="${S.col(20)}">
${se('pj.ajustes', `<section style="box-sizing: border-box; padding: 20px; border-radius: 16px; background: ${v('erro-suave')}; ${S.col(6)}"><h2 style="${S.lin(10)}; ${S.h2}; color: ${v('erro')}">${ic('editar', 24)}<span>Seu mentor pediu um ajuste</span></h2><p style="margin: 0">Veja o item marcado abaixo, corrija e reenvie. O que já está certo continua valendo.</p></section>`)}
${se('pj.aprovado', `<section style="box-sizing: border-box; padding: 20px; border-radius: 16px; background: ${v('ok-suave')}; ${S.col(10)}; align-items: flex-start"><h2 style="${S.lin(10)}; ${S.h2}; color: ${v('ok')}">${ic('okc', 24)}<span>Mini-projeto aprovado</span></h2><p style="margin: 0"><b>Mentor:</b> {{ pj.elogio }}</p>${se('pj.completo', btn(S.prim, 'pj.verFim', `<span>Ver conclusão do módulo</span>${ic('seta')}`))}${se('pj.faltaAula', `<p style="margin: 0">{{ pj.faltaTxt }}</p>${btn(S.prim, 'pj.verAula', `<span>Ir para a próxima aula</span>${ic('seta')}`)}`)}</section>`)}
${se('pj.revisao', `<section style="box-sizing: border-box; padding: 20px; border-radius: 16px; background: ${v('rev-suave')}; ${S.col(12)}"><h2 style="${S.lin(10)}; ${S.h2}; color: ${v('rev')}">${ic('relogio', 24)}<span>Em revisão com o seu mentor</span></h2><p style="margin: 0">Enquanto espera, siga para a próxima aula ou módulo. O retorno aparece no Início.</p>${soProto}</section>`)}
${se('pj.bloq', `<section style="${S.caixa}; ${S.col(12)}"><h2 style="${S.lin(10)}; ${S.h2}">${ic('cadeado', 24)}<span>Falta uma entrega para abrir</span></h2><p style="margin: 0">Este projeto parte do que você constrói em outro módulo. As aulas continuam abertas.</p><div>${cada('pj.falta', 'x', `<div style="padding: 12px 0; border-top: 1px solid ${v('linha')}; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px"><span style="${S.col(1)}"><span style="font-weight: 600">{{ x.txt }}</span><span style="${S.menor}">{{ x.onde }}</span></span>${btn(S.sec, 'x.abrir', 'Abrir módulo')}</div>`, 1)}</div></section>`)}
</div>
<section style="${S.col(8)}"><h2 style="${S.h2}">O que entregar</h2><ul style="${S.lista}">
${cada('pj.entrega', 'x', `<li style="padding: 12px 0; border-top: 1px solid ${v('linha')}; display: flex; gap: 12px; align-items: flex-start"><span style="flex: none; color: {{ x.cor }}">${svg('{{ x.ic }}', 24, '; display: block')}</span><span style="flex: 1 1 auto; min-width: 0; ${S.col(4)}"><span>{{ x.t }}</span>${se('x.ajustar', `<span style="color: ${v('erro')}"><b>Mentor:</b> {{ x.nota }}</span>`)}</span><span style="flex: none; font: 600 14px/24px ${F}; color: {{ x.cor }}">{{ x.sit }}</span></li>`)}
</ul></section>
${se('pj.forma', `<section style="${S.col(16)}"><h2 style="${S.h2}">Sua entrega</h2>
<label style="${S.col(6)}"><span style="font-weight: 600">Link da entrega</span><span style="${S.menor}">Pull request, app, fluxo, relatório ou arquivo no SharePoint.</span><input type="text" value="{{ pj.link }}" onChange="{{ pj.digLink }}" aria-invalid="{{ pj.invalido }}" placeholder="https://" style="${S.campo}; border: 2px solid {{ pj.bordaLink }}">${se('pj.erro', `<span role="alert" style="${S.lin(8)}; font-weight: 600; font-size: 15px; color: ${v('erro')}">${ic('alerta', 20)}<span>Cole o link da entrega para enviar.</span></span>`)}</label>
<label style="${S.col(6)}"><span style="font-weight: 600">Comentário para o mentor (opcional)</span><textarea rows="3" value="{{ pj.nota }}" onChange="{{ pj.digNota }}" style="${S.campo}; border: 2px solid ${v('linha-forte')}; resize: vertical"></textarea></label>
<div>${btn(S.prim, 'pj.enviar', `${ic('enviar')}<span>{{ pj.rotEnviar }}</span>`)}</div></section>`, true)}`,
`<section style="${S.caixa}; ${S.col(14)}"><h2 style="${S.h2}">Situação</h2>${selo('{{ pj.ic }}', '{{ pj.sit }}', '{{ pj.cor }}')}<ol style="${S.lista}; ${S.col(10)}">${cada('pj.faixa', 'x', `<li style="${S.lin(12)}"><span aria-hidden="true" style="flex: none; width: 30px; height: 30px; box-sizing: border-box; border: 2px solid {{ x.borda }}; border-radius: 50%; background: {{ x.fundo }}; color: {{ x.cor }}; display: flex; align-items: center; justify-content: center; font: 600 14px/1 ${F}">${se('x.ok', ic('check', 16, '; stroke-width: 3'))}${se('x.pend', '{{ x.n }}', true)}</span><span style="font-weight: {{ x.peso }}">{{ x.t }}</span></li>`)}</ol></section>
${se('pj.temEnvios', `<section style="${S.caixa}; ${S.col(8)}"><h2 style="${S.h2}">Envios</h2><ul style="${S.lista}">${cada('pj.envios', 'x', `<li style="padding: 10px 0; border-top: 1px solid ${v('linha')}; ${S.col(1)}"><span style="font-weight: 600">{{ x.t }}: {{ x.s }}</span><span style="${S.menor}; overflow-wrap: anywhere">{{ x.l }}</span></li>`, 1)}</ul></section>`)}
<section style="${S.caixa}; ${S.col(8)}"><h2 style="${S.h2}">Antes de enviar</h2><p style="margin: 0; font-size: 15px">Confira se não há senha, token ou dado de cliente no link, no código ou nos prints.</p></section>`)));

// ---------- módulo concluído ----------
const numero = (n, t) => `<div style="${S.caixa}; ${S.col(4)}"><span style="font: 700 34px/1.1 ${D}">${n}</span><span style="font-size: 15px; color: ${v('tinta2')}">${t}</span></div>`;
const grade3 = (x) => `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 16px">${x}</div>`;
const concluido = se('tela.concluido', banda(`<div style="display: flex; flex-wrap: wrap; gap: 24px 32px; align-items: center">
<span aria-hidden="true" style="flex: none; width: 104px; height: 104px; border-radius: 50%; background: ${v('coral')}; color: ${v('coral-tinta')}; display: flex; align-items: center; justify-content: center">${ic('check', 60, '; stroke-width: 2.600')}</span>
<div style="flex: 1 1 420px; min-width: 0; ${S.col(10)}"><h1 style="${S.h1}">Módulo concluído: {{ fim.modulo }}</h1><p style="margin: 0; font-size: 17px; color: ${v('mar-tinta2')}">{{ fim.resumo }}</p></div>
</div>`) + corpo('pad', `<section style="${S.col(14)}"><h2 style="${S.h2}">Seu progresso agora</h2>${grade3(numero('{{ fim.aulas }}', 'aulas da trilha') + numero('{{ fim.mods }}', 'módulos concluídos') + numero('{{ fim.etapa }}', 'aulas da etapa “{{ fim.nomeEtapa }}”'))}</section>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px">${se('fim.temDepois', `<div style="flex: 999 1 320px; min-width: 0; ${S.col(2)}"><h2 style="${S.h2}">A seguir: {{ fim.depois }}</h2><span style="color: ${v('tinta2')}">{{ fim.depoisSub }}</span></div>${btn(S.prim, 'fim.abrirDepois', `<span>Abrir próximo módulo</span>${ic('seta')}`)}`, true)}${btn(S.sec, 'ir.progresso', '<span>Ver meu progresso</span>')}</div>`, 32));

// ---------- progresso ----------
const grupo = (rotulo, lista) => `<div role="group" aria-label="${rotulo}" style="display: flex; flex-wrap: wrap; gap: 8px">${cada(lista, 'o', `<button type="button" class="b" aria-pressed="{{ o.sel }}" onClick="{{ o.usar }}" style="min-height: 44px; box-sizing: border-box; padding: 8px 16px; border: 2px solid {{ o.borda }}; border-radius: 10px; background: {{ o.fundo }}; color: {{ o.cor }}; font: 600 15px/1.2 ${F}; cursor: pointer">{{ o.rot }}</button>`)}</div>`;
const progresso = se('tela.progresso', corpo('padTela', `
${cabeca('Seu progresso', 'O percentual conta aulas concluídas, como no roadmap. Os mini-projetos aparecem à parte.')}
${grade3(numero('{{ total.f }} de {{ total.n }}', 'aulas concluídas, {{ total.pct }} da trilha') + numero('{{ total.proj }} de {{ total.nProj }}', 'mini-projetos aprovados') + numero('{{ total.mods }} de {{ total.nProj }}', 'módulos concluídos'))}
${duas(`<section style="${S.col(12)}"><h2 style="${S.h2}">Por etapa</h2><ol style="${S.lista}">${cada('rota.etapas', 'e', `<li style="padding: 14px 0; border-top: 1px solid ${v('linha')}; ${S.col(8)}"><div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 2px 16px"><span style="min-width: 0"><b style="font-weight: 600">{{ e.nome }}</b> <span style="${S.menor}">{{ e.semana }}</span></span>${selo('{{ e.ic }}', '{{ e.sit }}', '{{ e.cs }}')}</div>${se('e.temAulas', `${barra('{{ e.pct }}', '{{ e.barra }}')}<span style="${S.menor}">{{ e.projetos }}</span>`)}</li>`, 9)}</ol></section>`,
`<section style="${S.caixa}; ${S.col(14)}"><h2 style="${S.h2}">Histórico</h2>${grupo('Filtrar histórico', 'pg.filtros')}
${se('pg.vazio', `<div style="${S.col(8)}; align-items: flex-start"><p style="margin: 0">Nada por aqui ainda. O histórico começa quando você conclui a primeira aula.</p>${btn(S.texto, 'pg.comecar', 'Ver trilhas e módulos')}</div>`)}
${cada('pg.dias', 'g', `<div style="${S.col(4)}"><h3 style="${S.h3}">{{ g.q }}</h3><ul style="${S.lista}">${cada('g.itens', 'h', `<li style="padding: 10px 0; border-top: 1px solid ${v('linha')}; display: flex; gap: 10px; align-items: flex-start"><span style="flex: none; color: {{ h.cor }}">${svg('{{ h.ic }}', 20, '; display: block')}</span><span style="min-width: 0; flex: 1 1 auto; ${S.col(1)}"><span style="font: 600 15px/1.35 ${F}">{{ h.s }}</span><span style="${S.menor}">{{ h.x }}</span></span>${se('h.novo', `<span style="flex: none; padding: 2px 8px; border-radius: 99px; background: ${v('coral')}; color: ${v('coral-tinta')}; font: 600 12px/18px ${F}">Novo</span>`)}</li>`)}</ul></div>`, 2)}</section>`, 340, 500)}`));

// ---------- perfil ----------
const dado = (r, x) => `<div style="padding: 12px 0; border-top: 1px solid ${v('linha')}; ${S.col(1)}"><dt style="${S.menor}">${r}</dt><dd style="margin: 0; font-weight: 600">${x}</dd></div>`;
const pref = (t, s, g) => `<div style="padding: 16px 0; border-top: 1px solid ${v('linha')}; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px 24px"><div style="flex: 1 1 240px; min-width: 0; ${S.col(2)}"><h3 style="${S.h3}">${t}</h3><span style="${S.menor}">${s}</span></div>${g}</div>`;
const perfil = se('tela.perfil', corpo('padTela', `
${cabeca('Perfil e preferências', 'Seus dados e o jeito como você prefere estudar.')}
${duas(`<section style="${S.col(12)}"><h2 style="${S.h2}">Preferências</h2><div>${pref('Aparência', 'Vale para toda a plataforma.', grupo('Aparência', 'pf.temas'))}${pref('Legendas nos vídeos', 'Vale para todas as aulas.', grupo('Legendas nos vídeos', 'pf.legendas'))}${pref('Velocidade do vídeo', 'Você ainda pode mudar durante a aula.', grupo('Velocidade do vídeo', 'pf.vels'))}${pref('Retorno do mentor', 'Aviso no Teams quando houver resposta.', grupo('Retorno do mentor', 'pf.avisos'))}</div></section>`,
`<section style="${S.caixa}; ${S.col(12)}"><h2 style="${S.h2}">Seus dados</h2><dl style="margin: 0">${dado('Nome', '[Seu nome]')}${dado('Mentor', '[Nome do mentor]')}${dado('Trilha', 'Doze semanas, do SQL ao projeto final')}</dl></section>`)}`));

export const app = `<div ref="{{ raiz }}" data-tema="{{ tema }}" style="box-sizing: border-box; width: 100%; min-height: 100vh; height: {{ u.altura }}; overflow: {{ u.corta }}; display: flex; flex-direction: {{ u.direcao }}; background: ${v('fundo')}; color: ${v('tinta')}; font: 400 16px/1.55 ${F}">
${lateral}
${topo}
<main ref="{{ rolador }}" style="flex: 1 1 0%; min-width: 0; min-height: 0; overflow-y: {{ u.rola }}">
${[inicio, catalogo, carregando, trilha, modulo, aula, projeto, concluido, progresso, perfil].join('\n')}
</main>
${rodape}
</div>`;
