import { Link } from 'react-router';
import type { ProgressoDetalhado } from '@plataforma/compartilhado';
import { Barra, IconeSituacao, Sigla } from './Basicos.tsx';

export function ProgressoModulos({ modulos }: { modulos: ProgressoDetalhado['modulos'] }) {
  return (
    <div className="lista">
      {modulos.map((m) => (
        <div className="cartao secao" key={m.id}>
          <div className="modulo"><div className="topo"><Sigla modulo={m} menor /><h3><Link to={`/modulos/${m.slug}`}>{m.titulo}</Link></h3></div></div>
          <Barra andamento={m} />
          <details>
            <summary>Ver aulas</summary>
            <ul className="lista-aulas">
              {m.aulas.map((a) => <li key={a.id}><Link to={`/modulos/${m.slug}/aulas/${a.slug}`}><IconeSituacao situacao={a.situacao} />{a.titulo}</Link></li>)}
            </ul>
          </details>
        </div>
      ))}
    </div>
  );
}
