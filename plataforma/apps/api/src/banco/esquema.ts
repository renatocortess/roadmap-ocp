import { sql } from 'drizzle-orm';
import {
  boolean,
  check,
  date,
  foreignKey,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  unique,
  uuid,
} from 'drizzle-orm/pg-core';
import {
  AREAS,
  IDIOMAS,
  NIVEIS,
  PERFIS,
  SITUACOES_USUARIO,
  TIPOS_AULA,
  TIPOS_REFERENCIA,
  type OpcaoQuiz,
} from '@plataforma/compartilhado';

const momento = (nome: string) => timestamp(nome, { withTimezone: true, mode: 'date' });
const id = () => uuid('id').primaryKey().defaultRandom();
const datas = {
  criadoEm: momento('criado_em').notNull().defaultNow(),
  atualizadoEm: momento('atualizado_em')
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

export const perfilUsuario = pgEnum('perfil_usuario', PERFIS);
export const situacaoUsuario = pgEnum('situacao_usuario', SITUACOES_USUARIO);
export const areaModulo = pgEnum('area_modulo', AREAS);
export const nivelAula = pgEnum('nivel_aula', NIVEIS);
export const tipoAula = pgEnum('tipo_aula', TIPOS_AULA);
export const idiomaVideo = pgEnum('idioma_video', IDIOMAS);
export const tipoReferencia = pgEnum('tipo_referencia', TIPOS_REFERENCIA);
export const tipoExercicio = pgEnum('tipo_exercicio', ['quiz', 'pratico']);
export const situacaoProgresso = pgEnum('situacao_progresso', ['em_andamento', 'concluida']);

// ─── Contas ──────────────────────────────────────────────────────────────────

export const usuarios = pgTable(
  'usuarios',
  {
    id: id(),
    nome: text('nome').notNull(),
    /** Sempre em minúsculas, para que o mesmo e-mail não gere duas contas. */
    email: text('email').notNull().unique(),
    senhaHash: text('senha_hash').notNull(),
    perfil: perfilUsuario('perfil').notNull().default('aluno'),
    situacao: situacaoUsuario('situacao').notNull().default('pendente'),
    /** Verdadeiro enquanto a pessoa usa a senha definida por outra (seed ou administrador). */
    senhaProvisoria: boolean('senha_provisoria').notNull().default(false),
    ultimoAcessoEm: momento('ultimo_acesso_em'),
    ...datas,
  },
  (t) => [check('usuarios_email_minusculo', sql`${t.email} = lower(${t.email})`)],
);

export const sessoes = pgTable(
  'sessoes',
  {
    /** Resumo SHA-256 do token. O token em si só existe no cookie da pessoa. */
    tokenHash: text('token_hash').primaryKey(),
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    criadaEm: momento('criada_em').notNull().defaultNow(),
    expiraEm: momento('expira_em').notNull(),
  },
  (t) => [index('sessoes_usuario_idx').on(t.usuarioId), index('sessoes_expira_idx').on(t.expiraEm)],
);

/** Contadores de tentativas. A chave é um resumo, sem e-mail nem IP legíveis. */
export const limites = pgTable('limites', {
  chave: text('chave').primaryKey(),
  contagem: integer('contagem').notNull().default(0),
  reiniciaEm: momento('reinicia_em').notNull(),
});

export const configuracoes = pgTable('configuracoes', {
  chave: text('chave').primaryKey(),
  valor: jsonb('valor').notNull(),
  atualizadoEm: datas.atualizadoEm,
});

// ─── Conteúdo ────────────────────────────────────────────────────────────────

export const modulos = pgTable(
  'modulos',
  {
    id: id(),
    slug: text('slug').notNull().unique(),
    titulo: text('titulo').notNull(),
    sigla: text('sigla').notNull(),
    subtitulo: text('subtitulo').notNull(),
    descricao: text('descricao').notNull(),
    area: areaModulo('area').notNull(),
    periodo: text('periodo').notNull().default(''),
    certificacao: text('certificacao').notNull().default(''),
    conectaCom: text('conecta_com').array().notNull().default([]),
    termosPesquisa: text('termos_pesquisa').array().notNull().default([]),
    ordem: integer('ordem').notNull(),
    publicado: boolean('publicado').notNull().default(false),
    ...datas,
  },
  (t) => [index('modulos_ordem_idx').on(t.ordem)],
);

export const trilhas = pgTable(
  'trilhas',
  {
    id: id(),
    moduloId: uuid('modulo_id')
      .notNull()
      .references(() => modulos.id, { onDelete: 'cascade' }),
    titulo: text('titulo').notNull(),
    descricao: text('descricao').notNull(),
    ordem: integer('ordem').notNull(),
    publicada: boolean('publicada').notNull().default(true),
    ...datas,
  },
  (t) => [
    index('trilhas_modulo_idx').on(t.moduloId, t.ordem),
    // Alvo da chave composta em "aulas", que mantém aula, trilha e módulo coerentes.
    unique('trilhas_id_modulo_unico').on(t.id, t.moduloId),
  ],
);

export const aulas = pgTable(
  'aulas',
  {
    id: id(),
    trilhaId: uuid('trilha_id').notNull(),
    moduloId: uuid('modulo_id').notNull(),
    slug: text('slug').notNull(),
    titulo: text('titulo').notNull(),
    resumo: text('resumo').notNull(),
    nivel: nivelAula('nivel').notNull(),
    tipo: tipoAula('tipo').notNull().default('aula'),
    duracaoMin: integer('duracao_min').notNull(),
    objetivos: text('objetivos').array().notNull().default([]),
    conteudo: text('conteudo').notNull().default(''),
    ordem: integer('ordem').notNull(),
    publicada: boolean('publicada').notNull().default(false),
    ...datas,
  },
  (t) => [
    foreignKey({
      name: 'aulas_trilha_modulo_fk',
      columns: [t.trilhaId, t.moduloId],
      foreignColumns: [trilhas.id, trilhas.moduloId],
    }).onDelete('cascade'),
    unique('aulas_modulo_slug_unico').on(t.moduloId, t.slug),
    index('aulas_trilha_idx').on(t.trilhaId, t.ordem),
  ],
);

export const videos = pgTable(
  'videos',
  {
    id: id(),
    aulaId: uuid('aula_id')
      .notNull()
      .references(() => aulas.id, { onDelete: 'cascade' }),
    youtubeId: text('youtube_id').notNull(),
    titulo: text('titulo').notNull(),
    canal: text('canal').notNull(),
    idioma: idiomaVideo('idioma').notNull(),
    duracaoSeg: integer('duracao_seg'),
    descricao: text('descricao').notNull(),
    ordem: integer('ordem').notNull(),
    /** Última conferência em que o vídeo existia e permitia incorporação. */
    verificadoEm: date('verificado_em', { mode: 'string' }),
  },
  (t) => [index('videos_aula_idx').on(t.aulaId, t.ordem)],
);

export const referencias = pgTable(
  'referencias',
  {
    id: id(),
    aulaId: uuid('aula_id')
      .notNull()
      .references(() => aulas.id, { onDelete: 'cascade' }),
    titulo: text('titulo').notNull(),
    url: text('url').notNull(),
    descricao: text('descricao').notNull(),
    tipo: tipoReferencia('tipo').notNull(),
    ordem: integer('ordem').notNull(),
    verificadoEm: date('verificado_em', { mode: 'string' }),
  },
  (t) => [index('referencias_aula_idx').on(t.aulaId, t.ordem)],
);

export const exercicios = pgTable(
  'exercicios',
  {
    id: id(),
    aulaId: uuid('aula_id')
      .notNull()
      .references(() => aulas.id, { onDelete: 'cascade' }),
    tipo: tipoExercicio('tipo').notNull(),
    enunciado: text('enunciado').notNull(),
    /** Só para o tipo "quiz". */
    opcoes: jsonb('opcoes').$type<OpcaoQuiz[]>(),
    /** Só para o tipo "pratico". */
    solucao: text('solucao'),
    ordem: integer('ordem').notNull(),
  },
  (t) => [
    index('exercicios_aula_idx').on(t.aulaId, t.ordem),
    check(
      'exercicios_campos_do_tipo',
      sql`(${t.tipo} = 'quiz' and ${t.opcoes} is not null) or (${t.tipo} = 'pratico' and ${t.solucao} is not null)`,
    ),
  ],
);

// ─── Progresso ───────────────────────────────────────────────────────────────

/** Uma linha por aula aberta. Aula sem linha está pendente. */
export const progresso = pgTable(
  'progresso',
  {
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    aulaId: uuid('aula_id')
      .notNull()
      .references(() => aulas.id, { onDelete: 'cascade' }),
    situacao: situacaoProgresso('situacao').notNull().default('em_andamento'),
    iniciadaEm: momento('iniciada_em').notNull().defaultNow(),
    ultimoAcessoEm: momento('ultimo_acesso_em').notNull().defaultNow(),
    concluidaEm: momento('concluida_em'),
  },
  (t) => [
    primaryKey({ columns: [t.usuarioId, t.aulaId] }),
    index('progresso_aula_idx').on(t.aulaId),
    index('progresso_concluida_idx').on(t.usuarioId, t.concluidaEm),
    check(
      'progresso_conclusao_coerente',
      sql`(${t.situacao} = 'concluida') = (${t.concluidaEm} is not null)`,
    ),
  ],
);

/** Última resposta de cada pessoa em cada pergunta. */
export const respostas = pgTable(
  'respostas',
  {
    usuarioId: uuid('usuario_id')
      .notNull()
      .references(() => usuarios.id, { onDelete: 'cascade' }),
    exercicioId: uuid('exercicio_id')
      .notNull()
      .references(() => exercicios.id, { onDelete: 'cascade' }),
    opcao: integer('opcao').notNull(),
    correta: boolean('correta').notNull(),
    tentativas: integer('tentativas').notNull().default(1),
    respondidaEm: momento('respondida_em').notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.usuarioId, t.exercicioId] }), index('respostas_exercicio_idx').on(t.exercicioId)],
);
