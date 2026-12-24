import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router';
import { NOME_PLATAFORMA, TAMANHO_MINIMO_SENHA, type UsuarioSessao } from '@plataforma/compartilhado';
import { api, camposDe, mensagemDe } from '../api/cliente.ts';
import { useSessao, type Sessao } from '../api/consultas.ts';
import { Aviso, useTitulo } from '../componentes/Basicos.tsx';
import { Campo } from '../componentes/Formulario.tsx';

function Entrada({ titulo, children }: { titulo: string; children: ReactNode }) {
  useTitulo(titulo);
  return (
    <div className="entrada">
      <div className="lado">
        <span className="marca"><span className="selo-op"><img src="/marca/oceanpact-cbo.svg" alt="OceanPact CBO" /></span><span className="marca-nome">{NOME_PLATAFORMA.split(" ").slice(0, -1).join(" ")} <b>{NOME_PLATAFORMA.split(" ").at(-1)}</b></span></span>
        <div>
          <h1>Uma trilha para cada tecnologia da stack</h1>
          <p>Aulas em português, do básico ao avançado, com vídeos, perguntas para testar o que você aprendeu e a documentação oficial.</p>
        </div>
        <svg className="rota" viewBox="0 0 480 120" aria-hidden fill="none">
          <path d="M12 100C120 100 100 60 190 60s90-40 190-40" stroke="currentColor" strokeOpacity=".4" strokeWidth="5" strokeLinecap="round" />
          <circle cx="12" cy="100" r="10" fill="currentColor" /><circle cx="190" cy="60" r="10" fill="currentColor" />
          <circle cx="380" cy="20" r="14" fill="var(--coral)" />
        </svg>
      </div>
      <main><h2>{titulo}</h2>{children}</main>
    </div>
  );
}

const lerFormulario = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  return Object.fromEntries(new FormData(e.currentTarget));
};

export function Entrar() {
  const cliente = useQueryClient();
  const { data } = useSessao();
  const entrar = useMutation({
    mutationFn: (dados: unknown) => api<{ usuario: UsuarioSessao }>('/auth/login', 'POST', dados),
    onSuccess: ({ usuario }) =>
      cliente.setQueryData<Sessao>(['sessao'], (s) => ({ cadastroAberto: s?.cadastroAberto ?? false, usuario })),
  });
  const campos = camposDe(entrar.error);
  return (
    <Entrada titulo="Entrar">
      <form className="formulario" noValidate onSubmit={(e) => entrar.mutate(lerFormulario(e))}>
        {entrar.error && Object.keys(campos).length === 0 && <Aviso tipo="erro">{mensagemDe(entrar.error)}</Aviso>}
        <Campo rotulo="E-mail" name="email" type="email" autoComplete="username" inputMode="email" erro={campos.email} />
        <Campo rotulo="Senha" name="senha" type="password" autoComplete="current-password" erro={campos.senha} />
        <button className="botao largo" disabled={entrar.isPending}>{entrar.isPending ? 'Entrando…' : 'Entrar'}</button>
      </form>
      <p className="mudo">
        {data?.cadastroAberto ? <>Ainda não tem conta? <Link to="/cadastro">Faça seu cadastro</Link></> : 'Para ter uma conta, fale com o administrador.'}
        <br />Esqueceu a senha? O administrador pode gerar uma nova.
      </p>
    </Entrada>
  );
}

export function Cadastro() {
  const { data } = useSessao();
  const [recebido, setRecebido] = useState('');
  const cadastrar = useMutation({
    mutationFn: (dados: unknown) => api<{ mensagem: string }>('/auth/cadastro', 'POST', dados),
    onSuccess: ({ mensagem }) => setRecebido(mensagem),
  });
  const campos = camposDe(cadastrar.error);
  const fechado = data && !data.cadastroAberto;
  return (
    <Entrada titulo="Criar conta">
      {recebido ? <Aviso tipo="ok">{recebido}</Aviso> : fechado ? (
        <Aviso>O cadastro está fechado. Peça uma conta ao administrador.</Aviso>
      ) : (
        <form className="formulario" noValidate onSubmit={(e) => cadastrar.mutate(lerFormulario(e))}>
          {cadastrar.error && Object.keys(campos).length === 0 && <Aviso tipo="erro">{mensagemDe(cadastrar.error)}</Aviso>}
          <Campo rotulo="Nome" name="nome" autoComplete="name" erro={campos.nome} />
          <Campo rotulo="E-mail" name="email" type="email" autoComplete="username" erro={campos.email} />
          <Campo rotulo="Senha" name="senha" type="password" autoComplete="new-password" erro={campos.senha} ajuda={`Pelo menos ${TAMANHO_MINIMO_SENHA} caracteres.`} />
          <button className="botao largo" disabled={cadastrar.isPending}>{cadastrar.isPending ? 'Enviando…' : 'Criar conta'}</button>
          <p className="mudo pequeno">O administrador libera o acesso depois do cadastro.</p>
        </form>
      )}
      <p><Link to="/entrar">Voltar para a entrada</Link></p>
    </Entrada>
  );
}
