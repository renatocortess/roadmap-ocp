import { useQuery } from '@tanstack/react-query';
import { consultas } from '../api/consultas.ts';
import { Atividade, Barra, Cabecalho, Consultado } from '../componentes/Basicos.tsx';
import { Historico } from '../componentes/Historico.tsx';
import { ProgressoModulos } from '../componentes/ProgressoModulos.tsx';

export default function Progresso() {
  return (
    <>
      <Cabecalho titulo="Seu progresso" />
      <Consultado consulta={useQuery(consultas.progresso)}>
        {({ geral, modulos, historico, atividade }) => (
          <>
            <Barra andamento={geral} rotulo={`${geral.aulasConcluidas} de ${geral.totalAulas} aulas em toda a plataforma`} />
            <Atividade dias={atividade} />
            <div className="lado-a-lado">
              <section className="secao"><h2>Por módulo</h2><ProgressoModulos modulos={modulos} /></section>
              <section className="secao"><h2>Aulas concluídas</h2><Historico itens={historico} /></section>
            </div>
          </>
        )}
      </Consultado>
    </>
  );
}
