/**
 * Vídeo curto de cada assunto, mostrado antes do "Em 20 segundos". A chave é o nome do
 * arquivo da página, sem `.html`. Os vídeos têm legenda queimada na imagem e narração.
 * `preload="none"`: nada é baixado até a pessoa apertar o play (só a capa).
 */
export const VIDEOS = {
  'avcb-validade': ['avcb', 'o AVCB', 'quanto vale o AVCB, o que acontece se vencer e quando começar a renovar'],
  'laudo-de-spda-validade': ['spda', 'o laudo de SPDA', 'de quanto em quanto tempo inspecionar o para-raios, quem assina o laudo e o que acontece se vencer'],
  'pmoc-validade': ['pmoc', 'o PMOC', 'o que é o PMOC, quando revisar e o risco de ficar sem ele'],
  'limpeza-caixa-dagua-validade': ['agua', "a limpeza da caixa d'água", "de quanto em quanto tempo limpar a caixa d'água e o que acontece sem a limpeza"],
  'recarga-de-extintores-validade': ['extintor', 'a recarga de extintores', 'quando recarregar os extintores, quando testar o cilindro e o que acontece se vencer'],
  'blog-alvara-de-elevadores-e-ria': ['elevador', 'a inspeção anual dos elevadores', 'a inspeção anual dos elevadores em São Paulo e o risco de ficar sem ela'],
  'blog-renovacao-do-seguro-do-condominio': ['seguro', 'o seguro do condomínio', 'o que conferir antes de renovar o seguro do condomínio'],
};

const ESTILO = '.rv{display:flex;gap:1.4rem;align-items:center;background:var(--papel);border:1px solid var(--linha);border-radius:10px;padding:1.1rem;margin:0 0 2rem}'
  + '.rv video{width:190px;height:auto;aspect-ratio:9/16;border-radius:8px;background:var(--grafite-deep);flex:none}'
  + '.rv b{display:block;font:700 1.15rem var(--display);color:var(--grafite);margin-bottom:.4rem}'
  + '.rv p{margin:0;color:var(--steel);font-size:.95rem}'
  + '@media (max-width:560px){.rv{flex-direction:column;text-align:center}.rv video{width:230px}}';

export function blocoVideo(pagina) {
  const v = VIDEOS[pagina];
  if (!v) return '';
  const [arq, assunto, texto] = v;
  return `<style>${ESTILO}</style>
  <div class="rv"><video controls playsinline preload="none" width="540" height="960" poster="/videos/${arq}.jpg" src="/videos/${arq}.mp4" aria-label="Vídeo sobre ${assunto.replace(/'/g, '&#39;')}, com narração e legenda"></video>
  <div><b>Prefere assistir?</b><p>Um vídeo de 20 segundos: ${texto.replace(/'/g, '&#39;')}.</p></div></div>
  `;
}
