import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Award, Check, Clock, Flag, LifeBuoy, Pencil } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { formatarMinutos, ROTULO_AREA, ROTULO_NIVEL, ROTULO_TIPO_AULA } from '@plataforma/compartilhado';
import { consultas, useUsuario } from '../api/consultas.ts';
import { Barra, Consultado, EtiquetaSituacao, Sigla, useTitulo, Vazio } from '../componentes/Basicos.tsx';
import { plural } from '../util/formato.ts';

export default function Modulo() {
  const { slug = '' } = useParams();
  const consulta = useQuery(consultas.modulo(slug));
  const admin = useUsuario().perfil === 'admin';
  useTitulo(consulta.data?.titulo);
  return (
    <Consultado consulta={consulta}>
      {(m) => (
        <>
          <nav className="migalhas" aria-label="Você está em"><Link to="/modulos">Módulos</Link><span>/</span><span>{m.titulo}</span></nav>
          <header className={`capa area-${m.area}`}>
            <div className="linha"><Sigla modulo={m} /><div><h1>{m.titulo}</h1><span className="mudo">{m.subtitulo}</span></div></div>
            <p>{m.descricao}</p>
            <div className="etiquetas">
              <span className="etiqueta acao">{ROTULO_AREA[m.area]}</span>
              {m.periodo && <span className="etiqueta acao">{m.periodo}</span>}
              <span className="etiqueta acao"><Clock size={15} aria-hidden />{formatarMinutos(m.duracaoMin)}</span>
              {!m.publicado && <span className="etiqueta rev">Rascunho</span>}
            </div>
            <Barra andamento={m} />
            <div className="acoes">
              {m.proximaAula && (
                <Link className="botao coral" to={`aulas/${m.proximaAula.slug}`}>{m.situacao === 'pendente' ? 'Começar módulo' : 'Continuar'} <ArrowRight size={19} aria-hidden /></Link>
              )}
              {admin && <Link className="botao secundario" to={`/admin/modulos/${m.id}`}><Pencil size={17} aria-hidden />Editar</Link>}
            </div>
          </header>
          {m.trilhas.map((t) => (
            <section className="secao" key={t.id}>
              <div><h2>{t.titulo}</h2><p className="mudo">{t.descricao}</p></div>
              {t.aulas.length === 0 && <Vazio titulo="Esta trilha ainda não tem aulas" />}
              <ol className="etapas">
                {t.aulas.map((a, i) => {
                  const atual = a.slug === m.proximaAula?.slug;
                  return (
                    <li className={`etapa ${a.situacao} ${atual ? 'atual' : ''}`} key={a.id}>
                      <span className="marco" aria-hidden>{a.situacao === 'concluida' ? <Check size={22} /> : a.tipo === 'projeto' ? <Flag size={19} /> : i + 1}</span>
                      <Link className="cartao" to={`aulas/${a.slug}`}>
                        {atual && <span className="aqui">Você está aqui</span>}
                        <h3>{a.titulo}</h3>
                        <p className="mudo pequeno">{a.resumo}</p>
                        <div className="etiquetas">
                          <EtiquetaSituacao situacao={a.situacao} />
                          <span className="etiqueta">{ROTULO_NIVEL[a.nivel]}</span>
                          {a.tipo === 'projeto' && <span className="etiqueta">{ROTULO_TIPO_AULA.projeto}</span>}
                          <span className="etiqueta">{formatarMinutos(a.duracaoMin)}</span>
                          {a.quantidadeVideos > 0 && <span className="etiqueta">{plural(a.quantidadeVideos, 'vídeo', 'vídeos')}</span>}
                          {!a.publicada && <span className="etiqueta rev">Rascunho</span>}
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
          <div className="lado-a-lado">
            {m.termosPesquisa.length > 0 && (
              <section className="cartao secao">
                <h2><LifeBuoy size={20} aria-hidden style={{ display: 'inline', verticalAlign: '-3px' }} /> Travou?</h2>
                <p className="mudo">Releia a mensagem de erro inteira, isole a menor parte que falha e pesquise. Estes termos trazem bons resultados:</p>
                <ul className="etiquetas">
                  {m.termosPesquisa.map((t) => (
                    <li key={t}><a className="botao secundario" target="_blank" rel="noreferrer" href={`https://www.google.com/search?q=${encodeURIComponent(t)}`}>{t}</a></li>
                  ))}
                </ul>
              </section>
            )}
            {(m.certificacao || m.conectaCom.length > 0) && (
              <section className="cartao secao">
                {m.certificacao && <div><h2><Award size={20} aria-hidden style={{ display: 'inline', verticalAlign: '-3px' }} /> Certificação</h2><p className="mudo">{m.certificacao}</p></div>}
                {m.conectaCom.length > 0 && (
                  <div className="secao">
                    <h2>Conecta com</h2>
                    <div className="etiquetas">{m.conectaCom.map((c) => <Link className="botao secundario" key={c.slug} to={`/modulos/${c.slug}`}>{c.titulo}</Link>)}</div>
                  </div>
                )}
              </section>
            )}
          </div>
        </>
      )}
    </Consultado>
  );
}
