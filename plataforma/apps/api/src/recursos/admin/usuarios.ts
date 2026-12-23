import { and, asc, eq, ne, sql, type SQL } from 'drizzle-orm';
import { Router } from 'express';
import {
  esquemaConfiguracoes,
  esquemaUsuarioEdicao,
  esquemaUsuarioNovo,
  type UsuarioAdmin,
  type UsuarioComSenha,
} from '@plataforma/compartilhado';
import type { Banco, Executor } from '../../banco/conexao.ts';
import { aulas, modulos, progresso, trilhas, usuarios } from '../../banco/esquema.ts';
import { conflito, ehDuplicado, naoEncontrado, validar, validarId } from '../../erros.ts';
import { usuarioAtual } from '../../seguranca/acesso.ts';
import { gerarHash, gerarSenhaProvisoria } from '../../seguranca/senha.ts';
import { encerrarSessoesDoUsuario } from '../../seguranca/sessao.ts';
import { gravarConfiguracoes, lerConfiguracoes } from '../configuracoes.ts';
import { aulaVisivel } from './conteudo.ts';

export async function contarAulasVisiveis(banco: Executor): Promise<number> {
  const [linha] = await banco
    .select({ total: sql<number>`count(*)::int` })
    .from(aulas)
    .innerJoin(trilhas, eq(trilhas.id, aulas.trilhaId))
    .innerJoin(modulos, eq(modulos.id, aulas.moduloId))
    .where(aulaVisivel);
  return linha?.total ?? 0;
}

export async function lerUsuarios(banco: Executor, condicao?: SQL): Promise<UsuarioAdmin[]> {
  const [total, linhas] = await Promise.all([
    contarAulasVisiveis(banco),
    banco
      .select({
        id: usuarios.id,
        nome: usuarios.nome,
        email: usuarios.email,
        perfil: usuarios.perfil,
        situacao: usuarios.situacao,
        senhaProvisoria: usuarios.senhaProvisoria,
        criadoEm: usuarios.criadoEm,
        ultimoAcessoEm: usuarios.ultimoAcessoEm,
        aulasConcluidas: sql<number>`(count(${aulas.id}) filter (where ${progresso.situacao} = 'concluida' and ${aulaVisivel}))::int`,
      })
      .from(usuarios)
      .leftJoin(progresso, eq(progresso.usuarioId, usuarios.id))
      .leftJoin(aulas, eq(aulas.id, progresso.aulaId))
      .leftJoin(trilhas, eq(trilhas.id, aulas.trilhaId))
      .leftJoin(modulos, eq(modulos.id, aulas.moduloId))
      .where(condicao)
      .groupBy(usuarios.id)
      .orderBy(asc(usuarios.nome)),
  ]);
  return linhas.map((u) => ({
    ...u,
    criadoEm: u.criadoEm.toISOString(),
    ultimoAcessoEm: u.ultimoAcessoEm?.toISOString() ?? null,
    percentual:
      total === 0 || u.aulasConcluidas === 0 ? 0 : Math.max(1, Math.floor((u.aulasConcluidas / total) * 100)),
  }));
}

export async function lerUsuario(banco: Executor, id: string): Promise<UsuarioAdmin> {
  const [usuario] = await lerUsuarios(banco, eq(usuarios.id, id));
  if (!usuario) throw naoEncontrado('Usuário');
  return usuario;
}

const emailEmUso = () => conflito('Já existe uma conta com este e-mail.', { email: 'Este e-mail já está em uso.' });

export function rotasAdminUsuarios(banco: Banco): Router {
  const rotas = Router();

  /** A plataforma nunca pode ficar sem um administrador ativo. */
  async function exigirOutroAdmin(executor: Executor, id: string): Promise<void> {
    const outros = await executor
      .select({ id: usuarios.id })
      .from(usuarios)
      .where(and(eq(usuarios.perfil, 'admin'), eq(usuarios.situacao, 'ativo'), ne(usuarios.id, id)))
      .limit(1)
      .for('update');
    if (outros.length === 0) throw conflito('Esta é a única conta de administrador ativa. Crie outra antes de alterá-la.');
  }

  rotas.get('/usuarios', async (_req, res) => {
    res.json({ usuarios: await lerUsuarios(banco) });
  });

  rotas.post('/usuarios', async (req, res) => {
    const dados = validar(esquemaUsuarioNovo, req.body);
    const gerada = dados.senha ? null : gerarSenhaProvisoria();
    const senhaHash = await gerarHash(dados.senha ?? gerada!);
    try {
      const [criado] = await banco
        .insert(usuarios)
        .values({
          nome: dados.nome,
          email: dados.email,
          perfil: dados.perfil,
          senhaHash,
          situacao: 'ativo',
          senhaProvisoria: true,
        })
        .returning({ id: usuarios.id });
      const corpo: UsuarioComSenha = { usuario: await lerUsuario(banco, criado!.id), senhaProvisoria: gerada };
      res.status(201).json(corpo);
    } catch (erro) {
      if (ehDuplicado(erro)) throw emailEmUso();
      throw erro;
    }
  });

  rotas.get('/usuarios/:id', async (req, res) => {
    res.json({ usuario: await lerUsuario(banco, validarId(req.params.id)) });
  });

  rotas.patch('/usuarios/:id', async (req, res) => {
    const id = validarId(req.params.id);
    const dados = validar(esquemaUsuarioEdicao, req.body);
    const atual = await lerUsuario(banco, id);
    const perdeAcesso =
      atual.perfil === 'admin' &&
      atual.situacao === 'ativo' &&
      ((dados.perfil !== undefined && dados.perfil !== 'admin') ||
        (dados.situacao !== undefined && dados.situacao !== 'ativo'));
    if (perdeAcesso && id === usuarioAtual(res.locals).id) {
      throw conflito('Você não pode retirar o próprio acesso de administrador.');
    }
    try {
      await banco.transaction(async (tx) => {
        if (perdeAcesso) await exigirOutroAdmin(tx, id);
        if (Object.keys(dados).length > 0) await tx.update(usuarios).set(dados).where(eq(usuarios.id, id));
        if (dados.situacao && dados.situacao !== 'ativo') await encerrarSessoesDoUsuario(tx, id);
      });
    } catch (erro) {
      if (ehDuplicado(erro)) throw emailEmUso();
      throw erro;
    }
    res.json({ usuario: await lerUsuario(banco, id) });
  });

  /** Gera uma senha provisória e encerra as sessões abertas da pessoa. */
  rotas.post('/usuarios/:id/senha', async (req, res) => {
    const id = validarId(req.params.id);
    await lerUsuario(banco, id);
    if (id === usuarioAtual(res.locals).id) throw conflito('Para trocar a sua própria senha, use a página Perfil.');
    const gerada = gerarSenhaProvisoria();
    const senhaHash = await gerarHash(gerada);
    await banco.transaction(async (tx) => {
      await tx.update(usuarios).set({ senhaHash, senhaProvisoria: true }).where(eq(usuarios.id, id));
      await encerrarSessoesDoUsuario(tx, id);
    });
    const corpo: UsuarioComSenha = { usuario: await lerUsuario(banco, id), senhaProvisoria: gerada };
    res.json(corpo);
  });

  rotas.delete('/usuarios/:id', async (req, res) => {
    const id = validarId(req.params.id);
    if (id === usuarioAtual(res.locals).id) throw conflito('Você não pode excluir a própria conta.');
    const atual = await lerUsuario(banco, id);
    await banco.transaction(async (tx) => {
      if (atual.perfil === 'admin' && atual.situacao === 'ativo') await exigirOutroAdmin(tx, id);
      await tx.delete(usuarios).where(eq(usuarios.id, id));
    });
    res.status(204).end();
  });

  rotas.get('/configuracoes', async (_req, res) => {
    res.json(await lerConfiguracoes(banco));
  });

  rotas.put('/configuracoes', async (req, res) => {
    res.json(await gravarConfiguracoes(banco, validar(esquemaConfiguracoes, req.body)));
  });

  return rotas;
}
