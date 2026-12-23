/**
 * Mostra os dados de um ou mais vídeos do YouTube e o trecho pronto para colar na aula.
 *
 *   node scripts/conteudo/video.ts <link ou id> [outros links...]
 */
import { extrairYoutubeId } from '@plataforma/compartilhado';
import { detalharVideo, emParalelo, idiomaDoVideo } from './rede.ts';

const entradas = process.argv.slice(2);
if (entradas.length === 0) {
  console.error('Uso: node scripts/conteudo/video.ts <link ou id> [outros...]');
  process.exit(1);
}

const resultados = await emParalelo(entradas, 5, async (entrada) => {
  const id = extrairYoutubeId(entrada);
  return { entrada, resultado: id ? await detalharVideo(id) : { erro: 'link não reconhecido' } };
});

for (const { entrada, resultado } of resultados) {
  if ('erro' in resultado) {
    console.log(`\n✗ ${entrada}: ${resultado.erro}`);
    continue;
  }
  const v = resultado;
  const idioma = idiomaDoVideo(v.idiomaFalado);
  console.log(`
${v.incorporavel ? '✓' : '✗ NÃO PERMITE INCORPORAR'} ${v.id}  ${v.titulo}
  canal: ${v.canal} | duração: ${v.duracao} | publicado: ${v.publicadoEm} | visualizações: ${v.visualizacoes.toLocaleString('pt-BR')}
  idioma falado: ${v.idiomaFalado ?? 'não informado'}${v.legendas.length ? ` | legendas: ${v.legendas.join(', ')}` : ''}
  sobre: ${v.descricao.replace(/\s+/g, ' ').slice(0, 420)}
  --- YAML
  - youtubeId: ${JSON.stringify(v.id)}
    titulo: ${JSON.stringify(v.titulo)}
    canal: ${JSON.stringify(v.canal)}
    idioma: ${idioma ?? '??'}
    duracaoSeg: ${v.duracaoSeg}
    descricao: ""`);
}
