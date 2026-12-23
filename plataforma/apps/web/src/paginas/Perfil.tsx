import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ROTULO_PERFIL, TAMANHO_MINIMO_SENHA, type UsuarioSessao } from '@plataforma/compartilhado';
import { useRef } from 'react';
import { api, camposDe, mensagemDe } from '../api/cliente.ts';
import { useUsuario, type Sessao } from '../api/consultas.ts';
import { Aviso, Cabecalho } from '../componentes/Basicos.tsx';
import { Campo } from '../componentes/Formulario.tsx';

export default function Perfil() {
  const usuario = useUsuario();
  const cliente = useQueryClient();
  const formSenha = useRef<HTMLFormElement>(null);
  const guardar = ({ usuario: novo }: { usuario: UsuarioSessao }) => {
    cliente.setQueryData<Sessao>(['sessao'], (s) => ({ cadastroAberto: s?.cadastroAberto ?? false, usuario: novo }));
  };
  const nome = useMutation({ mutationFn: (dados: unknown) => api<{ usuario: UsuarioSessao }>('/auth/perfil', 'PATCH', dados), onSuccess: guardar });
  const senha = useMutation({
    mutationFn: (dados: unknown) => api<{ usuario: UsuarioSessao }>('/auth/senha', 'POST', dados),
    onSuccess: (r) => { guardar(r); formSenha.current?.reset(); },
  });
  const campos = camposDe(senha.error);
  return (
    <>
      <Cabecalho titulo="Meu perfil" texto={`${usuario.email}, ${ROTULO_PERFIL[usuario.perfil].toLowerCase()}`} />
      <div className="lado-a-lado">
        <form className="cartao formulario" noValidate onSubmit={(e) => { e.preventDefault(); nome.mutate(Object.fromEntries(new FormData(e.currentTarget))); }}>
          <h2>Seus dados</h2>
          {nome.isSuccess && <Aviso tipo="ok">Nome atualizado.</Aviso>}
          <Campo rotulo="Nome" name="nome" defaultValue={usuario.nome} autoComplete="name" erro={nome.error ? (camposDe(nome.error).nome ?? mensagemDe(nome.error)) : undefined} />
          <div><button className="botao" disabled={nome.isPending}>Salvar nome</button></div>
        </form>
        <form ref={formSenha} className="cartao formulario" noValidate onSubmit={(e) => { e.preventDefault(); senha.mutate(Object.fromEntries(new FormData(e.currentTarget))); }}>
          <h2>Trocar senha</h2>
          {usuario.senhaProvisoria && <Aviso tipo="rev">Sua senha atual é provisória.</Aviso>}
          {senha.isSuccess && <Aviso tipo="ok">Senha trocada. Outros aparelhos conectados foram desconectados.</Aviso>}
          {senha.error && Object.keys(campos).length === 0 && <Aviso tipo="erro">{mensagemDe(senha.error)}</Aviso>}
          <input type="text" name="usuario" autoComplete="username" value={usuario.email} readOnly hidden />
          <Campo rotulo="Senha atual" name="senhaAtual" type="password" autoComplete="current-password" erro={campos.senhaAtual} />
          <Campo rotulo="Senha nova" name="senhaNova" type="password" autoComplete="new-password" erro={campos.senhaNova} ajuda={`Pelo menos ${TAMANHO_MINIMO_SENHA} caracteres.`} />
          <div><button className="botao" disabled={senha.isPending}>Trocar senha</button></div>
        </form>
      </div>
    </>
  );
}
