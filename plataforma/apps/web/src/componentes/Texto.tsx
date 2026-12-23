import { Check, Copy } from 'lucide-react';
import { useRef, useState, type ComponentProps } from 'react';
import Markdown, { type Components } from 'react-markdown';
import { Link } from 'react-router';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';
import { linguagens } from '../util/realce.ts';

function BlocoCodigo(props: ComponentProps<'pre'>) {
  const ref = useRef<HTMLPreElement>(null);
  const [copiado, setCopiado] = useState(false);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(ref.current?.textContent ?? '');
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      // Sem permissão para a área de transferência: a pessoa ainda pode selecionar o texto.
    }
  };
  return (
    <div className="bloco-codigo">
      <pre ref={ref} tabIndex={0}>{props.children}</pre>
      <button type="button" className="icone" aria-label={copiado ? 'Código copiado' : 'Copiar código'} onClick={() => void copiar()}>
        {copiado ? <Check size={18} /> : <Copy size={18} />}
      </button>
    </div>
  );
}

const componentes: Components = {
  pre: ({ children }) => <BlocoCodigo>{children}</BlocoCodigo>,
  table: ({ children }) => <div className="tabela"><table>{children}</table></div>,
  a: ({ href = '', children }) =>
    href.startsWith('/') ? <Link to={href}>{children}</Link>
    : href.startsWith('#') ? <a href={href}>{children}</a>
    : <a href={href} target="_blank" rel="noreferrer">{children}</a>,
};

/** Markdown das aulas. HTML embutido não é interpretado, então o texto não injeta código na página. */
export default function Texto({ children }: { children: string }) {
  return (
    <div className="prosa">
      <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[[rehypeHighlight, { languages: linguagens }]]} components={componentes}>
        {children}
      </Markdown>
    </div>
  );
}
