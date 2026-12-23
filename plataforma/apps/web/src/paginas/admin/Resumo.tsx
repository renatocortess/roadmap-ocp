import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import { consultas } from '../../api/consultas.ts';
import { Atividade, Aviso, Cabecalho, Consultado } from '../../componentes/Basicos.tsx';
import { Historico } from '../../componentes/Historico.tsx';
import { plural } from '../../util/formato.ts';

export default function Resumo() {
  return (
    <>
      <Cabecalho titulo="Administração" />
      <Consultado consulta={useQuery(consultas.admin.resumo)}>
        {(r) => (
          <>
            {r.cadastrosPendentes > 0 && (
              <Aviso tipo="rev">{plural(r.cadastrosPendentes, 'cadastro aguarda', 'cadastros aguardam')} liberação. <Link to="/admin/usuarios">Ver usuários</Link></Aviso>
            )}
            <dl className="numeros">
              <div className="cartao numero"><dt>Alunos ativos</dt><dd className="num">{r.alunosAtivos}</dd></div>
              <div className="cartao numero"><dt>Progresso médio</dt><dd className="num">{r.percentualMedio}%</dd></div>
              <div className="cartao numero"><dt>Módulos publicados</dt><dd className="num">{r.modulosPublicados} <small>de {r.totalModulos}</small></dd></div>
              <div className="cartao numero"><dt>Aulas publicadas</dt><dd className="num">{r.aulasPublicadas} <small>de {r.totalAulas}</small></dd></div>
            </dl>
            <div className="lado-a-lado">
              <Atividade dias={r.atividade} titulo="Aulas concluídas pelos alunos" />
              <section className="secao"><h2>Conclusões recentes</h2><Historico itens={r.recentes} /></section>
            </div>
          </>
        )}
      </Consultado>
    </>
  );
}
