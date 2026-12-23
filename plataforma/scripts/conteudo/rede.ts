/** Consultas à internet usadas para conferir vídeos e links do conteúdo. */
import { formatarDuracao, linkYoutube, type Idioma } from '@plataforma/compartilhado';

const NAVEGADOR =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36';
const TEMPO_LIMITE_MS = 20_000;

export async function buscar(url: string, cabecalhos: Record<string, string> = {}): Promise<Response> {
  return fetch(url, {
    redirect: 'follow',
    signal: AbortSignal.timeout(TEMPO_LIMITE_MS),
    headers: { 'user-agent': NAVEGADOR, 'accept-language': 'pt-BR,pt;q=0.9,en;q=0.7', ...cabecalhos },
  });
}

/** Repete a consulta em falhas passageiras (rede, 429 e 5xx). */
async function comNovaTentativa(consulta: () => Promise<Response>, tentativas = 3): Promise<Response> {
  for (let i = 1; ; i++) {
    try {
      const resposta = await consulta();
      if (i >= tentativas || (resposta.status !== 429 && resposta.status < 500)) return resposta;
      await resposta.body?.cancel();
    } catch (erro) {
      if (i >= tentativas) throw erro;
    }
    await new Promise((resolve) => setTimeout(resolve, 800 * i));
  }
}

/** Executa as tarefas com um limite de consultas simultâneas, preservando a ordem. */
export async function emParalelo<T, R>(itens: T[], limite: number, tarefa: (item: T) => Promise<R>): Promise<R[]> {
  const resultados = Array.from<R>({ length: itens.length });
  let proximo = 0;
  await Promise.all(
    Array.from({ length: Math.min(limite, itens.length) }, async () => {
      while (proximo < itens.length) {
        const indice = proximo++;
        resultados[indice] = await tarefa(itens[indice]!);
      }
    }),
  );
  return resultados;
}

export type ResultadoVideo =
  | { ok: true; titulo: string; canal: string }
  | { ok: false; motivo: string };

/**
 * Confirma pelo oEmbed, o serviço público do YouTube para incorporação, que o vídeo
 * existe, é público e permite ser exibido em outros sites.
 */
export async function conferirVideo(id: string): Promise<ResultadoVideo> {
  try {
    const resposta = await comNovaTentativa(() =>
      buscar(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(linkYoutube(id))}`),
    );
    if (resposta.status === 401 || resposta.status === 403) {
      return { ok: false, motivo: 'privado ou sem permissão de incorporação' };
    }
    if (resposta.status === 400 || resposta.status === 404) return { ok: false, motivo: 'não existe' };
    if (!resposta.ok) return { ok: false, motivo: `o YouTube respondeu ${resposta.status}` };
    const dados = (await resposta.json()) as { title: string; author_name: string };
    return { ok: true, titulo: dados.title, canal: dados.author_name };
  } catch (erro) {
    return { ok: false, motivo: `falha de rede (${(erro as Error).name})` };
  }
}

export interface DetalhesVideo {
  id: string;
  titulo: string;
  canal: string;
  duracaoSeg: number;
  duracao: string;
  visualizacoes: number;
  publicadoEm: string;
  incorporavel: boolean;
  /** Idioma falado, lido da legenda automática. */
  idiomaFalado: string | null;
  legendas: string[];
  descricao: string;
}

interface RespostaPlayer {
  videoDetails?: { title: string; author: string; lengthSeconds: string; viewCount?: string; shortDescription?: string };
  microformat?: { playerMicroformatRenderer?: { publishDate?: string } };
  playabilityStatus?: { status?: string; playableInEmbed?: boolean; reason?: string };
  captions?: {
    playerCaptionsTracklistRenderer?: { captionTracks?: { languageCode: string; kind?: string }[] };
  };
}

/** Lê da página pública do vídeo os dados que ajudam a julgar a qualidade: duração, data, alcance e idioma. */
export async function detalharVideo(id: string): Promise<DetalhesVideo | { erro: string }> {
  try {
    const resposta = await comNovaTentativa(() => buscar(linkYoutube(id)));
    const html = await resposta.text();
    const bloco = /ytInitialPlayerResponse\s*=\s*(\{.+?\})\s*;\s*(?:var|<\/script>)/s.exec(html);
    if (!bloco) return { erro: 'não foi possível ler a página do vídeo' };
    const dados = JSON.parse(bloco[1]!) as RespostaPlayer;
    if (!dados.videoDetails) return { erro: dados.playabilityStatus?.reason ?? 'vídeo indisponível' };
    const faixas = dados.captions?.playerCaptionsTracklistRenderer?.captionTracks ?? [];
    const duracaoSeg = Number(dados.videoDetails.lengthSeconds);
    return {
      id,
      titulo: dados.videoDetails.title,
      canal: dados.videoDetails.author,
      duracaoSeg,
      duracao: formatarDuracao(duracaoSeg),
      visualizacoes: Number(dados.videoDetails.viewCount ?? 0),
      publicadoEm: (dados.microformat?.playerMicroformatRenderer?.publishDate ?? '').slice(0, 10),
      incorporavel: dados.playabilityStatus?.status === 'OK' && dados.playabilityStatus.playableInEmbed !== false,
      idiomaFalado: faixas.find((f) => f.kind === 'asr')?.languageCode ?? null,
      legendas: faixas.filter((f) => f.kind !== 'asr').map((f) => f.languageCode),
      descricao: dados.videoDetails.shortDescription ?? '',
    };
  } catch (erro) {
    return { erro: `falha de rede (${(erro as Error).name})` };
  }
}

export function idiomaDoVideo(codigo: string | null): Idioma | null {
  const base = codigo?.slice(0, 2);
  return base === 'pt' || base === 'en' || base === 'es' ? base : null;
}

export type ResultadoLink = { ok: true; aviso?: string } | { ok: false; motivo: string };

const semBarraFinal = (caminho: string) => caminho.replace(/\/+$/, '').toLowerCase();
const PAGINA_INEXISTENTE = /(\b404\b|not found|não encontrad|page doesn'?t exist|página não existe)/i;

/** Confirma que o link abre, e avisa quando ele leva a outro endereço. */
export async function conferirLink(url: string): Promise<ResultadoLink> {
  try {
    const resposta = await comNovaTentativa(() => buscar(url, { accept: 'text/html,application/xhtml+xml,*/*;q=0.8' }));
    if (!resposta.ok) {
      await resposta.body?.cancel();
      return { ok: false, motivo: `respondeu ${resposta.status}` };
    }
    const tipo = resposta.headers.get('content-type') ?? '';
    if (tipo.includes('html')) {
      const titulo = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(await resposta.text())?.[1]?.trim() ?? '';
      if (PAGINA_INEXISTENTE.test(titulo)) return { ok: false, motivo: `a página diz "${titulo}"` };
    } else {
      await resposta.body?.cancel();
    }
    const pedido = new URL(url);
    const final = new URL(resposta.url);
    const mudou =
      semBarraFinal(pedido.pathname) !== semBarraFinal(final.pathname) ||
      pedido.hostname.replace(/^www\./, '') !== final.hostname.replace(/^www\./, '');
    return mudou ? { ok: true, aviso: `leva para ${final.origin}${final.pathname}` } : { ok: true };
  } catch (erro) {
    return { ok: false, motivo: `falha de rede (${(erro as Error).name})` };
  }
}
