import { useQuery } from '@tanstack/react-query';
import { useDeferredValue } from 'react';
import { Link, useSearchParams } from 'react-router';
import { ROTULO_NIVEL } from '@plataforma/compartilhado';
import { consultas } from '../api/consultas.ts';
import { Cabecalho, Consultado, Sigla, Vazio } from '../componentes/Basicos.tsx';
import { Campo } from '../componentes/Formulario.tsx';

export default function Busca() {
  const [parametros, setParametros] = useSearchParams();
  const texto = parametros.get('q') ?? '';
  const termo = useDeferredValue(texto.trim());
  const consulta = useQuery(consultas.busca(termo));
  return (
    <>
      <Cabecalho titulo="Buscar" />
      <Campo rotulo="O que você procura?" type="search" value={texto} ajuda="Exemplo: JOIN, gatilho, branch" onChange={(e) => setParametros(e.target.value ? { q: e.target.value } : {}, { replace: true })} />
      {termo.length >= 2 && (
        <Consultado consulta={consulta}>
          {({ aulas, modulos }) => aulas.length + modulos.length === 0 ? <Vazio titulo={`Nada encontrado para "${termo}"`}><p>Tente uma palavra mais curta ou o nome da tecnologia.</p></Vazio> : (
            <ul className="lista">
              {modulos.map((m) => <li className="cartao item" key={m.slug}><Sigla modulo={m} menor /><div className="principal"><Link to={`/modulos/${m.slug}`}>{m.titulo}</Link><div className="mudo pequeno">Módulo</div></div></li>)}
              {aulas.map((a) => <li className="cartao item" key={`${a.modulo.slug}/${a.slug}`}><Sigla modulo={a.modulo} menor /><div className="principal"><Link to={`/modulos/${a.modulo.slug}/aulas/${a.slug}`}>{a.titulo}</Link><div className="mudo pequeno">{a.modulo.titulo}, {ROTULO_NIVEL[a.nivel].toLowerCase()}</div><p className="pequeno">{a.resumo}</p></div></li>)}
            </ul>
          )}
        </Consultado>
      )}
    </>
  );
}
