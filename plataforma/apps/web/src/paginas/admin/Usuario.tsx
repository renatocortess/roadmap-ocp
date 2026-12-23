import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router';
import { formatarMinutos } from '@plataforma/compartilhado';
import { consultas } from '../../api/consultas.ts';
import { Atividade, Barra, Cabecalho, Consultado } from '../../componentes/Basicos.tsx';
import { Historico } from '../../componentes/Historico.tsx';
import { ProgressoModulos } from '../../componentes/ProgressoModulos.tsx';

export default function Usuario() {
  const { id = '' } = useParams();
  return (
    <Consultado consulta={useQuery(consultas.admin.progressoDoAluno(id))}>
      {({ aluno, geral, quiz, modulos, historico, atividade }) => (
        <>
          <nav className="migalhas" aria-label="Você está em"><Link to="/admin/usuarios">Usuários</Link><span>/</span><span>{aluno.nome}</span></nav>
          <Cabecalho titulo={aluno.nome} texto={aluno.email} />
          <Barra andamento={geral} />
          <dl className="numeros">
            <div className="cartao numero"><dt>Módulos concluídos</dt><dd className="num">{geral.modulosConcluidos} <small>de {geral.totalModulos}</small></dd></div>
            <div className="cartao numero"><dt>Estudo concluído</dt><dd className="num">{formatarMinutos(geral.minutosConcluidos)}</dd></div>
            <div className="cartao numero"><dt>Perguntas certas</dt><dd className="num">{quiz.corretas} <small>de {quiz.respondidas} respondidas</small></dd></div>
          </dl>
          <Atividade dias={atividade} />
          <div className="lado-a-lado">
            <section className="secao"><h2>Por módulo</h2><ProgressoModulos modulos={modulos} /></section>
            <section className="secao"><h2>Aulas concluídas</h2><Historico itens={historico} /></section>
          </div>
        </>
      )}
    </Consultado>
  );
}
