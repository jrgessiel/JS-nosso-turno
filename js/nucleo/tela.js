/**
 * Canvas principal e medidas lógicas da tela.
 * A largura é fixa; a altura se adapta à proporção do aparelho.
 */

export const canvasPrincipal = document.getElementById('jogo');
export const contextoBase = canvasPrincipal.getContext('2d');

export const LARGURA = 180;
export const ALTURA_MIN = 320;
export const ALTURA_MAX = 392;
/** Altura do painel de diálogo, abaixo da cena. */
export const PAINEL = 104;
/** Altura da barra superior (HUD). */
export const TOPO = 22;

/** Medidas que mudam com o aparelho e o contexto de desenho em uso. */
export const vista = {
  ctx: contextoBase,
  altura: ALTURA_MIN,
  escala: 2,
  alturaCena: ALTURA_MIN - PAINEL - TOPO,
  chao: ALTURA_MIN - PAINEL - TOPO - 46,
};

export function ajustarTela() {
  const moldura = canvasPrincipal.parentElement;
  const largura = moldura.clientWidth || innerWidth;
  const altura = moldura.clientHeight || innerHeight;

  vista.altura = Math.max(
    ALTURA_MIN,
    Math.min(ALTURA_MAX, Math.round((LARGURA * altura) / largura)),
  );
  vista.alturaCena = vista.altura - PAINEL - TOPO;
  vista.chao = vista.alturaCena - 46;

  const ampliacao = Math.min(largura / LARGURA, altura / vista.altura);
  vista.escala = Math.max(1, Math.round(ampliacao * (devicePixelRatio || 1)));
  canvasPrincipal.width = LARGURA * vista.escala;
  canvasPrincipal.height = vista.altura * vista.escala;
  canvasPrincipal.style.width = `${Math.floor(LARGURA * ampliacao)}px`;
  canvasPrincipal.style.height = `${Math.floor(vista.altura * ampliacao)}px`;
  contextoBase.setTransform(vista.escala, 0, 0, vista.escala, 0, 0);
  contextoBase.imageSmoothingEnabled = false;
}
