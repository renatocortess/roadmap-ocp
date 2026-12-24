import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ExternalLink, Plus, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useBlocker, useLocation, useNavigate, useParams } from 'react-router';
import {
  extrairYoutubeId, gerarSlug, linkYoutube, miniaturaYoutube, ROTULO_IDIOMA, ROTULO_NIVEL, ROTULO_TIPO_AULA, ROTULO_TIPO_REFERENCIA,
  type AulaAdmin, type ConsultaVideo, type Idioma, type Nivel, type OpcaoQuiz, type TipoAula, type TipoReferencia,
} from '@plataforma/compartilhado';
import { useAcaoAdmin } from '../../api/acoes.ts';
import { api, camposDe, mensagemDe } from '../../api/cliente.ts';
import { consultas } from '../../api/consultas.ts';
import { Aviso, Cabecalho, Consultado } from '../../componentes/Basicos.tsx';
import { Campo, CampoTexto, Confirmar, Escolha, Marcar } from '../../componentes/Formulario.tsx';
import { Ordenar } from '../../componentes/Ordenar.tsx';
import Texto from '../../componentes/Texto.tsx';
import { emLinhas } from './listas.ts';

/** Chave estável para o React enquanto o item é editado; não vai para a API. */
interface ComChave { chave: string }
interface VideoEditado extends ComChave { link: string; titulo: string; canal: string; idioma: Idioma; duracaoSeg: number | null; descricao: string }
interface ReferenciaEditada extends ComChave { titulo: string; url: string; descricao: string; tipo: TipoReferencia }
interface ExercicioEditado extends ComChave { id?: string; tipo: 'quiz' | 'pratico'; enunciado: string; opcoes: OpcaoQuiz[]; solucao: string }

const novaChave = () => crypto.randomUUID();
const opcaoVazia = (): OpcaoQuiz => ({ texto: '', correta: false, explicacao: '' });

function paraEdicao(a?: AulaAdmin) {
  return {
    titulo: a?.titulo ?? '', slug: a?.slug ?? '', resumo: a?.resumo ?? '',
    nivel: a?.nivel ?? ('basico' as Nivel), tipo: a?.tipo ?? ('aula' as TipoAula),
    duracaoMin: String(a?.duracaoMin ?? 60), objetivos: a?.objetivos.join('\n') ?? '', conteudo: a?.conteudo ?? '',
    publicada: a?.publicada ?? false,
    videos: (a?.videos ?? []).map((v): VideoEditado => ({ chave: v.id, link: linkYoutube(v.youtubeId), titulo: v.titulo, canal: v.canal, idioma: v.idioma, duracaoSeg: v.duracaoSeg, descricao: v.descricao })),
    referencias: (a?.referencias ?? []).map((r): ReferenciaEditada => ({ chave: r.id, titulo: r.titulo, url: r.url, descricao: r.descricao, tipo: r.tipo })),
    exercicios: (a?.exercicios ?? []).map((e): ExercicioEditado => ({ chave: e.id, id: e.id, tipo: e.tipo, enunciado: e.enunciado, opcoes: e.tipo === 'quiz' ? e.opcoes : [], solucao: e.tipo === 'pratico' ? e.solucao : '' })),
  };
}
type Edicao = ReturnType<typeof paraEdicao>;

const paraApi = (d: Edicao) => ({
  ...d,
  duracaoMin: Number(d.duracaoMin),
  objetivos: emLinhas(d.objetivos),
  videos: d.videos.map(({ chave: _c, link, ...v }) => ({ ...v, youtubeId: extrairYoutubeId(link) ?? '' })),
  referencias: d.referencias.map(({ chave: _c, ...r }) => r),
  exercicios: d.exercicios.map(({ id, tipo, enunciado, opcoes, solucao }) => ({ ...(id ? { id } : {}), enunciado, ...(tipo === 'quiz' ? { tipo, opcoes } : { tipo, solucao }) })),
});

const trocar = <T,>(lista: T[], i: number, parte: Partial<T>) => lista.map((x, n) => (n === i ? { ...x, ...parte } : x));
const remover = <T,>(lista: T[], i: number) => lista.filter((_, n) => n !== i);

interface PropsItem<T> { lista: T[]; indice: number; nome: string; aoMudar: (l: T[]) => void }
function TopoDoItem<T>({ lista, indice, nome, aoMudar }: PropsItem<T>) {
  return (
    <div className="secao-topo">
      <h3>{nome}</h3>
      <span style={{ display: 'inline-flex' }}>
        <Ordenar lista={lista} indice={indice} nome={nome} aoMudar={aoMudar} />
        <button type="button" className="icone" aria-label={`Remover ${nome}`} onClick={() => aoMudar(remover(lista, indice))}><Trash2 size={18} /></button>
      </span>
    </div>
  );
}

function EditorVideo({ video, erroDe, aoMudar }: { video: VideoEditado; erroDe: (c: string) => string | undefined; aoMudar: (p: Partial<VideoEditado>) => void }) {
  const id = extrairYoutubeId(video.link);
  const buscar = useMutation({
    mutationFn: (link: string) => api<{ video: ConsultaVideo }>(`/admin/videos/consulta?link=${encodeURIComponent(link)}`),
    onSuccess: ({ video: v }) => aoMudar({ titulo: v.titulo, canal: v.canal }),
  });
  return (
    <>
      <Campo rotulo="Link do YouTube" type="url" value={video.link} erro={erroDe('youtubeId') ?? (buscar.error ? mensagemDe(buscar.error) : undefined)} ajuda="Cole o link. O título e o canal são preenchidos pelo YouTube."
        onChange={(e) => {
          const link = e.target.value;
          const novo = extrairYoutubeId(link);
          aoMudar({ link, ...(novo === id ? {} : { duracaoSeg: null }) });
          if (novo && novo !== id) buscar.mutate(link);
        }} />
      {id && <img src={miniaturaYoutube(id)} alt="" width={200} style={{ borderRadius: 10 }} />}
      <div className="duas">
        <Campo rotulo="Título do vídeo" value={video.titulo} erro={erroDe('titulo')} onChange={(e) => aoMudar({ titulo: e.target.value })} />
        <Campo rotulo="Canal" value={video.canal} erro={erroDe('canal')} onChange={(e) => aoMudar({ canal: e.target.value })} />
      </div>
      <Escolha rotulo="Idioma falado" valor={video.idioma} opcoes={ROTULO_IDIOMA} erro={erroDe('idioma')} aoMudar={(idioma) => aoMudar({ idioma })} />
      <CampoTexto rotulo="Descrição" value={video.descricao} erro={erroDe('descricao')} ajuda="O que o vídeo mostra e por que assistir." onChange={(e) => aoMudar({ descricao: e.target.value })} />
    </>
  );
}

function EditorExercicio({ exercicio: e, erroDe, aoMudar }: { exercicio: ExercicioEditado; erroDe: (c: string) => string | undefined; aoMudar: (p: Partial<ExercicioEditado>) => void }) {
  return (
    <>
      <CampoTexto rotulo={e.tipo === 'quiz' ? 'Pergunta' : 'Enunciado'} rows={4} value={e.enunciado} erro={erroDe('enunciado')} ajuda="Aceita Markdown." onChange={(ev) => aoMudar({ enunciado: ev.target.value })} />
      {e.tipo === 'pratico' ? <CampoTexto rotulo="Solução" rows={7} className="codigo" value={e.solucao} erro={erroDe('solucao')} ajuda="Aceita Markdown." onChange={(ev) => aoMudar({ solucao: ev.target.value })} /> : (
        <>
          {erroDe('opcoes') && <Aviso tipo="erro">{erroDe('opcoes')}</Aviso>}
          {e.opcoes.map((o, i) => (
            <div className="cartao formulario" key={i}>
              <label className="marcar"><input type="radio" name={`certa-${e.chave}`} checked={o.correta} onChange={() => aoMudar({ opcoes: e.opcoes.map((x, n) => ({ ...x, correta: n === i })) })} />Opção {i + 1} é a correta</label>
              <Campo rotulo={`Opção ${i + 1}`} value={o.texto} erro={erroDe(`opcoes.${i}.texto`)} onChange={(ev) => aoMudar({ opcoes: trocar(e.opcoes, i, { texto: ev.target.value }) })} />
              <CampoTexto rotulo="Explicação" rows={2} value={o.explicacao} erro={erroDe(`opcoes.${i}.explicacao`)} ajuda="Aparece depois da resposta." onChange={(ev) => aoMudar({ opcoes: trocar(e.opcoes, i, { explicacao: ev.target.value }) })} />
              {e.opcoes.length > 2 && <div><button type="button" className="botao texto" onClick={() => aoMudar({ opcoes: remover(e.opcoes, i) })}>Remover opção</button></div>}
            </div>
          ))}
          {e.opcoes.length < 6 && <div><button type="button" className="botao secundario" onClick={() => aoMudar({ opcoes: [...e.opcoes, opcaoVazia()] })}><Plus size={18} aria-hidden />Opção</button></div>}
        </>
      )}
    </>
  );
}

function Editor({ aula, trilhaId, voltar }: { aula?: AulaAdmin; trilhaId?: string; voltar: string }) {
  const navegar = useNavigate();
  const cliente = useQueryClient();
  const [d, setD] = useState(() => paraEdicao(aula));
  const [alterada, setAlterada] = useState(false);
  const [slugManual, setSlugManual] = useState(Boolean(aula));
  /** Marca a saída feita pela própria tela, logo depois de salvar. */
  const saidaLivre = useRef(false);
  const [previa, setPrevia] = useState(false);
  const mudar = (parte: Partial<Edicao>) => { setD((a) => ({ ...a, ...parte })); setAlterada(true); };

  const salvar = useAcaoAdmin<{ aula: AulaAdmin }>(({ aula: salva }) => {
    cliente.setQueryData(consultas.admin.aula(salva.id).queryKey, salva);
    setD(paraEdicao(salva));
    setAlterada(false);
  });
  const enviar = () =>
    salvar.mutate(aula ? [`/admin/aulas/${aula.id}`, 'PUT', paraApi(d)] : [`/admin/trilhas/${trilhaId}/aulas`, 'POST', paraApi(d)], {
      onSuccess: (r) => {
        if (aula) return;
        saidaLivre.current = true;
        void navegar(`/admin/aulas/${r.aula.id}`, { replace: true });
      },
    });

  const bloqueio = useBlocker(({ currentLocation, nextLocation }) => alterada && !saidaLivre.current && currentLocation.pathname !== nextLocation.pathname);
  useEffect(() => {
    if (!alterada) return;
    const avisar = (e: BeforeUnloadEvent) => e.preventDefault();
    addEventListener('beforeunload', avisar);
    return () => removeEventListener('beforeunload', avisar);
  }, [alterada]);

  const campos = camposDe(salvar.error);
  const erroDe = (nome: string) => campos[nome];
  const problemas = Object.keys(campos).length;

  return (
    <>
      <nav className="migalhas" aria-label="Você está em"><Link to="/admin/modulos">Módulos e aulas</Link><span>/</span><Link to={voltar}>{aula?.modulo.titulo ?? 'Módulo'}</Link></nav>
      <Cabecalho titulo={aula ? 'Editar aula' : 'Nova aula'}>
        {aula && <Link className="botao secundario" to={`/modulos/${aula.modulo.slug}/aulas/${aula.slug}`}><ExternalLink size={17} aria-hidden />Ver como aluno</Link>}
      </Cabecalho>
      <form className="formulario" noValidate onSubmit={(e) => { e.preventDefault(); enviar(); }}>
        <section className="cartao formulario">
          <h2>Dados da aula</h2>
          <div className="duas">
            <Campo rotulo="Título" value={d.titulo} erro={erroDe('titulo')} onChange={(e) => mudar({ titulo: e.target.value, ...(slugManual ? {} : { slug: gerarSlug(e.target.value) }) })} />
            <Campo rotulo="Endereço" value={d.slug} erro={erroDe('slug')} ajuda="Parte final do link da aula." onChange={(e) => { setSlugManual(true); mudar({ slug: e.target.value }); }} />
          </div>
          <CampoTexto rotulo="Resumo" value={d.resumo} erro={erroDe('resumo')} onChange={(e) => mudar({ resumo: e.target.value })} />
          <div className="duas">
            <Escolha rotulo="Nível" valor={d.nivel} opcoes={ROTULO_NIVEL} aoMudar={(nivel) => mudar({ nivel })} />
            <Escolha rotulo="Tipo" valor={d.tipo} opcoes={ROTULO_TIPO_AULA} aoMudar={(tipo) => mudar({ tipo })} />
            <Campo rotulo="Duração em minutos" type="number" min={1} value={d.duracaoMin} erro={erroDe('duracaoMin')} onChange={(e) => mudar({ duracaoMin: e.target.value })} />
          </div>
          <CampoTexto rotulo="Objetivos" rows={4} value={d.objetivos} erro={Object.entries(campos).find(([c]) => c.startsWith('objetivos'))?.[1]} ajuda="Um por linha." onChange={(e) => mudar({ objetivos: e.target.value })} />
        </section>
        <section className="cartao formulario">
          <div className="secao-topo"><h2>Texto da aula</h2><button type="button" className="botao secundario" aria-pressed={previa} onClick={() => setPrevia(!previa)}>{previa ? 'Editar texto' : 'Ver como fica'}</button></div>
          {previa ? <Texto>{d.conteudo}</Texto> : <CampoTexto rotulo="Conteúdo" className="codigo" rows={20} value={d.conteudo} erro={erroDe('conteudo')} ajuda="Markdown: ## para subtítulos, ``` para código, tabelas e listas." onChange={(e) => mudar({ conteudo: e.target.value })} />}
        </section>
        <section className="cartao formulario">
          <h2>Vídeos do YouTube</h2>
          {d.videos.map((v, i) => (
            <div className="recuo" key={v.chave}>
              <TopoDoItem lista={d.videos} indice={i} nome={`Vídeo ${i + 1}`} aoMudar={(videos) => mudar({ videos })} />
              <EditorVideo video={v} erroDe={(c) => erroDe(`videos.${i}.${c}`)} aoMudar={(p) => { setD((a) => ({ ...a, videos: a.videos.map((x) => (x.chave === v.chave ? { ...x, ...p } : x)) })); setAlterada(true); }} />
            </div>
          ))}
          <div><button type="button" className="botao secundario" onClick={() => mudar({ videos: [...d.videos, { chave: novaChave(), link: '', titulo: '', canal: '', idioma: 'pt', duracaoSeg: null, descricao: '' }] })}><Plus size={18} aria-hidden />Adicionar vídeo</button></div>
        </section>
        <section className="cartao formulario">
          <h2>Exercícios</h2>
          {d.exercicios.map((x, i) => (
            <div className="recuo" key={x.chave}>
              <TopoDoItem lista={d.exercicios} indice={i} nome={`${x.tipo === 'quiz' ? 'Pergunta' : 'Atividade opcional'} ${i + 1}`} aoMudar={(exercicios) => mudar({ exercicios })} />
              <EditorExercicio exercicio={x} erroDe={(c) => erroDe(`exercicios.${i}.${c}`)} aoMudar={(p) => mudar({ exercicios: trocar(d.exercicios, i, p) })} />
            </div>
          ))}
          <div className="acoes">
            <button type="button" className="botao secundario" onClick={() => mudar({ exercicios: [...d.exercicios, { chave: novaChave(), tipo: 'quiz', enunciado: '', opcoes: [opcaoVazia(), opcaoVazia(), opcaoVazia()], solucao: '' }] })}><Plus size={18} aria-hidden />Pergunta com opções</button>
            <button type="button" className="botao secundario" onClick={() => mudar({ exercicios: [...d.exercicios, { chave: novaChave(), tipo: 'pratico', enunciado: '', opcoes: [], solucao: '' }] })}><Plus size={18} aria-hidden />Atividade opcional</button>
          </div>
        </section>
        <section className="cartao formulario">
          <h2>Documentação e materiais</h2>
          {d.referencias.map((r, i) => {
            const atualizar = (p: Partial<ReferenciaEditada>) => mudar({ referencias: trocar(d.referencias, i, p) });
            return (
              <div className="recuo" key={r.chave}>
                <TopoDoItem lista={d.referencias} indice={i} nome={`Material ${i + 1}`} aoMudar={(referencias) => mudar({ referencias })} />
                <div className="duas">
                  <Campo rotulo="Título" value={r.titulo} erro={erroDe(`referencias.${i}.titulo`)} onChange={(e) => atualizar({ titulo: e.target.value })} />
                  <Escolha rotulo="Tipo" valor={r.tipo} opcoes={ROTULO_TIPO_REFERENCIA} aoMudar={(tipo) => atualizar({ tipo })} />
                </div>
                <Campo rotulo="Link" type="url" value={r.url} erro={erroDe(`referencias.${i}.url`)} onChange={(e) => atualizar({ url: e.target.value })} />
                <Campo rotulo="Descrição" value={r.descricao} erro={erroDe(`referencias.${i}.descricao`)} onChange={(e) => atualizar({ descricao: e.target.value })} />
              </div>
            );
          })}
          <div><button type="button" className="botao secundario" onClick={() => mudar({ referencias: [...d.referencias, { chave: novaChave(), titulo: '', url: '', descricao: '', tipo: 'documentacao' }] })}><Plus size={18} aria-hidden />Adicionar material</button></div>
        </section>
        {salvar.error && <Aviso tipo="erro">{problemas > 1 ? `${problemas} campos precisam de ajuste. Eles estão marcados acima.` : mensagemDe(salvar.error)}</Aviso>}
        <div className="salvar">
          <Marcar rotulo="Publicada" marcado={d.publicada} aoMudar={(publicada) => mudar({ publicada })} />
          <div className="acoes">
            <span className="mudo pequeno" role="status">{salvar.isPending ? 'Salvando…' : alterada ? 'Alterações não salvas' : salvar.isSuccess ? 'Aula salva' : ''}</span>
            <button className="botao" disabled={salvar.isPending || !alterada}>Salvar aula</button>
          </div>
        </div>
      </form>
      {bloqueio.state === 'blocked' && (
        <Confirmar titulo="Sair sem salvar?" texto={<p>As alterações desta aula serão perdidas.</p>} acao="Sair sem salvar" aoFechar={() => bloqueio.reset()} aoConfirmar={() => bloqueio.proceed()} />
      )}
    </>
  );
}

function Existente({ id }: { id: string }) {
  const consulta = useQuery(consultas.admin.aula(id));
  return <Consultado consulta={consulta}>{(aula) => <Editor aula={aula} voltar={`/admin/modulos/${aula.modulo.id}`} />}</Consultado>;
}

export default function Aula() {
  const { id, trilha } = useParams();
  const modulo = (useLocation().state as { modulo?: string } | null)?.modulo;
  if (id) return <Existente key={id} id={id} />;
  return <Editor {...(trilha ? { trilhaId: trilha } : {})} voltar={modulo ? `/admin/modulos/${modulo}` : '/admin/modulos'} />;
}
