import { z } from 'zod';
import { esquemaAulaConteudo, esquemaExercicio, esquemaModuloConteudo, esquemaSlug, esquemaTrilhaConteudo } from './conteudo.ts';

export const esquemaOrdem = z.object({
  ids: z
    .array(z.uuid('Identificador inválido.'))
    .min(1, 'Envie pelo menos um item.')
    .max(500)
    .refine((ids) => new Set(ids).size === ids.length, 'Há itens repetidos na ordem.'),
});

export const esquemaModuloNovo = esquemaModuloConteudo.extend({ publicado: z.boolean().default(false) });
export type DadosModuloNovo = z.input<typeof esquemaModuloNovo>;
export const esquemaModuloEdicao = z.object({ ...esquemaModuloConteudo.shape, publicado: z.boolean() }).partial();
export type DadosModuloEdicao = z.input<typeof esquemaModuloEdicao>;

export const esquemaTrilhaNova = esquemaTrilhaConteudo.extend({ publicada: z.boolean().default(true) });
export type DadosTrilhaNova = z.input<typeof esquemaTrilhaNova>;
export const esquemaTrilhaEdicao = z.object({ ...esquemaTrilhaConteudo.shape, publicada: z.boolean() }).partial();
export type DadosTrilhaEdicao = z.input<typeof esquemaTrilhaEdicao>;

/** O id preserva as respostas dos alunos quando o exercício é apenas editado. */
export const esquemaExercicioEditavel = z.intersection(z.object({ id: z.uuid().optional() }), esquemaExercicio);

export const esquemaAulaEditavel = esquemaAulaConteudo.extend({
  slug: esquemaSlug,
  publicada: z.boolean().default(false),
  exercicios: z.array(esquemaExercicioEditavel).max(20, 'Use no máximo 20 exercícios por aula.').default([]),
});
export type DadosAula = z.input<typeof esquemaAulaEditavel>;

export const esquemaPublicacao = z.object({ publicada: z.boolean() });
