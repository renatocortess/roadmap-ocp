// Mapa de telas e folha de componentes. Tudo em marcação literal, para poder ser editado no canvas.
import path from 'node:path';
import { v, S, F, D, IC, svg, ic, selo, btn, pagina } from './base.mjs';
import { escreve } from './monta.mjs';
import { Tela } from './simula.mjs';
const P = path.join(process.argv[2], 'project'), A = path.join(P, 'App.dc.html');
const logica = 'class Component extends DCLogic {\n  renderVals() {\n    return {};\n  }\n}';

// ---------- mapa ----------
const L = 200, H = 92, col = (i) => 88 + i * 280, R1 = 176, R2 = 420, meioX = (i) => col(i) + L / 2, m2 = R2 + H / 2;
const tinta = '#0c1b2a', tinta2 = '#4a5a6b', azul = '#0057b8', cinza = '#6f8296';
let nSeta = 0;
const seta = (x1, y1, x2, y2, rot, cor, ponta = true) => {
  const hor = y1 === y2, x = Math.min(x1, x2), y = Math.min(y1, y2), n = hor ? Math.abs(x2 - x1) : Math.abs(y2 - y1), w = hor ? n : 8, h = hor ? 8 : n, q = ponta ? 4 : 0;
  const d = hor ? (x2 > x1 ? `M 0 4 L ${n - q} 4` : `M ${n} 4 L ${q} 4`) : y2 > y1 ? `M 4 0 L 4 ${n - q}` : `M 4 ${n} L 4 ${q}`;
  const id = ponta ? `dc-arrow-head-filled-${++nSeta}` : '';
  return `<svg ${rot ? `role="img" aria-label="${rot}"` : 'aria-hidden="true"'} width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="position: absolute; left: ${hor ? x : x - 4}px; top: ${hor ? y - 4 : y}px; width: ${w}px; height: ${h}px; overflow: visible; fill: none; stroke: ${cor}; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round">${ponta ? `<defs><marker id="${id}" orient="auto" markerWidth="5" markerHeight="5" refX="2" refY="2" overflow="visible"><path d="M0 0 L4 2 L0 4 Z" fill="${cor}" stroke="none" style="stroke: none; fill: ${cor}; fill: context-stroke"></path></marker></defs>` : ''}<path d="${d}"${ponta ? ` marker-end="url(#${id})"` : ''}></path></svg>`;
};
const cartao = (i, topo, nome, txt, arq, forte) => `<div style="position: absolute; left: ${col(i)}px; top: ${topo}px; width: ${L}px; height: ${H}px; box-sizing: border-box; background: #ffffff; border: 2px solid ${forte ? azul : cinza}; border-radius: 14px"><a href="${arq}.dc.html" style="box-sizing: border-box; width: 100%; height: 100%; padding: 8px 10px; display: flex; align-items: center; justify-content: center; text-align: center; color: ${tinta}; text-decoration: none; font: 400 14px/18px ${F}"><span><b style="font: 600 16px/24px ${F}">${nome}</b><br>${txt}</span></a></div>`;
const rot = (cx, topo, w, t) => `<div style="position: absolute; left: ${Math.round(cx - w / 2)}px; top: ${topo}px; width: ${w}px; text-align: center; font: 500 13px/16px ${F}; color: ${tinta2}">${t}</div>`;
const y1 = R1 + 31, y2 = R1 + 61, volta = 560;
const mapa = `<div style="position: relative; width: 1496px; height: 672px; background: #f1f6fb; color: ${tinta}; font: 400 16px/1.5 ${F}">
<div style="position: absolute; left: 64px; top: 128px; width: 1368px; height: 164px; box-sizing: border-box; border-radius: 20px; background: #dce9f8"></div>
${[
  seta(col(2), y1, col(0) + L + 1, y1, 'De Início para Trilhas e módulos', cinza),
  seta(meioX(0), R1 + H, meioX(0), R2 - 1, 'De Trilhas e módulos para Trilha', azul),
  seta(col(0) + L, y2, meioX(1), y2, '', cinza, false), seta(meioX(1), y2, meioX(1), R2 - 1, 'De Trilhas e módulos direto para Módulo', cinza),
  seta(col(0) + L, m2, col(1) - 1, m2, 'De Trilha para Módulo', azul), seta(col(1) + L, m2, col(2) - 1, m2, 'De Módulo para Aula', azul),
  seta(col(2) + L, m2, col(3) - 1, m2, 'De Aula para Mini-projeto', azul), seta(col(3) + L, m2, col(4) - 1, m2, 'De Mini-projeto para Módulo concluído, quando aprovado', azul),
  seta(meioX(2), R1 + H, meioX(2), R2 - 1, 'De Início para Aula, ao continuar de onde parou', azul),
  seta(meioX(4), R2, meioX(4), R1 + H + 1, 'De Módulo concluído para Progresso', cinza),
  seta(meioX(4), R2 + H, meioX(4), volta, '', cinza, false), seta(meioX(4), volta, meioX(1), volta, '', cinza, false), seta(meioX(1), volta, meioX(1), R2 + H + 1, 'De Módulo concluído para o próximo Módulo', cinza)
].join('\n')}
${[
  cartao(0, R1, 'Trilhas e módulos', 'Buscar e escolher por onde começar', 'TelaCatalogo', true), cartao(2, R1, 'Início', 'Retomar a aula e ver os próximos passos', 'TelaInicio', true),
  cartao(3, R1, 'Perfil', 'Dados e preferências', 'TelaPerfil'), cartao(4, R1, 'Progresso', 'Por etapa e histórico', 'TelaProgresso'),
  cartao(0, R2, 'Trilha', '9 etapas na ordem sugerida', 'TelaTrilha', true), cartao(1, R2, 'Módulo', 'Aulas, materiais e mini-projeto', 'TelaModulo', true),
  cartao(2, R2, 'Aula', 'Vídeo, materiais e verificação rápida', 'TelaAula', true), cartao(3, R2, 'Mini-projeto', 'Envio e retorno do mentor', 'TelaRetorno', true),
  cartao(4, R2, 'Módulo concluído', 'Resultado e próximo módulo', 'EstadoConcluido', true)
].join('\n')}
<h1 style="position: absolute; left: 64px; top: 64px; width: 900px; margin: 0; font: 700 32px/40px ${D}">Mapa de telas</h1>
<div style="position: absolute; left: 88px; top: 142px; width: 400px; font: 600 15px/20px ${F}; color: #00489a">Menu principal, visível em todas as telas</div>
${rot((col(0) + L + col(2)) / 2, y1 - 28, 72, 'explorar')}
<div style="position: absolute; left: ${meioX(1) + 12}px; top: 338px; width: 84px; font: 500 13px/16px ${F}; color: ${tinta2}">abrir direto</div>
<div style="position: absolute; left: ${meioX(2) + 12}px; top: 338px; width: 160px; font: 500 13px/16px ${F}; color: ${tinta2}">continuar de onde parou</div>
${rot((col(3) + L + col(4)) / 2, m2 - 28, 64, 'aprovado')}
${rot((meioX(1) + meioX(4)) / 2, volta + 12, 110, 'próximo módulo')}
</div>`;
escreve('Mapa.dc.html', pagina({ titulo: 'Mapa de telas', corpo: mapa, props: { $preview: { width: 1496, height: 672 } }, logica }).replace('body{margin:0}\n', 'body{margin:0}\na:hover{text-decoration:underline!important}\n'));

// ---------- componentes ----------
const VAZ = new Set(['br', 'img', 'input', 'link', 'meta', 'hr']), esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
let nGrupo = 0;
const serial = (n) => {
  if (n.texto !== undefined) return esc(n.texto);
  const at = Object.entries(n.attrs).filter(([k, x]) => typeof x !== 'function' && x !== undefined && x !== null && !['ref', 'aria-live', 'role', 'data-tema'].includes(k)).map(([k, x]) => (k === 'checked' ? ` checked="{{ ${x} }}"` : ` ${k}="${esc(String(k === 'name' ? x + '-' + nGrupo : x)).replace(/"/g, '&quot;')}"`)).join('');
  return `<${n.tag}${at}>${VAZ.has(n.tag) ? '' : n.filhos.map(serial).join('') + `</${n.tag}>`}`;
};
const abre = (p) => new Tela(A, Object.fromEntries(Object.entries(p).map(([k, x]) => [k, String(x)])));
const pega = (t, f, i = 0) => { const l = t.todos(f); if (!l[i]) throw new Error('peça não achada'); nGrupo++; return serial(l[i]); };
const paiDe = (t, alvo) => t.todos((n) => n.filhos.includes(alvo))[0];
const cat = abre({ fluxo: 5, tela: 'catalogo' }), card = (nome) => pega(cat, (n) => n.tag === 'button' && Tela.txt(n).includes(nome) && /border-radius: 14px/.test(n.attrs.style));
const mod = abre({ fluxo: 2, tela: 'modulo', mod: 'git' }), linhaAula = (nome) => pega(mod, (n) => n.tag === 'button' && Tela.txt(n).includes(nome) && /min-height: 68px/.test(n.attrs.style));
const ini = abre({ fluxo: 5 }), rota = serial(paiDe(ini, ini.todos((n) => n.attrs['aria-label'] === 'Etapas da trilha')[0]));
const player = pega(abre({ fluxo: 2, tela: 'aula', mod: 'git', aula: 2 }), (n) => n.attrs['aria-label'] === 'Vídeo da aula');
const teste = (op) => { const t = abre({ fluxo: 3 }); t.marcar(op); t.clicar('Conferir resposta'); return pega(t, (n) => n.tag === 'section' && Tela.txt(n).includes('Verificação rápida') && /22px/.test(n.attrs.style)); };
const campo = (p) => pega(abre(p), (n) => n.tag === 'label' && Tela.txt(n).includes('Link da entrega'));
const linhaSeg = pega(abre({ fluxo: 5, tela: 'catalogo' }), (n) => n.tag === 'span' && n.attrs['aria-hidden'] === 'true' && /gap: 4px/.test(n.attrs.style || ''));
const secao = (t, miolo) => `<section style="padding: 28px 0; border-top: 1px solid ${v('linha')}; display: flex; flex-wrap: wrap; gap: 20px 40px"><h2 style="${S.h2}; flex: 0 0 190px">${t}</h2><div style="flex: 1 1 640px; min-width: 0; ${S.col(20)}">${miolo}</div></section>`;
const varios = (x, min = 220, g = 16) => `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(${min}px, 100%), 1fr)); gap: ${g}px">${x.join('')}</div>`;
const lado = (x, g = 16) => `<div style="display: flex; flex-wrap: wrap; align-items: center; gap: ${g}px">${x.join('')}</div>`;
const cor = (nome, uso, k) => `<div style="${S.col(8)}"><span style="display: block; height: 64px; border-radius: 12px; border: 1px solid ${v('linha')}; background: ${v(k)}"></span><span style="${S.col(1)}"><b style="font-weight: 600">${nome}</b><span style="${S.menor}">${uso}</span></span></div>`;
const tipo = (fonte, txt, uso) => `<div style="display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 28px"><span style="flex: 999 1 400px; min-width: 0; font: ${fonte}">${txt}</span><span style="flex: 1 1 260px; ${S.menor}">${uso}</span></div>`;
const semAcao = (estilo, miolo, extra = '') => `<button type="button" class="b"${extra} style="${estilo}">${miolo}</button>`;
const aviso = (fundo, c, icone, t, x) => `<div style="box-sizing: border-box; padding: 20px; border-radius: 16px; background: ${v(fundo)}; ${S.col(6)}"><h3 style="${S.lin(10)}; ${S.h2}; font-size: 19px; color: ${v(c)}">${ic(icone, 24)}<span>${t}</span></h3><p style="margin: 0">${x}</p></div>`;
const componentes = `<div style="box-sizing: border-box; padding: 48px 56px 56px; background: ${v('fundo')}; color: ${v('tinta')}; font: 400 16px/1.55 ${F}"><div style="max-width: 1248px; margin: 0 auto; ${S.col(24)}">
<h1 style="${S.h1.replace('{{ u.h1 }}', '40px')}">Componentes e estilo</h1>
<div>
${secao('Cores principais', varios([cor('Mar', 'Menu, faixa e ações', 'mar'), cor('Coral', 'Só para “você está aqui”, vídeo e continuar', 'coral'), cor('Tinta', 'Texto', 'tinta'), cor('Espuma', 'Caixas de apoio', 'suave')], 160))}
${secao('Camadas da stack', varios([cor('Fontes', 'Fontes de dados', 'c-fontes'), cor('Integração', 'Integração e back-end', 'c-integ'), cor('Aplicações', 'Aplicações', 'c-apps'), cor('Visualização', 'Visualização', 'c-viz'), cor('IA', 'IA e canais de conversa', 'c-ia'), cor('Base', 'Base', 'c-base')], 150))}
${secao('Tipografia', [tipo(`700 40px/1.08 ${D}`, 'Continue de onde parou', 'Outfit 700, 40 px: título da tela'), tipo(`600 26px/1.2 ${D}`, 'Pull requests e revisão', 'Outfit 600, 26 px: destaque'), tipo(`600 22px/1.2 ${D}`, 'O que estudar, nesta ordem', 'Outfit 600, 22 px: seção'), tipo(`400 16px/1.55 ${F}`, 'Leia o conceito na documentação antes do vídeo.', 'Inter 400, 16 px: leitura'), tipo(`400 14px/1.45 ${F}`, 'Pull request, app, fluxo, relatório ou arquivo no SharePoint.', 'Inter 400, 14 px: apoio, o menor em texto corrido')].join(''))}
${secao('Botões', lado([semAcao(S.prim, `${ic('check')}<span>Concluir aula</span>`), semAcao(S.coral, `${ic('seta')}<span>Continuar aula</span>`), semAcao(S.sec, '<span>Ver meu progresso</span>'), semAcao(S.chip, '<span>branch</span>'), semAcao(S.texto, 'Ver do início'), semAcao(`${S.prim}; outline: 2px solid #ffffff; box-shadow: 0 0 0 5px #0c1b2a`, '<span>Com foco do teclado</span>')], 20))}
${secao('Situações', lado([selo(IC.circulo, 'Não iniciado', v('tinta2')), selo(IC.andando, '3 de 9 aulas', v('acao')), selo(IC.editar, 'Falta o mini-projeto', v('rev')), selo(IC.relogio, 'Em revisão', v('rev')), selo(IC.editar, 'Ajustes pedidos', v('erro')), selo(IC.cadeado, 'Bloqueado', v('tinta2')), selo(IC.okc, 'Concluído', v('ok'))], 28))}
${secao('Cartão de módulo', varios([card('Power BI'), card('Power Automate'), card('Power Apps'), card('SQL Server')], 200))}
${secao('Item de aula', `<div>${linhaAula('clone, add')}${linhaAula('Pull requests')}${linhaAula('.gitignore')}</div>`)}
${secao('Rota da trilha', `<div style="box-sizing: border-box; padding: 24px 16px 16px; border-radius: 16px; overflow-x: auto; background: ${v('mar')}; color: #ffffff"><div style="min-width: 860px">${rota}</div></div>${linhaSeg}<p style="margin: 0; ${S.menor}">No celular, a rota vira a barra de nove segmentos.</p>`)}
${secao('Player de vídeo', `<div style="max-width: 720px">${player}</div>`)}
${secao('Verificação rápida', varios([teste('.gitignore'), teste('.env')], 400, 20))}
${secao('Campo de envio', varios([campo({ fluxo: 3, tela: 'projeto', mod: 'git' }), campo({ fluxo: 3, tela: 'projeto', mod: 'git', estado: 'erro-form' })], 400, 28))}
${secao('Avisos', varios([aviso('erro-suave', 'erro', 'editar', 'Seu mentor pediu um ajuste', 'O item a corrigir aparece marcado na lista.'), aviso('rev-suave', 'rev', 'relogio', 'Em revisão com o seu mentor', 'Enquanto espera, siga para a próxima aula ou módulo.'), aviso('ok-suave', 'ok', 'okc', 'Mini-projeto aprovado', 'Mostra o comentário do mentor e o próximo passo.'), aviso('suave', 'tinta', 'cadeado', 'Falta uma entrega para abrir', 'Diz o que falta e leva ao módulo certo.')], 400, 16))}
</div></div></div>`;
if (/\{\{(?! (true|false) \}\})/.test(componentes)) throw new Error('campo sobrando em Componentes: ' + /.{60}\{\{(?! (true|false)).{40}/.exec(componentes));
export const montaComponentes = (h) => escreve('Componentes.dc.html', pagina({ titulo: 'Componentes e estilo', corpo: componentes, props: { $preview: { width: 1360, height: h } }, logica }));
montaComponentes(2400);
