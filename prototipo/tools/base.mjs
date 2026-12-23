// Dados do roadmap, cores, ícones e estilos usados por todas as pranchetas.
import fs from 'node:fs';
import path from 'node:path';

export const AQUI = path.dirname(new URL(import.meta.url).pathname);
const R = JSON.parse(fs.readFileSync(path.join(AQUI, 'roadmap.json'), 'utf8'));

// Cada enunciado do roadmap quebrado em itens, com as palavras do próprio enunciado.
const ENTREGA = {
  'git': ['Repositório para os projetos da trilha', 'Um branch por mini-projeto', 'Pull request aberto para revisão do mentor'],
  'sharepoint': ['Lista “Solicitações” com título, solicitante (pessoa), status (escolha), data e área (lookup)', 'Exibição “Minhas abertas”', 'Exibição “Todas por status”'],
  'sql-server': ['Top 10 clientes', 'Vendas por mês', 'Produto mais vendido por região', 'Crescimento mês a mês', 'Clientes sem compra no ano', 'Consultas salvas e comentadas'],
  'power-apps': ['Tela de lista com busca e filtro por status', 'Tela de detalhe', 'Formulário de nova solicitação que dispara o fluxo de aprovação'],
  'power-automate': ['Aprovação enviada ao gestor quando um item é criado na lista “Solicitações”', 'Status atualizado conforme a resposta', 'Aviso ao solicitante no Teams', 'Escopo de erro que notifica você'],
  'power-bi': ['Modelo estrela com tabela calendário', 'Medidas de vendas, margem e crescimento mês a mês', 'Uma página executiva', 'Uma página de detalhe com filtros'],
  'databricks': ['Uma tabela do catálogo com as colunas documentadas', '3 consultas no editor SQL', 'Uma das consultas em um relatório no Power BI'],
  'node': ['GET /solicitacoes: lista do SQL com filtro por status', 'POST /solicitacoes: insere com validação', 'Credenciais no .env, que fica no .gitignore'],
  'react': ['Tabela com filtro por status, vinda da API Node', 'Formulário de criação', 'Mensagens de carregando e erro'],
  'html-dash': ['3 números-chave', '2 gráficos alimentados pela API Node', 'Painel funcionando bem no celular'],
  'oceania': ['Explicação de três consultas SQL e duas medidas DAX dos seus mini-projetos', 'Comparação das respostas de dois modelos', 'Anotação de onde cada um errou ou acertou'],
  'ligo-bot': ['Diagrama de um fluxo real do bot: entrada, perguntas, integrações e saídas', 'Uma proposta de melhoria', 'Apresentação ao mentor'],
  'twilio': ['Mensagem enviada a partir da API Node, no sandbox de WhatsApp', 'Resposta recebida num webhook que grava no SQL', 'Credenciais no .env']
};
// Mini-projetos que partem da entrega de outro módulo, segundo os enunciados.
const DEP = {
  'power-apps': [{ id: 'sharepoint', txt: 'Lista “Solicitações”' }],
  'power-automate': [{ id: 'sharepoint', txt: 'Lista “Solicitações”' }],
  'react': [{ id: 'node', txt: 'API Node de solicitações' }],
  'html-dash': [{ id: 'node', txt: 'API Node' }],
  'oceania': [{ id: 'sql-server', txt: 'Três consultas SQL' }, { id: 'power-bi', txt: 'Duas medidas DAX' }],
  'twilio': [{ id: 'node', txt: 'API Node' }]
};
export const dados = {
  camadas: R.L.map((l) => ({ id: l.id, nome: l.name })),
  mods: R.S.map((s) => ({
    id: s.id, ab: s.ab, nome: s.name, sub: s.sub, camada: s.layer, porque: s.why, liga: s.link, aulas: s.topics,
    termos: s.kw, links: s.links, cert: s.cert, projeto: s.proj, entrega: ENTREGA[s.id], dep: DEP[s.id] || []
  })),
  etapas: R.T.map((t) => ({ w: t.w, t: t.t, d: t.d, s: t.s })),
  final: {
    projeto: R.T[8].d,
    entrega: ['Lista ou tabela', 'App', 'Fluxo', 'Relatório', 'Explicação das escolhas, na apresentação ao time'],
    dep: [
      { ids: ['sharepoint', 'sql-server'], txt: 'Lista ou tabela', onde: 'Mini-projeto de SharePoint ou de SQL Server' },
      { ids: ['power-apps'], txt: 'App', onde: 'Mini-projeto de Power Apps' },
      { ids: ['power-automate'], txt: 'Fluxo', onde: 'Mini-projeto de Power Automate' },
      { ids: ['power-bi'], txt: 'Relatório', onde: 'Mini-projeto de Power BI' }
    ]
  },
  quiz: {
    'git:3': {
      p: 'Qual destes arquivos deve ficar fora do repositório?',
      op: [
        { t: '.gitignore', r: 'O .gitignore vai para o repositório: é ele que lista o que fica de fora. Pense em onde ficam as senhas.' },
        { t: 'package.json', r: 'O package.json vai para o repositório: com ele, outra pessoa instala e roda o projeto. Pense em onde ficam as senhas.' },
        { t: '.env', ok: true, r: 'As credenciais ficam no .env, e o .env entra no .gitignore. Senhas ficam fora do código e fora do Git.' }
      ]
    }
  },
  retorno: {
    git: { item: 1, ajuste: 'O pull request traz arquivos de dois mini-projetos. Crie um branch para cada um e atualize o pull request.', aprovado: 'Cada mini-projeto tem o próprio branch e o pull request está claro. Pode seguir.' },
    outro: { item: 1, ajuste: '[Comentário do mentor sobre este item]', aprovado: '[Comentário do mentor sobre a entrega]' }
  }
};

// Paleta do roadmap; os tons que levam texto foram escurecidos até passar de 4,5:1.
export const claro = {
  'fundo': '#ffffff', 'suave': '#f1f6fb', 'cartao': '#ffffff', 'linha': '#d3dfea', 'linha-forte': '#6f8296',
  'tinta': '#0c1b2a', 'tinta2': '#4a5a6b', 'mar': '#0057b8', 'mar-tinta': '#ffffff', 'mar-tinta2': '#dce9f8',
  'acao': '#0057b8', 'acao-tinta': '#ffffff', 'acao-suave': '#e4effb', 'coral': '#ff5a36', 'coral-tinta': '#0c1b2a',
  'ok': '#12704a', 'ok-suave': '#e1f3e9', 'rev': '#855000', 'rev-suave': '#fcefd7', 'erro': '#b3261e', 'erro-suave': '#fce8e5',
  'c-fontes': '#0b7375', 'c-integ': '#a15406', 'c-apps': '#2057d6', 'c-viz': '#b91c63', 'c-ia': '#0e6f8c', 'c-base': '#55647a',
  'c-tinta': '#ffffff', 'palco': '#06182b'
};
export const escuro = {
  'fundo': '#08131f', 'suave': '#0d1d2e', 'cartao': '#0f2133', 'linha': '#28405a', 'linha-forte': '#7d93aa',
  'tinta': '#e8eef5', 'tinta2': '#a9b9ca', 'mar': '#0b3a6e', 'mar-tinta': '#ffffff', 'mar-tinta2': '#c9dbf0',
  'acao': '#7db7ff', 'acao-tinta': '#06182b', 'acao-suave': '#12304f', 'coral': '#ff7a5c', 'coral-tinta': '#0c1b2a',
  'ok': '#63d6a0', 'ok-suave': '#10332a', 'rev': '#f3b95f', 'rev-suave': '#33280f', 'erro': '#ff9d8f', 'erro-suave': '#3a1b1b',
  'c-fontes': '#4cc2c4', 'c-integ': '#f0a24a', 'c-apps': '#8fb2ff', 'c-viz': '#f58ebd', 'c-ia': '#55c5e3', 'c-base': '#a9b7c9',
  'c-tinta': '#08131f', 'palco': '#040d17'
};
export const v = (n) => { if (!claro[n]) throw new Error('cor sem nome: ' + n); return `var(--${n}, ${claro[n]})`; };

export const IC = {
  inicio: 'M4 11l8-7 8 7M6 10v10h12V10',
  trilhas: 'M6 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15',
  progresso: 'M5 20v-8M12 20V4M19 20v-6',
  perfil: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5a7.5 7.5 0 0 1 15 0',
  circulo: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z',
  okc: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM8.2 12.3l2.6 2.6 5-5.2',
  andando: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM10.4 8.8v6.4l5-3.2z',
  relogio: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM12 7.5V12l3 2',
  editar: 'M4.5 19.5l1-4L16 5l3 3L8.500 18.500z',
  cadeado: 'M8 11V8a4 4 0 0 1 8 0v3M6 11h12v9H6z',
  enviar: 'M20.500 3.500L3.500 10.500l7 3 3 7zM20.500 3.500l-10 10',
  check: 'M5 12.500l4.500 4.500L19 7.500',
  copiar: 'M9 9h10v11H9zM15 5.500V4H5v11h1.500',
  busca: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  externo: 'M9 6h9v9M18 6L7 17',
  seta: 'M5 12h14M13 6l6 6-6 6',
  chev: 'M9 6l6 6-6 6',
  alerta: 'M12 4l9 16H3zM12 10v4M12 17v.01',
  refazer: 'M4.500 12a7.500 7.500 0 1 0 2.400-5.500M4.500 4v4h4',
  livro: 'M12 6.500C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500v13',
  boia: 'M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM12 15.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM6 6l3.500 3.500M14.500 14.500L18 18M18 6l-3.500 3.500M9.500 14.500L6 18'
};
for (const k of Object.keys(IC)) IC[k] = IC[k].replace(/(\.\d*?[1-9])0+(?=\D|$)/g, '$1');

export const svg = (d, t = 20, extra = '') => `<svg aria-hidden="true" width="${t}" height="${t}" viewBox="0 0 24 24" style="flex: none; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round${extra}"><path d="${d}"></path></svg>`;
export const ic = (nome, t, extra) => { if (!IC[nome]) throw new Error('ícone sem nome: ' + nome); return svg(IC[nome], t, extra); };
export const tocar = (t = 20) => `<svg aria-hidden="true" width="${t}" height="${t}" viewBox="0 0 24 24" style="flex: none; fill: currentColor"><path d="M8 5v14l11-7z"></path></svg>`;
export const pausar = (t = 20) => `<svg aria-hidden="true" width="${t}" height="${t}" viewBox="0 0 24 24" style="flex: none; fill: currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"></path></svg>`;

export const F = 'Inter, system-ui, sans-serif';
export const D = 'Outfit, Inter, system-ui, sans-serif';

const botao = `min-height: 48px; padding: 10px 20px; border-radius: 12px; font: 600 16px/1.25 ${F}; display: inline-flex; align-items: center; justify-content: center; gap: 10px; cursor: pointer`;
export const S = {
  h1: `margin: 0; font: 700 {{ u.h1 }}/1.08 ${D}; letter-spacing: -0.01em; text-wrap: balance; outline: none`,
  h2: `margin: 0; font: 600 22px/1.2 ${D}`,
  h3: `margin: 0; font: 600 17px/1.3 ${F}`,
  prim: `${botao}; border: 0; background: ${v('acao')}; color: ${v('acao-tinta')}`,
  sec: `${botao}; border: 2px solid ${v('linha-forte')}; background: transparent; color: ${v('tinta')}`,
  coral: `${botao}; border: 0; background: ${v('coral')}; color: ${v('coral-tinta')}`,
  vazado: `${botao}; border: 2px solid rgba(255,255,255,.7); background: transparent; color: #ffffff`,
  inverso: `${botao}; border: 0; background: ${v('fundo')}; color: ${v('tinta')}`,
  texto: `min-height: 44px; padding: 4px 0; border: 0; background: transparent; color: ${v('acao')}; font: 600 15px/1.3 ${F}; display: inline-flex; align-items: center; gap: 8px; text-align: left; text-decoration: underline; text-underline-offset: 3px; cursor: pointer`,
  chip: `min-height: 44px; box-sizing: border-box; padding: 8px 14px; border: 1px solid ${v('linha-forte')}; border-radius: 10px; background: ${v('cartao')}; color: ${v('tinta')}; font: 500 14px/1.3 ${F}; display: inline-flex; align-items: center; gap: 8px; text-align: left; cursor: pointer`,
  caixa: `box-sizing: border-box; padding: 20px; border-radius: 16px; background: ${v('suave')}`,
  linha: `width: 100%; box-sizing: border-box; min-height: 68px; padding: 12px 8px; border: 0; border-top: 1px solid ${v('linha')}; background: transparent; color: ${v('tinta')}; font: 400 16px/1.4 ${F}; display: flex; align-items: center; gap: 14px; text-align: left; cursor: pointer`,
  campo: `width: 100%; box-sizing: border-box; min-height: 48px; padding: 10px 14px; border-radius: 12px; background: ${v('cartao')}; color: ${v('tinta')}; font: 400 16px/1.4 ${F}`,
  lista: 'margin: 0; padding: 0; list-style: none',
  menor: `font-size: 14px; line-height: 1.45; color: ${v('tinta2')}`,
  col: (g) => `display: flex; flex-direction: column; gap: ${g}px`,
  lin: (g) => `display: flex; align-items: center; gap: ${g}px`
};
export const btn = (estilo, acao, miolo, extra = '') => `<button type="button" class="b" onClick="{{ ${acao} }}"${extra} style="${estilo}">${miolo}</button>`;
export const barra = (pct, cor, trilho = v('linha'), h = 8) => `<span aria-hidden="true" style="display: block; height: ${h}px; border-radius: 99px; background: ${trilho}; overflow: hidden"><span class="barra" style="display: block; height: ${h}px; border-radius: 99px; width: ${pct}; background: ${cor}"></span></span>`;
export const selo = (icone, txt, cor) => `<span style="display: inline-flex; align-items: center; gap: 6px; font: 600 14px/1.3 ${F}; color: ${cor}">${svg(icone, 18)}<span>${txt}</span></span>`;
export const placa = (ab, cor, t = 40) => `<span aria-hidden="true" style="flex: none; width: ${t}px; height: ${t}px; border-radius: 50%; background: ${cor}; color: ${v('c-tinta')}; display: flex; align-items: center; justify-content: center; font: 700 ${Math.round(t * 0.35)}px/1 ${F}">${ab}</span>`;
export const se = (cond, miolo, dica = false) => `<sc-if value="{{ ${cond} }}" hint-placeholder-val="{{ ${dica} }}">${miolo}</sc-if>`;
export const cada = (lista, nome, miolo, n = 3) => `<sc-for list="{{ ${lista} }}" as="${nome}" hint-placeholder-count="${n}">${miolo}</sc-for>`;

// Altura de cada parada na rota (px) e o traçado que passa por elas.
export const Y = [80, 52, 76, 48, 80, 54, 76, 50, 70];
export const caminho = (() => {
  const X = (i) => 50 + i * 100;
  let s = `M${X(0)} ${Y[0]}`;
  for (let i = 1; i < Y.length; i++) s += ` C${X(i - 1) + 50} ${Y[i - 1]} ${X(i) - 50} ${Y[i]} ${X(i)} ${Y[i]}`;
  return s;
})();

const FONTE = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@600;700&display=swap">';
const CSS = `body{margin:0}
.b:hover{filter:brightness(.92)}
.c:hover{border-color:var(--acao,#0057b8)!important}
.r:hover{background:var(--suave,#f1f6fb)!important}
:focus-visible:not(h1){outline:2px solid #ffffff!important;box-shadow:0 0 0 5px #0c1b2a}
@media (prefers-reduced-motion:no-preference){.barra{transition:width .4s}.c{transition:border-color .15s}}
[data-tema=escuro]{${Object.entries(escuro).map(([k, x]) => `--${k}:${x}`).join(';')}}`;

export const pagina = ({ titulo, css = true, corpo, props, logica }) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>${titulo}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
${FONTE}
<style>
${css ? CSS : 'body{margin:0}'}
</style>
</helmet>
${corpo}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='${JSON.stringify(props).replace(/&/g, '&amp;').replace(/'/g, '&#39;')}'>
${logica}
</script>
</body>
</html>
`;
