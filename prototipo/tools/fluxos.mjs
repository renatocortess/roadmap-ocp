import { Tela } from './simula.mjs';
const A = process.argv[2] || '../canvas/project/App.dc.html';
let falhas = 0, ok = 0;
const e = (nome, cond, extra = '') => { if (cond) ok++; else { falhas++; console.log('  FALHOU:', nome, extra); } };
const fim = (x) => e('sem campos vazios', x.avisos.size === 0, [...x.avisos].join('; '));
for (const modo of ['desktop', 'celular']) {
  console.log('\n== ' + modo);
  console.log('Fluxo 1: encontrar a trilha e começar');
  let x = new Tela(A, { fluxo: '1', modo });
  e('primeiro acesso', x.h1 === 'Comece sua trilha de estudos', x.h1);
  x.clicar('Ver trilhas e módulos'); e('catálogo', x.h1 === 'Trilhas e módulos');
  e('13 módulos no mapa', x.todos((n) => n.tag === 'button' && /\d+ aulas/.test(Tela.txt(n))).length === 13);
  x.digitar(0, 'JOIN'); e('busca JOIN', /\d resultados para “JOIN”/.test(x.texto)); console.log('   ', x.texto.match(/\d+ resultados? para “JOIN”/)[0]);
  x.digitar(0, 'delegacao'); e('busca sem acento', x.texto.includes('Delegação'));
  x.digitar(0, 'kubernetes'); e('busca vazia', x.texto.includes('Nada encontrado para “kubernetes”')); x.clicar('Limpar busca');
  x.clicar('Ver trilha', modo === 'desktop' ? 0 : 0); e('trilha', x.h1 === 'Doze semanas, do SQL ao projeto final', x.h1);
  x.clicar('Começar pela etapa 1'); e('módulo Git', x.h1 === 'Git e versionamento');
  x.clicar('Começar pela aula 1'); e('aula 1', x.h1 === 'clone, add, commit, push, pull'); fim(x);

  console.log('Fluxo 2: assistir e continuar de onde parou');
  x = new Tela(A, { fluxo: '2', modo });
  e('início mostra 2:45', x.texto.includes('Você parou em 2:45 de 8:00'));
  x.clicar('Continuar aula'); e('abre a aula 3', x.h1 === 'Pull requests e revisão'); e('avisa que retomou', x.texto.includes('Retomado em 2:45 , onde você parou') || x.texto.includes('Retomado em 2:45'));
  x.clicar('Reproduzir'); x.passar(10); e('vídeo andou 10 s', x.texto.includes('2:55 / 8:00'), x.texto.match(/\d:\d\d \/ 8:00/)?.[0]);
  x.clicar('Velocidade'); x.passar(8); e('1,25× anda mais', x.texto.includes('3:05 / 8:00'), x.texto.match(/\d:\d\d \/ 8:00/)?.[0]);
  x.clicar('Pausar'); x.passar(30); e('pausado não anda', x.texto.includes('3:05 / 8:00'));
  x.clicar('Reproduzir'); x.passar(5); x.clicar('Início'); x.passar(60);
  e('sair pausa e guarda o ponto', x.texto.includes('Você parou em 3:11'), x.texto.match(/Você parou em \d:\d\d/)?.[0]);
  x.clicar('Continuar aula'); e('volta em 3:11', x.texto.includes('Retomado em 3:11')); x.arrastar(480); e('vai ao fim', x.texto.includes('8:00 / 8:00')); fim(x);

  console.log('Fluxo 3: exercício e retorno');
  x = new Tela(A, { fluxo: '3', modo });
  e('aula com verificação', x.texto.includes('Qual destes arquivos deve ficar fora do repositório?'));
  x.clicar('Conferir resposta'); e('pede opção', x.texto.includes('Escolha uma opção'));
  x.marcar('.gitignore'); x.clicar('Conferir resposta'); e('erro explica', x.texto.includes('Ainda não') && x.texto.includes('lista o que fica de fora'));
  x.clicar('Tentar de novo'); x.marcar('.env'); x.clicar('Conferir resposta'); e('acerto explica', x.texto.includes('Resposta certa'));
  x.clicar('Mini-projeto do módulo'); e('mini-projeto', x.h1 === 'Mini-projeto de Git e versionamento');
  x.clicar('Enviar para revisão'); e('sem link mostra erro', x.texto.includes('Cole o link da entrega para enviar'));
  x.digitar(0, 'https://exemplo/pull/1'); x.clicar('Enviar para revisão'); e('em revisão', x.texto.includes('Em revisão com o seu mentor') && x.texto.includes('Envio 1: Em revisão'));
  x.clicar('Simular ajustes'); e('ajuste no item 2', x.texto.includes('arquivos de dois mini-projetos') && x.texto.includes('Envio 1: Ajustes pedidos'));
  x.clicar('Início'); e('início avisa do ajuste', x.texto.includes('Ajustes pedidos no mini-projeto de Git e versionamento')); x.clicar('Ajustes pedidos no mini-projeto'); e('link mantido', x.todos((n) => n.tag === 'input')[0].attrs.value === 'https://exemplo/pull/1');
  x.clicar('Reenviar para revisão'); x.clicar('Simular aprovação'); e('aprovado', x.texto.includes('Mini-projeto aprovado') && x.texto.includes('faltam 2 aulas'), x.texto.match(/falta[m]? .{0,12}/)?.[0]);
  x.clicar('Ir para a próxima aula'); x.clicar('Concluir aula'); x.clicar('Próxima: Resolver conflitos'); x.clicar('Concluir aula'); e('conclui o módulo', x.h1 === 'Módulo concluído: Git e versionamento', x.h1); fim(x);

  console.log('Fluxo 4: concluir o módulo e ver o progresso');
  x = new Tela(A, { fluxo: '4', modo });
  if (modo === 'desktop') e('antes: 4 de 99', x.texto.includes('4 de 99 aulas'));
  x.clicar('Concluir aula'); e('módulo concluído', x.h1 === 'Módulo concluído: Git e versionamento'); e('5 de 99 e 5 de 12', x.texto.includes('5 de 99') && x.texto.includes('5 de 12') && x.texto.includes('1 de 13')); e('próximo é SharePoint', x.texto.includes('A seguir: SharePoint'));
  x.clicar('Ver meu progresso'); e('progresso', x.texto.includes('5 de 99 aulas concluídas, 5% da trilha')); e('histórico novo', /Módulo concluído Git e versionamento Novo/.test(x.texto)); fim(x);
  x.clicar('Projetos e módulos'); e('filtro', !x.texto.includes('Aula concluída'));
  x.clicar('Perfil'); x.clicar('Escuro'); e('tema escuro', x.todos((n) => n.attrs['data-tema'] === 'escuro').length === 1);

  console.log('Extras');
  x = new Tela(A, { fluxo: '2', modo, tela: 'projeto', mod: 'power-automate' }); e('bloqueio explica', x.texto.includes('Falta uma entrega para abrir') && x.texto.includes('Lista “Solicitações”')); x.clicar('Abrir módulo'); e('leva ao SharePoint', x.h1 === 'SharePoint');
  x = new Tela(A, { fluxo: '5', modo }); x.clicar(modo === 'desktop' ? 'Trilhas e módulos' : 'Trilhas'); x.clicar('Ver trilha'); x.clicar('Ver o que falta para abrir'); e('projeto final bloqueado', x.h1 === 'Projeto final' && x.texto.includes('Relatório')); fim(x);
  x = new Tela(A, { fluxo: '2', modo, tela: 'modulo', mod: 'ligo-bot' }); e('Ligo sem links', x.texto.includes('Material interno: peça ao seu mentor')); fim(x);
  x = new Tela(A, { fluxo: '2', modo, tela: 'aula', aula: '2', estado: 'erro-video' }); e('erro do vídeo', x.texto.includes('O vídeo não carregou') && x.texto.includes('2:45')); x.clicar('Tentar de novo'); e('volta o player', x.texto.includes('2:45 / 8:00')); fim(x);
}
// todos os módulos e todas as aulas abrem
let n = 0; const { dados } = await import('./base.mjs');
for (const m of dados.mods) { for (const t of ['modulo', 'projeto']) { const x = new Tela(A, { fluxo: '2', tela: t, mod: m.id }); fim(x); n++; } m.aulas.forEach((a, i) => { const x = new Tela(A, { fluxo: '2', tela: 'aula', mod: m.id, aula: String(i) }); e('título ' + a[0], x.h1 === a[0], x.h1); fim(x); n++; }); }
console.log(`\n${n} telas de módulo, aula e projeto abertas`); console.log(falhas ? falhas + ' FALHAS' : 'nenhuma falha', '|', ok, 'verificações');
