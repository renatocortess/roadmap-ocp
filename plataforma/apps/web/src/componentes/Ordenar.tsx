import { ArrowDown, ArrowUp } from 'lucide-react';

export function mover<T>(lista: readonly T[], de: number, para: number): T[] {
  const nova = [...lista];
  const [item] = nova.splice(de, 1);
  if (item !== undefined) nova.splice(para, 0, item);
  return nova;
}

interface Props<T> {
  lista: readonly T[];
  indice: number;
  nome: string;
  disabled?: boolean;
  aoMudar: (nova: T[]) => void;
}

/** Botões de subir e descer: funcionam igual com mouse, toque, teclado e leitor de tela. */
export function Ordenar<T>({ lista, indice, nome, disabled, aoMudar }: Props<T>) {
  return (
    <span style={{ display: 'inline-flex' }}>
      <button type="button" className="icone" aria-label={`Subir ${nome}`} disabled={disabled || indice === 0} onClick={() => aoMudar(mover(lista, indice, indice - 1))}><ArrowUp size={19} /></button>
      <button type="button" className="icone" aria-label={`Descer ${nome}`} disabled={disabled || indice === lista.length - 1} onClick={() => aoMudar(mover(lista, indice, indice + 1))}><ArrowDown size={19} /></button>
    </span>
  );
}
