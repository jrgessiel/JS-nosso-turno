/** Monta sprites a partir de código, aplica o contorno colorido e guarda em cache. */
import { criarCanvas, desenharEm, pixel } from '../nucleo/desenho.js';

export function mapa(rows, pal, x, y) {
  rows.forEach((r, j) => {
    for (let i = 0; i < r.length; i++) {
      const c = pal[r[i]];
      if (c) pixel(x + i, y + j, c);
    }
  });
}

export const escurece = (r, gr, b, f) => [r * f * 0.92, gr * f * 0.78, b * f * 0.98 + (1 - f) * 26];

// contorno seletivo: tom escuro da própria cor vizinha, mais claro no lado da luz
export function contorno(src) {
  const w = src.width + 2,
    h = src.height + 2,
    s = criarCanvas(w, h),
    sc = s.getContext('2d', { willReadFrequently: true });
  sc.drawImage(src, 1, 1);
  const a = sc.getImageData(0, 0, w, h),
    o = sc.createImageData(w, h),
    d = a.data,
    q = o.data;
  q.set(d);
  const op = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 200;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (op(x, y)) continue;
      const v = op(x, y + 1)
        ? [x, y + 1, 0.5]
        : op(x + 1, y)
          ? [x + 1, y, 0.46]
          : op(x - 1, y)
            ? [x - 1, y, 0.34]
            : op(x, y - 1)
              ? [x, y - 1, 0.3]
              : null;
      if (!v) continue;
      const k = (v[1] * w + v[0]) * 4,
        p = (y * w + x) * 4,
        c = escurece(d[k], d[k + 1], d[k + 2], v[2]);
      q[p] = c[0];
      q[p + 1] = c[1];
      q[p + 2] = c[2];
      q[p + 3] = 255;
    }
  sc.putImageData(o, 0, 0);
  return s;
}

export const CACHE = new Map();

export function sprite(chave, w, h, fn) {
  let c = CACHE.get(chave);
  if (!c) {
    c = contorno(desenharEm(criarCanvas(w, h), fn));
    if (CACHE.size > 700) CACHE.clear();
    CACHE.set(chave, c);
  }
  return c;
}
