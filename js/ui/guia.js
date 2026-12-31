/** Mãozinha que ensina o gesto e barra de progresso. */
import { sprite } from '../arte/sprite.js';
import { caixa, desenharImagem, elipse, pixel, retangulo } from '../nucleo/desenho.js';
import { jogo } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { vista } from '../nucleo/tela.js';

export function desenharGuia() {
  if (!jogo.guia || jogo.fala || jogo.menu || jogo.cartao) return;
  const [x0, y0, tipo, x1, y1] = jogo.guia,
    f = (relogio.quadro % 36) / 36;
  let x = x0,
    y = y0;
  if (tipo === 'gira') {
    x = x0 + Math.cos(f * 6.28) * (x1 || 18);
    y = y0 + Math.sin(f * 6.28) * (x1 || 18);
  } else if (tipo === 'arrasta') {
    const k = Math.min(1, f * 1.4);
    x = x0 + (x1 - x0) * k;
    y = y0 + ((y1 ?? y0) - y0) * k;
  } else if (tipo === 'toca') {
    y = y0 + (relogio.quadro % 16 < 8 ? 3 : 0);
    if (relogio.quadro % 16 >= 8) elipse(x0, y0, 6, 4, '#ffffff55');
  } else {
    for (let i = 0; i < f * 24; i++) {
      const a = (i / 24) * 6.28 - 1.57;
      retangulo(x0 + Math.cos(a) * 11, y0 + Math.sin(a) * 11, 2, 2, '#fff');
    }
  }
  desenharImagem(
    sprite('mao', 18, 20, () => {
      retangulo(5, 0, 4, 11, '#ffe0c4');
      retangulo(1, 9, 14, 8, '#ffe0c4');
      retangulo(0, 11, 2, 4, '#ffe0c4');
      for (const i of [9, 12]) retangulo(i, 8, 1, 4, '#d9a68a');
      retangulo(13, 10, 2, 6, '#e8b898');
      retangulo(2, 17, 11, 3, '#8668c0');
      pixel(6, 1, '#fff');
    }),
    x - 8,
    y - 1,
  );
}

export function barra(p, y = vista.alturaCena - 14, cor = '#ff5d7a', marca) {
  caixa(29, y - 1, 122, 11, '#1a1028');
  caixa(30, y, 120, 9, '#4a3a68');
  const w = Math.max(0, Math.min(116, p * 1.16));
  retangulo(32, y + 2, w, 5, cor);
  retangulo(32, y + 2, w, 1, '#ffffff88');
  if (marca) {
    retangulo(32 + marca * 1.16, y - 2, 1, 13, '#ffffff');
  }
}
