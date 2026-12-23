// Aplica o tema salvo antes da primeira pintura, para a tela não piscar.
try {
  var tema = localStorage.getItem('tema');
  if (tema === 'claro' || tema === 'escuro') document.documentElement.dataset.tema = tema;
} catch {}
