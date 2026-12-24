import { CircleAlert, CircleCheck, CircleDashed, CircleDot, Info, LoaderCircle } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import {
  NOME_PLATAFORMA,
  NOME_COMPLEMENTAR,
  ROTULO_SITUACAO_AULA,
  type Andamento,
  type Area,
  type DiaDeAtividade,
  type SituacaoAula,
} from '@plataforma/compartilhado';
import { mensagemDe } from '../api/cliente.ts';
import { formatarDia, plural } from '../util/formato.ts';

export function useTitulo(titulo: string | undefined) {
  useEffect(() => {
    document.title = titulo ? `${titulo} · ${NOME_PLATAFORMA} ${NOME_COMPLEMENTAR}` : `${NOME_PLATAFORMA} ${NOME_COMPLEMENTAR}`;
  }, [titulo]);
}

export function Carregando() {
  return (
    <div className="carregando" role="status">
      <LoaderCircle className="girando" size={32} aria-hidden />
      <span className="so-leitor">Carregando</span>
    </div>
  );
}

export function Aviso({ tipo = 'info', children }: { tipo?: 'info' | 'erro' | 'ok' | 'rev'; children: ReactNode }) {
  const Icone = tipo === 'ok' ? CircleCheck : tipo === 'info' ? Info : CircleAlert;
  return (
    <div className={`aviso ${tipo}`} role={tipo === 'erro' ? 'alert' : 'status'}>
      <Icone size={20} aria-hidden />
      <div>{children}</div>
    </div>
  );
}

export function Falha({ erro, tentar }: { erro: unknown; tentar?: () => void }) {
  return (
    <div className="vazio">
      <CircleAlert size={36} aria-hidden />
      <h2>{mensagemDe(erro)}</h2>
      {tentar && (
        <button type="button" className="botao secundario" onClick={tentar}>
          Tentar de novo
        </button>
      )}
    </div>
  );
}

export function Vazio({ titulo, children }: { titulo: string; children?: ReactNode }) {
  return (
    <div className="vazio cartao">
      <h2>{titulo}</h2>
      {children}
    </div>
  );
}

interface Consulta<T> {
  data: T | undefined;
  error: unknown;
  refetch: () => unknown;
}

/** Carregando, erro ou conteúdo: o mesmo tratamento em todas as páginas. */
export function Consultado<T>({ consulta, children }: { consulta: Consulta<T>; children: (dados: T) => ReactNode }) {
  if (consulta.data !== undefined) return children(consulta.data);
  if (consulta.error) return <Falha erro={consulta.error} tentar={() => void consulta.refetch()} />;
  return <Carregando />;
}

export function Cabecalho({ titulo, texto, children }: { titulo: string; texto?: ReactNode; children?: ReactNode }) {
  useTitulo(titulo);
  return (
    <header className="cabecalho">
      <div>
        <h1>{titulo}</h1>
        {texto && <p className="mudo">{texto}</p>}
      </div>
      {children && <div className="acoes">{children}</div>}
    </header>
  );
}

export function Barra({ andamento, rotulo }: { andamento: Omit<Andamento, 'situacao'>; rotulo?: string }) {
  const { totalAulas, aulasConcluidas, percentual } = andamento;
  return (
    <div className={`barra ${percentual === 100 ? 'completa' : ''}`}>
      <div className="legenda num">
        <span>{rotulo ?? `${aulasConcluidas} de ${plural(totalAulas, 'aula', 'aulas')}`}</span>
        <span>{percentual}%</span>
      </div>
      <div
        className="trilho"
        role="progressbar"
        aria-valuenow={percentual}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={rotulo ?? 'Aulas concluídas'}
      >
        <div className="cheio" style={{ width: `${percentual}%` }} />
      </div>
    </div>
  );
}

const ICONE_SITUACAO = { pendente: CircleDashed, em_andamento: CircleDot, concluida: CircleCheck };
const TOM_SITUACAO = { pendente: '', em_andamento: 'acao', concluida: 'ok' };

export function IconeSituacao({ situacao }: { situacao: SituacaoAula }) {
  const Icone = ICONE_SITUACAO[situacao];
  return <Icone size={18} aria-label={ROTULO_SITUACAO_AULA[situacao]} />;
}

export function EtiquetaSituacao({ situacao }: { situacao: SituacaoAula }) {
  const Icone = ICONE_SITUACAO[situacao];
  return (
    <span className={`etiqueta ${TOM_SITUACAO[situacao]}`}>
      <Icone size={15} aria-hidden /> {ROTULO_SITUACAO_AULA[situacao]}
    </span>
  );
}

export function Sigla({ modulo, menor }: { modulo: { sigla: string; area: Area }; menor?: boolean }) {
  return (
    <span className={`sigla area-${modulo.area} ${menor ? 'menor' : ''}`} aria-hidden>
      {modulo.sigla}
    </span>
  );
}

export function Atividade({ dias, titulo = 'Aulas concluídas por dia' }: { dias: DiaDeAtividade[]; titulo?: string }) {
  const total = dias.reduce((n, d) => n + d.aulasConcluidas, 0);
  const maximo = Math.max(1, ...dias.map((d) => d.aulasConcluidas));
  const descrever = (d: DiaDeAtividade) => `${formatarDia(d.dia)}: ${plural(d.aulasConcluidas, 'aula', 'aulas')}`;
  return (
    <section className="cartao secao">
      <div>
        <h2>{titulo}</h2>
        <p className="mudo pequeno">
          {total === 0
            ? 'Nenhuma aula concluída nas últimas 4 semanas.'
            : `${plural(total, 'aula concluída', 'aulas concluídas')} nas últimas 4 semanas.`}
        </p>
      </div>
      {total > 0 && (
        <div className="atividade">
          <div className="colunas" aria-hidden>
            {dias.map((d) => (
              <div className="coluna" key={d.dia}>
                {d.aulasConcluidas > 0 && <i style={{ height: `${(d.aulasConcluidas / maximo) * 100}%` }} />}
                <span>{descrever(d)}</span>
              </div>
            ))}
          </div>
          <div className="eixo" aria-hidden>
            <span>{formatarDia(dias[0]!.dia)}</span>
            <span>Máximo em um dia: {maximo}</span>
            <span>Hoje</span>
          </div>
          <ul className="so-leitor">
            {dias.filter((d) => d.aulasConcluidas > 0).map((d) => <li key={d.dia}>{descrever(d)}</li>)}
          </ul>
        </div>
      )}
    </section>
  );
}
