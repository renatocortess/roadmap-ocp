const FORMATO_ID = /^[\w-]{11}$/;

/**
 * Lê o identificador do vídeo a partir de um link do YouTube ou do próprio identificador.
 * Aceita watch, youtu.be, embed, shorts e live. Devolve null quando não reconhece.
 */
export function extrairYoutubeId(entrada: string): string | null {
  const texto = entrada.trim();
  if (FORMATO_ID.test(texto)) return texto;

  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(texto) ? texto : `https://${texto}`);
  } catch {
    return null;
  }

  const servidor = url.hostname.replace(/^(www|m|music)\./, '');
  let id: string | null | undefined = null;

  if (servidor === 'youtu.be') {
    id = url.pathname.split('/')[1];
  } else if (servidor === 'youtube.com' || servidor === 'youtube-nocookie.com') {
    const [, primeiro, segundo] = url.pathname.split('/');
    id =
      primeiro === 'watch'
        ? url.searchParams.get('v')
        : ['embed', 'shorts', 'live', 'v'].includes(primeiro ?? '')
          ? segundo
          : null;
  }

  return id && FORMATO_ID.test(id) ? id : null;
}

export const linkYoutube = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export const miniaturaYoutube = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/** O domínio "nocookie" só grava cookies depois que a pessoa inicia o vídeo. */
export const incorporarYoutube = (id: string) => `https://www.youtube-nocookie.com/embed/${id}`;

/** 888 → "14:48"; 4210 → "1:10:10" */
export function formatarDuracao(segundos: number): string {
  const h = Math.floor(segundos / 3600);
  const m = Math.floor((segundos % 3600) / 60);
  const s = Math.floor(segundos % 60);
  const doisDigitos = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${doisDigitos(m)}:${doisDigitos(s)}` : `${m}:${doisDigitos(s)}`;
}

/** 45 → "45 min"; 90 → "1 h 30 min" */
export function formatarMinutos(minutos: number): string {
  if (minutos < 60) return `${minutos} min`;
  const h = Math.floor(minutos / 60);
  const resto = minutos % 60;
  return resto === 0 ? `${h} h` : `${h} h ${resto} min`;
}
