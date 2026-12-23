import { X } from 'lucide-react';
import { useEffect, useId, useRef, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react';

interface Base {
  rotulo: string;
  erro?: string | undefined;
  ajuda?: ReactNode;
}

function Moldura({ id, rotulo, erro, ajuda, children }: Base & { id: string; children: ReactNode }) {
  return (
    <div className="campo">
      <label htmlFor={id}>{rotulo}</label>
      {children}
      {ajuda && <span className="ajuda" id={`${id}-ajuda`}>{ajuda}</span>}
      {erro && <span className="erro" id={`${id}-erro`}>{erro}</span>}
    </div>
  );
}

const ligar = (id: string, erro?: string, ajuda?: ReactNode) => ({
  id,
  'aria-invalid': erro ? true : undefined,
  'aria-describedby': [ajuda && `${id}-ajuda`, erro && `${id}-erro`].filter(Boolean).join(' ') || undefined,
});

export function Campo({ rotulo, erro, ajuda, ...resto }: Base & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <Moldura {...{ id, rotulo, erro, ajuda }}>
      <input {...ligar(id, erro, ajuda)} {...resto} />
    </Moldura>
  );
}

export function CampoTexto({ rotulo, erro, ajuda, ...resto }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <Moldura {...{ id, rotulo, erro, ajuda }}>
      <textarea rows={3} {...ligar(id, erro, ajuda)} {...resto} />
    </Moldura>
  );
}

interface PropsEscolha<T extends string> extends Base {
  valor: T;
  opcoes: Record<T, string>;
  aoMudar: (valor: T) => void;
  disabled?: boolean;
}

export function Escolha<T extends string>({ rotulo, erro, ajuda, valor, opcoes, aoMudar, disabled }: PropsEscolha<T>) {
  const id = useId();
  return (
    <Moldura {...{ id, rotulo, erro, ajuda }}>
      <select {...ligar(id, erro, ajuda)} value={valor} disabled={disabled} onChange={(e) => aoMudar(e.target.value as T)}>
        {Object.entries<string>(opcoes).map(([v, r]) => (
          <option key={v} value={v}>{r}</option>
        ))}
      </select>
    </Moldura>
  );
}

export function Marcar({ rotulo, marcado, aoMudar, disabled }: { rotulo: string; marcado: boolean; aoMudar: (v: boolean) => void; disabled?: boolean }) {
  return (
    <label className="marcar">
      <input type="checkbox" checked={marcado} disabled={disabled} onChange={(e) => aoMudar(e.target.checked)} />
      {rotulo}
    </label>
  );
}

/** Janela nativa: prende o foco, fecha com Esc e devolve o foco ao fechar. */
export function Janela({ titulo, aoFechar, children }: { titulo: string; aoFechar: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const janela = ref.current;
    janela?.showModal();
    return () => janela?.close();
  }, []);
  return (
    <dialog ref={ref} className="janela" aria-labelledby={id} onCancel={(e) => { e.preventDefault(); aoFechar(); }}>
      <div className="topo">
        <h2 id={id}>{titulo}</h2>
        <button type="button" className="icone" aria-label="Fechar" onClick={aoFechar}><X size={22} /></button>
      </div>
      {children}
    </dialog>
  );
}

interface PropsConfirmar {
  titulo: string;
  texto: ReactNode;
  acao: string;
  ocupado?: boolean;
  erro?: string | undefined;
  aoConfirmar: () => void;
  aoFechar: () => void;
}

export function Confirmar({ titulo, texto, acao, ocupado, erro, aoConfirmar, aoFechar }: PropsConfirmar) {
  return (
    <Janela titulo={titulo} aoFechar={aoFechar}>
      <div className="formulario">
        <div>{texto}</div>
        {erro && <p className="aviso erro" role="alert">{erro}</p>}
        <div className="acoes fim">
          <button type="button" className="botao secundario" onClick={aoFechar}>Cancelar</button>
          <button type="button" className="botao perigo" disabled={ocupado} onClick={aoConfirmar}>{acao}</button>
        </div>
      </div>
    </Janela>
  );
}
