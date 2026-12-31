/** Primitivas de desenho em pixel usadas por todo o jogo. */
import { vista } from './tela.js';

export const retangulo = (x, y, w, h, c) => {
  vista.ctx.fillStyle = c;
  vista.ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
};

export const pixel = (x, y, c) => retangulo(x, y, 1, 1, c);

export const elipse = (cx, cy, rx, ry, c) => {
  cx = Math.round(cx);
  cy = Math.round(cy);
  vista.ctx.fillStyle = c;
  for (let j = -ry; j <= ry; j++) {
    const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (j * j) / (ry + 0.5) ** 2)));
    vista.ctx.fillRect(cx - w, cy + j, w * 2 + 1, 1);
  }
};

// volume com luz vinda de cima à esquerda (sem "travesseiro")
export const esfera = (cx, cy, rx, ry, [base, sombra, luz]) => {
  elipse(cx, cy, rx, ry, sombra);
  elipse(cx - 1, cy - 1, rx - 1, ry - 1, base);
  elipse(
    cx - Math.round(rx * 0.35),
    cy - Math.round(ry * 0.45),
    Math.max(1, Math.round(rx * 0.3)),
    Math.max(0, Math.round(ry * 0.18)),
    luz,
  );
};

// caixa com cantos chanfrados de 1px
export const caixa = (x, y, w, h, c) => {
  retangulo(x + 1, y, w - 2, h, c);
  retangulo(x, y + 1, w, h - 2, c);
};

export const criarCanvas = (w, h) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};

export function desenharEm(canvas, fn) {
  const antes = vista.ctx;
  vista.ctx = canvas.getContext('2d');
  vista.ctx.imageSmoothingEnabled = false;
  fn();
  vista.ctx = antes;
  return canvas;
}

export const desenharImagem = (c, x, y, esc = 1, vira) => {
  x = Math.round(x);
  y = Math.round(y);
  if (vira) {
    vista.ctx.save();
    vista.ctx.translate(x + c.width * esc, y);
    vista.ctx.scale(-esc, esc);
    vista.ctx.drawImage(c, 0, 0);
    vista.ctx.restore();
  } else vista.ctx.drawImage(c, x, y, c.width * esc, c.height * esc);
};

export const ruido = (n) => {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return v - Math.floor(v);
};
