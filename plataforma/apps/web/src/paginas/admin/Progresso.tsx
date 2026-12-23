import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import { consultas } from '../../api/consultas.ts';
import { Barra, Cabecalho, Consultado, Vazio } from '../../componentes/Basicos.tsx';

/** Alunos nas colunas e módulos nas linhas: são poucos alunos e muitos módulos. */
export default function Progresso() {
  return (
    <>
      <Cabecalho titulo="Progresso dos alunos" texto="Abra um aluno para ver aula por aula." />
      <Consultado consulta={useQuery(consultas.admin.progresso)}>
        {({ alunos, modulos }) => alunos.length === 0 ? <Vazio titulo="Nenhum aluno ainda" /> : (
          <div className="rolagem">
            <table>
              <thead><tr><th scope="col">Módulo</th>{alunos.map((a) => <th scope="col" key={a.id} style={{ minWidth: 190 }}><Link to={`/admin/usuarios/${a.id}`}>{a.nome}</Link></th>)}</tr></thead>
              <tbody>
                <tr><th scope="row">Total</th>{alunos.map((a) => <td key={a.id}><Barra andamento={a.geral} /></td>)}</tr>
                {modulos.map((m) => (
                  <tr key={m.id}>
                    <th scope="row">{m.titulo}</th>
                    {alunos.map((a) => {
                      const feitas = a.porModulo[m.id] ?? 0;
                      return <td key={a.id}><Barra andamento={{ totalAulas: m.totalAulas, aulasConcluidas: feitas, percentual: m.totalAulas ? Math.floor((feitas / m.totalAulas) * 100) : 0 }} /></td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Consultado>
    </>
  );
}
