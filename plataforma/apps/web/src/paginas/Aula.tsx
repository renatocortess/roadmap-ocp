import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, Check, CircleCheck, ExternalLink, Pencil, RotateCcw } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { acertosNecessarios, formatarMinutos, ROTULO_NIVEL, ROTULO_TIPO_AULA, ROTULO_TIPO_REFERENCIA, type AulaDetalhada, type ReferenciaAula, type RespostaExercicio, type ResultadoConclusao } from '@plataforma/compartilhado';
import { api, mensagemDe } from '../api/cliente.ts';
import { consultas, useUsuario } from '../api/consultas.ts';
import { Aviso, Barra, Consultado, EtiquetaSituacao, IconeSituacao, useTitulo } from '../componentes/Basicos.tsx';
import { Exercicio } from '../componentes/Exercicio.tsx';
import Texto from '../componentes/Texto.tsx';
import { Video } from '../componentes/Video.tsx';
import { formatarData } from '../util/formato.ts';

const caminho = (a: { slug: string; modulo: { slug: string } }) => `/modulos/${a.modulo.slug}/aulas/${a.slug}`;

function Referencias({ itens }: { itens: ReferenciaAula[] }) {
  return (
    <ul className="referencias">
      {itens.map((r) => (
        <li className="cartao" key={r.id}>
          <a href={r.url} target="_blank" rel="noreferrer"><strong>{r.titulo}</strong> <ExternalLink size={15} aria-hidden style={{ display: 'inline' }} /></a>
          <span>{r.descricao}</span>
          <span className="mudo pequeno">{ROTULO_TIPO_REFERENCIA[r.tipo]}{r.verificadoEm && `, link conferido em ${formatarData(r.verificadoEm)}`}</span>
        </li>
      ))}
    </ul>
  );
}

function Conteudo({ aula }: { aula: AulaDetalhada }) {
  const cliente = useQueryClient();
  const admin = useUsuario().perfil === 'admin';
  const { queryKey } = consultas.aula(aula.modulo.slug, aula.slug);
  const concluida = aula.situacao === 'concluida';
  const perguntas = aula.exercicios.filter((e) => e.tipo === 'quiz');
  const acertos = perguntas.filter((e) => e.resposta?.correta).length;
  const necessarios = acertosNecessarios(perguntas.length);
  const ferramentas = aula.referencias.filter((r) => r.tipo === 'ferramenta');
  const materiais = aula.referencias.filter((r) => r.tipo !== 'ferramenta');

  const guardarResposta = (id: string, resposta: RespostaExercicio) =>
    cliente.setQueryData<AulaDetalhada>(queryKey, (a) => a && { ...a, exercicios: a.exercicios.map((e) => (e.id === id ? { ...e, resposta } : e)) });

  useEffect(() => {
    // Registrar o acesso é acessório: se falhar, a leitura continua.
    api(`/aulas/${aula.id}/acesso`, 'POST')
      .then(() => cliente.invalidateQueries({ queryKey: ['estudo', 'painel'] }))
      .catch(() => undefined);
  }, [aula.id, cliente]);

  const marcar = useMutation({
    mutationFn: (concluir: boolean) => api<ResultadoConclusao>(`/aulas/${aula.id}/conclusao`, concluir ? 'PUT' : 'DELETE'),
    onSuccess: (r) => {
      cliente.setQueryData<AulaDetalhada>(queryKey, (a) => a && {
        ...a,
        situacao: r.situacao,
        concluidaEm: r.concluidaEm,
        andamentoModulo: r.andamentoModulo,
        trilha: { ...a.trilha, aulas: a.trilha.aulas.map((i) => (i.id === a.id ? { ...i, situacao: r.situacao } : i)) },
      });
      return cliente.invalidateQueries({ queryKey: ['estudo'], predicate: (q) => q.queryKey[1] !== 'aula' || q.queryKey[3] !== aula.slug });
    },
  });

  return (
    <div className="aula">
      <article>
        <header className="secao">
          <nav className="migalhas" aria-label="Você está em">
            <Link to="/modulos">Módulos</Link><span>/</span><Link to={`/modulos/${aula.modulo.slug}`}>{aula.modulo.titulo}</Link>
          </nav>
          <h1>{aula.titulo}</h1>
          <p className="mudo">{aula.resumo}</p>
          <div className="etiquetas">
            <EtiquetaSituacao situacao={aula.situacao} />
            <span className="etiqueta">{ROTULO_NIVEL[aula.nivel]}</span>
            <span className="etiqueta">{ROTULO_TIPO_AULA[aula.tipo]}</span>
            <span className="etiqueta">{formatarMinutos(aula.duracaoMin)}</span>
            {!aula.publicada && <span className="etiqueta rev">Rascunho</span>}
            {admin && <Link className="botao texto" to={`/admin/aulas/${aula.id}`}><Pencil size={16} aria-hidden />Editar aula</Link>}
          </div>
        </header>
        {aula.objetivos.length > 0 && (
          <section className="cartao secao">
            <h2>Ao final, você vai conseguir</h2>
            <ul className="objetivos">{aula.objetivos.map((o) => <li key={o}><Check size={18} aria-hidden />{o}</li>)}</ul>
          </section>
        )}
        {aula.conteudo && <Texto>{aula.conteudo}</Texto>}
        {aula.videos.length > 0 && (
          <section className="secao"><h2>Vídeos</h2><div className="videos">{aula.videos.map((v) => <Video key={v.id} video={v} />)}</div></section>
        )}
        {materiais.length > 0 && <section className="secao"><h2>Documentação e materiais</h2><Referencias itens={materiais} /></section>}
        {ferramentas.length > 0 && (
          <section className="secao">
            <h2>Para treinar</h2>
            <p className="mudo">Opcional. São sites que abrem no navegador, e a aula não depende deles.</p>
            <Referencias itens={ferramentas} />
          </section>
        )}
        {aula.exercicios.length > 0 && (
          <section className="secao">
            <h2>Teste o que você aprendeu</h2>
            {perguntas.length > 0 && <p className="mudo">Acerte pelo menos {necessarios} de {perguntas.length} perguntas para concluir a aula. Você pode tentar de novo quantas vezes quiser.</p>}
            <div className="exercicios">{aula.exercicios.map((e, i) => <Exercicio key={e.id} exercicio={e} aoResponder={guardarResposta} numero={aula.exercicios.slice(0, i + 1).filter((x) => x.tipo === e.tipo).length} />)}</div>
          </section>
        )}
        <section className="fim-aula" aria-live="polite">
          <Barra andamento={aula.andamentoModulo} rotulo={`${aula.modulo.titulo}: ${aula.andamentoModulo.aulasConcluidas} de ${aula.andamentoModulo.totalAulas} aulas`} />
          {marcar.error && <Aviso tipo="erro">{mensagemDe(marcar.error)}</Aviso>}
          <div className="acoes">
            {concluida ? (
              <>
                <span className="etiqueta ok"><CircleCheck size={16} aria-hidden />Concluída{aula.concluidaEm && ` em ${formatarData(aula.concluidaEm)}`}</span>
                <button type="button" className="botao texto" disabled={marcar.isPending} onClick={() => marcar.mutate(false)}><RotateCcw size={16} aria-hidden />Reabrir aula</button>
              </>
            ) : (
              <>
                <button type="button" className="botao" disabled={marcar.isPending || acertos < necessarios} onClick={() => marcar.mutate(true)}><CircleCheck size={19} aria-hidden />Marcar como concluída</button>
                {perguntas.length > 0 && <span className="mudo">{acertos} de {perguntas.length} certas{acertos < necessarios && `. Para concluir, acerte pelo menos ${necessarios}`}.</span>}
              </>
            )}
          </div>
        </section>
        <nav className="vizinhas" aria-label="Outras aulas">
          {aula.anterior && <Link className="cartao" to={caminho(aula.anterior)}><span className="mudo pequeno"><ArrowLeft size={15} aria-hidden style={{ display: 'inline' }} /> Anterior</span><br /><strong>{aula.anterior.titulo}</strong></Link>}
          {aula.proxima && <Link className="cartao" to={caminho(aula.proxima)}><span className="mudo pequeno">Próxima <ArrowRight size={15} aria-hidden style={{ display: 'inline' }} /></span><br /><strong>{aula.proxima.titulo}</strong></Link>}
        </nav>
      </article>
      <aside className="cartao" aria-label="Aulas da trilha">
        <h2 className="pequeno" style={{ marginBottom: 10 }}>{aula.trilha.titulo}</h2>
        <ol className="lista-aulas">
          {aula.trilha.aulas.map((a) => (
            <li key={a.id}><Link to={`/modulos/${aula.modulo.slug}/aulas/${a.slug}`} aria-current={a.id === aula.id ? 'page' : undefined}><IconeSituacao situacao={a.situacao} />{a.titulo}</Link></li>
          ))}
        </ol>
      </aside>
    </div>
  );
}

export default function Aula() {
  const { slug = '', aula = '' } = useParams();
  const consulta = useQuery(consultas.aula(slug, aula));
  useTitulo(consulta.data?.titulo);
  return <Consultado consulta={consulta}>{(dados) => <Conteudo key={dados.id} aula={dados} />}</Consultado>;
}
