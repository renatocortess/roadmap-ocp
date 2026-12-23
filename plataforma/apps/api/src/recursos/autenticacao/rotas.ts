import { eq } from 'drizzle-orm';
import { Router } from 'express';
import {
  esquemaCadastro,
  esquemaLogin,
  esquemaPerfil,
  esquemaTrocaSenha,
  type UsuarioSessao,
} from '@plataforma/compartilhado';
import type { Banco } from '../../banco/conexao.ts';
import { usuarios } from '../../banco/esquema.ts';
import { ErroHttp, validar } from '../../erros.ts';
import { exigirSessao, usuarioAtual } from '../../seguranca/acesso.ts';
import { contarTentativa, zerarTentativas, type Regra } from '../../seguranca/limite.ts';
import { conferirSenha, gerarHash, simularConferencia } from '../../seguranca/senha.ts';
import {
  apagarCookie,
  criarSessao,
  encerrarSessao,
  encerrarSessoesDoUsuario,
  gravarCookie,
} from '../../seguranca/sessao.ts';
import { lerConfiguracoes } from '../configuracoes.ts';

/** Por pessoa e rede: freia a tentativa de adivinhar uma senha. */
const LOGIN_POR_CONTA: Regra = { nome: 'login-conta', maximo: 8, janelaMin: 15 };
/** Por rede: mais folgado, porque um escritório inteiro pode sair pelo mesmo IP. */
const LOGIN_POR_REDE: Regra = { nome: 'login-rede', maximo: 60, janelaMin: 15 };
const CADASTRO_POR_REDE: Regra = { nome: 'cadastro-rede', maximo: 10, janelaMin: 60 };
const TROCA_DE_SENHA: Regra = { nome: 'troca-senha', maximo: 8, janelaMin: 15 };

const CADASTRO_RECEBIDO =
  'Cadastro recebido. Assim que o administrador liberar, você poderá entrar com o e-mail e a senha que escolheu.';

export function rotasAutenticacao(banco: Banco): Router {
  const rotas = Router();

  rotas.get('/sessao', async (_req, res) => {
    const { cadastroAberto } = await lerConfiguracoes(banco);
    res.json({ usuario: res.locals.usuario ?? null, cadastroAberto });
  });

  rotas.post('/cadastro', async (req, res) => {
    const { cadastroAberto } = await lerConfiguracoes(banco);
    if (!cadastroAberto) {
      throw new ErroHttp(403, 'CADASTRO_FECHADO', 'O cadastro está fechado. Peça uma conta ao administrador.');
    }
    const dados = validar(esquemaCadastro, req.body);
    await contarTentativa(banco, CADASTRO_POR_REDE, req.ip ?? 'desconhecido');
    // A resposta é a mesma quando o e-mail já existe, para não revelar quem tem conta.
    const senhaHash = await gerarHash(dados.senha);
    await banco
      .insert(usuarios)
      .values({ nome: dados.nome, email: dados.email, senhaHash, perfil: 'aluno', situacao: 'pendente' })
      .onConflictDoNothing({ target: usuarios.email });
    res.status(202).json({ mensagem: CADASTRO_RECEBIDO });
  });

  rotas.post('/login', async (req, res) => {
    const { email, senha } = validar(esquemaLogin, req.body);
    const rede = req.ip ?? 'desconhecido';
    await contarTentativa(banco, LOGIN_POR_REDE, rede);
    await contarTentativa(banco, LOGIN_POR_CONTA, `${rede}:${email}`);

    const [conta] = await banco.select().from(usuarios).where(eq(usuarios.email, email));
    const confere = conta ? await conferirSenha(senha, conta.senhaHash) : await simularConferencia(senha);
    if (!conta || !confere) throw new ErroHttp(401, 'CREDENCIAIS', 'E-mail ou senha incorretos.');

    // Só depois da senha certa a situação da conta é revelada.
    if (conta.situacao === 'pendente') {
      throw new ErroHttp(403, 'CONTA_PENDENTE', 'Seu cadastro ainda aguarda a liberação do administrador.');
    }
    if (conta.situacao === 'inativo') {
      throw new ErroHttp(403, 'CONTA_INATIVA', 'Seu acesso está suspenso. Fale com o administrador.');
    }

    await zerarTentativas(banco, LOGIN_POR_CONTA, `${rede}:${email}`);
    const { token, expiraEm } = await criarSessao(banco, conta.id);
    gravarCookie(res, token, expiraEm);
    const usuario: UsuarioSessao = {
      id: conta.id,
      nome: conta.nome,
      email: conta.email,
      perfil: conta.perfil,
      senhaProvisoria: conta.senhaProvisoria,
    };
    res.json({ usuario });
  });

  rotas.post('/logout', async (_req, res) => {
    if (res.locals.token) await encerrarSessao(banco, res.locals.token);
    apagarCookie(res);
    res.status(204).end();
  });

  rotas.patch('/perfil', exigirSessao, async (req, res) => {
    const { nome } = validar(esquemaPerfil, req.body);
    const usuario = usuarioAtual(res.locals);
    await banco.update(usuarios).set({ nome }).where(eq(usuarios.id, usuario.id));
    res.json({ usuario: { ...usuario, nome } satisfies UsuarioSessao });
  });

  rotas.post('/senha', exigirSessao, async (req, res) => {
    const { senhaAtual, senhaNova } = validar(esquemaTrocaSenha, req.body);
    const usuario = usuarioAtual(res.locals);
    await contarTentativa(banco, TROCA_DE_SENHA, usuario.id);
    const [conta] = await banco
      .select({ senhaHash: usuarios.senhaHash })
      .from(usuarios)
      .where(eq(usuarios.id, usuario.id));
    if (!conta || !(await conferirSenha(senhaAtual, conta.senhaHash))) {
      throw new ErroHttp(400, 'SENHA_ATUAL', 'A senha atual está incorreta.', {
        senhaAtual: 'A senha atual está incorreta.',
      });
    }
    const senhaHash = await gerarHash(senhaNova);
    await banco.transaction(async (tx) => {
      await tx.update(usuarios).set({ senhaHash, senhaProvisoria: false }).where(eq(usuarios.id, usuario.id));
      await encerrarSessoesDoUsuario(tx, usuario.id, res.locals.token);
    });
    await zerarTentativas(banco, TROCA_DE_SENHA, usuario.id);
    res.json({ usuario: { ...usuario, senhaProvisoria: false } satisfies UsuarioSessao });
  });

  return rotas;
}
