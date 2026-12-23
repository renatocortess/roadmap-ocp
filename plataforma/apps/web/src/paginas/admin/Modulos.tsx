import { useQuery } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import type { ModuloAdminDetalhado } from '@plataforma/compartilhado';
import { useAcaoAdmin } from '../../api/acoes.ts';
import { mensagemDe } from '../../api/cliente.ts';
import { consultas } from '../../api/consultas.ts';
import { Aviso, Cabecalho, Consultado, Sigla, Vazio } from '../../componentes/Basicos.tsx';
import { Janela } from '../../componentes/Formulario.tsx';
import { Ordenar } from '../../componentes/Ordenar.tsx';
import { plural } from '../../util/formato.ts';
import { FormularioModulo } from './FormularioModulo.tsx';

export default function Modulos() {
  const [criando, setCriando] = useState(false);
  const navegar = useNavigate();
  const ordenar = useAcaoAdmin();
  const criar = useAcaoAdmin<{ modulo: ModuloAdminDetalhado }>(({ modulo }) => void navegar(`/admin/modulos/${modulo.id}`));
  return (
    <>
      <Cabecalho titulo="Módulos e aulas" texto="A ordem abaixo é a que os alunos veem.">
        <button type="button" className="botao" onClick={() => setCriando(true)}><Plus size={19} aria-hidden />Novo módulo</button>
      </Cabecalho>
      {ordenar.error && <Aviso tipo="erro">{mensagemDe(ordenar.error)}</Aviso>}
      <Consultado consulta={useQuery(consultas.admin.modulos)}>
        {(modulos) => modulos.length === 0 ? <Vazio titulo="Nenhum módulo ainda" /> : (
          <ul className="lista">
            {modulos.map((m, i) => (
              <li className="cartao item" key={m.id}>
                <Sigla modulo={m} menor />
                <div className="principal">
                  <Link to={m.id}>{m.titulo}</Link>
                  <div className="mudo pequeno">{plural(m.totalAulas, 'aula', 'aulas')}, {plural(m.aulasPublicadas, 'publicada', 'publicadas')}</div>
                </div>
                <span className={`etiqueta ${m.publicado ? 'ok' : 'rev'}`}>{m.publicado ? 'Publicado' : 'Rascunho'}</span>
                <Ordenar lista={modulos} indice={i} nome={m.titulo} disabled={ordenar.isPending} aoMudar={(nova) => ordenar.mutate(['/admin/modulos/ordem', 'PUT', { ids: nova.map((x) => x.id) }])} />
              </li>
            ))}
          </ul>
        )}
      </Consultado>
      {criando && (
        <Janela titulo="Novo módulo" aoFechar={() => setCriando(false)}>
          <FormularioModulo acao="Criar módulo" erro={criar.error} ocupado={criar.isPending} aoSalvar={(dados) => criar.mutate(['/admin/modulos', 'POST', dados])} />
        </Janela>
      )}
    </>
  );
}
