import { useQuery } from '@tanstack/react-query';
import { ExternalLink, Eye, EyeOff, Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { formatarMinutos, ROTULO_NIVEL, type ItemAulaAdmin, type TrilhaAdmin } from '@plataforma/compartilhado';
import { useAcaoAdmin } from '../../api/acoes.ts';
import { camposDe, mensagemDe } from '../../api/cliente.ts';
import { consultas } from '../../api/consultas.ts';
import { Aviso, Cabecalho, Consultado } from '../../componentes/Basicos.tsx';
import { Campo, CampoTexto, Confirmar, Janela, Marcar } from '../../componentes/Formulario.tsx';
import { Ordenar } from '../../componentes/Ordenar.tsx';
import { plural } from '../../util/formato.ts';
import { FormularioModulo } from './FormularioModulo.tsx';

type Aberta =
  | { tipo: 'editar' | 'excluir' }
  | { tipo: 'nova-trilha' }
  | { tipo: 'editar-trilha'; trilha: TrilhaAdmin }
  | { tipo: 'excluir-trilha'; trilha: TrilhaAdmin }
  | { tipo: 'excluir-aula'; aula: ItemAulaAdmin };

export default function Modulo() {
  const { id = '' } = useParams();
  const navegar = useNavigate();
  const [aberta, setAberta] = useState<Aberta | null>(null);
  const fechar = () => { setAberta(null); acao.reset(); };
  const acao = useAcaoAdmin(() => setAberta(null));
  const rapida = useAcaoAdmin();
  const excluir = useAcaoAdmin(() => void navegar('/admin/modulos', { replace: true }));
  const campos = camposDe(acao.error);
  const erro = acao.error ? mensagemDe(acao.error) : undefined;

  return (
    <Consultado consulta={useQuery(consultas.admin.modulo(id))}>
      {(m) => (
        <>
          <nav className="migalhas" aria-label="Você está em"><Link to="/admin/modulos">Módulos e aulas</Link><span>/</span><span>{m.titulo}</span></nav>
          <Cabecalho titulo={m.titulo} texto={m.descricao}>
            <Link className="botao secundario" to={`/modulos/${m.slug}`}><ExternalLink size={17} aria-hidden />Ver como aluno</Link>
            <button type="button" className="botao secundario" onClick={() => setAberta({ tipo: 'editar' })}><Pencil size={17} aria-hidden />Editar módulo</button>
            <button type="button" className="botao perigo" onClick={() => setAberta({ tipo: 'excluir' })}><Trash2 size={17} aria-hidden />Excluir</button>
          </Cabecalho>
          {!m.publicado && <Aviso tipo="rev">Este módulo é um rascunho. Os alunos ainda não veem.</Aviso>}
          {rapida.error && <Aviso tipo="erro">{mensagemDe(rapida.error)}</Aviso>}
          {m.trilhas.map((t, i) => (
            <section className="cartao secao" key={t.id}>
              <div className="secao-topo">
                <div><h2>{t.titulo}</h2><p className="mudo pequeno">{t.descricao}</p>{!t.publicada && <span className="etiqueta rev">Rascunho</span>}</div>
                <div className="acoes">
                  {m.trilhas.length > 1 && <Ordenar lista={m.trilhas} indice={i} nome={t.titulo} disabled={rapida.isPending} aoMudar={(nova) => rapida.mutate([`/admin/modulos/${id}/trilhas/ordem`, 'PUT', { ids: nova.map((x) => x.id) }])} />}
                  <button type="button" className="icone" aria-label={`Editar trilha ${t.titulo}`} onClick={() => setAberta({ tipo: 'editar-trilha', trilha: t })}><Pencil size={18} /></button>
                  <button type="button" className="icone" aria-label={`Excluir trilha ${t.titulo}`} onClick={() => setAberta({ tipo: 'excluir-trilha', trilha: t })}><Trash2 size={18} /></button>
                  <Link className="botao" to={`/admin/trilhas/${t.id}/nova-aula`} state={{ modulo: m.id }}><Plus size={18} aria-hidden />Nova aula</Link>
                </div>
              </div>
              {t.aulas.length === 0 && <p className="mudo">Esta trilha ainda não tem aulas.</p>}
              <ol className="lista">
                {t.aulas.map((a, n) => (
                  <li className="cartao item" key={a.id}>
                    <span className="num mudo">{n + 1}</span>
                    <div className="principal">
                      <Link to={`/admin/aulas/${a.id}`}>{a.titulo}</Link>
                      <div className="mudo pequeno">{[ROTULO_NIVEL[a.nivel], formatarMinutos(a.duracaoMin), plural(a.quantidadeVideos, 'vídeo', 'vídeos'), plural(a.quantidadeExercicios, 'exercício', 'exercícios'), plural(a.quantidadeReferencias, 'link', 'links')].join(', ')}</div>
                    </div>
                    <span className={`etiqueta ${a.publicada ? 'ok' : 'rev'}`}>{a.publicada ? 'Publicada' : 'Rascunho'}</span>
                    <span style={{ display: 'inline-flex' }}>
                      <button type="button" className="icone" disabled={rapida.isPending} aria-label={`${a.publicada ? 'Despublicar' : 'Publicar'} ${a.titulo}`} onClick={() => rapida.mutate([`/admin/aulas/${a.id}/publicacao`, 'PATCH', { publicada: !a.publicada }])}>{a.publicada ? <EyeOff size={19} /> : <Eye size={19} />}</button>
                      <button type="button" className="icone" aria-label={`Excluir ${a.titulo}`} onClick={() => setAberta({ tipo: 'excluir-aula', aula: a })}><Trash2 size={18} /></button>
                      <Ordenar lista={t.aulas} indice={n} nome={a.titulo} disabled={rapida.isPending} aoMudar={(nova) => rapida.mutate([`/admin/trilhas/${t.id}/aulas/ordem`, 'PUT', { ids: nova.map((x) => x.id) }])} />
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          ))}
          <div><button type="button" className="botao secundario" onClick={() => setAberta({ tipo: 'nova-trilha' })}><Plus size={18} aria-hidden />Nova trilha</button></div>

          {aberta?.tipo === 'editar' && (
            <Janela titulo="Editar módulo" aoFechar={fechar}>
              <FormularioModulo inicial={m} acao="Salvar módulo" erro={acao.error} ocupado={acao.isPending} aoSalvar={(dados) => acao.mutate([`/admin/modulos/${id}`, 'PATCH', dados])} />
            </Janela>
          )}
          {(aberta?.tipo === 'nova-trilha' || aberta?.tipo === 'editar-trilha') && (
            <Janela titulo={aberta.tipo === 'nova-trilha' ? 'Nova trilha' : 'Editar trilha'} aoFechar={fechar}>
              <FormularioTrilha
                trilha={aberta.tipo === 'editar-trilha' ? aberta.trilha : undefined} campos={campos} erro={erro} ocupado={acao.isPending}
                aoSalvar={(d) => acao.mutate(aberta.tipo === 'nova-trilha' ? [`/admin/modulos/${id}/trilhas`, 'POST', d] : [`/admin/trilhas/${aberta.trilha.id}`, 'PATCH', d])}
              />
            </Janela>
          )}
          {aberta?.tipo === 'excluir' && (
            <Confirmar titulo={`Excluir ${m.titulo}?`} acao="Excluir módulo" ocupado={excluir.isPending} erro={excluir.error ? mensagemDe(excluir.error) : undefined} aoFechar={fechar} aoConfirmar={() => excluir.mutate([`/admin/modulos/${id}`, 'DELETE'])}
              texto={<p>As trilhas, {plural(m.totalAulas, 'aula', 'aulas')} e o progresso dos alunos neste módulo serão apagados. Não dá para desfazer. Para só esconder, deixe o módulo como rascunho.</p>} />
          )}
          {aberta?.tipo === 'excluir-trilha' && (
            <Confirmar titulo={`Excluir ${aberta.trilha.titulo}?`} acao="Excluir trilha" ocupado={acao.isPending} erro={erro} aoFechar={fechar} aoConfirmar={() => acao.mutate([`/admin/trilhas/${aberta.trilha.id}`, 'DELETE'])}
              texto={<p>{plural(aberta.trilha.aulas.length, 'aula', 'aulas')} e o progresso dos alunos nesta trilha serão apagados. Não dá para desfazer.</p>} />
          )}
          {aberta?.tipo === 'excluir-aula' && (
            <Confirmar titulo={`Excluir ${aberta.aula.titulo}?`} acao="Excluir aula" ocupado={acao.isPending} erro={erro} aoFechar={fechar} aoConfirmar={() => acao.mutate([`/admin/aulas/${aberta.aula.id}`, 'DELETE'])}
              texto={<p>A aula e o progresso dos alunos nela serão apagados. Não dá para desfazer.</p>} />
          )}
        </>
      )}
    </Consultado>
  );
}

interface PropsTrilha {
  trilha: TrilhaAdmin | undefined;
  campos: Record<string, string>;
  erro: string | undefined;
  ocupado: boolean;
  aoSalvar: (d: { titulo: string; descricao: string; publicada: boolean }) => void;
}

function FormularioTrilha({ trilha, campos, erro, ocupado, aoSalvar }: PropsTrilha) {
  const [d, setD] = useState({ titulo: trilha?.titulo ?? '', descricao: trilha?.descricao ?? '', publicada: trilha?.publicada ?? true });
  return (
    <form className="formulario" noValidate onSubmit={(e) => { e.preventDefault(); aoSalvar(d); }}>
      {erro && <Aviso tipo="erro">{erro}</Aviso>}
      <Campo rotulo="Título" value={d.titulo} erro={campos.titulo} onChange={(e) => setD({ ...d, titulo: e.target.value })} />
      <CampoTexto rotulo="Descrição" value={d.descricao} erro={campos.descricao} onChange={(e) => setD({ ...d, descricao: e.target.value })} />
      <Marcar rotulo="Publicada: os alunos podem ver" marcado={d.publicada} aoMudar={(publicada) => setD({ ...d, publicada })} />
      <div className="acoes fim"><button className="botao" disabled={ocupado}>Salvar trilha</button></div>
    </form>
  );
}
