/** Toques, mouse e a conversão para coordenadas do jogo. */
import { DEDOS, jogo } from './estado.js';
import { LARGURA, TOPO, canvasPrincipal, vista } from './tela.js';
import { tocarSom } from '../audio/efeitos.js';
import { ligarSom } from '../audio/motor.js';
import { pausa } from '../menus/pausa.js';
import { avancaFala } from '../ui/dialogo.js';
import { vibra } from '../ui/efeitos.js';

export const botaoPausa = { x: 157, y: 2, w: 19, h: 18 };

export function pontoNaTela(e) {
  const r = canvasPrincipal.getBoundingClientRect();
  return [
    ((e.clientX - r.left) * LARGURA) / r.width,
    ((e.clientY - r.top) * vista.altura) / r.height,
  ];
}

/** Deslocamento vertical da cena: ela fica abaixo da barra superior. */
export const offY = () => (jogo.cena && !jogo.cena.cheia && !jogo.cartao ? TOPO : 0);

/** Pontos da cena e do painel descontam a barra de cima; menus usam a tela toda. */
export const pontoJogo = (e) => {
  const [x, y] = pontoNaTela(e);
  return [x, jogo.menu ? y : y - offY()];
};

export const dentro = (b, x, y) =>
  x >= b.x - 2 && x <= b.x + b.w + 2 && y >= b.y - 2 && y <= b.y + b.h + 2;

const botoesAtivos = () => (jogo.menu ? jogo.menu.botoes : jogo.botoes);

function apertou(e) {
  e.preventDefault();
  ligarSom();
  try {
    canvasPrincipal.setPointerCapture(e.pointerId);
  } catch {
    // Alguns navegadores recusam a captura; o gesto funciona sem ela.
  }
  const [x, yTela] = pontoNaTela(e);
  const y = jogo.menu ? yTela : yTela - offY();
  DEDOS.set(e.pointerId, [x, y, e.pointerType]);

  if (jogo.menu) {
    jogo.apertado = jogo.menu.botoes.find((b) => dentro(b, x, y)) ?? null;
    if (!jogo.apertado) jogo.menu.toque?.(x, y);
    return;
  }
  if (jogo.hud && dentro(botaoPausa, x, yTela)) {
    DEDOS.delete(e.pointerId);
    pausa();
    return;
  }
  if (jogo.cartao) {
    if (jogo.cartao.t > jogo.cartao.min) {
      const { ok } = jogo.cartao;
      jogo.cartao = null;
      tocarSom('toque');
      ok();
    }
    return;
  }
  jogo.apertado = jogo.botoes.find((b) => dentro(b, x, y)) ?? null;
  if (jogo.apertado) {
    tocarSom('toque');
    return;
  }
  if (jogo.fala) {
    avancaFala();
    return;
  }
  jogo.guia = null;
  jogo.mini?.toque?.(x, y, e);
}

function moveu(e) {
  const dedo = DEDOS.get(e.pointerId);
  if (!dedo) return;
  const [x, y] = pontoJogo(e);
  dedo[0] = x;
  dedo[1] = y;
  if (!jogo.menu) jogo.mini?.move?.(x, y, e);
}

function soltou(e, cancelado = false) {
  const [x, y] = pontoJogo(e);
  DEDOS.delete(e.pointerId);
  const botao = jogo.apertado;
  jogo.apertado = null;
  if (botao) {
    if (!cancelado && dentro(botao, x, y) && !botao.desab && botoesAtivos().includes(botao)) {
      if (jogo.menu) tocarSom('toque');
      vibra(8);
      botao.acao();
    }
    return;
  }
  if (!jogo.menu) jogo.mini?.solta?.(x, y, e);
}

export function iniciarEntrada() {
  canvasPrincipal.addEventListener('pointerdown', apertou);
  canvasPrincipal.addEventListener('pointermove', moveu);
  canvasPrincipal.addEventListener('pointerup', (e) => soltou(e));
  canvasPrincipal.addEventListener('pointercancel', (e) => soltou(e, true));
  canvasPrincipal.addEventListener('contextmenu', (e) => e.preventDefault());
}
