import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { AulaAdmin, AulaDetalhada, ModuloAdminDetalhado } from '@plataforma/compartilhado';
import { semearConteudo } from '../../../scripts/banco/semear.ts';
import { aulaExemplo, CONTAS, moduloExemplo, prepararApi, VIDEO_INEXISTENTE } from './apoio.ts';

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

describe('administração do conteúdo e progresso', () => {
  let modulo: ModuloAdminDetalhado;
  let aula: AulaAdmin;

  it('cria módulo já com trilha e recusa endereço repetido', async () => {
    modulo = (await admin.post('/api/admin/modulos').send(moduloExemplo).expect(201)).body.modulo;
    expect(modulo.trilhas).toHaveLength(1);
    const repetido = await admin.post('/api/admin/modulos').send(moduloExemplo).expect(409);
    expect(repetido.body.erro.campos.slug).toBeTruthy();
  });
  it('cria aulas e recusa vídeo que não existe', async () => {
    const rota = `/api/admin/trilhas/${modulo.trilhas[0]!.id}/aulas`;
    aula = (await admin.post(rota).send(aulaExemplo).expect(201)).body.aula;
    expect(aula.videos[0]!.verificadoEm).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    const ruim = { ...aulaExemplo, slug: 'outra', videos: [{ ...aulaExemplo.videos[0], youtubeId: VIDEO_INEXISTENTE }] };
    expect((await admin.post(rota).send(ruim).expect(400)).body.erro.campos['videos.0.youtubeId']).toBeTruthy();
    await admin.post(rota).send({ ...aulaExemplo, slug: 'segunda-aula', titulo: 'Segunda aula' }).expect(201);
  });
  it('mostra o conteúdo ao aluno sem entregar o gabarito', async () => {
    const { body } = await aluno.get('/api/modulos/modulo-teste/aulas/primeira-aula').expect(200);
    expect(JSON.stringify(body)).not.toContain('"correta":true');
    expect(JSON.stringify(body)).not.toContain('Esta é a certa.');
  });
  it('só conclui a aula com acertos suficientes', async () => {
    const pergunta = `/api/exercicios/${aula.exercicios[0]!.id}/resposta`;
    const conclusao = `/api/aulas/${aula.id}/conclusao`;
    expect((await aluno.put(conclusao).expect(409)).body.erro.mensagem).toContain('pelo menos 1 de 1');
    await aluno.post(pergunta).send({ opcao: 1 }).expect(200);
    await aluno.put(conclusao).expect(409);
    expect((await aluno.get('/api/painel').expect(200)).body.geral.aulasConcluidas).toBe(0);
  });
  it('registra resposta e conclusão só para quem fez', async () => {
    const resposta = await aluno.post(`/api/exercicios/${aula.exercicios[0]!.id}/resposta`).send({ opcao: 0 }).expect(200);
    expect(JSON.stringify(resposta.body)).toContain('"correta":true');
    await aluno.put(`/api/aulas/${aula.id}/conclusao`).expect(200);
    expect((await aluno.get('/api/painel').expect(200)).body.geral).toMatchObject({ aulasConcluidas: 1, totalAulas: 2, percentual: 50 });
    const outro = await api.entrar('aluno2');
    expect((await outro.get('/api/painel').expect(200)).body.geral.aulasConcluidas).toBe(0);
  });
  it('o administrador acompanha o progresso', async () => {
    const { body } = await admin.get('/api/admin/progresso').expect(200);
    const linha = body.alunos.find((a: { email: string }) => a.email === CONTAS.aluno1.email);
    expect(linha.geral.percentual).toBe(50);
    expect(linha.porModulo[modulo.id]).toBe(1);
    const resumo = (await admin.get('/api/admin/resumo').expect(200)).body;
    expect(resumo).toMatchObject({ alunosAtivos: 2, aulasPublicadas: 2, percentualMedio: 25 });
    expect(resumo.recentes[0].aluno.nome).toBe('Aluno Um');
    const detalhe = (await admin.get(`/api/admin/usuarios/${linha.id}/progresso`).expect(200)).body;
    expect(detalhe.quiz).toEqual({ respondidas: 1, corretas: 1 });
  });
  it('editar a aula preserva o progresso', async () => {
    const { id: _id, atualizadoEm: _a, trilha: _t, modulo: _m, videos, referencias, ...resto } = aula;
    const limpar = <T extends { verificadoEm: string | null }>(l: T[]) => l.map(({ verificadoEm: _v, ...i }) => i);
    const dados = { ...resto, titulo: 'Título novo', videos: limpar(videos), referencias: limpar(referencias) };
    const salvo = (await admin.put(`/api/admin/aulas/${aula.id}`).send(dados).expect(200)).body.aula as AulaAdmin;
    expect(salvo.titulo).toBe('Título novo');
    expect(salvo.exercicios[0]!.id).toBe(aula.exercicios[0]!.id);
    expect((await aluno.get('/api/painel')).body.geral.aulasConcluidas).toBe(1);
  });
  it('reordena as aulas e esconde a que não está publicada', async () => {
    const trilha = (await admin.get(`/api/admin/modulos/${modulo.id}`)).body.modulo.trilhas[0];
    const ids = trilha.aulas.map((a: { id: string }) => a.id).toReversed();
    const rota = `/api/admin/trilhas/${trilha.id}/aulas/ordem`;
    expect((await admin.put(rota).send({ ids }).expect(200)).body.modulo.trilhas[0].aulas[0].slug).toBe('segunda-aula');
    await admin.put(rota).send({ ids: ids.slice(1) }).expect(409);
    await admin.patch(`/api/admin/aulas/${aula.id}/publicacao`).send({ publicada: false }).expect(200);
    await aluno.get('/api/modulos/modulo-teste/aulas/primeira-aula').expect(404);
  });
  it('exclui aula e módulo', async () => {
    await admin.delete(`/api/admin/aulas/${aula.id}`).expect(200);
    await admin.delete(`/api/admin/modulos/${modulo.id}`).expect(204);
    await aluno.get('/api/modulos/modulo-teste').expect(404);
  });
});

describe('conteúdo dos arquivos', () => {
  it('a atualização troca as perguntas e mantém a aula concluída', async () => {
    expect((await semearConteudo(api.banco)).modulosNovos).toBeGreaterThan(0);
    const rota = '/api/modulos/git/aulas/instalar-e-configurar';
    const antes = (await aluno.get(rota).expect(200)).body.aula as AulaDetalhada;
    for (const e of antes.exercicios) {
      for (let opcao = 0; opcao < e.opcoes!.length; opcao++) {
        const { body } = await aluno.post(`/api/exercicios/${e.id}/resposta`).send({ opcao }).expect(200);
        if (body.resposta.correta) break;
      }
    }
    await aluno.put(`/api/aulas/${antes.id}/conclusao`).expect(200);
    const { trilhas } = (await aluno.get('/api/modulos/git').expect(200)).body.modulo;
    await admin.patch(`/api/admin/trilhas/${trilhas[0].id}`).send({ titulo: 'Título antigo' }).expect(200);
    expect((await semearConteudo(api.banco, { atualizar: true })).aulasAtualizadas).toBeGreaterThan(100);
    const depois = (await aluno.get(rota).expect(200)).body.aula as AulaDetalhada;
    expect(depois).toMatchObject({ id: antes.id, situacao: 'concluida', trilha: { titulo: antes.trilha.titulo } });
    expect(depois.exercicios.every((e) => e.resposta === null)).toBe(true);
    await aluno.put(`/api/aulas/${antes.id}/conclusao`).expect(200);
  });
  it('entra uma vez só e respeita o que o administrador excluiu', async () => {
    expect(await semearConteudo(api.banco)).toEqual({ modulosNovos: 0, aulasNovas: 0, aulasAtualizadas: 0 });
    const { modulos } = (await admin.get('/api/admin/modulos')).body;
    await admin.delete(`/api/admin/modulos/${modulos[0].id}`).expect(204);
    expect((await semearConteudo(api.banco)).modulosNovos).toBe(0);
  });
});
