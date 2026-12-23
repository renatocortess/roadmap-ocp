import { linkYoutube, miniaturaYoutube, type ConsultaVideo } from '@plataforma/compartilhado';

export type ResultadoConsulta =
  | { situacao: 'ok'; video: ConsultaVideo }
  /** O vídeo não existe, é privado ou não permite incorporação. */
  | { situacao: 'recusado' }
  /** Não foi possível falar com o YouTube agora. */
  | { situacao: 'indisponivel' };

export type ConsultarVideo = (youtubeId: string) => Promise<ResultadoConsulta>;

/** Consulta o oEmbed, serviço público do YouTube que não exige chave de acesso. */
export const consultarVideo: ConsultarVideo = async (youtubeId) => {
  try {
    const endereco = new URL('https://www.youtube.com/oembed');
    endereco.searchParams.set('format', 'json');
    endereco.searchParams.set('url', linkYoutube(youtubeId));
    const resposta = await fetch(endereco, {
      signal: AbortSignal.timeout(6000),
      headers: { 'accept-language': 'pt-BR,pt;q=0.9' },
    });
    if ([400, 401, 403, 404].includes(resposta.status)) return { situacao: 'recusado' };
    if (!resposta.ok) return { situacao: 'indisponivel' };
    const dados = (await resposta.json()) as { title?: string; author_name?: string };
    return {
      situacao: 'ok',
      video: {
        youtubeId,
        titulo: dados.title ?? '',
        canal: dados.author_name ?? '',
        miniatura: miniaturaYoutube(youtubeId),
      },
    };
  } catch {
    return { situacao: 'indisponivel' };
  }
};
