/**
 * Leitura dos arquivos de conteúdo.
 *
 * conteudo/<modulo>/modulo.yaml     dados do módulo e da trilha
 * conteudo/<modulo>/NN-<aula>.md    uma aula: cabeçalho YAML + texto em Markdown
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import type { z } from 'zod';
import {
  esquemaArquivoModulo,
  esquemaAulaConteudo,
  type ArquivoModulo,
  type AulaConteudo,
} from '@plataforma/compartilhado';

export const PASTA_CONTEUDO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../conteudo');

export interface AulaLida extends AulaConteudo {
  slug: string;
  ordem: number;
  arquivo: string;
}

export interface ModuloLido extends ArquivoModulo {
  pasta: string;
  aulas: AulaLida[];
}

export interface Verificacao {
  /** Data ISO da última conferência em que o endereço respondeu corretamente. */
  verificadoEm: string;
}
export type MapaVerificacao = Record<string, Verificacao>;

export class ErroDeConteudo extends Error {
  problemas: string[];
  constructor(problemas: string[]) {
    super(problemas.join('\n'));
    this.name = 'ErroDeConteudo';
    this.problemas = problemas;
  }
}

const explicar = (arquivo: string, erro: z.ZodError) =>
  erro.issues.map((i) => `${arquivo}: ${i.path.length ? `${i.path.join('.')}: ` : ''}${i.message}`);

export function listarPastasDeModulos(): string[] {
  if (!fs.existsSync(PASTA_CONTEUDO)) return [];
  return fs
    .readdirSync(PASTA_CONTEUDO, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(PASTA_CONTEUDO, d.name, 'modulo.yaml')))
    .map((d) => d.name)
    .sort();
}

/** Separa o cabeçalho YAML do corpo em Markdown. */
export function separarCabecalho(texto: string): { cabecalho: string; corpo: string } | null {
  const partes = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(texto);
  return partes ? { cabecalho: partes[1]!, corpo: partes[2]!.trim() } : null;
}

function lerYaml(arquivo: string, texto: string, problemas: string[]): unknown {
  try {
    return parse(texto);
  } catch (erro) {
    problemas.push(`${arquivo}: YAML inválido: ${(erro as Error).message.split('\n')[0]}`);
    return undefined;
  }
}

/** Lê e valida um módulo inteiro. Lança ErroDeConteudo com todos os problemas encontrados. */
export function lerModulo(pasta: string): ModuloLido {
  const raiz = path.join(PASTA_CONTEUDO, pasta);
  const problemas: string[] = [];

  const brutoModulo = lerYaml(
    `${pasta}/modulo.yaml`,
    fs.readFileSync(path.join(raiz, 'modulo.yaml'), 'utf8'),
    problemas,
  );
  const modulo = esquemaArquivoModulo.safeParse(brutoModulo);
  if (!modulo.success && brutoModulo !== undefined) problemas.push(...explicar(`${pasta}/modulo.yaml`, modulo.error));
  if (modulo.success && modulo.data.slug !== pasta) {
    problemas.push(`${pasta}/modulo.yaml: o slug "${modulo.data.slug}" é diferente do nome da pasta.`);
  }

  const aulas: AulaLida[] = [];
  const arquivos = fs
    .readdirSync(raiz)
    .filter((n) => n.endsWith('.md'))
    .sort();

  arquivos.forEach((nome, indice) => {
    const rotulo = `${pasta}/${nome}`;
    const partesDoNome = /^(\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/.exec(nome);
    if (!partesDoNome) {
      problemas.push(`${rotulo}: use o formato NN-endereco-da-aula.md, sem acentos.`);
      return;
    }
    const ordem = Number(partesDoNome[1]);
    if (ordem !== indice + 1) problemas.push(`${rotulo}: a numeração deveria ser ${String(indice + 1).padStart(2, '0')}.`);

    const partes = separarCabecalho(fs.readFileSync(path.join(raiz, nome), 'utf8'));
    if (!partes) {
      problemas.push(`${rotulo}: falta o cabeçalho YAML entre linhas "---".`);
      return;
    }
    const bruto = lerYaml(rotulo, partes.cabecalho, problemas);
    if (bruto === undefined) return;
    const aula = esquemaAulaConteudo.safeParse({ ...(bruto as object), conteudo: partes.corpo });
    if (!aula.success) {
      problemas.push(...explicar(rotulo, aula.error));
      return;
    }
    aulas.push({ ...aula.data, slug: partesDoNome[2]!, ordem, arquivo: rotulo });
  });

  if (problemas.length > 0 || !modulo.success) throw new ErroDeConteudo(problemas);
  return { ...modulo.data, pasta, aulas };
}

export function lerVerificacao(pasta: string): MapaVerificacao {
  const arquivo = path.join(PASTA_CONTEUDO, pasta, 'verificacao.json');
  return fs.existsSync(arquivo) ? (JSON.parse(fs.readFileSync(arquivo, 'utf8')) as MapaVerificacao) : {};
}

export function gravarVerificacao(pasta: string, mapa: MapaVerificacao): void {
  const ordenado = Object.fromEntries(Object.entries(mapa).sort(([a], [b]) => a.localeCompare(b)));
  fs.writeFileSync(path.join(PASTA_CONTEUDO, pasta, 'verificacao.json'), `${JSON.stringify(ordenado, null, 2)}\n`);
}
