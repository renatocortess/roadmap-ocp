import { MutationCache, QueryCache, QueryClient, queryOptions, useQuery } from '@tanstack/react-query';
import type {
  AulaAdmin,
  AulaDetalhada,
  Configuracoes,
  ModuloAdmin,
  ModuloAdminDetalhado,
  ModuloDetalhado,
  Painel,
  ProgressoDetalhado,
  ProgressoDoAluno,
  ProgressoDosAlunos,
  ResultadoBusca,
  ResumoAdmin,
  ResumoModulo,
  UsuarioAdmin,
  UsuarioSessao,
} from '@plataforma/compartilhado';
import { api, ErroApi } from './cliente.ts';

export interface Sessao {
  usuario: UsuarioSessao | null;
  cadastroAberto: boolean;
}

/** Sessão vencida em qualquer chamada: relê a sessão, e a rota leva para a tela de entrada. */
const aoFalhar = (erro: Error) => {
  if (erro instanceof ErroApi && erro.status === 401 && erro.codigo !== 'CREDENCIAIS') {
    void clienteConsultas.invalidateQueries({ queryKey: ['sessao'] });
  }
};

export const clienteConsultas: QueryClient = new QueryClient({
  queryCache: new QueryCache({ onError: aoFalhar }),
  mutationCache: new MutationCache({ onError: aoFalhar }),
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: (vezes, erro) => vezes < 2 && !(erro instanceof ErroApi && erro.status >= 400 && erro.status < 500),
    },
  },
});

export const consultas = {
  sessao: queryOptions({ queryKey: ['sessao'], queryFn: () => api<Sessao>('/auth/sessao'), staleTime: 300_000 }),
  painel: queryOptions({ queryKey: ['estudo', 'painel'], queryFn: () => api<Painel>('/painel') }),
  progresso: queryOptions({ queryKey: ['estudo', 'progresso'], queryFn: () => api<ProgressoDetalhado>('/progresso') }),
  modulos: queryOptions({
    queryKey: ['estudo', 'modulos'],
    queryFn: async () => (await api<{ modulos: ResumoModulo[] }>('/modulos')).modulos,
  }),
  modulo: (slug: string) =>
    queryOptions({
      queryKey: ['estudo', 'modulo', slug],
      queryFn: async () => (await api<{ modulo: ModuloDetalhado }>(`/modulos/${encodeURIComponent(slug)}`)).modulo,
    }),
  aula: (slug: string, aula: string) =>
    queryOptions({
      queryKey: ['estudo', 'aula', slug, aula],
      queryFn: async () =>
        (await api<{ aula: AulaDetalhada }>(`/modulos/${encodeURIComponent(slug)}/aulas/${encodeURIComponent(aula)}`)).aula,
    }),
  busca: (termo: string) =>
    queryOptions({
      queryKey: ['estudo', 'busca', termo],
      queryFn: () => api<ResultadoBusca>(`/busca?q=${encodeURIComponent(termo)}`),
      enabled: termo.length >= 2,
    }),
  admin: {
    resumo: queryOptions({ queryKey: ['admin', 'resumo'], queryFn: () => api<ResumoAdmin>('/admin/resumo') }),
    modulos: queryOptions({
      queryKey: ['admin', 'modulos'],
      queryFn: async () => (await api<{ modulos: ModuloAdmin[] }>('/admin/modulos')).modulos,
    }),
    modulo: (id: string) =>
      queryOptions({
        queryKey: ['admin', 'modulo', id],
        queryFn: async () => (await api<{ modulo: ModuloAdminDetalhado }>(`/admin/modulos/${id}`)).modulo,
      }),
    aula: (id: string) =>
      queryOptions({
        queryKey: ['admin', 'aula', id],
        queryFn: async () => (await api<{ aula: AulaAdmin }>(`/admin/aulas/${id}`)).aula,
        // Um recarregamento automático apagaria o que está sendo editado.
        refetchOnWindowFocus: false,
      }),
    usuarios: queryOptions({
      queryKey: ['admin', 'usuarios'],
      queryFn: async () => (await api<{ usuarios: UsuarioAdmin[] }>('/admin/usuarios')).usuarios,
    }),
    progressoDoAluno: (id: string) =>
      queryOptions({
        queryKey: ['admin', 'usuario', id],
        queryFn: () => api<ProgressoDoAluno>(`/admin/usuarios/${id}/progresso`),
      }),
    progresso: queryOptions({ queryKey: ['admin', 'progresso'], queryFn: () => api<ProgressoDosAlunos>('/admin/progresso') }),
    configuracoes: queryOptions({
      queryKey: ['admin', 'configuracoes'],
      queryFn: () => api<Configuracoes>('/admin/configuracoes'),
    }),
  },
};

export const useSessao = () => useQuery(consultas.sessao);

/** Usuário das páginas internas, onde a rota já garantiu a sessão. */
export function useUsuario(): UsuarioSessao {
  const { data } = useSessao();
  if (!data?.usuario) throw new Error('Página interna aberta sem sessão.');
  return data.usuario;
}
