import { useQueryClient } from '@tanstack/react-query';
import { BookOpen, ChartNoAxesColumn, House, LogOut, Moon, Search, Settings, Sun, UserRound, Users } from 'lucide-react';
import { Suspense, useState } from 'react';
import { Link, NavLink, Outlet, ScrollRestoration, useNavigate } from 'react-router';
import { NOME_PLATAFORMA } from '@plataforma/compartilhado';
import { api } from '../api/cliente.ts';
import { useUsuario, type Sessao } from '../api/consultas.ts';
import { Carregando } from './Basicos.tsx';

const classe = ({ isActive }: { isActive: boolean }) => (isActive ? 'ativo' : '');

function Marca() {
  return <Link to="/" className="marca"><span className="selo-op"><img src="/marca/oceanpact-cbo.svg" alt="OceanPact CBO" /></span><span className="marca-nome">{NOME_PLATAFORMA.split(" ").slice(0, -1).join(" ")} <b>{NOME_PLATAFORMA.split(" ").at(-1)}</b></span></Link>;
}

function BotaoTema() {
  const [escuro, setEscuro] = useState(() => {
    const salvo = document.documentElement.dataset.tema;
    return salvo ? salvo === 'escuro' : matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const trocar = () => {
    const tema = escuro ? 'claro' : 'escuro';
    document.documentElement.dataset.tema = tema;
    try { localStorage.setItem('tema', tema); } catch { /* navegação privada: vale só nesta visita */ }
    setEscuro(!escuro);
  };
  return (
    <button type="button" className="icone" aria-label={escuro ? 'Usar tema claro' : 'Usar tema escuro'} onClick={trocar}>
      {escuro ? <Sun size={21} /> : <Moon size={21} />}
    </button>
  );
}

export function Estrutura() {
  const usuario = useUsuario();
  const cliente = useQueryClient();
  const navegar = useNavigate();
  const admin = usuario.perfil === 'admin';

  const sair = async () => {
    await api('/auth/logout', 'POST').catch(() => undefined);
    const sessao = cliente.getQueryData<Sessao>(['sessao']);
    cliente.clear();
    cliente.setQueryData<Sessao>(['sessao'], { usuario: null, cadastroAberto: sessao?.cadastroAberto ?? false });
    await navegar('/entrar', { replace: true });
  };

  return (
    <div className="estrutura">
      <a className="pular" href="#principal">Pular para o conteúdo</a>
      <nav className="menu" aria-label="Principal">
        <Marca />
        <NavLink to="/" end className={classe}><House size={21} aria-hidden />Início</NavLink>
        <NavLink to="/modulos" className={classe}><BookOpen size={21} aria-hidden />Módulos</NavLink>
        <NavLink to="/progresso" className={classe}><ChartNoAxesColumn size={21} aria-hidden />Progresso</NavLink>
        {admin && (
          <>
            <span className="grupo">Administração</span>
            <NavLink to="/admin" className={classe}><Settings size={21} aria-hidden />Painel admin</NavLink>
          </>
        )}
        <div className="rodape">
          <NavLink to="/perfil" className={classe}><UserRound size={21} aria-hidden />{usuario.nome}</NavLink>
        </div>
      </nav>
      <div>
        <header className="topo-app">
          <Marca />
          <Link className="icone busca" to="/busca" aria-label="Buscar aulas"><Search size={21} /></Link>
          <BotaoTema />
          <Link className="icone" to="/perfil" aria-label="Meu perfil"><UserRound size={21} /></Link>
          <button type="button" className="icone" aria-label="Sair" onClick={() => void sair()}><LogOut size={21} /></button>
        </header>
        <main id="principal" className="conteudo" tabIndex={-1}>
          <Suspense fallback={<Carregando />}><Outlet /></Suspense>
        </main>
      </div>
      <ScrollRestoration />
    </div>
  );
}

export function EstruturaAdmin() {
  return (
    <>
      <nav className="etiquetas" aria-label="Administração">
        {[
          { para: '/admin', texto: 'Resumo', Icone: Settings, fim: true },
          { para: '/admin/modulos', texto: 'Módulos e aulas', Icone: BookOpen, fim: false },
          { para: '/admin/usuarios', texto: 'Usuários', Icone: Users, fim: false },
          { para: '/admin/progresso', texto: 'Progresso dos alunos', Icone: ChartNoAxesColumn, fim: false },
        ].map(({ para, texto, Icone, fim }) => (
          <NavLink key={para} to={para} end={fim} className={({ isActive }) => `botao ${isActive ? '' : 'secundario'}`}>
            <Icone size={18} aria-hidden />{texto}
          </NavLink>
        ))}
      </nav>
      <Suspense fallback={<Carregando />}><Outlet /></Suspense>
    </>
  );
}
