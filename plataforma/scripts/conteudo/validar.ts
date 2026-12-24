/**
 * Confere os arquivos de conteúdo.
 *
 *   node scripts/conteudo/validar.ts [modulo...]            estrutura e qualidade
 *   node scripts/conteudo/validar.ts [modulo...] --online   também vídeos e links
 *   ... --online --forcar                                   confere de novo o que já foi conferido
 *
 * Endereços conferidos ficam em conteudo/<modulo>/verificacao.json com a data, que a
 * plataforma mostra ao aluno. Sem --forcar, só o que é novo ou tem mais de 30 dias é consultado.
 */
import { parseArgs } from 'node:util';
import { linkYoutube, NIVEIS } from '@plataforma/compartilhado';
import {
  ErroDeConteudo,
  gravarVerificacao,
  lerModulo,
  lerVerificacao,
  listarPastasDeModulos,
  type AulaLida,
  type ModuloLido,
} from './arquivos.ts';
import { conferirLink, conferirVideo, emParalelo } from './rede.ts';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    online: { type: 'boolean', default: false },
    forcar: { type: 'boolean', default: false },
  },
});

const VALIDADE_MS = 30 * 24 * 60 * 60 * 1000;
const LINGUAGENS = new Set(
  'sql js jsx ts tsx json bash html css yaml python dax powerfx m http text diff powershell xml'.split(' '),
);
const TEXTO_PROVISORIO = /(?<!\p{L})(TODO|FIXME|XXX|[Ll]orem ipsum|[Ee]m breve|[Ii]nserir aqui)(?!\p{L})|\[([Ii]nserir|[Nn]ome|[Ll]ink|url|URL)[^\]]*\](?!\()/u;
/** Sinais de que a aula virou manual de instalação. Só avisa: o termo pode aparecer em uma explicação. */
const MONTAGEM_DE_AMBIENTE =
  /(?<!\p{L})(instale|npm (?:install|i|create|init)|npx |brew install|winget|pip install|crie (?:uma|a sua|sua) conta|baixe o instalador|peça ao mentor|envie ao mentor)(?!\p{L})/iu;
const EMOJI = /\p{Extended_Pictographic}/u;

interface Relatorio {
  erros: string[];
  avisos: string[];
}

const semCodigo = (md: string) => md.replace(/```[\s\S]*?```/g, ' ').replace(/`[^`]*`/g, ' ');
const contarPalavras = (md: string) => semCodigo(md).split(/\s+/).filter((p) => /[\p{L}\d]/u.test(p)).length;

function linksDoTexto(md: string): string[] {
  const texto = semCodigo(md);
  return [
    ...[...texto.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1]!),
    ...[...texto.matchAll(/<(https?:\/\/[^>\s]+)>/g)].map((m) => m[1]!),
  ];
}

function conferirAula(aula: AulaLida, { erros, avisos }: Relatorio): void {
  const erro = (m: string) => erros.push(`${aula.arquivo}: ${m}`);
  const aviso = (m: string) => avisos.push(`${aula.arquivo}: ${m}`);
  const corpo = aula.conteudo;
  const tudo = [corpo, aula.resumo, ...aula.objetivos, JSON.stringify(aula.exercicios)].join('\n');

  const palavras = contarPalavras(corpo);
  const minimo = aula.tipo === 'projeto' ? 600 : 450;
  if (palavras < minimo) erro(`o texto tem ${palavras} palavras; o mínimo é ${minimo}.`);
  if (palavras > 1900) aviso(`o texto tem ${palavras} palavras; considere dividir ou enxugar.`);

  const semBlocos = corpo.replace(/```[\s\S]*?```/g, '');
  if (/^# /m.test(semBlocos)) erro('não use título de nível 1 (#) no corpo; comece em ##.');
  const secoes = semBlocos.match(/^## .+$/gm) ?? [];
  if (secoes.length < 3) erro(`o corpo tem ${secoes.length} seções (##); o mínimo é 3.`);
  if ((corpo.match(/^```/gm) ?? []).length % 2 !== 0) erro('há um bloco de código sem fechamento.');

  let dentro = false;
  for (const linha of corpo.split('\n')) {
    if (!linha.startsWith('```')) continue;
    if (!dentro) {
      const linguagem = linha.slice(3).trim();
      if (!linguagem) erro('há um bloco de código sem linguagem. Use "text" se não houver uma.');
      else if (!LINGUAGENS.has(linguagem)) erro(`linguagem de código desconhecida: "${linguagem}".`);
    }
    dentro = !dentro;
  }

  if (/<\/?[a-z][^>]*>/i.test(semCodigo(corpo).replace(/<https?:[^>]+>/g, ''))) {
    erro('há HTML solto no Markdown, que não é exibido. Use Markdown ou coloque entre crases.');
  }
  const provisorio = TEXTO_PROVISORIO.exec(semCodigo(tudo));
  if (provisorio) erro(`texto provisório: "${provisorio[0]}".`);
  if (EMOJI.test(tudo.replace(/[©®™↔↕↖↗↘↙▶◀✔✓✗✖]/gu, ''))) erro('não use emojis.');

  const montagem = MONTAGEM_DE_AMBIENTE.exec([corpo, JSON.stringify(aula.exercicios)].join('\n'));
  if (montagem) aviso(`"${montagem[0].trim()}" parece montagem de ambiente; a aula é para estudar, sem instalar nada.`);

  const perguntas = aula.exercicios.filter((e) => e.tipo === 'quiz');
  const minimoPerguntas = aula.tipo === 'projeto' ? 8 : 5;
  if (perguntas.length < minimoPerguntas) erro(`a aula tem ${perguntas.length} perguntas; o mínimo é ${minimoPerguntas}.`);
  if (perguntas.some((p) => p.opcoes.length < 3)) erro('há pergunta com menos de 3 opções.');
  if (perguntas.length < aula.exercicios.length) erro('há exercício prático; a validação é feita só com perguntas.');
  if (aula.tipo === 'projeto' && !aula.titulo.startsWith('Estudo de caso: ')) erro('o título deve começar com "Estudo de caso: ".');

  if (aula.tipo === 'aula') {
    if (aula.objetivos.length < 2) erro('defina pelo menos 2 objetivos.');
    if (aula.videos.length === 0) erro('falta pelo menos 1 vídeo.');
    else if (!aula.videos.some((v) => v.idioma === 'pt')) aviso('nenhum vídeo em português.');
    if (aula.referencias.length < 2) erro('faltam referências; use pelo menos 2.');
  }
  if (!aula.referencias.some((r) => r.tipo === 'documentacao')) erro('falta uma referência de documentação.');

  const ids = aula.videos.map((v) => v.youtubeId);
  if (new Set(ids).size !== ids.length) erro('há vídeo repetido na mesma aula.');
  const urls = aula.referencias.map((r) => r.url);
  if (new Set(urls).size !== urls.length) erro('há referência repetida na mesma aula.');
}

function conferirConjunto(modulo: ModuloLido, { erros, avisos }: Relatorio): void {
  const { pasta, aulas } = modulo;
  if (aulas.length === 0) {
    erros.push(`${pasta}: nenhuma aula encontrada.`);
    return;
  }
  let maior = 0;
  for (const aula of aulas) {
    const nivel = NIVEIS.indexOf(aula.nivel);
    if (nivel < maior) erros.push(`${aula.arquivo}: o nível "${aula.nivel}" vem depois de um nível mais avançado.`);
    maior = Math.max(maior, nivel);
  }
  if (modulo.area !== 'projeto' && aulas.at(-1)!.tipo !== 'projeto') {
    erros.push(`${pasta}: a trilha deve terminar com uma aula do tipo "projeto".`);
  }

  const usos = new Map<string, string[]>();
  for (const aula of aulas) for (const v of aula.videos) usos.set(v.youtubeId, [...(usos.get(v.youtubeId) ?? []), aula.slug]);
  for (const [id, onde] of usos) if (onde.length > 1) avisos.push(`${pasta}: o vídeo ${id} aparece em ${onde.join(', ')}.`);

  // Posição e tamanho da resposta certa não podem entregar o gabarito.
  const perguntas = aulas.flatMap((a) => a.exercicios.flatMap((e) => (e.tipo === 'quiz' ? [e] : [])));
  if (perguntas.length >= 6) {
    const posicoes = new Map<number, number>();
    let maisLongas = 0;
    for (const p of perguntas) {
      const certa = p.opcoes.findIndex((o) => o.correta);
      posicoes.set(certa, (posicoes.get(certa) ?? 0) + 1);
      const tamanho = p.opcoes[certa]!.texto.length;
      if (p.opcoes.every((o, i) => i === certa || o.texto.length < tamanho)) maisLongas++;
    }
    const maisComum = Math.max(...posicoes.values()) / perguntas.length;
    if (maisComum > 0.55) avisos.push(`${pasta}: ${Math.round(maisComum * 100)}% das respostas certas estão na mesma posição; embaralhe.`);
    if (maisLongas / perguntas.length > 0.6) {
      avisos.push(`${pasta}: em ${Math.round((maisLongas / perguntas.length) * 100)}% das perguntas a resposta certa é a opção mais longa; equilibre.`);
    }
  }
}

const normalizar = (s: string) => s.normalize('NFKC').replace(/\s+/g, ' ').trim().toLowerCase();

async function conferirOnline(modulo: ModuloLido, { erros, avisos }: Relatorio): Promise<number> {
  const mapa = lerVerificacao(modulo.pasta);
  const hoje = new Date().toISOString().slice(0, 10);
  const recente = (url: string) => {
    const data = mapa[url]?.verificadoEm;
    return !values.forcar && data !== undefined && Date.now() - Date.parse(data) < VALIDADE_MS;
  };

  const videos = new Map(modulo.aulas.flatMap((a) => a.videos.map((v) => [v.youtubeId, { ...v, arquivo: a.arquivo }])));
  const links = new Map<string, string>();
  for (const aula of modulo.aulas) {
    const praticos = aula.exercicios.map((e) => (e.tipo === 'pratico' ? `${e.enunciado}\n${e.solucao}` : e.enunciado));
    const textos = [aula.conteudo, ...praticos].join('\n');
    for (const url of [...aula.referencias.map((r) => r.url), ...linksDoTexto(textos)]) {
      if (!links.has(url)) links.set(url, aula.arquivo);
    }
  }

  const usados = new Set([...[...videos.keys()].map(linkYoutube), ...links.keys()]);
  for (const url of Object.keys(mapa)) if (!usados.has(url)) delete mapa[url];

  await Promise.all([
    emParalelo([...videos.values()].filter((v) => !recente(linkYoutube(v.youtubeId))), 6, async (v) => {
      const r = await conferirVideo(v.youtubeId);
      if (!r.ok) {
        erros.push(`${v.arquivo}: vídeo ${v.youtubeId} ("${v.titulo}"): ${r.motivo}.`);
        delete mapa[linkYoutube(v.youtubeId)];
        return;
      }
      if (normalizar(r.titulo) !== normalizar(v.titulo)) {
        erros.push(`${v.arquivo}: o vídeo ${v.youtubeId} se chama "${r.titulo}", e não "${v.titulo}".`);
        return;
      }
      if (normalizar(r.canal) !== normalizar(v.canal)) {
        erros.push(`${v.arquivo}: o canal do vídeo ${v.youtubeId} é "${r.canal}", e não "${v.canal}".`);
        return;
      }
      mapa[linkYoutube(v.youtubeId)] = { verificadoEm: hoje };
    }),
    emParalelo([...links].filter(([url]) => !recente(url)), 8, async ([url, arquivo]) => {
      const r = await conferirLink(url);
      if (!r.ok) {
        erros.push(`${arquivo}: ${url} ${r.motivo}.`);
        delete mapa[url];
        return;
      }
      if (r.aviso) avisos.push(`${arquivo}: ${url} ${r.aviso}; prefira o endereço final.`);
      mapa[url] = { verificadoEm: hoje };
    }),
  ]);

  gravarVerificacao(modulo.pasta, mapa);
  return videos.size + links.size;
}

const pastas = positionals.length > 0 ? positionals : listarPastasDeModulos();
let totalErros = 0;
let totalAulas = 0;
const modulos: ModuloLido[] = [];

for (const pasta of pastas) {
  const relatorio: Relatorio = { erros: [], avisos: [] };
  let conferidos = 0;
  let resumo = '';
  try {
    const modulo = lerModulo(pasta);
    modulos.push(modulo);
    totalAulas += modulo.aulas.length;
    for (const aula of modulo.aulas) conferirAula(aula, relatorio);
    conferirConjunto(modulo, relatorio);
    if (values.online) conferidos = await conferirOnline(modulo, relatorio);
    const videos = modulo.aulas.reduce((n, a) => n + a.videos.length, 0);
    const palavras = modulo.aulas.reduce((n, a) => n + contarPalavras(a.conteudo), 0);
    resumo = `${modulo.aulas.length} aulas, ${videos} vídeos, ${palavras.toLocaleString('pt-BR')} palavras`;
  } catch (erro) {
    if (!(erro instanceof ErroDeConteudo)) throw erro;
    relatorio.erros.push(...erro.problemas);
  }
  const { erros, avisos } = relatorio;
  totalErros += erros.length;
  console.log(`${erros.length ? '✗' : '✓'} ${pasta}: ${resumo || 'não foi possível ler'}${values.online ? `, ${conferidos} endereços` : ''}`);
  for (const e of erros) console.log(`    erro   ${e}`);
  for (const a of avisos) console.log(`    aviso  ${a}`);
}

if (positionals.length === 0) {
  const slugs = new Set(modulos.map((m) => m.slug));
  for (const m of modulos) {
    for (const alvo of m.conectaCom) {
      if (!slugs.has(alvo)) {
        totalErros++;
        console.log(`    erro   ${m.pasta}/modulo.yaml: conectaCom cita "${alvo}", que não existe.`);
      }
    }
  }
}

console.log(`\n${pastas.length} módulos, ${totalAulas} aulas, ${totalErros} erros.`);
process.exit(totalErros > 0 ? 1 : 0);
