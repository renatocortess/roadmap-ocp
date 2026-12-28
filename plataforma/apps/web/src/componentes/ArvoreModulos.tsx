import { Check } from 'lucide-react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import type { ResumoModulo } from '@plataforma/compartilhado';
import { Sigla } from './Basicos.tsx';

interface Nivel {
  periodo: string;
  modulos: ResumoModulo[];
}

/** Junta os módulos pelo período, na ordem da jornada. Módulos sem período ficam num nível próprio. */
function agrupar(modulos: ResumoModulo[]): Nivel[] {
  const niveis: Nivel[] = [];
  for (const m of [...modulos].sort((a, b) => a.ordem - b.ordem)) {
    const ultimo = niveis.at(-1);
    if (ultimo && m.periodo && ultimo.periodo === m.periodo) ultimo.modulos.push(m);
    else niveis.push({ periodo: m.periodo, modulos: [m] });
  }
  return niveis;
}

/** Roadmap em árvore: o tronco segue a ordem de aprendizado e cada período abre os seus módulos. */
export function ArvoreModulos({ modulos }: { modulos: ResumoModulo[] }) {
  const niveis = agrupar(modulos);
  const atual = niveis.flatMap((n) => n.modulos).find((m) => m.situacao !== 'concluida');

  return (
    <ol className="arvore" aria-label="Roadmap dos módulos, em ordem de aprendizado">
      {niveis.map((nivel, i) => {
        const concluido = nivel.modulos.every((m) => m.situacao === 'concluida');
        const temAtual = nivel.modulos.some((m) => m === atual);
        return (
          <li key={`${i}-${nivel.periodo}`} className={`nivel ${concluido ? 'concluida' : ''} ${temAtual ? 'atual' : ''}`}>
            <div className="tronco">
              <span className="marco" aria-hidden>{concluido ? <Check size={20} /> : i + 1}</span>
              <span className="periodo">{nivel.periodo || `Etapa ${i + 1}`}</span>
            </div>
            <ul className="ramos" style={{ '--n': nivel.modulos.length } as CSSProperties}>
              {nivel.modulos.map((m) => (
                <li key={m.id} className={`no area-${m.area} ${m.situacao} ${m === atual ? 'atual' : ''}`}>
                  <Link to={`/modulos/${m.slug}`} className="cartao">
                    <Sigla modulo={m} menor />
                    <span className="texto">
                      <strong>{m.titulo}</strong>
                      <span className="mudo pequeno">{m.subtitulo}</span>
                      <span className="andamento pequeno num">
                        {m.situacao === 'concluida' ? 'Concluído' : `${m.aulasConcluidas} de ${m.totalAulas} aulas`}
                        {m === atual && <span className="aqui">Você está aqui</span>}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
