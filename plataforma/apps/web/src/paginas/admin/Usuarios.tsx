import { useQuery } from '@tanstack/react-query';
import { KeyRound, Pencil, Plus, Trash2, UserCheck } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { ROTULO_PERFIL, ROTULO_SITUACAO_USUARIO, type Configuracoes, type UsuarioAdmin, type UsuarioComSenha } from '@plataforma/compartilhado';
import { useAcaoAdmin } from '../../api/acoes.ts';
import { camposDe, mensagemDe } from '../../api/cliente.ts';
import { consultas, useUsuario } from '../../api/consultas.ts';
import { Aviso, Cabecalho, Consultado } from '../../componentes/Basicos.tsx';
import { Campo, Confirmar, Escolha, Janela, Marcar } from '../../componentes/Formulario.tsx';
import { formatarDataHora } from '../../util/formato.ts';

type Aberta = { tipo: 'novo' } | { tipo: 'editar' | 'excluir' | 'senha'; usuario: UsuarioAdmin };

function Formulario({ usuario, proprio, erro, ocupado, aoSalvar }: { usuario?: UsuarioAdmin; proprio?: boolean; erro: unknown; ocupado: boolean; aoSalvar: (d: object) => void }) {
  const [d, setD] = useState({ nome: usuario?.nome ?? '', email: usuario?.email ?? '', perfil: usuario?.perfil ?? ('aluno' as const) });
  const [situacao, setSituacao] = useState(usuario?.situacao ?? 'ativo');
  const campos = camposDe(erro);
  return (
    <form className="formulario" noValidate onSubmit={(e) => { e.preventDefault(); aoSalvar(usuario ? { ...d, situacao } : d); }}>
      {erro ? <Aviso tipo="erro">{mensagemDe(erro)}</Aviso> : null}
      <Campo rotulo="Nome" value={d.nome} erro={campos.nome} onChange={(e) => setD({ ...d, nome: e.target.value })} />
      <Campo rotulo="E-mail" type="email" value={d.email} erro={campos.email} onChange={(e) => setD({ ...d, email: e.target.value })} />
      <Escolha rotulo="Perfil" valor={d.perfil} opcoes={ROTULO_PERFIL} disabled={proprio ?? false} aoMudar={(perfil) => setD({ ...d, perfil })} />
      {usuario && <Escolha rotulo="Situação" valor={situacao} opcoes={ROTULO_SITUACAO_USUARIO} disabled={proprio ?? false} aoMudar={setSituacao} ajuda="Inativo não entra, mas o histórico fica guardado." />}
      {!usuario && <p className="mudo pequeno">Uma senha provisória será criada e mostrada na próxima tela.</p>}
      <div className="acoes fim"><button className="botao" disabled={ocupado}>{usuario ? 'Salvar' : 'Criar usuário'}</button></div>
    </form>
  );
}

export default function Usuarios() {
  const eu = useUsuario();
  const [aberta, setAberta] = useState<Aberta | null>(null);
  const [senha, setSenha] = useState<{ nome: string; valor: string } | null>(null);
  const acao = useAcaoAdmin<UsuarioComSenha | undefined>((r) => {
    setAberta(null);
    if (r?.senhaProvisoria) setSenha({ nome: r.usuario.nome, valor: r.senhaProvisoria });
  });
  const rapida = useAcaoAdmin<Configuracoes>();
  const configuracoes = useQuery(consultas.admin.configuracoes);
  const fechar = () => { setAberta(null); acao.reset(); };
  const erro = acao.error ? mensagemDe(acao.error) : undefined;
  return (
    <>
      <Cabecalho titulo="Usuários"><button type="button" className="botao" onClick={() => setAberta({ tipo: 'novo' })}><Plus size={19} aria-hidden />Novo usuário</button></Cabecalho>
      {rapida.error && <Aviso tipo="erro">{mensagemDe(rapida.error)}</Aviso>}
      {configuracoes.data && <Marcar rotulo="Aceitar cadastros pela tela de entrada. Cada um espera a sua liberação." marcado={configuracoes.data.cadastroAberto} disabled={rapida.isPending} aoMudar={(cadastroAberto) => rapida.mutate(['/admin/configuracoes', 'PUT', { cadastroAberto }])} />}
      <Consultado consulta={useQuery(consultas.admin.usuarios)}>
        {(usuarios) => (
          <ul className="lista">
            {[...usuarios].sort((a, b) => Number(b.situacao === 'pendente') - Number(a.situacao === 'pendente')).map((u) => (
              <li className="cartao item" key={u.id}>
                <div className="principal">
                  <Link to={u.id}>{u.nome}</Link>{u.id === eu.id && <span className="mudo"> (você)</span>}
                  <div className="mudo pequeno" style={{ overflowWrap: 'anywhere' }}>{u.email}</div>
                  <div className="mudo pequeno">{u.perfil === 'aluno' && `${u.percentual}% concluído, `}{u.ultimoAcessoEm ? `último acesso em ${formatarDataHora(u.ultimoAcessoEm)}` : 'ainda não entrou'}</div>
                </div>
                <div className="etiquetas">
                  <span className="etiqueta">{ROTULO_PERFIL[u.perfil]}</span>
                  <span className={`etiqueta ${u.situacao === 'ativo' ? 'ok' : u.situacao === 'pendente' ? 'rev' : ''}`}>{ROTULO_SITUACAO_USUARIO[u.situacao]}</span>
                </div>
                {u.situacao === 'pendente' && <button type="button" className="botao" disabled={rapida.isPending} onClick={() => rapida.mutate([`/admin/usuarios/${u.id}`, 'PATCH', { situacao: 'ativo' }])}><UserCheck size={18} aria-hidden />Liberar</button>}
                <span style={{ display: 'inline-flex' }}>
                  <button type="button" className="icone" aria-label={`Editar ${u.nome}`} onClick={() => setAberta({ tipo: 'editar', usuario: u })}><Pencil size={18} /></button>
                  <button type="button" className="icone" disabled={u.id === eu.id} aria-label={`Gerar nova senha para ${u.nome}`} onClick={() => setAberta({ tipo: 'senha', usuario: u })}><KeyRound size={18} /></button>
                  <button type="button" className="icone" disabled={u.id === eu.id} aria-label={`Excluir ${u.nome}`} onClick={() => setAberta({ tipo: 'excluir', usuario: u })}><Trash2 size={18} /></button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </Consultado>
      {aberta?.tipo === 'novo' && <Janela titulo="Novo usuário" aoFechar={fechar}><Formulario erro={acao.error} ocupado={acao.isPending} aoSalvar={(d) => acao.mutate(['/admin/usuarios', 'POST', d])} /></Janela>}
      {aberta?.tipo === 'editar' && <Janela titulo="Editar usuário" aoFechar={fechar}><Formulario usuario={aberta.usuario} proprio={aberta.usuario.id === eu.id} erro={acao.error} ocupado={acao.isPending} aoSalvar={(d) => acao.mutate([`/admin/usuarios/${aberta.usuario.id}`, 'PATCH', d])} /></Janela>}
      {aberta?.tipo === 'senha' && <Confirmar titulo="Gerar nova senha?" acao="Gerar senha" ocupado={acao.isPending} erro={erro} aoFechar={fechar} aoConfirmar={() => acao.mutate([`/admin/usuarios/${aberta.usuario.id}/senha`, 'POST'])} texto={<p>A senha atual de {aberta.usuario.nome} deixa de funcionar e os aparelhos conectados saem da conta.</p>} />}
      {aberta?.tipo === 'excluir' && <Confirmar titulo={`Excluir ${aberta.usuario.nome}?`} acao="Excluir usuário" ocupado={acao.isPending} erro={erro} aoFechar={fechar} aoConfirmar={() => acao.mutate([`/admin/usuarios/${aberta.usuario.id}`, 'DELETE'])} texto={<p>A conta e todo o progresso serão apagados. Não dá para desfazer. Para só bloquear o acesso, mude a situação para inativo.</p>} />}
      {senha && (
        <Janela titulo="Senha provisória" aoFechar={() => setSenha(null)}>
          <div className="formulario">
            <p>Envie esta senha para {senha.nome} por um canal seguro. Ela não será mostrada de novo.</p>
            <p className="senha-gerada">{senha.valor}</p>
            <div className="acoes fim">
              <button type="button" className="botao secundario" onClick={() => void navigator.clipboard?.writeText(senha.valor).catch(() => undefined)}>Copiar senha</button>
              <button type="button" className="botao" onClick={() => setSenha(null)}>Já guardei</button>
            </div>
          </div>
        </Janela>
      )}
    </>
  );
}
