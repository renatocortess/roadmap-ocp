import { and, eq, sql } from 'drizzle-orm';
import { Router } from 'express';
import { z } from 'zod';
import {
  acertosNecessarios,
  type Conquista,
  type Painel,
  type ProgressoDetalhado,
  type RespostaExercicio,
  type ResultadoConclusao,
  type UsuarioSessao,
} from '@plataforma/compartilhado';
import type { Banco, Executor } from '../../banco/conexao.ts';
import { aulas, exercicios, modulos, progresso, respostas, trilhas } from '../../banco/esquema.ts';
import { conflito, ErroHttp, naoEncontrada, naoEncontrado, validar, validarId } from '../../erros.ts';
import { usuarioAtual } from '../../seguranca/acesso.ts';
import {
  agruparPorDia,
  aulasDoModulo,
  calcularAndamento,
  calcularGeral,
  carregarCatalogo,
  linkDaAula,
  resumirModulo,
  type AulaNoCatalogo,
  type ModuloNoCatalogo,
} from '../catalogo/catalogo.ts';

function listarConquistas(catalogo: ModuloNoCatalogo[]): Conquista[] {
  return catalogo
    .flatMap((m) => aulasDoModulo(m).map((a) => ({ m, a })))
    .filter(({ a }) => a.concluidaEm)
    .toSorted((x, y) => y.a.concluidaEm!.getTime() - x.a.concluidaEm!.getTime())
    .map(({ m, a }) => ({ aula: linkDaAula(m, a), tipo: a.tipo, concluidaEm: a.concluidaEm!.toISOString() }));
}

const atividadeDe = (catalogo: ModuloNoCatalogo[]) =>
  agruparPorDia(catalogo.flatMap(aulasDoModulo).map((a) => a.concluidaEm));

/** Decide por onde a pessoa deve continuar. */
function escolherContinuacao(catalogo: ModuloNoCatalogo[]): Painel['continuar'] {
  const lista = catalogo.flatMap((m) => aulasDoModulo(m).map((a) => ({ m, a })));
  type Item = { m: ModuloNoCatalogo; a: AulaNoCatalogo };
  const maisRecente = (itens: Item[], data: (a: AulaNoCatalogo) => Date | null) =>
    itens.reduce<Item | undefined>(
      (melhor, item) =>
        (data(item.a)?.getTime() ?? 0) > (melhor ? (data(melhor.a)?.getTime() ?? 0) : 0) ? item : melhor,
      undefined,
    );

  let motivo: NonNullable<Painel['continuar']>['motivo'] = 'em_andamento';
  let escolhida = maisRecente(
    lista.filter(({ a }) => a.situacao === 'em_andamento'),
    (a) => a.ultimoAcessoEm,
  );
  if (!escolhida) {
    const ultima = maisRecente(lista, (a) => a.concluidaEm);
    motivo = ultima ? 'proxima' : 'primeira';
    // Depois da última concluída; se dali em diante tudo estiver feito, volta ao que ficou para trás.
    const depois = ultima ? lista.slice(lista.indexOf(ultima) + 1) : lista;
    const pendente = ({ a }: Item) => a.situacao !== 'concluida';
    escolhida = depois.find(pendente) ?? lista.find(pendente);
  }
  if (!escolhida) return null;
  const { m, a } = escolhida;
  return {
    motivo,
    aula: linkDaAula(m, a),
    resumo: a.resumo,
    nivel: a.nivel,
    tipo: a.tipo,
    duracaoMin: a.duracaoMin,
    andamentoModulo: calcularAndamento(aulasDoModulo(m)),
  };
}

export async function montarProgresso(banco: Executor, usuarioId: string): Promise<ProgressoDetalhado> {
  const catalogo = await carregarCatalogo(banco, usuarioId);
  return {
    geral: calcularGeral(catalogo),
    modulos: catalogo.map((m) => ({
      ...resumirModulo(m),
      aulas: aulasDoModulo(m).map(({ id, slug, titulo, nivel, tipo, situacao }) => ({
        id,
        slug,
        titulo,
        nivel,
        tipo,
        situacao,
      })),
    })),
    historico: listarConquistas(catalogo),
    atividade: atividadeDe(catalogo),
  };
}

/** Confirma que a aula existe e que a pessoa pode vê-la. */
async function exigirAulaVisivel(banco: Executor, aulaId: string, usuario: UsuarioSessao): Promise<void> {
  const [linha] = await banco
    .select({ publicada: sql<boolean>`${aulas.publicada} and ${trilhas.publicada} and ${modulos.publicado}` })
    .from(aulas)
    .innerJoin(trilhas, eq(trilhas.id, aulas.trilhaId))
    .innerJoin(modulos, eq(modulos.id, aulas.moduloId))
    .where(eq(aulas.id, aulaId));
  if (!linha || (!linha.publicada && usuario.perfil !== 'admin')) throw naoEncontrada('Aula');
}

/** A aula com perguntas só é concluída com acertos suficientes. Quem já concluiu não é cobrado de novo. */
async function exigirAcertos(banco: Executor, aulaId: string, usuarioId: string): Promise<void> {
  const [[anterior], [contagem]] = await Promise.all([
    banco
      .select({ situacao: progresso.situacao })
      .from(progresso)
      .where(and(eq(progresso.usuarioId, usuarioId), eq(progresso.aulaId, aulaId))),
    banco
      .select({
        perguntas: sql<number>`count(*)::int`,
        corretas: sql<number>`(count(*) filter (where ${respostas.correta}))::int`,
      })
      .from(exercicios)
      .leftJoin(respostas, and(eq(respostas.exercicioId, exercicios.id), eq(respostas.usuarioId, usuarioId)))
      .where(and(eq(exercicios.aulaId, aulaId), eq(exercicios.tipo, 'quiz'))),
  ]);
  if (anterior?.situacao === 'concluida') return;
  const { perguntas, corretas } = contagem!;
  const necessarios = acertosNecessarios(perguntas);
  if (corretas < necessarios) {
    throw conflito(`Para concluir, acerte pelo menos ${necessarios} de ${perguntas} perguntas. Você acertou ${corretas}.`);
  }
}

async function resultadoDaConclusao(banco: Executor, usuario: UsuarioSessao, aulaId: string): Promise<ResultadoConclusao> {
  const catalogo = await carregarCatalogo(banco, usuario.id, { rascunhos: usuario.perfil === 'admin' });
  const modulo = catalogo.find((m) => aulasDoModulo(m).some((a) => a.id === aulaId));
  const aula = modulo && aulasDoModulo(modulo).find((a) => a.id === aulaId);
  if (!modulo || !aula) throw naoEncontrada('Aula');
  return {
    situacao: aula.situacao,
    concluidaEm: aula.concluidaEm?.toISOString() ?? null,
    andamentoModulo: calcularAndamento(aulasDoModulo(modulo)),
    andamentoGeral: calcularAndamento(catalogo.filter((m) => m.publicado).flatMap(aulasDoModulo)),
  };
}

export function rotasProgresso(banco: Banco): Router {
  const rotas = Router();

  rotas.get('/painel', async (_req, res) => {
    const catalogo = await carregarCatalogo(banco, usuarioAtual(res.locals).id);
    const painel: Painel = {
      geral: calcularGeral(catalogo),
      continuar: escolherContinuacao(catalogo),
      modulos: catalogo.map(resumirModulo),
      recentes: listarConquistas(catalogo).slice(0, 5),
      atividade: atividadeDe(catalogo),
    };
    res.json(painel);
  });

  rotas.get('/progresso', async (_req, res) => {
    res.json(await montarProgresso(banco, usuarioAtual(res.locals).id));
  });

  /** Registra que a pessoa abriu a aula. Não altera uma aula já concluída. */
  rotas.post('/aulas/:id/acesso', async (req, res) => {
    const usuario = usuarioAtual(res.locals);
    const aulaId = validarId(req.params.id);
    await exigirAulaVisivel(banco, aulaId, usuario);
    await banco
      .insert(progresso)
      .values({ usuarioId: usuario.id, aulaId })
      .onConflictDoUpdate({ target: [progresso.usuarioId, progresso.aulaId], set: { ultimoAcessoEm: new Date() } });
    res.status(204).end();
  });

  rotas.put('/aulas/:id/conclusao', async (req, res) => {
    const usuario = usuarioAtual(res.locals);
    const aulaId = validarId(req.params.id);
    await exigirAulaVisivel(banco, aulaId, usuario);
    await exigirAcertos(banco, aulaId, usuario.id);
    const agora = new Date();
    await banco
      .insert(progresso)
      .values({ usuarioId: usuario.id, aulaId, situacao: 'concluida', concluidaEm: agora })
      .onConflictDoUpdate({
        target: [progresso.usuarioId, progresso.aulaId],
        // Repetir o pedido não muda a data em que a aula foi concluída.
        set: {
          situacao: 'concluida',
          concluidaEm: sql`coalesce(${progresso.concluidaEm}, excluded.concluida_em)`,
          ultimoAcessoEm: agora,
        },
      });
    res.json(await resultadoDaConclusao(banco, usuario, aulaId));
  });

  /** Reabre a aula: ela volta a contar como em andamento. */
  rotas.delete('/aulas/:id/conclusao', async (req, res) => {
    const usuario = usuarioAtual(res.locals);
    const aulaId = validarId(req.params.id);
    await exigirAulaVisivel(banco, aulaId, usuario);
    await banco
      .update(progresso)
      .set({ situacao: 'em_andamento', concluidaEm: null, ultimoAcessoEm: new Date() })
      .where(and(eq(progresso.usuarioId, usuario.id), eq(progresso.aulaId, aulaId)));
    res.json(await resultadoDaConclusao(banco, usuario, aulaId));
  });

  rotas.post('/exercicios/:id/resposta', async (req, res) => {
    const usuario = usuarioAtual(res.locals);
    const { opcao } = validar(z.object({ opcao: z.number().int().min(0).max(20) }), req.body);
    const [exercicio] = await banco
      .select()
      .from(exercicios)
      .where(eq(exercicios.id, validarId(req.params.id)));
    if (!exercicio) throw naoEncontrado('Exercício');
    await exigirAulaVisivel(banco, exercicio.aulaId, usuario);
    const escolhida = exercicio.opcoes?.[opcao];
    if (exercicio.tipo !== 'quiz' || !escolhida) {
      throw new ErroHttp(400, 'OPCAO_INVALIDA', 'Esta opção não existe na pergunta.');
    }
    const correta = escolhida.correta;
    await banco
      .insert(respostas)
      .values({ usuarioId: usuario.id, exercicioId: exercicio.id, opcao, correta })
      .onConflictDoUpdate({
        target: [respostas.usuarioId, respostas.exercicioId],
        set: { opcao, correta, tentativas: sql`${respostas.tentativas} + 1`, respondidaEm: new Date() },
      });
    const resposta: RespostaExercicio = { opcao, correta, explicacao: escolhida.explicacao };
    res.json({ resposta });
  });

  return rotas;
}
