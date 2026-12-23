import { ExternalLink, Play } from 'lucide-react';
import { useState } from 'react';
import { formatarDuracao, incorporarYoutube, linkYoutube, miniaturaYoutube, ROTULO_IDIOMA, type VideoAula } from '@plataforma/compartilhado';

/** Mostra só a capa. O player do YouTube carrega quando a pessoa decide assistir. */
export function Video({ video }: { video: VideoAula }) {
  const [tocando, setTocando] = useState(false);
  return (
    <figure className="video">
      {tocando ? (
        <div className="tela">
          <iframe src={`${incorporarYoutube(video.youtubeId)}?autoplay=1&rel=0&hl=pt-BR`} title={video.titulo} referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        </div>
      ) : (
        <button type="button" className="tela" aria-label={`Assistir: ${video.titulo}`} onClick={() => setTocando(true)}>
          <img src={miniaturaYoutube(video.youtubeId)} alt="" loading="lazy" />
          <span className="tocar"><Play size={28} fill="currentColor" aria-hidden /></span>
          {video.duracaoSeg && <span className="tempo num">{formatarDuracao(video.duracaoSeg)}</span>}
        </button>
      )}
      <figcaption>
        <h3>{video.titulo}</h3>
        <p className="mudo pequeno">{video.canal}, em {ROTULO_IDIOMA[video.idioma].toLowerCase()}</p>
        <p className="pequeno">{video.descricao}</p>
        <a className="pequeno" href={linkYoutube(video.youtubeId)} target="_blank" rel="noreferrer">Abrir no YouTube <ExternalLink size={14} aria-hidden style={{ display: 'inline' }} /></a>
      </figcaption>
    </figure>
  );
}
