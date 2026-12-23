import { and, asc, eq, inArray, max, sql, type SQL } from 'drizzle-orm';
import type { PgColumn, PgTable } from 'drizzle-orm/pg-core';
import { Router } from 'express';
import {
  esquemaAulaEditavel,
  esquemaModuloEdicao,
  esquemaModuloNovo,
  esquemaOrdem,
  esquemaPublicacao,
  esquemaTrilhaEdicao,
  esquemaTrilhaNova,
  extrairYoutubeId,
  type AulaAdmin,
  type ExercicioAdmin,
  type ItemAulaAdmin,
  type ModuloAdmin,
  type ModuloAdminDetalhado,
} from '@plataforma/compartilhado';
import type { Banco, Executor, Transacao } from '../../banco/conexao.ts';
import { aulas, exercicios, modulos, referencias, respostas, trilhas, videos } from '../../banco/esquema.ts';
import { conflito, ehDuplicado, ErroHttp, naoEncontrada, naoEncontrado, validar, validarId } from '../../erros.ts';
import type { ConsultarVideo } from '../../servicos/youtube.ts';
import { diaLocal } from '../catalogo/catalogo.ts';

const contar = (tabela: PgTable, condicao: SQL) => sql<number>`(select count(*)::int from ${tabela} where ${condicao})`;

const enderecoEmUso = (onde: string) =>
  conflito(`Já existe ${onde} com este endereço.`, { slug: 'Este endereço já está em uso.' });

/** Traduz a violação de chave única do banco na mensagem do campo "endereço". */
async function comEnderecoUnico<T>(onde: string, gravar: () => Promise<T>): Promise<T> {
  try {
    return await gravar();
  } catch (erro) {
    if (ehDuplicado(erro)) throw enderecoEmUso(onde);
    throw erro;
  }
}

async function proximaOrdem(banco: Executor, coluna: PgColumn, tabela: PgTable, condicao?: SQL): Promise<number> {
  const [linha] = await banco.select({ maior: max(coluna) }).from(tabela).where(condicao);
  return Number(linha?.maior ?? 0) + 1;
}

/** Grava a nova ordem, desde que a lista enviada tenha exatamente os itens que existem. */
async function reordenar(
  tx: Transacao,
  tabela: typeof modulos | typeof trilhas | typeof aulas,
  ids: string[],
  condicao?: SQL,
): Promise<void> {
  const existentes = await tx.select({ id: tabela.id }).from(tabela).where(condicao);
  const conhecidos = new Set(existentes.map((e) => e.id));
  if (conhecidos.size !== ids.length || !ids.every((id) => conhecidos.has(id))) {
    throw conflito('A lista mudou enquanto você organizava. Atualize a página e tente de novo.');
  }
  const posicoes = sql.join(
    ids.map((id, i) => sql`(${id}::uuid, ${i + 1}::int)`),
    sql`, `,
  );
  await tx.execute(
    sql`update ${tabela} set ordem = nova.ordem from (values ${posicoes}) as nova(id, ordem) where ${tabela}.id = nova.id`,
  );
}

async function lerModulos(banco: Executor, condicao?: SQL): Promise<ModuloAdmin[]> {
  const linhas = await banco
    .select({
      id: modulos.id,
      slug: modulos.slug,
      titulo: modulos.titulo,
      sigla: modulos.sigla,
      subtitulo: modulos.subtitulo,
      area: modulos.area,
      periodo: modulos.periodo,
      ordem: modulos.ordem,
      publicado: modulos.publicado,
      atualizadoEm: modulos.atualizadoEm,
      totalTrilhas: sql<number>`count(distinct ${trilhas.id})::int`,
      totalAulas: sql<number>`count(${aulas.id})::int`,
      aulasPublicadas: sql<number>`(count(${aulas.id}) filter (where ${aulas.publicada} and ${trilhas.publicada}))::int`,
    })
    .from(modulos)
    .leftJoin(trilhas, eq(trilhas.moduloId, modulos.id))
    .leftJoin(aulas, eq(aulas.trilhaId, trilhas.id))
    .where(condicao)
    .groupBy(modulos.id)
    .orderBy(asc(modulos.ordem), asc(modulos.titulo));
  return linhas.map((m) => ({ ...m, atualizadoEm: m.atualizadoEm.toISOString() }));
}

async function lerModuloDetalhado(banco: Executor, id: string): Promise<ModuloAdminDetalhado> {
  const [[resumo], [completo], listaTrilhas, listaAulas] = await Promise.all([
    lerModulos(banco, eq(modulos.id, id)),
    banco.select().from(modulos).where(eq(modulos.id, id)),
    banco.select().from(trilhas).where(eq(trilhas.moduloId, id)).orderBy(asc(trilhas.ordem), asc(trilhas.criadoEm)),
    banco
      .select({
        id: aulas.id,
        trilhaId: aulas.trilhaId,
        slug: aulas.slug,
        titulo: aulas.titulo,
        nivel: aulas.nivel,
        tipo: aulas.tipo,
        duracaoMin: aulas.duracaoMin,
        ordem: aulas.ordem,
        publicada: aulas.publicada,
        atualizadoEm: aulas.atualizadoEm,
        quantidadeVideos: contar(videos, sql`${videos}.aula_id = ${aulas}.id`),
        quantidadeReferencias: contar(referencias, sql`${referencias}.aula_id = ${aulas}.id`),
        quantidadeExercicios: contar(exercicios, sql`${exercicios}.aula_id = ${aulas}.id`),
      })
      .from(aulas)
      .where(eq(aulas.moduloId, id))
      .orderBy(asc(aulas.ordem), asc(aulas.criadoEm)),
  ]);
  if (!resumo || !completo) throw naoEncontrado('Módulo');
  return {
    ...resumo,
    descricao: completo.descricao,
    certificacao: completo.certificacao,
    conectaCom: completo.conectaCom,
    termosPesquisa: completo.termosPesquisa,
    trilhas: listaTrilhas.map((t) => ({
      id: t.id,
      titulo: t.titulo,
      descricao: t.descricao,
      ordem: t.ordem,
      publicada: t.publicada,
      aulas: listaAulas
        .filter((a) => a.trilhaId === t.id)
        .map(({ trilhaId: _t, atualizadoEm, ...a }): ItemAulaAdmin => ({ ...a, atualizadoEm: atualizadoEm.toISOString() })),
    })),
  };
}

async function lerAula(banco: Executor, id: string): Promise<AulaAdmin> {
  const [[linha], listaVideos, listaReferencias, listaExercicios] = await Promise.all([
    banco
      .select({ aula: aulas, trilha: trilhas, modulo: modulos })
      .from(aulas)
      .innerJoin(trilhas, eq(trilhas.id, aulas.trilhaId))
      .innerJoin(modulos, eq(modulos.id, aulas.moduloId))
      .where(eq(aulas.id, id)),
    banco.select().from(videos).where(eq(videos.aulaId, id)).orderBy(asc(videos.ordem)),
    banco.select().from(referencias).where(eq(referencias.aulaId, id)).orderBy(asc(referencias.ordem)),
    banco.select().from(exercicios).where(eq(exercicios.aulaId, id)).orderBy(asc(exercicios.ordem)),
  ]);
  if (!linha) throw naoEncontrada('Aula');
  const { aula, trilha, modulo } = linha;
  return {
    id: aula.id,
    slug: aula.slug,
    titulo: aula.titulo,
    resumo: aula.resumo,
    nivel: aula.nivel,
    tipo: aula.tipo,
    duracaoMin: aula.duracaoMin,
    objetivos: aula.objetivos,
    conteudo: aula.conteudo,
    publicada: aula.publicada,
    atualizadoEm: aula.atualizadoEm.toISOString(),
    videos: listaVideos.map(({ aulaId: _a, ordem: _o, ...v }) => v),
    referencias: listaReferencias.map(({ aulaId: _a, ordem: _o, ...r }) => r),
    exercicios: listaExercicios.map((e): ExercicioAdmin =>
      e.tipo === 'quiz'
        ? { id: e.id, tipo: 'quiz', enunciado: e.enunciado, opcoes: e.opcoes ?? [] }
        : { id: e.id, tipo: 'pratico', enunciado: e.enunciado, solucao: e.solucao ?? '' },
    ),
    trilha: { id: trilha.id, titulo: trilha.titulo },
    modulo: { id: modulo.id, slug: modulo.slug, titulo: modulo.titulo, publicado: modulo.publicado },
  };
}

type AulaValidada = ReturnType<typeof esquemaAulaEditavel.parse>;

/** Confere no YouTube os vídeos novos. Devolve a data de verificação de cada um. */
async function verificarVideos(
  lista: AulaValidada['videos'],
  conhecidos: Map<string, string | null>,
  consultar: ConsultarVideo,
): Promise<Map<string, string | null>> {
  const datas = new Map(conhecidos);
  const recusados: Record<string, string> = {};
  await Promise.all(
    lista.map(async (v, i) => {
      if (conhecidos.has(v.youtubeId)) return;
      const { situacao } = await consultar(v.youtubeId);
      if (situacao === 'recusado') {
        recusados[`videos.${i}.youtubeId`] = 'Este vídeo não existe, é privado ou não permite ser exibido aqui.';
      }
      datas.set(v.youtubeId, situacao === 'ok' ? diaLocal(new Date()) : null);
    }),
  );
  const primeiro = Object.values(recusados)[0];
  if (primeiro) throw new ErroHttp(400, 'VIDEO_RECUSADO', primeiro, recusados);
  return datas;
}

async function gravarItens(
  tx: Transacao,
  aulaId: string,
  dados: AulaValidada,
  datasVideos: Map<string, string | null>,
): Promise<void> {
  const antigas = await tx
    .select({ url: referencias.url, verificadoEm: referencias.verificadoEm })
    .from(referencias)
    .where(eq(referencias.aulaId, aulaId));
  const datasReferencias = new Map(antigas.map((r) => [r.url, r.verificadoEm]));

  await tx.delete(videos).where(eq(videos.aulaId, aulaId));
  if (dados.videos.length > 0) {
    await tx.insert(videos).values(
      dados.videos.map((v, i) => ({ ...v, aulaId, ordem: i + 1, verificadoEm: datasVideos.get(v.youtubeId) ?? null })),
    );
  }
  await tx.delete(referencias).where(eq(referencias.aulaId, aulaId));
  if (dados.referencias.length > 0) {
    await tx.insert(referencias).values(
      dados.referencias.map((r, i) => ({ ...r, aulaId, ordem: i + 1, verificadoEm: datasReferencias.get(r.url) ?? null })),
    );
  }

  // Exercícios são atualizados pelo id, para não apagar as respostas dos alunos.
  const atuais = await tx.select().from(exercicios).where(eq(exercicios.aulaId, aulaId));
  const porId = new Map(atuais.map((e) => [e.id, e]));
  const mantidos = new Set(dados.exercicios.flatMap((e) => (e.id && porId.has(e.id) ? [e.id] : [])));
  const removidos = atuais.filter((e) => !mantidos.has(e.id)).map((e) => e.id);
  if (removidos.length > 0) await tx.delete(exercicios).where(inArray(exercicios.id, removidos));

  for (const [i, e] of dados.exercicios.entries()) {
    const valores = {
      tipo: e.tipo,
      enunciado: e.enunciado,
      opcoes: e.tipo === 'quiz' ? e.opcoes : null,
      solucao: e.tipo === 'pratico' ? e.solucao : null,
      ordem: i + 1,
    };
    const anterior = e.id ? porId.get(e.id) : undefined;
    if (!anterior) {
      await tx.insert(exercicios).values({ ...valores, aulaId });
      continue;
    }
    await tx.update(exercicios).set(valores).where(eq(exercicios.id, anterior.id));
    // Com opções diferentes, a resposta antiga deixa de ter sentido.
    if (JSON.stringify(anterior.opcoes) !== JSON.stringify(valores.opcoes)) {
      await tx.delete(respostas).where(eq(respostas.exercicioId, anterior.id));
    }
  }
}

const camposDaAula = ({ videos: _v, referencias: _r, exercicios: _e, ...campos }: AulaValidada) => campos;

export function rotasAdminConteudo(banco: Banco, consultarVideo: ConsultarVideo): Router {
  const rotas = Router();

  // ─── Módulos ───────────────────────────────────────────────────────────────

  rotas.get('/modulos', async (_req, res) => {
    res.json({ modulos: await lerModulos(banco) });
  });

  /** Cria o módulo já com a trilha dele, porque todo módulo tem a sua. */
  rotas.post('/modulos', async (req, res) => {
    const dados = validar(esquemaModuloNovo, req.body);
    const id = await comEnderecoUnico('um módulo', () =>
      banco.transaction(async (tx) => {
        const ordem = await proximaOrdem(tx, modulos.ordem, modulos);
        const [criado] = await tx.insert(modulos).values({ ...dados, ordem }).returning({ id: modulos.id });
        await tx.insert(trilhas).values({
          moduloId: criado!.id,
          titulo: `Trilha de ${dados.titulo}`,
          descricao: 'Aulas deste módulo, do básico ao avançado.',
          ordem: 1,
        });
        return criado!.id;
      }),
    );
    res.status(201).json({ modulo: await lerModuloDetalhado(banco, id) });
  });

  rotas.put('/modulos/ordem', async (req, res) => {
    const { ids } = validar(esquemaOrdem, req.body);
    await banco.transaction((tx) => reordenar(tx, modulos, ids));
    res.json({ modulos: await lerModulos(banco) });
  });

  rotas.get('/modulos/:id', async (req, res) => {
    res.json({ modulo: await lerModuloDetalhado(banco, validarId(req.params.id)) });
  });

  rotas.patch('/modulos/:id', async (req, res) => {
    const id = validarId(req.params.id);
    const dados = validar(esquemaModuloEdicao, req.body);
    if (Object.keys(dados).length > 0) {
      await comEnderecoUnico('um módulo', () => banco.update(modulos).set(dados).where(eq(modulos.id, id)));
    }
    res.json({ modulo: await lerModuloDetalhado(banco, id) });
  });

  rotas.delete('/modulos/:id', async (req, res) => {
    const apagados = await banco
      .delete(modulos)
      .where(eq(modulos.id, validarId(req.params.id)))
      .returning({ id: modulos.id });
    if (apagados.length === 0) throw naoEncontrado('Módulo');
    res.status(204).end();
  });

  // ─── Trilhas ───────────────────────────────────────────────────────────────

  rotas.post('/modulos/:id/trilhas', async (req, res) => {
    const moduloId = validarId(req.params.id);
    const dados = validar(esquemaTrilhaNova, req.body);
    const [modulo] = await banco.select({ id: modulos.id }).from(modulos).where(eq(modulos.id, moduloId));
    if (!modulo) throw naoEncontrado('Módulo');
    const ordem = await proximaOrdem(banco, trilhas.ordem, trilhas, eq(trilhas.moduloId, moduloId));
    await banco.insert(trilhas).values({ ...dados, moduloId, ordem });
    res.status(201).json({ modulo: await lerModuloDetalhado(banco, moduloId) });
  });

  rotas.put('/modulos/:id/trilhas/ordem', async (req, res) => {
    const moduloId = validarId(req.params.id);
    const { ids } = validar(esquemaOrdem, req.body);
    await banco.transaction((tx) => reordenar(tx, trilhas, ids, eq(trilhas.moduloId, moduloId)));
    res.json({ modulo: await lerModuloDetalhado(banco, moduloId) });
  });

  rotas.patch('/trilhas/:id', async (req, res) => {
    const id = validarId(req.params.id);
    const dados = validar(esquemaTrilhaEdicao, req.body);
    const [trilha] = await banco.select({ moduloId: trilhas.moduloId }).from(trilhas).where(eq(trilhas.id, id));
    if (!trilha) throw naoEncontrada('Trilha');
    if (Object.keys(dados).length > 0) await banco.update(trilhas).set(dados).where(eq(trilhas.id, id));
    res.json({ modulo: await lerModuloDetalhado(banco, trilha.moduloId) });
  });

  rotas.delete('/trilhas/:id', async (req, res) => {
    const [apagada] = await banco
      .delete(trilhas)
      .where(eq(trilhas.id, validarId(req.params.id)))
      .returning({ moduloId: trilhas.moduloId });
    if (!apagada) throw naoEncontrada('Trilha');
    res.json({ modulo: await lerModuloDetalhado(banco, apagada.moduloId) });
  });

  // ─── Aulas ─────────────────────────────────────────────────────────────────

  rotas.post('/trilhas/:id/aulas', async (req, res) => {
    const trilhaId = validarId(req.params.id);
    const dados = validar(esquemaAulaEditavel, req.body);
    const [trilha] = await banco.select({ moduloId: trilhas.moduloId }).from(trilhas).where(eq(trilhas.id, trilhaId));
    if (!trilha) throw naoEncontrada('Trilha');
    const datas = await verificarVideos(dados.videos, new Map(), consultarVideo);
    const id = await comEnderecoUnico('uma aula neste módulo', () =>
      banco.transaction(async (tx) => {
        const ordem = await proximaOrdem(tx, aulas.ordem, aulas, eq(aulas.trilhaId, trilhaId));
        const [criada] = await tx
          .insert(aulas)
          .values({ ...camposDaAula(dados), trilhaId, moduloId: trilha.moduloId, ordem })
          .returning({ id: aulas.id });
        await gravarItens(tx, criada!.id, dados, datas);
        return criada!.id;
      }),
    );
    res.status(201).json({ aula: await lerAula(banco, id) });
  });

  rotas.put('/trilhas/:id/aulas/ordem', async (req, res) => {
    const trilhaId = validarId(req.params.id);
    const { ids } = validar(esquemaOrdem, req.body);
    const [trilha] = await banco.select({ moduloId: trilhas.moduloId }).from(trilhas).where(eq(trilhas.id, trilhaId));
    if (!trilha) throw naoEncontrada('Trilha');
    await banco.transaction((tx) => reordenar(tx, aulas, ids, eq(aulas.trilhaId, trilhaId)));
    res.json({ modulo: await lerModuloDetalhado(banco, trilha.moduloId) });
  });

  rotas.get('/aulas/:id', async (req, res) => {
    res.json({ aula: await lerAula(banco, validarId(req.params.id)) });
  });

  rotas.put('/aulas/:id', async (req, res) => {
    const id = validarId(req.params.id);
    const dados = validar(esquemaAulaEditavel, req.body);
    const atual = await lerAula(banco, id);
    const datas = await verificarVideos(
      dados.videos,
      new Map(atual.videos.map((v) => [v.youtubeId, v.verificadoEm])),
      consultarVideo,
    );
    await comEnderecoUnico('uma aula neste módulo', () =>
      banco.transaction(async (tx) => {
        await tx.update(aulas).set(camposDaAula(dados)).where(eq(aulas.id, id));
        await gravarItens(tx, id, dados, datas);
      }),
    );
    res.json({ aula: await lerAula(banco, id) });
  });

  rotas.patch('/aulas/:id/publicacao', async (req, res) => {
    const id = validarId(req.params.id);
    const { publicada } = validar(esquemaPublicacao, req.body);
    const [aula] = await banco
      .update(aulas)
      .set({ publicada })
      .where(eq(aulas.id, id))
      .returning({ moduloId: aulas.moduloId });
    if (!aula) throw naoEncontrada('Aula');
    res.json({ modulo: await lerModuloDetalhado(banco, aula.moduloId) });
  });

  rotas.delete('/aulas/:id', async (req, res) => {
    const [apagada] = await banco
      .delete(aulas)
      .where(eq(aulas.id, validarId(req.params.id)))
      .returning({ moduloId: aulas.moduloId });
    if (!apagada) throw naoEncontrada('Aula');
    res.json({ modulo: await lerModuloDetalhado(banco, apagada.moduloId) });
  });

  // ─── Vídeos ────────────────────────────────────────────────────────────────

  /** Lê título e canal a partir do link, para preencher o formulário. */
  rotas.get('/videos/consulta', async (req, res) => {
    const youtubeId = extrairYoutubeId(typeof req.query.link === 'string' ? req.query.link : '');
    if (!youtubeId) {
      throw new ErroHttp(400, 'LINK_INVALIDO', 'Este não parece um link de vídeo do YouTube.', {
        link: 'Este não parece um link de vídeo do YouTube.',
      });
    }
    const resultado = await consultarVideo(youtubeId);
    if (resultado.situacao === 'recusado') {
      throw new ErroHttp(404, 'VIDEO_RECUSADO', 'Este vídeo não existe, é privado ou não permite ser exibido aqui.');
    }
    if (resultado.situacao === 'indisponivel') {
      throw new ErroHttp(503, 'YOUTUBE_INDISPONIVEL', 'O YouTube não respondeu. Tente de novo ou preencha à mão.');
    }
    res.json({ video: resultado.video });
  });

  return rotas;
}

/** Condição de aula visível para o aluno, usada nos relatórios. */
export const aulaVisivel = and(eq(aulas.publicada, true), eq(trilhas.publicada, true), eq(modulos.publicado, true));
