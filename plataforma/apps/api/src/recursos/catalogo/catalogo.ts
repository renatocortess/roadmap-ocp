/** Leitura do conteúdo publicado, já combinado com o progresso de uma pessoa. */
import { asc, eq, sql } from 'drizzle-orm';
import type {
  Andamento,
  DiaDeAtividade,
  ItemAula,
  LinkAula,
  LinkModulo,
  ResumoModulo,
  SituacaoAula,
} from '@plataforma/compartilhado';
import type { Executor } from '../../banco/conexao.ts';
import { aulas, exercicios, modulos, progresso, trilhas, videos } from '../../banco/esquema.ts';

export interface AulaNoCatalogo extends ItemAula {
  concluidaEm: Date | null;
  ultimoAcessoEm: Date | null;
}

export interface TrilhaNoCatalogo {
  id: string;
  titulo: string;
  descricao: string;
  ordem: number;
  publicada: boolean;
  aulas: AulaNoCatalogo[];
}

export type ModuloNoCatalogo = typeof modulos.$inferSelect & { trilhas: TrilhaNoCatalogo[] };

/**
 * Módulos em ordem, com trilhas, aulas e a situação de cada aula para a pessoa.
 * Rascunhos só entram quando pedidos, para o administrador conferir antes de publicar.
 */
export async function carregarCatalogo(
  banco: Executor,
  usuarioId: string,
  { rascunhos = false } = {},
): Promise<ModuloNoCatalogo[]> {
  const [linhasModulos, linhasTrilhas, linhasAulas] = await Promise.all([
    banco
      .select()
      .from(modulos)
      .where(rascunhos ? undefined : eq(modulos.publicado, true))
      .orderBy(asc(modulos.ordem), asc(modulos.titulo)),
    banco
      .select()
      .from(trilhas)
      .where(rascunhos ? undefined : eq(trilhas.publicada, true))
      .orderBy(asc(trilhas.ordem), asc(trilhas.criadoEm)),
    banco
      .select({
        id: aulas.id,
        trilhaId: aulas.trilhaId,
        slug: aulas.slug,
        titulo: aulas.titulo,
        resumo: aulas.resumo,
        nivel: aulas.nivel,
        tipo: aulas.tipo,
        duracaoMin: aulas.duracaoMin,
        ordem: aulas.ordem,
        publicada: aulas.publicada,
        quantidadeVideos: sql<number>`(select count(*)::int from ${videos} where ${videos.aulaId} = ${aulas.id})`,
        quantidadeExercicios: sql<number>`(select count(*)::int from ${exercicios} where ${exercicios.aulaId} = ${aulas.id})`,
        situacao: progresso.situacao,
        concluidaEm: progresso.concluidaEm,
        ultimoAcessoEm: progresso.ultimoAcessoEm,
      })
      .from(aulas)
      .leftJoin(progresso, sql`${progresso.aulaId} = ${aulas.id} and ${progresso.usuarioId} = ${usuarioId}`)
      .where(rascunhos ? undefined : eq(aulas.publicada, true))
      .orderBy(asc(aulas.ordem), asc(aulas.criadoEm)),
  ]);

  const aulasPorTrilha = Map.groupBy(linhasAulas, (a) => a.trilhaId);
  const trilhasPorModulo = Map.groupBy(linhasTrilhas, (t) => t.moduloId);

  return linhasModulos.map((modulo) => ({
    ...modulo,
    trilhas: (trilhasPorModulo.get(modulo.id) ?? []).map((trilha) => ({
      id: trilha.id,
      titulo: trilha.titulo,
      descricao: trilha.descricao,
      ordem: trilha.ordem,
      publicada: trilha.publicada,
      aulas: (aulasPorTrilha.get(trilha.id) ?? []).map(({ trilhaId: _trilhaId, situacao, ...aula }) => ({
        ...aula,
        situacao: situacao ?? 'pendente',
      })),
    })),
  }));
}

export const aulasDoModulo = (m: ModuloNoCatalogo): AulaNoCatalogo[] => m.trilhas.flatMap((t) => t.aulas);

export function calcularAndamento(lista: readonly { situacao: SituacaoAula }[]): Andamento {
  const totalAulas = lista.length;
  const aulasConcluidas = lista.filter((a) => a.situacao === 'concluida').length;
  const completo = totalAulas > 0 && aulasConcluidas === totalAulas;
  // Arredonda para baixo, para só mostrar 100% com tudo concluído, e nunca 0% depois da primeira aula.
  const percentual = completo
    ? 100
    : aulasConcluidas === 0
      ? 0
      : Math.max(1, Math.floor((aulasConcluidas / totalAulas) * 100));
  const comecou = lista.some((a) => a.situacao !== 'pendente');
  return { totalAulas, aulasConcluidas, percentual, situacao: completo ? 'concluida' : comecou ? 'em_andamento' : 'pendente' };
}

const somarMinutos = (lista: readonly { duracaoMin: number }[]) => lista.reduce((n, a) => n + a.duracaoMin, 0);

export function calcularGeral(catalogo: ModuloNoCatalogo[]) {
  const todas = catalogo.flatMap(aulasDoModulo);
  return {
    ...calcularAndamento(todas),
    modulosConcluidos: catalogo.filter((m) => calcularAndamento(aulasDoModulo(m)).situacao === 'concluida').length,
    totalModulos: catalogo.length,
    minutosConcluidos: somarMinutos(todas.filter((a) => a.situacao === 'concluida')),
    minutosTotais: somarMinutos(todas),
  };
}

export const linkDoModulo = (m: Pick<ModuloNoCatalogo, 'slug' | 'titulo' | 'sigla' | 'area'>): LinkModulo => ({
  slug: m.slug,
  titulo: m.titulo,
  sigla: m.sigla,
  area: m.area,
});

export const linkDaAula = (modulo: ModuloNoCatalogo, aula: AulaNoCatalogo): LinkAula => ({
  slug: aula.slug,
  titulo: aula.titulo,
  modulo: linkDoModulo(modulo),
});

export function resumirModulo(modulo: ModuloNoCatalogo): ResumoModulo {
  const lista = aulasDoModulo(modulo);
  return {
    id: modulo.id,
    ...linkDoModulo(modulo),
    subtitulo: modulo.subtitulo,
    descricao: modulo.descricao,
    periodo: modulo.periodo,
    ordem: modulo.ordem,
    publicado: modulo.publicado,
    duracaoMin: somarMinutos(lista),
    ...calcularAndamento(lista),
  };
}

export const itemDaAula = ({ concluidaEm: _c, ultimoAcessoEm: _u, ...item }: AulaNoCatalogo): ItemAula => item;

/** Primeira aula ainda não concluída, na ordem da trilha. */
export const proximaPendente = <T extends { situacao: SituacaoAula }>(lista: readonly T[]): T | undefined =>
  lista.find((a) => a.situacao !== 'concluida');

const formatoDia = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' });
export const diaLocal = (data: Date): string => formatoDia.format(data);

/** Aulas concluídas por dia, do mais antigo ao mais recente, incluindo dias sem atividade. */
export function agruparPorDia(datas: readonly (Date | null)[], dias = 28, hoje = new Date()): DiaDeAtividade[] {
  const contagem = new Map<string, number>();
  for (const data of datas) {
    if (data) contagem.set(diaLocal(data), (contagem.get(diaLocal(data)) ?? 0) + 1);
  }
  return Array.from({ length: dias }, (_, i) => {
    const dia = diaLocal(new Date(hoje.getTime() - (dias - 1 - i) * 86_400_000));
    return { dia, aulasConcluidas: contagem.get(dia) ?? 0 };
  });
}
