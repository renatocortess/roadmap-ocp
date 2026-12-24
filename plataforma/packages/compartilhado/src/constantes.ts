/** Nome exibido na interface. */
export const NOME_PLATAFORMA = 'Trilha Tech';

/** Nome complementar, exibido menor ao lado do nome principal. */
export const NOME_COMPLEMENTAR = 'Ocean CBO';

export const PERFIS = ['aluno', 'admin'] as const;
export type Perfil = (typeof PERFIS)[number];

export const ROTULO_PERFIL: Record<Perfil, string> = {
  aluno: 'Aluno',
  admin: 'Administrador',
};

/**
 * Situação da conta.
 * - pendente: fez o cadastro e aguarda a liberação do administrador
 * - ativo: pode entrar
 * - inativo: acesso suspenso, com o histórico preservado
 */
export const SITUACOES_USUARIO = ['pendente', 'ativo', 'inativo'] as const;
export type SituacaoUsuario = (typeof SITUACOES_USUARIO)[number];

export const ROTULO_SITUACAO_USUARIO: Record<SituacaoUsuario, string> = {
  pendente: 'Aguardando liberação',
  ativo: 'Ativo',
  inativo: 'Inativo',
};

export const NIVEIS = ['basico', 'intermediario', 'avancado'] as const;
export type Nivel = (typeof NIVEIS)[number];

export const ROTULO_NIVEL: Record<Nivel, string> = {
  basico: 'Básico',
  intermediario: 'Intermediário',
  avancado: 'Avançado',
};

export const TIPOS_AULA = ['aula', 'projeto'] as const;
export type TipoAula = (typeof TIPOS_AULA)[number];

export const ROTULO_TIPO_AULA: Record<TipoAula, string> = {
  aula: 'Aula',
  projeto: 'Estudo de caso',
};

/** Parte das perguntas da aula que precisa estar certa para concluí-la. */
export const PERCENTUAL_MINIMO_ACERTOS = 70;

/** 5 perguntas → 4 acertos; 8 → 6; sem perguntas → 0 */
export const acertosNecessarios = (perguntas: number) => Math.ceil((perguntas * PERCENTUAL_MINIMO_ACERTOS) / 100);

export const IDIOMAS = ['pt', 'en', 'es'] as const;
export type Idioma = (typeof IDIOMAS)[number];

export const ROTULO_IDIOMA: Record<Idioma, string> = {
  pt: 'Português',
  en: 'Inglês',
  es: 'Espanhol',
};

export const TIPOS_REFERENCIA = ['documentacao', 'curso', 'ferramenta', 'artigo'] as const;
export type TipoReferencia = (typeof TIPOS_REFERENCIA)[number];

export const ROTULO_TIPO_REFERENCIA: Record<TipoReferencia, string> = {
  documentacao: 'Documentação oficial',
  curso: 'Curso ou treinamento',
  ferramenta: 'Ferramenta',
  artigo: 'Artigo',
};

/** Áreas da stack. Cada módulo pertence a uma, e a cor na interface vem daqui. */
export const AREAS = [
  'base',
  'fontes',
  'integracao',
  'aplicacoes',
  'visualizacao',
  'ia',
  'projeto',
] as const;
export type Area = (typeof AREAS)[number];

export const ROTULO_AREA: Record<Area, string> = {
  base: 'Base',
  fontes: 'Fontes de dados',
  integracao: 'Integração e back-end',
  aplicacoes: 'Aplicações',
  visualizacao: 'Visualização',
  ia: 'IA e canais de conversa',
  projeto: 'Revisão integrada',
};

export const SITUACOES_AULA = ['pendente', 'em_andamento', 'concluida'] as const;
export type SituacaoAula = (typeof SITUACOES_AULA)[number];

export const ROTULO_SITUACAO_AULA: Record<SituacaoAula, string> = {
  pendente: 'Pendente',
  em_andamento: 'Em andamento',
  concluida: 'Concluída',
};

export const TAMANHO_MINIMO_SENHA = 10;
export const TAMANHO_MAXIMO_SENHA = 128;
