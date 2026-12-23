import { useState } from 'react';
import { gerarSlug, ROTULO_AREA, type Area, type DadosModuloNovo } from '@plataforma/compartilhado';
import { camposDe, mensagemDe } from '../../api/cliente.ts';
import { Aviso } from '../../componentes/Basicos.tsx';
import { Campo, CampoTexto, Escolha, Marcar } from '../../componentes/Formulario.tsx';
import { emLinhas } from './listas.ts';

interface Props {
  inicial?: DadosModuloNovo;
  acao: string;
  erro: unknown;
  ocupado: boolean;
  aoSalvar: (dados: DadosModuloNovo) => void;
}

export function FormularioModulo({ inicial, acao, erro, ocupado, aoSalvar }: Props) {
  const [d, setD] = useState({
    titulo: '', slug: '', sigla: '', subtitulo: '', descricao: '', periodo: '', certificacao: '', publicado: false,
    ...inicial,
    area: inicial?.area ?? ('base' as Area),
    conectaCom: inicial?.conectaCom?.join('\n') ?? '',
    termosPesquisa: inicial?.termosPesquisa?.join('\n') ?? '',
  });
  const [slugManual, setSlugManual] = useState(Boolean(inicial));
  const mudar = (parte: Partial<typeof d>) => setD((atual) => ({ ...atual, ...parte }));
  const campos = camposDe(erro);
  const erroDe = (nome: string) => Object.entries(campos).find(([c]) => c === nome || c.startsWith(`${nome}.`))?.[1];
  return (
    <form
      className="formulario"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        aoSalvar({ ...d, conectaCom: emLinhas(d.conectaCom), termosPesquisa: emLinhas(d.termosPesquisa) });
      }}
    >
      {erro ? <Aviso tipo="erro">{mensagemDe(erro)}</Aviso> : null}
      <div className="duas">
        <Campo rotulo="Título" value={d.titulo} erro={erroDe('titulo')} onChange={(e) => mudar({ titulo: e.target.value, ...(slugManual ? {} : { slug: gerarSlug(e.target.value) }) })} />
        <Campo rotulo="Endereço" value={d.slug} erro={erroDe('slug')} ajuda={`Aparece no link: /modulos/${d.slug || 'endereco'}`} onChange={(e) => { setSlugManual(true); mudar({ slug: e.target.value }); }} />
      </div>
      <div className="duas">
        <Campo rotulo="Subtítulo" value={d.subtitulo} erro={erroDe('subtitulo')} onChange={(e) => mudar({ subtitulo: e.target.value })} />
        <Campo rotulo="Sigla" maxLength={4} value={d.sigla} erro={erroDe('sigla')} ajuda="Até 4 letras, no ícone do módulo." onChange={(e) => mudar({ sigla: e.target.value })} />
      </div>
      <CampoTexto rotulo="Descrição" rows={4} value={d.descricao} erro={erroDe('descricao')} onChange={(e) => mudar({ descricao: e.target.value })} />
      <div className="duas">
        <Escolha rotulo="Área" valor={d.area} opcoes={ROTULO_AREA} erro={erroDe('area')} aoMudar={(area) => mudar({ area })} />
        <Campo rotulo="Período (opcional)" value={d.periodo} erro={erroDe('periodo')} ajuda="Exemplo: Semanas 2–3" onChange={(e) => mudar({ periodo: e.target.value })} />
      </div>
      <details open={Boolean(erroDe('certificacao') || erroDe('conectaCom') || erroDe('termosPesquisa')) || undefined}>
        <summary>Mais opções</summary>
        <div className="formulario">
          <CampoTexto rotulo="Certificação" value={d.certificacao} erro={erroDe('certificacao')} onChange={(e) => mudar({ certificacao: e.target.value })} />
          <CampoTexto rotulo="Termos de pesquisa" value={d.termosPesquisa} erro={erroDe('termosPesquisa')} ajuda="Um por linha. Aparecem na caixa Travou?" onChange={(e) => mudar({ termosPesquisa: e.target.value })} />
          <CampoTexto rotulo="Conecta com" value={d.conectaCom} erro={erroDe('conectaCom')} ajuda="Endereço de outros módulos, um por linha." onChange={(e) => mudar({ conectaCom: e.target.value })} />
        </div>
      </details>
      <Marcar rotulo="Publicado: os alunos podem ver" marcado={d.publicado} aoMudar={(publicado) => mudar({ publicado })} />
      <div className="acoes fim"><button className="botao" disabled={ocupado}>{acao}</button></div>
    </form>
  );
}
