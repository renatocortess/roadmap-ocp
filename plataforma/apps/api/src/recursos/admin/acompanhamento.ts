import { and, asc, count, desc, eq, sql } from 'drizzle-orm';
import { Router } from 'express';
import type { ProgressoDoAluno, ProgressoDosAlunos, ResumoAdmin } from '@plataforma/compartilhado';
import type { Banco } from '../../banco/conexao.ts';
import { aulas, exercicios, modulos, progresso, respostas, trilhas, usuarios } from '../../banco/esquema.ts';
import { validarId } from '../../erros.ts';
import { agruparPorDia, linkDoModulo } from '../catalogo/catalogo.ts';
import { montarProgresso } from '../progresso/rotas.ts';
import { aulaVisivel } from './conteudo.ts';
import { contarAulasVisiveis, lerUsuario, lerUsuarios } from './usuarios.ts';

export function rotasAdminAcompanhamento(banco: Banco): Router {
  const rotas = Router();

  /** Conclusões de alunos em aulas visíveis, da mais recente para a mais antiga. */
  const conclusoes = () =>
    banco
      .select({
        concluidaEm: progresso.concluidaEm,
        aula: { slug: aulas.slug, titulo: aulas.titulo, tipo: aulas.tipo },
        modulo: { slug: modulos.slug, titulo: modulos.titulo, sigla: modulos.sigla, area: modulos.area },
        aluno: { id: usuarios.id, nome: usuarios.nome },
      })
      .from(progresso)
      .innerJoin(aulas, eq(aulas.id, progresso.aulaId))
      .innerJoin(trilhas, eq(trilhas.id, aulas.trilhaId))
      .innerJoin(modulos, eq(modulos.id, aulas.moduloId))
      .innerJoin(usuarios, eq(usuarios.id, progresso.usuarioId))
      .where(and(eq(progresso.situacao, 'concluida'), eq(usuarios.perfil, 'aluno'), aulaVisivel))
      .orderBy(desc(progresso.concluidaEm));

  rotas.get('/resumo', async (_req, res) => {
    const [[totais], visiveis, alunos, concluidas] = await Promise.all([
      banco
        .select({
          totalModulos: sql<number>`(select count(*)::int from ${modulos})`,
          modulosPublicados: sql<number>`(select count(*)::int from ${modulos} where publicado)`,
          totalAulas: sql<number>`(select count(*)::int from ${aulas})`,
          cadastrosPendentes: sql<number>`(select count(*)::int from ${usuarios} where situacao = 'pendente')`,
        })
        .from(sql`(select 1) as uma_linha`),
      contarAulasVisiveis(banco),
      lerUsuarios(banco, and(eq(usuarios.perfil, 'aluno'), eq(usuarios.situacao, 'ativo'))),
      conclusoes().where(
        and(
          eq(progresso.situacao, 'concluida'),
          eq(usuarios.perfil, 'aluno'),
          aulaVisivel,
          sql`${progresso.concluidaEm} > now() - interval '29 days'`,
        ),
      ),
    ]);
    const resumo: ResumoAdmin = {
      totalModulos: totais?.totalModulos ?? 0,
      modulosPublicados: totais?.modulosPublicados ?? 0,
      totalAulas: totais?.totalAulas ?? 0,
      cadastrosPendentes: totais?.cadastrosPendentes ?? 0,
      aulasPublicadas: visiveis,
      alunosAtivos: alunos.length,
      percentualMedio: alunos.length
        ? Math.round(alunos.reduce((n, a) => n + a.percentual, 0) / alunos.length)
        : 0,
      atividade: agruparPorDia(concluidas.map((c) => c.concluidaEm)),
      recentes: concluidas.slice(0, 8).map((c) => ({
        aula: { slug: c.aula.slug, titulo: c.aula.titulo, modulo: c.modulo },
        tipo: c.aula.tipo,
        concluidaEm: c.concluidaEm!.toISOString(),
        aluno: c.aluno,
      })),
    };
    res.json(resumo);
  });

  rotas.get('/progresso', async (_req, res) => {
    const [listaModulos, alunos, contagens] = await Promise.all([
      banco
        .select({
          id: modulos.id,
          slug: modulos.slug,
          titulo: modulos.titulo,
          sigla: modulos.sigla,
          area: modulos.area,
          totalAulas: count(aulas.id),
        })
        .from(modulos)
        .leftJoin(trilhas, and(eq(trilhas.moduloId, modulos.id), eq(trilhas.publicada, true)))
        .leftJoin(aulas, and(eq(aulas.trilhaId, trilhas.id), eq(aulas.publicada, true)))
        .where(eq(modulos.publicado, true))
        .groupBy(modulos.id)
        .orderBy(asc(modulos.ordem)),
      lerUsuarios(banco, eq(usuarios.perfil, 'aluno')),
      banco
        .select({ usuarioId: progresso.usuarioId, moduloId: aulas.moduloId, concluidas: count() })
        .from(progresso)
        .innerJoin(aulas, eq(aulas.id, progresso.aulaId))
        .innerJoin(trilhas, eq(trilhas.id, aulas.trilhaId))
        .innerJoin(modulos, eq(modulos.id, aulas.moduloId))
        .where(and(eq(progresso.situacao, 'concluida'), aulaVisivel))
        .groupBy(progresso.usuarioId, aulas.moduloId),
    ]);
    const totalAulas = listaModulos.reduce((n, m) => n + m.totalAulas, 0);
    const corpo: ProgressoDosAlunos = {
      modulos: listaModulos.map((m) => ({ ...linkDoModulo(m), id: m.id, totalAulas: m.totalAulas })),
      alunos: alunos.map((a) => ({
        id: a.id,
        nome: a.nome,
        email: a.email,
        situacao: a.situacao,
        ultimoAcessoEm: a.ultimoAcessoEm,
        geral: {
          totalAulas,
          aulasConcluidas: a.aulasConcluidas,
          percentual: a.percentual,
          situacao:
            totalAulas > 0 && a.aulasConcluidas === totalAulas
              ? 'concluida'
              : a.aulasConcluidas > 0
                ? 'em_andamento'
                : 'pendente',
        },
        porModulo: Object.fromEntries(
          contagens.filter((c) => c.usuarioId === a.id).map((c) => [c.moduloId, c.concluidas]),
        ),
      })),
    };
    res.json(corpo);
  });

  rotas.get('/usuarios/:id/progresso', async (req, res) => {
    const aluno = await lerUsuario(banco, validarId(req.params.id));
    const [detalhe, [quiz]] = await Promise.all([
      montarProgresso(banco, aluno.id),
      banco
        .select({
          respondidas: count(),
          corretas: sql<number>`(count(*) filter (where ${respostas.correta}))::int`,
        })
        .from(respostas)
        .innerJoin(exercicios, eq(exercicios.id, respostas.exercicioId))
        .where(eq(respostas.usuarioId, aluno.id)),
    ]);
    const corpo: ProgressoDoAluno = {
      ...detalhe,
      aluno,
      quiz: { respondidas: quiz?.respondidas ?? 0, corretas: quiz?.corretas ?? 0 },
    };
    res.json(corpo);
  });

  return rotas;
}
