/** Penteados: cachos, liso curto e as camadas de trás e da frente. */
import { pixel, retangulo, ruido } from '../../nucleo/desenho.js';
import { CABELO } from './paleta.js';

// cachos: preenche a máscara com textura de mola
export function cachos(circulos, [base, meio, luz], ox, oy, semente = 1, prata) {
  const dentro = (x, y) =>
    circulos.some(([cx, cy, r]) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r + r * 0.6);
  for (let y = -2; y < 52; y++)
    for (let x = -2; x < 36; x++) if (dentro(x, y)) pixel(ox + x, oy + y, base);
  for (let j = 0; j < 16; j++)
    for (let i = 0; i < 9; i++) {
      const s = semente + j * 13 + i * 7,
        x = Math.round(i * 4 + (j % 2) * 2 + ruido(s) * 1.6 - 2),
        y = Math.round(j * 3 + ruido(s + 0.5) * 1.4 - 1);
      if (!dentro(x, y) || !dentro(x + 2, y + 1)) continue;
      const alto = x + y < 30,
        c = alto ? luz : meio;
      pixel(ox + x, oy + y + 1, meio);
      pixel(ox + x + 1, oy + y, c);
      if (ruido(s + 2) > 0.35) pixel(ox + x + 2, oy + y + 1, meio);
      if (prata && ruido(s + 9) > 0.82) pixel(ox + x + 1, oy + y, '#b9aebc');
    }
}

/** Corte reto, com franja de lado e sem mechas soltas. */
export function cabeloLisoCurto(hx, hy, [base, sombra, luz]) {
  // topo
  retangulo(hx + 5, hy - 2, 12, 1, base);
  retangulo(hx + 3, hy - 1, 16, 1, base);
  retangulo(hx + 1, hy, 20, 1, base);
  retangulo(hx, hy + 1, 22, 2, base);
  // franja repartida de lado
  retangulo(hx, hy + 3, 7, 1, base);
  retangulo(hx + 8, hy + 3, 14, 1, base);
  retangulo(hx, hy + 4, 5, 1, base);
  retangulo(hx + 12, hy + 4, 10, 1, base);
  retangulo(hx + 17, hy + 5, 5, 1, base);
  // laterais até o ombro
  for (const x of [hx - 1, hx + 19]) {
    retangulo(x, hy + 4, 4, 16, base);
    retangulo(x + 1, hy + 20, 2, 1, base);
  }
  retangulo(hx + 2, hy + 5, 1, 4, base);
  retangulo(hx + 19, hy + 6, 1, 4, base);
  // brilho e volume
  retangulo(hx + 5, hy, 7, 1, luz);
  retangulo(hx + 3, hy + 1, 3, 1, luz);
  retangulo(hx, hy + 6, 1, 7, luz);
  retangulo(hx + 21, hy + 6, 1, 13, sombra);
  retangulo(hx + 7, hy, 1, 4, sombra);
}

export function cabeloAtras(quem) {
  const h = CABELO[quem];
  if (quem === 'larissa') {
    cachos(
      [
        [18, 13, 11],
        [9, 15, 6],
        [27, 15, 6],
        [8, 22, 6],
        [28, 22, 6],
        [9, 28, 5.5],
        [27, 28, 5.5],
        [11, 33, 3],
        [25, 33, 3],
      ],
      [h[0], h[1], h[2]],
      0,
      0,
      3,
    );
  }
  if (quem === 'alessandra') {
    cachos(
      [
        [18, 13, 11],
        [9, 16, 5.5],
        [27, 16, 5.5],
        [8, 23, 5],
        [28, 23, 5],
      ],
      h,
      0,
      0,
      7,
      true,
    );
  }
  if (quem === 'flavia') {
    // Parte de trás: um bloco liso que termina no ombro, com as pontas arredondadas.
    const [b, s] = h;
    retangulo(8, 8, 20, 18, b);
    retangulo(7, 10, 22, 15, b);
    retangulo(8, 24, 20, 1, s);
  }
}

export function cabeloFrente(quem) {
  const h = CABELO[quem];
  if (quem === 'larissa') {
    cachos(
      [
        [7, 19, 2.2],
        [6, 24, 2.6],
        [8, 29, 2.4],
        [29, 19, 2.2],
        [30, 24, 2.6],
        [28, 29, 2.4],
      ],
      h,
      0,
      0,
      41,
    );
  }
}
