/**
 * Grava no banco o conteúdo de conteudo/ e as contas iniciais.
 *
 * Pode ser rodado várias vezes: cada módulo e cada aula entram uma única vez. Assim, o que o
 * administrador editou ou excluiu pelo painel não é desfeito por uma nova publicação.
 * Com --atualizar, os textos dos arquivos substituem os que estão no banco.
 */
import { and, count, eq } from 'drizzle-orm';
import { z } from 'zod';
import { esquemaEmail, esquemaNome, esquemaSenhaNova } from '@plataforma/compartilhado';
import { conectar, type Banco, type Transacao } from '../../apps/api/src/banco/conexao.ts';
import {
  aulas,
  configuracoes,
  exercicios,
  modulos,
  referencias,
  trilhas,
  usuarios,
  videos,
} from '../../apps/api/src/banco/esquema.ts';
import { gerarHash } from '../../apps/api/src/seguranca/senha.ts';
import { lerModulo, lerVerificacao, listarPastasDeModulos, type AulaLida, type MapaVerificacao } from '../conteudo/arquivos.ts';

const CHAVE_SEMEADOS = 'conteudo_semeado';

export interface ResultadoSeed {
  modulosNovos: number;
  aulasNovas: number;
  aulasAtualizadas: number;
}

const linkDoVideo = (id: string) => `https://www.youtube.com/watch?v=${id}`;

async function gravarItensDaAula(tx: Transacao, aulaId: string, aula: AulaLida, conferidos: MapaVerificacao) {
  if (aula.videos.length > 0) {
    await tx.insert(videos).values(
      aula.videos.map((v, i) => ({
        ...v,
        aulaId,
        ordem: i + 1,
        verificadoEm: conferidos[linkDoVideo(v.youtubeId)]?.verificadoEm ?? null,
      })),
    );
  }
  if (aula.referencias.length > 0) {
    await tx.insert(referencias).values(
      aula.referencias.map((r, i) => ({
        ...r,
        aulaId,
        ordem: i + 1,
        verificadoEm: conferidos[r.url]?.verificadoEm ?? null,
      })),
    );
  }
  if (aula.exercicios.length > 0) {
    await tx.insert(exercicios).values(
      aula.exercicios.map((e, i) => ({
        aulaId,
        ordem: i + 1,
        tipo: e.tipo,
        enunciado: e.enunciado,
        opcoes: e.tipo === 'quiz' ? e.opcoes : null,
        solucao: e.tipo === 'pratico' ? e.solucao : null,
      })),
    );
  }
}

export async function semearConteudo(banco: Banco, { atualizar = false } = {}): Promise<ResultadoSeed> {
  const resultado: ResultadoSeed = { modulosNovos: 0, aulasNovas: 0, aulasAtualizadas: 0 };
  const lidos = listarPastasDeModulos()
    .map((pasta) => ({ dados: lerModulo(pasta), conferidos: lerVerificacao(pasta) }))
    .sort((a, b) => a.dados.ordem - b.dados.ordem);

  await banco.transaction(async (tx) => {
    const [registro] = await tx.select().from(configuracoes).where(eq(configuracoes.chave, CHAVE_SEMEADOS));
    const semeados = new Set(z.array(z.string()).catch([]).parse(registro?.valor));

    for (const { dados, conferidos } of lidos) {
      const { trilha, aulas: lista, pasta: _pasta, ...campos } = dados;
      let [modulo] = await tx.select({ id: modulos.id }).from(modulos).where(eq(modulos.slug, dados.slug));
      if (!modulo) {
        // Já foi criado antes: o administrador excluiu ou mudou o endereço.
        if (semeados.has(dados.slug)) continue;
        [modulo] = await tx.insert(modulos).values({ ...campos, publicado: true }).returning({ id: modulos.id });
        await tx.insert(trilhas).values({ ...trilha, moduloId: modulo!.id, ordem: 1 });
        resultado.modulosNovos++;
      } else if (atualizar) {
        await tx.update(modulos).set(campos).where(eq(modulos.id, modulo.id));
      }
      semeados.add(dados.slug);

      const [destino] = await tx
        .select({ id: trilhas.id })
        .from(trilhas)
        .where(eq(trilhas.moduloId, modulo!.id))
        .orderBy(trilhas.ordem)
        .limit(1);
      if (!destino) continue;
      if (atualizar) await tx.update(trilhas).set(trilha).where(eq(trilhas.id, destino.id));

      for (const aula of lista) {
        const chave = `${dados.slug}/${aula.slug}`;
        const { videos: _v, referencias: _r, exercicios: _e, arquivo: _arquivo, ...camposAula } = aula;
        const [existente] = await tx
          .select({ id: aulas.id })
          .from(aulas)
          .where(and(eq(aulas.moduloId, modulo!.id), eq(aulas.slug, aula.slug)));
        if (existente) {
          if (atualizar) {
            await tx.update(aulas).set(camposAula).where(eq(aulas.id, existente.id));
            await tx.delete(videos).where(eq(videos.aulaId, existente.id));
            await tx.delete(referencias).where(eq(referencias.aulaId, existente.id));
            await tx.delete(exercicios).where(eq(exercicios.aulaId, existente.id));
            await gravarItensDaAula(tx, existente.id, aula, conferidos);
            resultado.aulasAtualizadas++;
          }
        } else if (!semeados.has(chave)) {
          const [criada] = await tx
            .insert(aulas)
            .values({ ...camposAula, moduloId: modulo!.id, trilhaId: destino.id, publicada: true })
            .returning({ id: aulas.id });
          await gravarItensDaAula(tx, criada!.id, aula, conferidos);
          resultado.aulasNovas++;
        }
        semeados.add(chave);
      }
    }

    const valor = [...semeados].sort();
    await tx
      .insert(configuracoes)
      .values({ chave: CHAVE_SEMEADOS, valor })
      .onConflictDoUpdate({ target: configuracoes.chave, set: { valor, atualizadoEm: new Date() } });
  });
  return resultado;
}

const conta = z.object({ nome: esquemaNome, email: esquemaEmail, senha: esquemaSenhaNova });

/** As três contas iniciais. Os dados vêm do ambiente, nunca do código. */
export function lerContasIniciais(env: NodeJS.ProcessEnv = process.env) {
  const definicoes = [
    { prefixo: 'ADMIN', perfil: 'admin' },
    { prefixo: 'ALUNO1', perfil: 'aluno' },
    { prefixo: 'ALUNO2', perfil: 'aluno' },
  ] as const;
  const problemas: string[] = [];
  const contas = definicoes.flatMap(({ prefixo, perfil }) => {
    const lida = conta.safeParse({
      nome: env[`${prefixo}_NOME`] ?? '',
      email: env[`${prefixo}_EMAIL`] ?? '',
      senha: env[`${prefixo}_SENHA`] ?? '',
    });
    if (lida.success) return [{ ...lida.data, perfil }];
    // Só o nome da variável e a regra: o valor nunca vai para o log.
    problemas.push(...lida.error.issues.map((i) => `${prefixo}_${String(i.path[0]).toUpperCase()}: ${i.message}`));
    return [];
  });
  if (new Set(contas.map((c) => c.email)).size !== contas.length) {
    problemas.push('ADMIN_EMAIL, ALUNO1_EMAIL e ALUNO2_EMAIL precisam ser diferentes.');
  }
  if (problemas.length > 0) {
    throw new Error(`Contas iniciais incompletas nas variáveis de ambiente:\n  ${problemas.join('\n  ')}`);
  }
  return contas;
}

/** Cria as contas só quando ainda não existe nenhuma. Devolve quantas criou. */
export async function semearUsuarios(banco: Banco, env?: NodeJS.ProcessEnv): Promise<number> {
  const [linha] = await banco.select({ total: count() }).from(usuarios);
  if (linha!.total > 0) return 0;
  const contas = lerContasIniciais(env);
  const valores = await Promise.all(
    contas.map(async ({ senha, ...c }) => ({
      ...c,
      senhaHash: await gerarHash(senha),
      situacao: 'ativo' as const,
      senhaProvisoria: true,
    })),
  );
  await banco.insert(usuarios).values(valores);
  return valores.length;
}

export async function prepararBanco({ atualizar = false } = {}): Promise<void> {
  const conexao = await conectar({ direta: true });
  try {
    console.log(`Banco: ${conexao.descricao}`);
    await conexao.migrar();
    console.log('Estrutura atualizada.');
    const c = await semearConteudo(conexao.banco, { atualizar });
    console.log(`Conteúdo: ${c.modulosNovos} módulos e ${c.aulasNovas} aulas novas; ${c.aulasAtualizadas} aulas atualizadas.`);
    const contas = await semearUsuarios(conexao.banco);
    console.log(contas ? `Contas iniciais: ${contas} criadas.` : 'Contas: já existiam, nada mudou.');
  } finally {
    await conexao.encerrar();
  }
}

if (import.meta.main) {
  try {
    await prepararBanco({ atualizar: process.argv.includes('--atualizar') });
  } catch (erro) {
    console.error(`\n${(erro as Error).message}`);
    process.exitCode = 1;
  }
}
