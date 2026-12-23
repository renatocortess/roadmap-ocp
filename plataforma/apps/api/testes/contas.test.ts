import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { usuarios } from '../src/banco/esquema.ts';
import { lerContasIniciais, semearUsuarios } from '../../../scripts/banco/semear.ts';
import { ambienteDeContas, CONTAS, moduloExemplo, prepararApi } from './apoio.ts';

type Api = Awaited<ReturnType<typeof prepararApi>>;
type Agente = Awaited<ReturnType<Api['entrar']>>;
let api: Api;
let admin: Agente;
let aluno: Agente;

beforeAll(async () => {
  api = await prepararApi();
  [admin, aluno] = await Promise.all([api.entrar('admin'), api.entrar('aluno1')]);
});
afterAll(() => api.encerrar());

describe('contas iniciais', () => {
  it('são exatamente três: um administrador e dois alunos, sem senha legível', async () => {
    const linhas = await api.banco.select().from(usuarios);
    expect(linhas.map((u) => u.perfil).sort()).toEqual(['admin', 'aluno', 'aluno']);
    const senhas = Object.values(CONTAS).map((c) => c.senha);
    expect(linhas.every((u) => !senhas.some((s) => u.senhaHash.includes(s)))).toBe(true);
  });
  it('não são recriadas', async () => expect(await semearUsuarios(api.banco, ambienteDeContas)).toBe(0));
  it('exigem as variáveis, sem mostrar o valor da senha no erro', () => {
    expect(() => lerContasIniciais({})).toThrow(/ADMIN_EMAIL/);
    expect(() => lerContasIniciais({ ...ambienteDeContas, ADMIN_SENHA: 'curta1' })).toThrow(/^(?![\s\S]*curta1)[\s\S]*ADMIN_SENHA/);
  });
});

describe('acesso', () => {
  it('recusa visitante e senha errada', async () => {
    await api.visitante().get('/api/painel').expect(401);
    await api.visitante().get('/api/admin/usuarios').expect(401);
    await api.visitante().post('/api/auth/login').send({ ...CONTAS.aluno2, senha: 'senha-incorreta' }).expect(401);
  });
  it('recusa aluno na administração', async () => {
    for (const rota of ['resumo', 'usuarios', 'modulos', 'progresso', 'configuracoes']) {
      await aluno.get(`/api/admin/${rota}`).expect(403);
    }
    await aluno.post('/api/admin/modulos').send(moduloExemplo).expect(403);
  });
  it('recusa pedidos vindos de outro site', async () => {
    await api.visitante().post('/api/auth/login').set('Origin', 'https://malicioso.example').send(CONTAS.aluno1).expect(403);
  });
  it('encerra a sessão no logout', async () => {
    const agente = await api.entrar('aluno2');
    await agente.get('/api/painel').expect(200);
    await agente.post('/api/auth/logout').expect(204);
    await agente.get('/api/painel').expect(401);
  });
  it('cadastro público espera a liberação do administrador', async () => {
    const nova = { nome: 'Pessoa Nova', email: 'nova@example.com', senha: 'senha-de-teste-nova' };
    await api.visitante().post('/api/auth/cadastro').send(nova).expect(202);
    const login = () => api.visitante().post('/api/auth/login').send({ email: nova.email, senha: nova.senha });
    expect((await login()).status).toBe(403);
    const { body } = await admin.get('/api/admin/usuarios').expect(200);
    const id = body.usuarios.find((u: { email: string }) => u.email === nova.email).id;
    await admin.patch(`/api/admin/usuarios/${id}`).send({ situacao: 'ativo' }).expect(200);
    expect((await login()).status).toBe(200);
    await admin.delete(`/api/admin/usuarios/${id}`).expect(204);
  });
});

describe('gestão de usuários', () => {
  it('protege o único administrador', async () => {
    const eu = (await admin.get('/api/admin/usuarios')).body.usuarios.find((u: { perfil: string }) => u.perfil === 'admin');
    await admin.patch(`/api/admin/usuarios/${eu.id}`).send({ perfil: 'aluno' }).expect(409);
    await admin.delete(`/api/admin/usuarios/${eu.id}`).expect(409);
  });
  it('cria conta com senha provisória e a troca encerra as sessões', async () => {
    const dados = { nome: 'Conta Criada', email: 'criada@example.com', perfil: 'aluno' };
    const { body } = await admin.post('/api/admin/usuarios').send(dados).expect(201);
    const { default: request } = await import('supertest');
    const agente = request.agent(api.app);
    await agente.post('/api/auth/login').send({ email: dados.email, senha: body.senhaProvisoria }).expect(200);
    await admin.post(`/api/admin/usuarios/${body.usuario.id}/senha`).expect(200);
    await agente.get('/api/painel').expect(401);
    await admin.delete(`/api/admin/usuarios/${body.usuario.id}`).expect(204);
  });
});
