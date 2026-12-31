/** Peças reutilizadas pelos cenários: céu, janela, pisos, paredes e luz. */
import { elipse, pixel, retangulo, ruido } from '../nucleo/desenho.js';
import { relogio } from '../nucleo/relogio.js';
import { LARGURA, vista } from '../nucleo/tela.js';

export const CEU = {
  madrugada: ['#141a3d', '#1f2a5c', '#2e3a70'],
  manha: ['#8fb8e8', '#f5c4a0', '#ffe0b0'],
  dia: ['#5aa8e8', '#8fd0f4', '#c4ecfa'],
  tarde: ['#6a5aa8', '#e8806a', '#ffc078'],
  noite: ['#161b40', '#27306a', '#45428a'],
};

export const escuro = (h) => h === 'noite' || h === 'madrugada';

export function ceu(x, y, w, h, hora) {
  const [a, b, c] = CEU[hora],
    h3 = Math.ceil(h / 3);
  retangulo(x, y, w, h3, a);
  retangulo(x, y + h3, w, h3, b);
  retangulo(x, y + 2 * h3, w, h - 2 * h3, c);
  for (let i = 0; i < w; i += 2) {
    pixel(x + i, y + h3 - 1, b);
    pixel(x + i + 1, y + h3, a);
    pixel(x + i, y + 2 * h3 - 1, c);
    pixel(x + i + 1, y + 2 * h3, b);
  }
  if (escuro(hora)) {
    for (let i = 0; i < (w * h) / 90; i++)
      if (((relogio.quadro / 8 + i * 7) | 0) % 11)
        pixel(x + ruido(i) * w, y + ruido(i + 9) * h * 0.7, '#fff8d8');
    const mx = x + w - 9,
      my = y + 8;
    elipse(mx, my, 4, 4, '#fff0b8');
    elipse(mx + 2, my - 2, 3, 3, a);
  } else {
    const mx = x + w - 10,
      my = y + (hora === 'dia' ? 8 : h - 12);
    elipse(mx, my, 5, 5, '#ffe678');
    elipse(mx - 1, my - 1, 3, 3, '#fff6b0');
    for (let k = 0; k < 2; k++) {
      const n = ((relogio.quadro / 12 + k * 37) % (w + 20)) - 16 + x,
        ny = y + 5 + k * 11;
      vista.ctx.save();
      vista.ctx.beginPath();
      vista.ctx.rect(x, y, w, h);
      vista.ctx.clip();
      retangulo(n, ny + 2, 14, 3, '#ffffff');
      retangulo(n + 3, ny, 7, 2, '#ffffff');
      retangulo(n + 2, ny + 5, 11, 1, '#dceaf6');
      vista.ctx.restore();
    }
  }
}

export function janela(x, y, w, h, hora, cortina) {
  retangulo(x - 3, y - 3, w + 6, h + 6, '#6b4440');
  retangulo(x - 2, y - 2, w + 4, h + 4, '#f6ead8');
  ceu(x, y, w, h, hora);
  elipse(x + 10, y + h + 1, 12, 7, '#4e8a5c');
  elipse(x + w - 8, y + h + 2, 10, 6, '#3f7450');
  vista.ctx.save();
  vista.ctx.beginPath();
  vista.ctx.rect(x, y, w, h);
  vista.ctx.clip();
  vista.ctx.restore();
  retangulo(x + (w >> 1) - 1, y, 2, h, '#f6ead8');
  retangulo(x, y + (h >> 1), w, 1, '#f6ead8');
  retangulo(x - 5, y + h + 3, w + 10, 3, '#e2cdb4');
  if (cortina) {
    const s = Math.round(Math.sin(relogio.quadro / 22));
    for (const [cx, d] of [
      [x - 8, 1],
      [x + w - 1, -1],
    ]) {
      retangulo(cx, y - 5, 9, h + 12, cortina[0]);
      retangulo(cx + 2, y - 5, 2, h + 12 + s, cortina[1]);
      retangulo(cx + 6, y - 5, 1, h + 12, cortina[2]);
      retangulo(cx + (d > 0 ? 0 : 2), y + h * 0.6, 7, 2, '#f4c24a');
    }
    retangulo(x - 10, y - 7, w + 20, 2, '#6b4440');
  }
}

export function papel(y0, y1, base, det, tipo = 0) {
  retangulo(0, y0, LARGURA, y1 - y0, base);
  for (let y = y1 - 18, l = 0; y > y0 - 6; y -= 14, l++)
    for (let x = (l % 2) * 9 + 3; x < LARGURA; x += 18) {
      if (tipo === 0) {
        pixel(x, y, det);
        pixel(x - 1, y + 1, det);
        pixel(x + 1, y + 1, det);
        pixel(x, y + 2, det);
      } else retangulo(x, y, 2, 2, det);
    }
}

export function assoalho(y, a = '#b07a52', b = '#8f5c3e', c = '#c28c60') {
  retangulo(0, y, LARGURA, vista.altura - y, a);
  let l = y,
    n = 0;
  for (let alt = 6; l < vista.altura; l += alt, alt++, n++) {
    retangulo(0, l, LARGURA, 1, b);
    retangulo(0, l + 1, LARGURA, 1, c);
    for (let x = (n * 47) % 60; x < LARGURA; x += 60) retangulo(x, l, 1, alt, b);
  }
  retangulo(0, y - 4, LARGURA, 4, '#f3e6d4');
  retangulo(0, y - 1, LARGURA, 1, '#c9b49c');
}

export function ladrilho(y0, y1, a, b, t = 14) {
  retangulo(0, y0, LARGURA, y1 - y0, a);
  for (let y = y1; y > y0; y -= t) retangulo(0, y, LARGURA, 1, b);
  for (let x = t / 2; x < LARGURA; x += t) retangulo(x, y0, 1, y1 - y0, b);
}

export function xadrez(y, a, b) {
  retangulo(0, y, LARGURA, vista.altura - y, a);
  let l = y;
  for (let j = 0, alt = 7; l < vista.altura; j++, l += alt, alt += 2) {
    const lw = 14 + j * 3;
    for (let i = 0; i < LARGURA / lw + 2; i++)
      if ((i + j) % 2) retangulo(i * lw - ((j * 7) % lw), l, lw, alt, b);
  }
  retangulo(0, y - 3, LARGURA, 3, '#8a86a0');
}

export const sombraChao = (x, y, rx) => elipse(x, y, rx, 3, 'rgba(30,10,40,.26)');

export function brilho(x, y, r, cor = '255,190,100', f = 0.09) {
  vista.ctx.save();
  vista.ctx.globalCompositeOperation = 'lighter';
  for (let i = r; i > 4; i -= Math.max(4, r / 5))
    elipse(x, y, i, Math.round(i * 0.85), `rgba(${cor},${f})`);
  vista.ctx.restore();
}

export function penumbra(c = '#8f86c8') {
  vista.ctx.save();
  vista.ctx.globalCompositeOperation = 'multiply';
  retangulo(0, 0, LARGURA, vista.altura, c);
  vista.ctx.restore();
}

export function poeira(x, y, w, h) {
  for (let i = 0; i < 10; i++)
    pixel(
      x + ((ruido(i) * w + relogio.quadro / (9 + (i % 4))) % w),
      y + ((ruido(i + 5) * h + Math.sin(relogio.quadro / 40 + i) * 5 + h) % h),
      'rgba(255,240,200,.55)',
    );
}
