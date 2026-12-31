/** Móveis e objetos: sofá, berço, quadros, luminárias. */
import { bebe } from '../arte/personagens/bebe.js';
import { brilho } from './elementos.js';
import { caixa, desenharImagem, elipse, esfera, pixel, retangulo } from '../nucleo/desenho.js';
import { relogio } from '../nucleo/relogio.js';
import { vista } from '../nucleo/tela.js';

export function planta(x, y) {
  retangulo(x - 6, y - 9, 12, 9, '#c8643c');
  retangulo(x + 2, y - 9, 4, 9, '#a44a30');
  retangulo(x - 7, y - 11, 14, 3, '#e07c50');
  const s = Math.round(Math.sin(relogio.quadro / 30 + x));
  for (const [a, b, r] of [
    [-5, -18, 5],
    [4, -20, 6],
    [-1, -26, 5],
    [7, -14, 4],
    [-8, -13, 3],
  ])
    esfera(x + a + (b < -20 ? s : 0), y + b, r, r, ['#56a05c', '#357048', '#8cc870']);
}

export function quadrinho(x, y, w, h, tema) {
  retangulo(x, y, w, h, '#6b4440');
  retangulo(x + 2, y + 2, w - 4, h - 4, '#fdf4e4');
  const cx = x + (w >> 1),
    cy = y + (h >> 1);
  if (tema === 'coracao') coracao(cx, cy - 2, '#e85a78');
  else if (tema === 'familia') {
    elipse(cx - 6, cy - 2, 3, 3, '#a8684a');
    elipse(cx + 6, cy - 2, 3, 3, '#efc2a0');
    elipse(cx + 6, cy - 5, 4, 2, '#2c1c28');
    retangulo(cx - 9, cy + 2, 7, 5, '#f3f0ee');
    retangulo(cx + 3, cy + 2, 7, 5, '#38a893');
    elipse(cx - 2, cy + 3, 2, 2, '#4fb0d8');
    elipse(cx + 2, cy + 3, 2, 2, '#f2806c');
  } else {
    elipse(cx - 4, cy, 3, 3, '#4fb0d8');
    elipse(cx + 4, cy, 3, 3, '#f2806c');
  }
}

export function coracao(x, y, c = '#ff5d7a') {
  retangulo(x - 3, y, 3, 2, c);
  retangulo(x + 1, y, 3, 2, c);
  retangulo(x - 3, y + 2, 7, 2, c);
  retangulo(x - 2, y + 4, 5, 1, c);
  retangulo(x - 1, y + 5, 3, 1, c);
  pixel(x, y + 6, c);
  pixel(x - 2, y + 1, '#ffd0da');
}

export function lampada(x, y) {
  retangulo(x - 1, y, 2, vista.chao - y + 6, '#4a3040');
  retangulo(x - 6, vista.chao + 5, 12, 3, '#4a3040');
  retangulo(x - 7, y - 10, 14, 3, '#ffe6a8');
  retangulo(x - 9, y - 7, 18, 8, '#ffd478');
  retangulo(x - 9, y - 1, 18, 2, '#e8a050');
}

export const COR_SOFA = [
  ['#8e5590', '#6c3c72', '#aa70aa'],
  ['#4a8a86', '#35696c', '#66aaa0'],
  ['#c8784a', '#a05638', '#e09868'],
];

// a frente do assento cobre as pernas de quem está sentado
export function sofaFrente(y, cor = 0) {
  const [a, b, c] = COR_SOFA[cor];
  caixa(30, y + 8, 120, 18, a);
  retangulo(32, y + 8, 116, 3, c);
  retangulo(30, y + 19, 120, 3, b);
  for (const x of [18, 148]) {
    caixa(x, y - 6, 15, 34, a);
    retangulo(x + 2, y - 6, 11, 3, c);
    retangulo(x + 11, y - 3, 4, 31, b);
  }
  retangulo(24, y + 28, 5, 4, '#4a2c28');
  retangulo(151, y + 28, 5, 4, '#4a2c28');
}

export function teto(x) {
  const y = vista.chao - 112;
  if (y < 30) return;
  retangulo(x, 0, 1, y, '#5a4058');
  retangulo(x - 4, y - 2, 9, 4, '#5a4058');
  caixa(x - 11, y + 2, 23, 8, '#f4c24a');
  retangulo(x - 9, y + 2, 19, 2, '#ffe48a');
  retangulo(x - 4, y + 10, 9, 3, '#fff4c0');
  brilho(x, y + 14, 20, '255,220,150', 0.05);
}

export function sofa(y, cor = 0) {
  const [a, b, c] = COR_SOFA[cor];
  caixa(30, y - 30, 120, 36, a);
  retangulo(32, y - 30, 116, 3, c);
  retangulo(90, y - 27, 1, 30, b);
  caixa(30, y + 2, 120, 20, c);
  retangulo(30, y + 10, 120, 12, a);
  retangulo(30, y + 19, 120, 3, b);
  for (const x of [18, 148]) {
    caixa(x, y - 12, 15, 34, a);
    retangulo(x + 2, y - 12, 11, 3, c);
    retangulo(x + 11, y - 9, 4, 31, b);
  }
  retangulo(24, y + 22, 5, 4, '#4a2c28');
  retangulo(151, y + 22, 5, 4, '#4a2c28');
}

export function cercado(x, y) {
  for (let i = 0; i <= 40; i += 8) retangulo(x + i, y - 18, 2, 18, '#e2b070');
  retangulo(x, y - 20, 42, 3, '#f2c688');
  retangulo(x, y - 2, 42, 3, '#c08a54');
}

export function estrela(x, y, c = '#ffd44a') {
  retangulo(x - 1, y - 4, 3, 9, c);
  retangulo(x - 4, y - 1, 9, 3, c);
  retangulo(x - 3, y + 3, 2, 2, c);
  retangulo(x + 2, y + 3, 2, 2, c);
  pixel(x - 1, y - 2, '#fff2b0');
}

export function bercoFundo(cx, y) {
  retangulo(cx - 22, y - 34, 44, 3, '#c98a5a');
  for (let i = -18; i <= 18; i += 9) retangulo(cx + i, y - 32, 2, 24, '#c98a5a');
  retangulo(cx - 21, y - 12, 42, 12, '#f6ecdc');
}

export function bercoFrente(cx, y) {
  for (let i = -18; i <= 18; i += 9) {
    retangulo(cx + i, y - 6, 3, 18, '#e0a870');
    retangulo(cx + i + 2, y - 6, 1, 18, '#b87c50');
  }
  retangulo(cx - 23, y - 10, 46, 4, '#f0bc84');
  retangulo(cx - 23, y + 11, 46, 4, '#c98a5a');
  for (const x of [-24, 21]) {
    retangulo(cx + x, y - 38, 4, 58, '#c98a5a');
    retangulo(cx + x, y - 38, 1, 58, '#f0bc84');
    esfera(cx + x + 2, y - 39, 3, 3, ['#e0a870', '#b87c50', '#f8d0a0']);
  }
}

// berço com bebê dentro
export function berco(cx, y, quem, ex) {
  bercoFundo(cx, y);
  if (quem) {
    vista.ctx.save();
    vista.ctx.beginPath();
    vista.ctx.rect(cx - 22, y - 50, 44, 58);
    vista.ctx.clip();
    desenharImagem(
      bebe(quem, 'manta', ex),
      cx - 12,
      y - 31 + ((((relogio.quadro / 18) | 0) + (quem === 'joel' ? 1 : 0)) % 2),
    );
    vista.ctx.restore();
  }
  retangulo(cx - 21, y - 1, 42, 6, '#ffffff');
  retangulo(cx - 21, y + 4, 42, 6, '#dcd4ea');
  bercoFrente(cx, y);
}
