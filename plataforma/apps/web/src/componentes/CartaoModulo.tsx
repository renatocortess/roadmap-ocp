import { Link } from 'react-router';
import { ROTULO_AREA, type ResumoModulo } from '@plataforma/compartilhado';
import { Barra, Sigla } from './Basicos.tsx';

export function CartaoModulo({ modulo }: { modulo: ResumoModulo }) {
  return (
    <Link to={`/modulos/${modulo.slug}`} className={`cartao modulo area-${modulo.area}`}>
      <div className="topo">
        <Sigla modulo={modulo} />
        <div><h3>{modulo.titulo}</h3><span className="mudo pequeno">{modulo.subtitulo}</span></div>
      </div>
      <p className="descricao">{modulo.descricao}</p>
      <div className="secao">
        <span className="mudo pequeno">{[ROTULO_AREA[modulo.area], modulo.periodo].filter(Boolean).join(', ')}</span>
        <Barra andamento={modulo} />
      </div>
    </Link>
  );
}
