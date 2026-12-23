import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { ModuloAdminDetalhado } from '@plataforma/compartilhado';
import { api } from './cliente.ts';
import { consultas } from './consultas.ts';

type Pedido = [caminho: string, metodo: 'POST' | 'PUT' | 'PATCH' | 'DELETE', corpo?: unknown];

/** Alteração feita pelo administrador. Ao terminar, as telas que dependem dela são relidas. */
export function useAcaoAdmin<T = unknown>(aoConcluir?: (resposta: T) => void) {
  const cliente = useQueryClient();
  return useMutation({
    mutationFn: (pedido: Pedido) => api<T>(...pedido),
    onSuccess: async (resposta) => {
      const modulo = (resposta as { modulo?: ModuloAdminDetalhado } | undefined)?.modulo;
      if (modulo) cliente.setQueryData(consultas.admin.modulo(modulo.id).queryKey, modulo);
      aoConcluir?.(resposta);
      void cliente.invalidateQueries({ queryKey: ['estudo'] });
      await cliente.invalidateQueries({ queryKey: ['admin'], predicate: (q) => q.queryKey[1] !== 'aula' });
    },
  });
}
