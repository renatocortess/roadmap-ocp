const data = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
const dataHora = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
const diaMes = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit' });

/** Datas sem hora (AAAA-MM-DD) são lidas ao meio-dia, para o fuso não mudar o dia. */
const ler = (iso: string) => new Date(iso.length === 10 ? `${iso}T12:00:00` : iso);

export const formatarData = (iso: string) => data.format(ler(iso));
export const formatarDataHora = (iso: string) => dataHora.format(ler(iso));
export const formatarDia = (iso: string) => diaMes.format(ler(iso));
export const plural = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`;
