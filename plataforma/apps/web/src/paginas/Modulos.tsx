import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { ROTULO_SITUACAO_AULA, SITUACOES_AULA, type SituacaoAula } from '@plataforma/compartilhado';
import { consultas } from '../api/consultas.ts';
import { Cabecalho, Consultado, Vazio } from '../componentes/Basicos.tsx';
import { CartaoModulo } from '../componentes/CartaoModulo.tsx';

const ROTULO = { ...ROTULO_SITUACAO_AULA, pendente: 'Não iniciados', concluida: 'Concluídos', todos: 'Todos' };

export default function Modulos() {
  const [filtro, setFiltro] = useState<SituacaoAula | 'todos'>('todos');
  return (
    <>
      <Cabecalho titulo="Módulos" texto="Cada módulo tem sua trilha, do básico ao avançado. A ordem abaixo é a sugerida, mas você pode abrir qualquer um." />
      <Consultado consulta={useQuery(consultas.modulos)}>
        {(modulos) => {
          const lista = filtro === 'todos' ? modulos : modulos.filter((m) => m.situacao === filtro);
          return (
            <>
              <div className="acoes" role="group" aria-label="Filtrar módulos">
                {(['todos', ...SITUACOES_AULA] as const).map((s) => (
                  <button key={s} type="button" className={`botao ${s === filtro ? '' : 'secundario'}`} aria-pressed={s === filtro} onClick={() => setFiltro(s)}>
                    {ROTULO[s]}
                  </button>
                ))}
              </div>
              {lista.length > 0 ? <div className="grade">{lista.map((m) => <CartaoModulo key={m.id} modulo={m} />)}</div> : <Vazio titulo="Nenhum módulo nesta situação" />}
            </>
          );
        }}
      </Consultado>
    </>
  );
}
