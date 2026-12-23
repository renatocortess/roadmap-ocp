import { lazy } from 'react';
import { createBrowserRouter, isRouteErrorResponse, Link, Navigate, Outlet, useLocation, useRouteError } from 'react-router';
import { useSessao } from './api/consultas.ts';
import { Carregando, Falha, Vazio } from './componentes/Basicos.tsx';
import { Estrutura, EstruturaAdmin } from './componentes/Estrutura.tsx';
import { Cadastro, Entrar } from './paginas/Entrada.tsx';
import Painel from './paginas/Painel.tsx';

const Modulos = lazy(() => import('./paginas/Modulos.tsx'));
const Modulo = lazy(() => import('./paginas/Modulo.tsx'));
const Aula = lazy(() => import('./paginas/Aula.tsx'));
const Progresso = lazy(() => import('./paginas/Progresso.tsx'));
const Perfil = lazy(() => import('./paginas/Perfil.tsx'));
const Busca = lazy(() => import('./paginas/Busca.tsx'));
const Resumo = lazy(() => import('./paginas/admin/Resumo.tsx'));
const ModulosAdmin = lazy(() => import('./paginas/admin/Modulos.tsx'));
const ModuloAdmin = lazy(() => import('./paginas/admin/Modulo.tsx'));
const AulaAdmin = lazy(() => import('./paginas/admin/Aula.tsx'));
const Usuarios = lazy(() => import('./paginas/admin/Usuarios.tsx'));
const Usuario = lazy(() => import('./paginas/admin/Usuario.tsx'));
const ProgressoAlunos = lazy(() => import('./paginas/admin/Progresso.tsx'));

/** A API confere o acesso em toda chamada. Aqui, a rota só evita mostrar a tela errada. */
function Protegida({ perfil }: { perfil?: 'admin' }) {
  const { data, error, refetch } = useSessao();
  const local = useLocation();
  if (!data) return error ? <Falha erro={error} tentar={() => void refetch()} /> : <Carregando />;
  if (!data.usuario) return <Navigate to="/entrar" replace state={{ de: local.pathname }} />;
  if (perfil && data.usuario.perfil !== perfil) return <Navigate to="/" replace />;
  return <Outlet />;
}

function SoVisitante() {
  const { data, error, refetch } = useSessao();
  const de = (useLocation().state as { de?: string } | null)?.de;
  if (!data) return error ? <Falha erro={error} tentar={() => void refetch()} /> : <Carregando />;
  return data.usuario ? <Navigate to={de ?? '/'} replace /> : <Outlet />;
}

function NaoEncontrada() {
  return <Vazio titulo="Esta página não existe"><Link className="botao" to="/">Voltar ao início</Link></Vazio>;
}

function ErroNaRota() {
  const erro = useRouteError();
  if (isRouteErrorResponse(erro) && erro.status === 404) return <NaoEncontrada />;
  console.error(erro);
  return <Falha erro={new Error('A página não abriu como deveria.')} tentar={() => location.reload()} />;
}

export const roteador = createBrowserRouter([
  {
    ErrorBoundary: ErroNaRota,
    children: [
      {
        Component: SoVisitante,
        children: [
          { path: 'entrar', Component: Entrar },
          { path: 'cadastro', Component: Cadastro },
        ],
      },
      {
        Component: Protegida,
        children: [
          {
            Component: Estrutura,
            children: [
              { index: true, Component: Painel },
              { path: 'modulos', Component: Modulos },
              { path: 'modulos/:slug', Component: Modulo },
              { path: 'modulos/:slug/aulas/:aula', Component: Aula },
              { path: 'progresso', Component: Progresso },
              { path: 'perfil', Component: Perfil },
              { path: 'busca', Component: Busca },
              {
                path: 'admin',
                element: <Protegida perfil="admin" />,
                children: [
                  {
                    Component: EstruturaAdmin,
                    children: [
                      { index: true, Component: Resumo },
                      { path: 'modulos', Component: ModulosAdmin },
                      { path: 'modulos/:id', Component: ModuloAdmin },
                      { path: 'trilhas/:trilha/nova-aula', Component: AulaAdmin },
                      { path: 'aulas/:id', Component: AulaAdmin },
                      { path: 'usuarios', Component: Usuarios },
                      { path: 'usuarios/:id', Component: Usuario },
                      { path: 'progresso', Component: ProgressoAlunos },
                    ],
                  },
                ],
              },
              { path: '*', Component: NaoEncontrada },
            ],
          },
        ],
      },
    ],
  },
]);
