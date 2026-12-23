import { z } from 'zod';
import { AREAS, IDIOMAS, NIVEIS, TIPOS_AULA, TIPOS_REFERENCIA } from './constantes.ts';

/** Texto obrigatório, sem espaços sobrando nas pontas. */
const texto = (minimo: number, maximo: number, campo: string) => {
  const falta = `Preencha ${campo.charAt(0).toLowerCase()}${campo.slice(1)}.`;
  return z
    .string({ error: falta })
    .trim()
    .min(minimo, minimo <= 1 ? falta : `${campo} precisa ter pelo menos ${minimo} caracteres.`)
    .max(maximo, `${campo} pode ter no máximo ${maximo} caracteres.`);
};

export const esquemaSlug = z
  .string({ error: 'O endereço é obrigatório.' })
  .trim()
  .min(2, 'O endereço precisa ter pelo menos 2 caracteres.')
  .max(80, 'O endereço pode ter no máximo 80 caracteres.')
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use só letras minúsculas sem acento, números e hífen.');

/** Só http e https: impede links do tipo javascript: em conteúdo editável. */
export const esquemaUrl = z
  .url({ protocol: /^https?$/, error: 'Informe um link completo, começando com https://.' })
  .max(600, 'O link pode ter no máximo 600 caracteres.');

export const esquemaVideo = z.object({
  youtubeId: z.string().regex(/^[\w-]{11}$/, 'Identificador de vídeo do YouTube inválido.'),
  titulo: texto(3, 200, 'O título do vídeo'),
  canal: texto(1, 120, 'O canal'),
  idioma: z.enum(IDIOMAS, { error: 'Escolha o idioma do vídeo.' }),
  duracaoSeg: z.number().int().positive().max(86_400).nullable().default(null),
  descricao: texto(20, 500, 'A descrição do vídeo'),
});
export type Video = z.infer<typeof esquemaVideo>;

export const esquemaReferencia = z.object({
  titulo: texto(3, 200, 'O título do material'),
  url: esquemaUrl,
  descricao: texto(5, 400, 'A descrição do material'),
  tipo: z.enum(TIPOS_REFERENCIA, { error: 'Escolha o tipo do material.' }),
});
export type Referencia = z.infer<typeof esquemaReferencia>;

export const esquemaOpcaoQuiz = z.object({
  texto: texto(1, 400, 'O texto da opção'),
  correta: z.boolean().default(false),
  explicacao: texto(5, 600, 'A explicação da opção'),
});
export type OpcaoQuiz = z.infer<typeof esquemaOpcaoQuiz>;

export const esquemaQuiz = z.object({
  tipo: z.literal('quiz'),
  enunciado: texto(5, 2000, 'A pergunta'),
  opcoes: z
    .array(esquemaOpcaoQuiz)
    .min(2, 'A pergunta precisa de pelo menos 2 opções.')
    .max(6, 'A pergunta pode ter no máximo 6 opções.')
    .refine((opcoes) => opcoes.filter((o) => o.correta).length === 1, 'Marque exatamente uma opção como correta.'),
});

export const esquemaPratico = z.object({
  tipo: z.literal('pratico'),
  enunciado: texto(20, 6000, 'O enunciado'),
  solucao: texto(10, 12_000, 'A solução'),
});

export const esquemaExercicio = z.discriminatedUnion('tipo', [esquemaQuiz, esquemaPratico]);
export type Exercicio = z.infer<typeof esquemaExercicio>;

/** Campos editáveis de uma aula, usados pelos arquivos de conteúdo e pelo painel administrativo. */
export const esquemaAulaConteudo = z.object({
  titulo: texto(3, 160, 'O título'),
  resumo: texto(10, 300, 'O resumo'),
  nivel: z.enum(NIVEIS, { error: 'Escolha o nível.' }),
  tipo: z.enum(TIPOS_AULA, { error: 'Escolha o tipo.' }).default('aula'),
  duracaoMin: z
    .number({ error: 'Informe a duração em minutos.' })
    .int('Use minutos inteiros.')
    .min(1, 'A duração mínima é de 1 minuto.')
    .max(2400, 'A duração pode ter no máximo 2400 minutos.'),
  objetivos: z.array(texto(5, 250, 'O objetivo')).max(10, 'Use no máximo 10 objetivos.').default([]),
  conteudo: z
    .string()
    .trim()
    .max(80_000, 'O conteúdo pode ter no máximo 80 mil caracteres.')
    .default(''),
  videos: z.array(esquemaVideo).max(12, 'Use no máximo 12 vídeos por aula.').default([]),
  referencias: z.array(esquemaReferencia).max(20, 'Use no máximo 20 materiais por aula.').default([]),
  exercicios: z.array(esquemaExercicio).max(20, 'Use no máximo 20 exercícios por aula.').default([]),
});
export type AulaConteudo = z.infer<typeof esquemaAulaConteudo>;

export const esquemaModuloConteudo = z.object({
  slug: esquemaSlug,
  titulo: texto(2, 120, 'O título'),
  sigla: texto(1, 4, 'A sigla'),
  subtitulo: texto(3, 120, 'O subtítulo'),
  descricao: texto(20, 1200, 'A descrição'),
  area: z.enum(AREAS, { error: 'Escolha a área.' }),
  periodo: z.string().trim().max(60, 'O período pode ter no máximo 60 caracteres.').default(''),
  certificacao: z.string().trim().max(600, 'O texto pode ter no máximo 600 caracteres.').default(''),
  conectaCom: z.array(esquemaSlug).max(20).default([]),
  termosPesquisa: z.array(texto(2, 120, 'O termo')).max(20, 'Use no máximo 20 termos.').default([]),
});
export type ModuloConteudo = z.infer<typeof esquemaModuloConteudo>;

export const esquemaTrilhaConteudo = z.object({
  titulo: texto(3, 160, 'O título'),
  descricao: texto(10, 1000, 'A descrição'),
});
export type TrilhaConteudo = z.infer<typeof esquemaTrilhaConteudo>;

/** Arquivo conteudo/<modulo>/modulo.yaml */
export const esquemaArquivoModulo = esquemaModuloConteudo.extend({
  ordem: z.number().int().positive(),
  trilha: esquemaTrilhaConteudo,
});
export type ArquivoModulo = z.infer<typeof esquemaArquivoModulo>;

/** Gera um endereço a partir de um título: "Índices e plano" → "indices-e-plano" */
export function gerarSlug(titulo: string): string {
  return titulo
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/, '');
}
