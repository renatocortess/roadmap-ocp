import { and, asc, eq } from 'drizzle-orm';
import { Router } from 'express';
import type { AulaDetalhada, ExercicioAula, ModuloDetalhado, ResultadoBusca } from '@plataforma/compartilhado';
import type { Banco } from '../../banco/conexao.ts';
import { aulas, exercicios, modulos, referencias, respostas, videos } from '../../banco/esquema.ts';
import { naoEncontrada, naoEncontrado } from '../../erros.ts';
import { usuarioAtual } from '../../seguranca/acesso.ts';
import {
  aulasDoModulo,
  calcularAndamento,
  carregarCatalogo,
  itemDaAula,
  linkDaAula,
  linkDoModulo,
  proximaPendente,
  resumirModulo,
} from './catalogo.ts';

const semAcento = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export function rotasCatalogo(banco: Banco): Router {
  const rotas = Router();

  rotas.get('/modulos', async (_req, res) => {
    const catalogo = await carregarCatalogo(banco, usuarioAtual(res.locals).id);
    res.json({ modulos: catalogo.map(resumirModulo) });
  });

  rotas.get('/modulos/:slug', async (req, res) => {
    const usuario = usuarioAtual(res.locals);
    const catalogo = await carregarCatalogo(banco, usuario.id, { rascunhos: usuario.perfil === 'admin' });
    const modulo = catalogo.find((m) => m.slug === req.params.slug);
    if (!modulo) throw naoEncontrado('Módulo');

    const proxima = proximaPendente(aulasDoModulo(modulo));
    const detalhe: ModuloDetalhado = {
      ...resumirModulo(modulo),
      certificacao: modulo.certificacao,
      termosPesquisa: modulo.termosPesquisa,
      conectaCom: modulo.conectaCom.flatMap((slug) => {
        const alvo = catalogo.find((m) => m.slug === slug && m.publicado);
        return alvo ? [linkDoModulo(alvo)] : [];
      }),
      trilhas: modulo.trilhas.map((t) => ({
        ...t,
        ...calcularAndamento(t.aulas),
        duracaoMin: t.aulas.reduce((n, a) => n + a.duracaoMin, 0),
        aulas: t.aulas.map(itemDaAula),
      })),
      proximaAula: proxima ? { slug: proxima.slug, titulo: proxima.titulo } : null,
    };
    res.json({ modulo: detalhe });
  });

  rotas.get('/modulos/:slug/aulas/:aula', async (req, res) => {
    const usuario = usuarioAtual(res.locals);
    const catalogo = await carregarCatalogo(banco, usuario.id, { rascunhos: usuario.perfil === 'admin' });
    const modulo = catalogo.find((m) => m.slug === req.params.slug);
    const trilha = modulo?.trilhas.find((t) => t.aulas.some((a) => a.slug === req.params.aula));
    const item = trilha?.aulas.find((a) => a.slug === req.params.aula);
    if (!modulo || !trilha || !item) throw naoEncontrada('Aula');

    const [[texto], listaVideos, listaReferencias, listaExercicios] = await Promise.all([
      banco
        .select({ objetivos: aulas.objetivos, conteudo: aulas.conteudo, atualizadoEm: aulas.atualizadoEm })
        .from(aulas)
        .where(eq(aulas.id, item.id)),
      banco.select().from(videos).where(eq(videos.aulaId, item.id)).orderBy(asc(videos.ordem)),
      banco.select().from(referencias).where(eq(referencias.aulaId, item.id)).orderBy(asc(referencias.ordem)),
      banco
        .select({ exercicio: exercicios, resposta: respostas })
        .from(exercicios)
        .leftJoin(respostas, and(eq(respostas.exercicioId, exercicios.id), eq(respostas.usuarioId, usuario.id)))
        .where(eq(exercicios.aulaId, item.id))
        .orderBy(asc(exercicios.ordem)),
    ]);
    if (!texto) throw naoEncontrada('Aula');

    const sequencia = modulo.trilhas.flatMap((t) => t.aulas);
    const posicao = sequencia.indexOf(item);
    const anterior = sequencia[posicao - 1];
    let proxima = sequencia[posicao + 1] ? linkDaAula(modulo, sequencia[posicao + 1]!) : null;
    if (!proxima) {
      // Fim do módulo: segue para a primeira aula pendente do próximo módulo com conteúdo.
      const seguintes = catalogo.slice(catalogo.indexOf(modulo) + 1).filter((m) => m.publicado);
      const destino = seguintes.find((m) => aulasDoModulo(m).length > 0);
      const aula = destino && (proximaPendente(aulasDoModulo(destino)) ?? aulasDoModulo(destino)[0]);
      proxima = destino && aula ? linkDaAula(destino, aula) : null;
    }

    const detalhe: AulaDetalhada = {
      id: item.id,
      slug: item.slug,
      titulo: item.titulo,
      resumo: item.resumo,
      nivel: item.nivel,
      tipo: item.tipo,
      duracaoMin: item.duracaoMin,
      publicada: item.publicada && trilha.publicada && modulo.publicado,
      objetivos: texto.objetivos,
      conteudo: texto.conteudo,
      atualizadaEm: texto.atualizadoEm.toISOString(),
      situacao: item.situacao,
      concluidaEm: item.concluidaEm?.toISOString() ?? null,
      videos: listaVideos.map(({ aulaId: _a, ordem: _o, ...v }) => v),
      referencias: listaReferencias.map(({ aulaId: _a, ordem: _o, ...r }) => r),
      exercicios: listaExercicios.map(({ exercicio: e, resposta: r }): ExercicioAula => {
        const escolhida = r && e.opcoes?.[r.opcao];
        return {
          id: e.id,
          tipo: e.tipo,
          enunciado: e.enunciado,
          opcoes: e.opcoes?.map((o) => o.texto) ?? null,
          solucao: e.solucao,
          resposta: escolhida ? { opcao: r.opcao, correta: r.correta, explicacao: escolhida.explicacao } : null,
        };
      }),
      modulo: linkDoModulo(modulo),
      andamentoModulo: calcularAndamento(aulasDoModulo(modulo)),
      trilha: { id: trilha.id, titulo: trilha.titulo, aulas: trilha.aulas.map(itemDaAula) },
      anterior: anterior ? linkDaAula(modulo, anterior) : null,
      proxima,
    };
    res.json({ aula: detalhe });
  });

  /** Busca por título, resumo e termos, ignorando acentos e maiúsculas. */
  rotas.get('/busca', async (req, res) => {
    const termo = typeof req.query.q === 'string' ? semAcento(req.query.q.trim()).slice(0, 80) : '';
    const palavras = termo.split(/\s+/).filter(Boolean);
    const vazio: ResultadoBusca = { aulas: [], modulos: [] };
    if (termo.length < 2) return void res.json(vazio);

    const [linhas, listaModulos] = await Promise.all([
      carregarCatalogo(banco, usuarioAtual(res.locals).id),
      banco.select({ id: modulos.id, termos: modulos.termosPesquisa }).from(modulos),
    ]);
    const termosDe = new Map(listaModulos.map((m) => [m.id, m.termos.join(' ')]));
    const contem = (texto: string) => {
      const alvo = semAcento(texto);
      return palavras.every((p) => alvo.includes(p));
    };

    const encontradas = linhas.flatMap((m) =>
      aulasDoModulo(m).flatMap((a) => {
        const noTitulo = contem(a.titulo);
        if (!noTitulo && !contem(`${m.titulo} ${a.titulo} ${a.resumo}`)) return [];
        return [{ peso: noTitulo ? 0 : 1, aula: { ...linkDaAula(m, a), resumo: a.resumo, nivel: a.nivel, tipo: a.tipo } }];
      }),
    );
    const resultado: ResultadoBusca = {
      modulos: linhas.filter((m) => contem(`${m.titulo} ${m.subtitulo} ${termosDe.get(m.id) ?? ''}`)).map(linkDoModulo),
      aulas: encontradas
        .toSorted((a, b) => a.peso - b.peso)
        .slice(0, 30)
        .map((e) => e.aula),
    };
    res.json(resultado);
  });

  return rotas;
}
