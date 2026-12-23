import { useQuery } from '@tanstack/react-query';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { formatarMinutos, ROTULO_NIVEL } from '@plataforma/compartilhado';
import { consultas, useUsuario } from '../api/consultas.ts';
import { Atividade, Aviso, Barra, Cabecalho, Consultado, Vazio } from '../componentes/Basicos.tsx';
import { CartaoModulo } from '../componentes/CartaoModulo.tsx';
import { Historico } from '../componentes/Historico.tsx';

const MOTIVO = { em_andamento: 'Continue de onde parou', proxima: 'Sua próxima aula', primeira: 'Comece por aqui' };

export default function Painel() {
  const usuario = useUsuario();
  const painel = useQuery(consultas.painel);
  return (
    <>
      <Cabecalho titulo={`Olá, ${usuario.nome.split(' ')[0]}`} />
      {usuario.senhaProvisoria && (
        <Aviso tipo="rev">Você está usando uma senha provisória. <Link to="/perfil">Troque por uma só sua</Link>.</Aviso>
      )}
      <Consultado consulta={painel}>
        {({ geral, continuar, modulos, recentes, atividade }) => {
          const emCurso = modulos.filter((m) => m.situacao === 'em_andamento');
          const pendentes = modulos.filter((m) => m.situacao === 'pendente');
          const mostrar = [...emCurso, ...pendentes, ...modulos.filter((m) => m.situacao === 'concluida')].slice(0, 6);
          return (
            <>
              {continuar ? (
                <section className="continuar">
                  <div>
                    <p className="mudo">{MOTIVO[continuar.motivo]}</p>
                    <h2>{continuar.aula.titulo}</h2>
                    <p>{continuar.resumo}</p>
                    <p className="mudo">{continuar.aula.modulo.titulo}, {ROTULO_NIVEL[continuar.nivel].toLowerCase()}, {formatarMinutos(continuar.duracaoMin)}</p>
                  </div>
                  <div className="lateral">
                    <Barra andamento={continuar.andamentoModulo} />
                    <Link className="botao coral" to={`/modulos/${continuar.aula.modulo.slug}/aulas/${continuar.aula.slug}`}>
                      {continuar.motivo === 'em_andamento' ? 'Continuar aula' : 'Abrir aula'} <ArrowRight size={19} aria-hidden />
                    </Link>
                  </div>
                </section>
              ) : (
                <Vazio titulo={geral.totalAulas > 0 ? 'Você concluiu todas as aulas' : 'As aulas ainda não foram publicadas'}>
                  <p>{geral.totalAulas > 0 ? 'O conteúdo continua aqui para consulta.' : 'Volte em breve.'}</p>
                </Vazio>
              )}
              <dl className="numeros">
                <div className="cartao numero"><dt>Aulas concluídas</dt><dd className="num">{geral.aulasConcluidas} <small>de {geral.totalAulas}</small></dd></div>
                <div className="cartao numero"><dt>Módulos concluídos</dt><dd className="num">{geral.modulosConcluidos} <small>de {geral.totalModulos}</small></dd></div>
                <div className="cartao numero"><dt>Estudo concluído</dt><dd className="num">{formatarMinutos(geral.minutosConcluidos)} <small>de {formatarMinutos(geral.minutosTotais)}</small></dd></div>
              </dl>
              <section className="secao">
                <div className="secao-topo"><h2>Seus módulos</h2><Link to="/modulos">Ver todos</Link></div>
                <div className="grade">{mostrar.map((m) => <CartaoModulo key={m.id} modulo={m} />)}</div>
              </section>
              <div className="lado-a-lado">
                <Atividade dias={atividade} />
                <section className="secao"><h2>Concluídas há pouco</h2><Historico itens={recentes} /></section>
              </div>
            </>
          );
        }}
      </Consultado>
    </>
  );
}
