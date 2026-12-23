/** Formato das respostas da API. Datas viajam como texto ISO 8601. */
import type { Area, Idioma, Nivel, Perfil, SituacaoAula, SituacaoUsuario, TipoAula, TipoReferencia } from './constantes.ts';
import type { OpcaoQuiz } from './conteudo.ts';

export interface RespostaErro {
  erro: {
    codigo: string;
    mensagem: string;
    /** Mensagem por campo, com o caminho separado por ponto: "videos.0.titulo". */
    campos?: Record<string, string>;
  };
}

export interface UsuarioSessao {
  id: string;
  nome: string;
  email: string;
  perfil: Perfil;
  senhaProvisoria: boolean;
}

export interface Andamento {
  totalAulas: number;
  aulasConcluidas: number;
  percentual: number;
  situacao: SituacaoAula;
}

export interface ResumoModulo extends Andamento {
  id: string;
  slug: string;
  titulo: string;
  sigla: string;
  subtitulo: string;
  descricao: string;
  area: Area;
  periodo: string;
  ordem: number;
  publicado: boolean;
  duracaoMin: number;
}

export interface LinkModulo {
  slug: string;
  titulo: string;
  sigla: string;
  area: Area;
}

export interface LinkAula {
  slug: string;
  titulo: string;
  modulo: LinkModulo;
}

export interface ItemAula {
  id: string;
  slug: string;
  titulo: string;
  resumo: string;
  nivel: Nivel;
  tipo: TipoAula;
  duracaoMin: number;
  ordem: number;
  publicada: boolean;
  situacao: SituacaoAula;
  quantidadeVideos: number;
  quantidadeExercicios: number;
}

export interface TrilhaDetalhada extends Andamento {
  id: string;
  titulo: string;
  descricao: string;
  ordem: number;
  publicada: boolean;
  duracaoMin: number;
  aulas: ItemAula[];
}

export interface ModuloDetalhado extends ResumoModulo {
  certificacao: string;
  termosPesquisa: string[];
  conectaCom: LinkModulo[];
  trilhas: TrilhaDetalhada[];
  /** Aula em que a pessoa deve continuar. Nulo quando não há aula ou tudo foi concluído. */
  proximaAula: { slug: string; titulo: string } | null;
}

export interface VideoAula {
  id: string;
  youtubeId: string;
  titulo: string;
  canal: string;
  idioma: Idioma;
  duracaoSeg: number | null;
  descricao: string;
  verificadoEm: string | null;
}

export interface ReferenciaAula {
  id: string;
  titulo: string;
  url: string;
  descricao: string;
  tipo: TipoReferencia;
  verificadoEm: string | null;
}

/** O gabarito não vai para o navegador: a resposta é conferida no servidor. */
export interface ExercicioAula {
  id: string;
  tipo: 'quiz' | 'pratico';
  enunciado: string;
  opcoes: string[] | null;
  solucao: string | null;
  resposta: RespostaExercicio | null;
}

export interface RespostaExercicio {
  opcao: number;
  correta: boolean;
  explicacao: string;
}

export interface AulaDetalhada {
  id: string;
  slug: string;
  titulo: string;
  resumo: string;
  nivel: Nivel;
  tipo: TipoAula;
  duracaoMin: number;
  objetivos: string[];
  conteudo: string;
  publicada: boolean;
  atualizadaEm: string;
  situacao: SituacaoAula;
  concluidaEm: string | null;
  videos: VideoAula[];
  referencias: ReferenciaAula[];
  exercicios: ExercicioAula[];
  modulo: LinkModulo;
  andamentoModulo: Andamento;
  trilha: { id: string; titulo: string; aulas: ItemAula[] };
  anterior: LinkAula | null;
  proxima: LinkAula | null;
}

export interface ResultadoConclusao {
  situacao: SituacaoAula;
  concluidaEm: string | null;
  andamentoModulo: Andamento;
  andamentoGeral: Andamento;
}

export interface Conquista {
  aula: LinkAula;
  tipo: TipoAula;
  concluidaEm: string;
}

export interface DiaDeAtividade {
  /** AAAA-MM-DD no fuso de São Paulo. */
  dia: string;
  aulasConcluidas: number;
}

export interface Painel {
  geral: Andamento & { modulosConcluidos: number; totalModulos: number; minutosConcluidos: number; minutosTotais: number };
  continuar: {
    motivo: 'em_andamento' | 'proxima' | 'primeira';
    aula: LinkAula;
    resumo: string;
    nivel: Nivel;
    tipo: TipoAula;
    duracaoMin: number;
    andamentoModulo: Andamento;
  } | null;
  modulos: ResumoModulo[];
  recentes: Conquista[];
  atividade: DiaDeAtividade[];
}

export interface ProgressoDetalhado {
  geral: Painel['geral'];
  modulos: (ResumoModulo & { aulas: Pick<ItemAula, 'id' | 'slug' | 'titulo' | 'nivel' | 'tipo' | 'situacao'>[] })[];
  historico: Conquista[];
  atividade: DiaDeAtividade[];
}

export interface ResultadoBusca {
  aulas: (LinkAula & { resumo: string; nivel: Nivel; tipo: TipoAula })[];
  modulos: LinkModulo[];
}

// ─── Administração ───────────────────────────────────────────────────────────

export interface UsuarioAdmin {
  id: string;
  nome: string;
  email: string;
  perfil: Perfil;
  situacao: SituacaoUsuario;
  senhaProvisoria: boolean;
  criadoEm: string;
  ultimoAcessoEm: string | null;
  aulasConcluidas: number;
  percentual: number;
}

export interface UsuarioComSenha {
  usuario: UsuarioAdmin;
  /** Exibida uma única vez, quando gerada pelo sistema. */
  senhaProvisoria: string | null;
}

export interface ModuloAdmin {
  id: string;
  slug: string;
  titulo: string;
  sigla: string;
  subtitulo: string;
  area: Area;
  periodo: string;
  ordem: number;
  publicado: boolean;
  totalTrilhas: number;
  totalAulas: number;
  aulasPublicadas: number;
  atualizadoEm: string;
}

export interface ItemAulaAdmin {
  id: string;
  slug: string;
  titulo: string;
  nivel: Nivel;
  tipo: TipoAula;
  duracaoMin: number;
  ordem: number;
  publicada: boolean;
  quantidadeVideos: number;
  quantidadeReferencias: number;
  quantidadeExercicios: number;
  atualizadoEm: string;
}

export interface TrilhaAdmin {
  id: string;
  titulo: string;
  descricao: string;
  ordem: number;
  publicada: boolean;
  aulas: ItemAulaAdmin[];
}

export interface ModuloAdminDetalhado extends ModuloAdmin {
  descricao: string;
  certificacao: string;
  conectaCom: string[];
  termosPesquisa: string[];
  trilhas: TrilhaAdmin[];
}

export type ExercicioAdmin =
  | { id: string; tipo: 'quiz'; enunciado: string; opcoes: OpcaoQuiz[] }
  | { id: string; tipo: 'pratico'; enunciado: string; solucao: string };

export interface AulaAdmin {
  id: string;
  slug: string;
  titulo: string;
  resumo: string;
  nivel: Nivel;
  tipo: TipoAula;
  duracaoMin: number;
  objetivos: string[];
  conteudo: string;
  publicada: boolean;
  atualizadoEm: string;
  videos: VideoAula[];
  referencias: ReferenciaAula[];
  exercicios: ExercicioAdmin[];
  trilha: { id: string; titulo: string };
  modulo: { id: string; slug: string; titulo: string; publicado: boolean };
}

export interface ConsultaVideo {
  youtubeId: string;
  titulo: string;
  canal: string;
  miniatura: string;
}

export interface ResumoAdmin {
  alunosAtivos: number;
  cadastrosPendentes: number;
  modulosPublicados: number;
  totalModulos: number;
  aulasPublicadas: number;
  totalAulas: number;
  percentualMedio: number;
  atividade: DiaDeAtividade[];
  recentes: (Conquista & { aluno: { id: string; nome: string } })[];
}

export interface ProgressoDosAlunos {
  modulos: (LinkModulo & { id: string; totalAulas: number })[];
  alunos: {
    id: string;
    nome: string;
    email: string;
    situacao: SituacaoUsuario;
    ultimoAcessoEm: string | null;
    geral: Andamento;
    /** Aulas concluídas por módulo, pelo id do módulo. */
    porModulo: Record<string, number>;
  }[];
}

export interface ProgressoDoAluno extends ProgressoDetalhado {
  aluno: UsuarioAdmin;
  quiz: { respondidas: number; corretas: number };
}
