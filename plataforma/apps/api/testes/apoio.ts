import request from 'supertest';
import { criarApp } from '../src/app.ts';
import { conectarPGlite } from '../src/banco/conexao.ts';
import type { ConsultarVideo } from '../src/servicos/youtube.ts';
import { semearUsuarios } from '../../../scripts/banco/semear.ts';

/** Contas só dos testes, gravadas em um banco que existe apenas na memória. */
export const CONTAS = {
  admin: { email: 'admin@example.com', senha: 'senha-de-teste-admin' },
  aluno1: { email: 'aluno1@example.com', senha: 'senha-de-teste-um' },
  aluno2: { email: 'aluno2@example.com', senha: 'senha-de-teste-dois' },
};

export const ambienteDeContas = {
  ADMIN_NOME: 'Administrador',
  ADMIN_EMAIL: CONTAS.admin.email,
  ADMIN_SENHA: CONTAS.admin.senha,
  ALUNO1_NOME: 'Aluno Um',
  ALUNO1_EMAIL: CONTAS.aluno1.email,
  ALUNO1_SENHA: CONTAS.aluno1.senha,
  ALUNO2_NOME: 'Aluno Dois',
  ALUNO2_EMAIL: CONTAS.aluno2.email,
  ALUNO2_SENHA: CONTAS.aluno2.senha,
};

export const VIDEO_INEXISTENTE = 'AAAAAAAAAAA';

const consultarVideo: ConsultarVideo = async (youtubeId) =>
  youtubeId === VIDEO_INEXISTENTE
    ? { situacao: 'recusado' }
    : { situacao: 'ok', video: { youtubeId, titulo: 'Vídeo', canal: 'Canal', miniatura: '' } };

export async function prepararApi() {
  const conexao = await conectarPGlite();
  await conexao.migrar();
  await semearUsuarios(conexao.banco, ambienteDeContas);
  const app = criarApp({ banco: conexao.banco, consultarVideo });
  const entrar = async (conta: keyof typeof CONTAS) => {
    const agente = request.agent(app);
    await agente.post('/api/auth/login').send(CONTAS[conta]).expect(200);
    return agente;
  };
  return { ...conexao, app, entrar, visitante: () => request(app) };
}

export const aulaExemplo = {
  slug: 'primeira-aula',
  titulo: 'Primeira aula',
  resumo: 'Resumo da primeira aula.',
  nivel: 'basico',
  tipo: 'aula',
  duracaoMin: 30,
  objetivos: ['Entender o começo'],
  conteudo: '## Começo',
  publicada: true,
  videos: [
    { youtubeId: 'dQw4w9WgXcQ', titulo: 'Vídeo da aula', canal: 'Canal', idioma: 'pt', duracaoSeg: 60, descricao: 'Mostra o começo do assunto.' },
  ],
  referencias: [
    { titulo: 'Documentação', url: 'https://example.com/doc', descricao: 'Texto oficial sobre o assunto.', tipo: 'documentacao' },
  ],
  exercicios: [
    {
      tipo: 'quiz',
      enunciado: 'Qual é a alternativa certa?',
      opcoes: [
        { texto: 'A certa', correta: true, explicacao: 'Esta é a certa.' },
        { texto: 'A errada', correta: false, explicacao: 'Esta é a errada.' },
      ],
    },
  ],
};

export const moduloExemplo = {
  slug: 'modulo-teste',
  titulo: 'Módulo de teste',
  sigla: 'MT',
  subtitulo: 'Usado nos testes',
  descricao: 'Módulo criado pelos testes automáticos.',
  area: 'base',
  publicado: true,
};
