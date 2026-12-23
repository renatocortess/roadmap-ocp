/**
 * Mostra o texto de uma página de documentação, para conferir fatos antes de escrever a aula.
 *
 *   node scripts/conteudo/pagina.ts <url> [--limite 9000] [--inicio 0] [--busca "termo"]
 */
import { parseArgs } from 'node:util';
import { buscar } from './rede.ts';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    limite: { type: 'string', default: '9000' },
    inicio: { type: 'string', default: '0' },
    busca: { type: 'string' },
  },
});

const endereco = positionals[0];
if (!endereco) {
  console.error('Uso: node scripts/conteudo/pagina.ts <url> [--limite N] [--inicio N] [--busca termo]');
  process.exit(1);
}

const ENTIDADES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decodificar = (s: string) =>
  s
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n: string) => String.fromCodePoint(Number.parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (tudo, nome: string) => ENTIDADES[nome.toLowerCase()] ?? tudo);

function htmlParaTexto(html: string): string {
  const semRuido = html.replace(/<(script|style|noscript|svg|nav|footer|header|template)\b[\s\S]*?<\/\1>/gi, ' ');
  const principal =
    /<main\b[^>]*>([\s\S]*)<\/main>/i.exec(semRuido)?.[1] ??
    /<article\b[^>]*>([\s\S]*)<\/article>/i.exec(semRuido)?.[1] ??
    semRuido;
  return decodificar(
    principal
      .replace(/<h([1-6])\b[^>]*>/gi, (_, n: string) => `\n\n${'#'.repeat(Number(n))} `)
      .replace(/<li\b[^>]*>/gi, '\n- ')
      .replace(/<(p|div|section|tr|pre|table|ul|ol|br)\b[^>]*>/gi, '\n')
      .replace(/<[^>]+>/g, ''),
  )
    .replace(/[ \t]+/g, ' ')
    .replace(/ ?\n ?/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const url = new URL(endereco);
// O Microsoft Learn entrega a página em Markdown, com a data de atualização no cabeçalho.
if (url.hostname === 'learn.microsoft.com') url.searchParams.set('accept', 'text/markdown');

const resposta = await buscar(url.href);
if (!resposta.ok) {
  console.error(`A página respondeu ${resposta.status}: ${endereco}`);
  process.exit(1);
}
const corpo = await resposta.text();
const texto = (resposta.headers.get('content-type') ?? '').includes('html') ? htmlParaTexto(corpo) : corpo;

console.log(`# ${resposta.url}\n# ${texto.length} caracteres\n`);
if (values.busca) {
  const termo = values.busca.toLowerCase();
  const paragrafos = texto.split(/\n{2,}/);
  const achados = paragrafos.flatMap((p, i) => (p.toLowerCase().includes(termo) ? [i] : []));
  if (achados.length === 0) console.log(`Nenhum trecho com "${values.busca}".`);
  const mostrar = new Set(achados.slice(0, 12).flatMap((i) => [i - 1, i, i + 1]));
  console.log([...mostrar].filter((i) => paragrafos[i]).map((i) => paragrafos[i]).join('\n\n').slice(0, Number(values.limite)));
} else {
  const inicio = Number(values.inicio);
  console.log(texto.slice(inicio, inicio + Number(values.limite)));
}
