/**
 * Integrações com o aparelho: tela sempre acesa e instalação como aplicativo.
 * Tudo aqui é opcional: se o navegador não oferece, o jogo segue igual.
 */

let trava = null;

async function pedirTrava() {
  if (!navigator.wakeLock || trava || document.hidden) return;
  try {
    trava = await navigator.wakeLock.request('screen');
    trava.addEventListener('release', () => (trava = null));
  } catch {
    // Bateria fraca ou política do navegador: a tela apaga no tempo normal.
  }
}

/** Passar o celular e conversar leva tempo: a tela não deve apagar no meio. */
export function manterTelaAcesa() {
  addEventListener('pointerdown', pedirTrava);
  document.addEventListener('visibilitychange', pedirTrava);
}

/** Permite abrir o jogo sem internet depois da primeira visita. */
export function registrarModoOffline() {
  if (!('serviceWorker' in navigator) || !isSecureContext) return;
  // O arquivo único (dist/) não tem service worker ao lado.
  if (!document.querySelector('link[rel="manifest"]')) return;
  addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
