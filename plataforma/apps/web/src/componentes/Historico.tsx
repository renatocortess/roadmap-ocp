import { Link } from 'react-router';
import type { Conquista } from '@plataforma/compartilhado';
import { formatarDataHora } from '../util/formato.ts';
import { Sigla } from './Basicos.tsx';

/** Aulas concluídas, da mais recente para a mais antiga. */
export function Historico({ itens }: { itens: (Conquista & { aluno?: { id: string; nome: string } })[] }) {
  if (itens.length === 0) return <p className="mudo">Nenhuma aula concluída ainda.</p>;
  return (
    <ul className="lista">
      {itens.map(({ aula, concluidaEm, aluno }) => (
        <li className="cartao item" key={`${aluno?.id}${aula.modulo.slug}/${aula.slug}`}>
          <Sigla modulo={aula.modulo} menor />
          <div className="principal">
            <Link to={`/modulos/${aula.modulo.slug}/aulas/${aula.slug}`}>{aula.titulo}</Link>
            <div className="mudo pequeno">{aluno ? `${aluno.nome}, ` : ''}{aula.modulo.titulo}, {formatarDataHora(concluidaEm)}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
