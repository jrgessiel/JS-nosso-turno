/** Joel e Ellie: poses, humores, fantasias e a versão grande das cenas de perto. */
import { PELE } from './paleta.js';
import { mapa, sprite } from '../sprite.js';
import { elipse, esfera, pixel, retangulo } from '../../nucleo/desenho.js';
import { relogio } from '../../nucleo/relogio.js';

export const CAB_BEBE = [
  '...SSSSSS...',
  '.SSttSSSSSS.',
  '.StSSSSSSSs.',
  'SSSSSSSSSSss',
  'SSSSSSSSSSss',
  'SSSSSSSSSSss',
  'SSSSSSSSSSss',
  '.SSSSSSSSss.',
  '..SSSSSSss..',
];

/** Fita do laço: base, sombra, luz. */
const LACO = ['#ff4f87', '#c92c66', '#ffc1d8'];

export const PANO = {
  joel: ['#4fb0d8', '#3584b4', '#86d4ee'],
  ellie: ['#ee6f9f', '#bd4c7e', '#ffa3c4'],
};

export function cabecaBebe(q, x, y, ex, maior) {
  const p = PELE[q],
    cab = '#38242a';
  mapa(CAB_BEBE, { S: p[0], s: p[1], t: p[2] }, x, y);
  if (ex === 'dorme' || ex === 'pisca') {
    retangulo(x + 2, y + 5, 2, 1, '#3a1e2c');
    retangulo(x + 8, y + 5, 2, 1, '#3a1e2c');
  } else if (ex === 'riso') {
    for (const d of [3, 8]) {
      pixel(x + d - 1, y + 5, '#3a1e2c');
      pixel(x + d, y + 4, '#3a1e2c');
      pixel(x + d + 1, y + 5, '#3a1e2c');
    }
  } else if (ex === 'chora') {
    retangulo(x + 2, y + 4, 2, 1, '#3a1e2c');
    retangulo(x + 8, y + 4, 2, 1, '#3a1e2c');
    pixel(x + 4, y + 3, '#3a1e2c');
    pixel(x + 7, y + 3, '#3a1e2c');
  } else {
    for (const d of [3, 8]) {
      retangulo(x + d, y + 4, 1, 2, '#2b1522');
      pixel(x + d, y + 4, '#fff');
    }
    pixel(x + d0(ex), y + 4, '#2b1522');
  }
  pixel(x + 1, y + 6, '#ea8478');
  pixel(x + 10, y + 6, '#ea8478');
  if (ex === 'chora') {
    retangulo(x + 4, y + 6, 4, 3, '#5a1a2a');
    retangulo(x + 5, y + 8, 2, 1, '#d8686c');
    retangulo(x + 1, y + 6 + (((relogio.quadro / 4) | 0) % 3), 1, 2, '#9fe0ff');
    retangulo(x + 10, y + 6 + (((relogio.quadro / 4 + 1) | 0) % 3), 1, 2, '#9fe0ff');
  } else if (ex === 'riso') {
    retangulo(x + 4, y + 6, 4, 2, '#5a1a2a');
    retangulo(x + 5, y + 7, 2, 1, '#e87a80');
  } else if (ex === 'o') retangulo(x + 5, y + 6, 2, 2, '#7a2838');
  else retangulo(x + 5, y + 7, 2, 1, '#9a4048');
  if (q === 'joel') {
    retangulo(x + 3, y - 1, 6, 2, cab);
    retangulo(x + 5, y - 2, 4, 1, cab);
    pixel(x + 9, y - 1, cab);
    pixel(x + 6, y - 1, '#6a4648');
    if (maior) {
      retangulo(x + 1, y, 10, 2, cab);
      retangulo(x, y + 1, 1, 3, cab);
      retangulo(x + 11, y + 1, 1, 3, cab);
      retangulo(x + 2, y + 2, 3, 1, cab);
    }
  } else {
    retangulo(x + 2, y - 1, 8, 2, cab);
    retangulo(x + 1, y, 3, 2, cab);
    retangulo(x + 8, y, 3, 2, cab);
    pixel(x + 4, y - 1, '#6a4648');
    pixel(x + 6, y - 2, cab);
    if (maior) {
      elipse(x, y + 3, 2, 3, cab);
      elipse(x + 11, y + 3, 2, 3, cab);
      retangulo(x + 1, y, 10, 2, cab);
    }
    enfeitesDaEllie(x, y, ex);
  }
}

/** Tiara com laço, cílios e brinquinhos: a Ellie se reconhece em qualquer pose. */
function enfeitesDaEllie(x, y, ex) {
  const [fita, escura, clara] = LACO;
  retangulo(x + 1, y + 1, 10, 1, fita);
  retangulo(x + 6, y - 3, 2, 3, fita);
  retangulo(x + 11, y - 3, 2, 3, fita);
  retangulo(x + 8, y - 2, 3, 2, escura);
  pixel(x + 7, y - 2, clara);
  pixel(x + 11, y - 2, clara);
  pixel(x + 8, y - 1, fita);
  if (ex !== 'dorme' && ex !== 'pisca' && ex !== 'riso' && ex !== 'chora') {
    pixel(x + 2, y + 4, '#2b1522');
    pixel(x + 9, y + 4, '#2b1522');
  } else {
    pixel(x + 1, y + 4, '#3a1e2c');
    pixel(x + 10, y + 4, '#3a1e2c');
  }
  pixel(x, y + 7, '#ffd34d');
  pixel(x + 11, y + 7, '#ffd34d');
}

export const d0 = () => -99;

/** Fantasias compradas no pós-jogo: trocam o pano e ganham um acessório. */
export const FANTASIAS = {
  abelha: ['#ffcf3a', '#d89a22', '#ffe680'],
  dino: ['#6cc070', '#448c50', '#9ce09a'],
  marinheiro: ['#f4f0fa', '#cbc4d4', '#ffffff'],
  dourado: ['#ffc83c', '#c88a20', '#fff0a0'],
};

/** Onde ficam cabeça e tronco em cada pose. */
const MEDIDAS = {
  manta: { cabeca: [5, 6], tronco: [6, 16, 11, 9] },
  deitado: { cabeca: [5, 4], tronco: [6, 13, 10, 8] },
  sentado: { cabeca: [5, 6], tronco: [7, 15, 8, 7] },
  engatinha: { cabeca: [2, 9], tronco: [10, 17, 8, 6] },
  pe: { cabeca: [5, 4], tronco: [7, 13, 8, 8] },
};

function acessorios(fantasia, pose) {
  const {
    cabeca: [hx, hy],
    tronco: [x, y, w, h],
  } = MEDIDAS[pose] ?? MEDIDAS.pe;
  if (fantasia === 'abelha') {
    for (let k = 1; k < h; k += 3) retangulo(x, y + k, w, 1, '#3a2a30');
    for (const d of [1, 5]) {
      retangulo(hx + d, hy - 4, 1, 3, '#3a2a30');
      retangulo(hx + d - 1, hy - 5, 2, 2, '#ffcf3a');
    }
    elipse(x - 3, y + 1, 2, 3, '#dff4ff');
  } else if (fantasia === 'dino') {
    for (const d of [1, 4, 7]) {
      retangulo(hx + d, hy - 3, 2, 2, '#448c50');
      pixel(hx + d, hy - 4, '#9ce09a');
    }
    retangulo(x + 2, y + 2, w - 5, h - 3, '#ffe8a0');
  } else if (fantasia === 'marinheiro') {
    retangulo(hx + 1, hy - 3, 7, 3, '#ffffff');
    retangulo(hx + 1, hy - 1, 7, 1, '#3c80b0');
    retangulo(x, y, w, 2, '#3c80b0');
    retangulo(x + Math.floor(w / 2) - 1, y + 2, 2, 3, '#e2457a');
  } else if (fantasia === 'dourado') {
    pixel(x + 2, y + 3, '#ffffff');
    pixel(x + w - 3, y + 5, '#ffffff');
    retangulo(hx + 2, hy - 3, 5, 2, '#ffd44a');
    for (const d of [2, 4, 6]) pixel(hx + d, hy - 4, '#fff0a0');
  }
}

/** Saia rodada do vestido, com babado claro. */
function saia(x, y, largura, base, sombra, luz) {
  retangulo(x + 1, y, largura - 2, 1, base);
  retangulo(x, y + 1, largura, 3, base);
  retangulo(x + largura - 3, y + 1, 3, 3, sombra);
  for (let i = 0; i < largura; i += 2) pixel(x + i, y + 3, luz);
}

// poses: manta, deitado, sentado, pe, anda1, anda2, engatinha
export function bebe(q, pose = 'manta', ex = '', fantasia = '') {
  const chora = ex === 'chora' ? ((relogio.quadro / 4) | 0) % 3 : 0;
  return sprite(['b', q, pose, ex, chora, fantasia].join(), 22, 28, () => {
    const [c, s, l] = FANTASIAS[fantasia] ?? PANO[q],
      p = PELE[q];
    if (pose === 'manta') {
      esfera(11, 19, 7, 8, [c, s, l]);
      retangulo(5, 15, 12, 1, l);
      for (let i = 0; i < 7; i++) {
        pixel(6 + i, 16 + i, s);
        pixel(5 + i, 16 + i, l);
      }
      cabecaBebe(q, 5, 6, ex);
    } else if (pose === 'deitado') {
      cabecaBebe(q, 5, 4, ex);
      retangulo(6, 13, 10, 8, c);
      retangulo(13, 13, 3, 8, s);
      retangulo(7, 13, 2, 4, l);
      if (q === 'ellie') saia(4, 19, 14, c, s, l);
      retangulo(2, 14, 4, 3, c);
      retangulo(16, 14, 4, 3, c);
      retangulo(1, 14, 2, 3, p[0]);
      retangulo(19, 14, 2, 3, p[0]);
      retangulo(6, 21, 4, 4, c);
      retangulo(12, 21, 4, 4, s);
      retangulo(6, 25, 4, 2, p[0]);
      retangulo(12, 25, 4, 2, p[1]);
    } else if (pose === 'sentado') {
      cabecaBebe(q, 5, 6, ex, true);
      retangulo(7, 15, 8, 7, c);
      retangulo(12, 15, 3, 7, s);
      retangulo(8, 15, 2, 3, l);
      retangulo(4, 16, 3, 5, c);
      retangulo(15, 16, 3, 5, s);
      retangulo(4, 21, 3, 2, p[0]);
      retangulo(15, 21, 3, 2, p[0]);
      retangulo(4, 22, 6, 4, c);
      retangulo(12, 22, 6, 4, s);
      if (q === 'ellie') saia(5, 20, 12, c, s, l);
      retangulo(2, 23, 3, 3, p[0]);
      retangulo(17, 23, 3, 3, p[1]);
    } else if (pose === 'engatinha') {
      retangulo(7, 17, 11, 6, c);
      retangulo(14, 17, 4, 6, s);
      retangulo(16, 23, 3, 3, c);
      retangulo(19, 24, 2, 2, p[0]);
      retangulo(7, 23, 3, 4, s);
      retangulo(6, 26, 4, 2, p[1]);
      cabecaBebe(q, 2, 9, ex, true);
    } else {
      const a = pose === 'anda1',
        b = pose === 'anda2';
      cabecaBebe(q, 5, 4, ex, true);
      retangulo(7, 13, 8, 8, c);
      if (q === 'ellie') saia(5, 19, 12, c, s, l);
      retangulo(12, 13, 3, 8, s);
      retangulo(8, 13, 2, 4, l);
      retangulo(3, a ? 12 : 14, 4, 3, c);
      retangulo(15, b ? 12 : 14, 4, 3, s);
      retangulo(2, a ? 11 : 14, 2, 3, p[0]);
      retangulo(18, b ? 11 : 14, 2, 3, p[1]);
      const [perna, pernaSombra] = q === 'ellie' ? [p[0], p[1]] : [c, s];
      retangulo(7, q === 'ellie' ? 23 : 21, 3, (q === 'ellie' ? 3 : 5) - (a ? 1 : 0), perna);
      retangulo(12, q === 'ellie' ? 23 : 21, 3, (q === 'ellie' ? 3 : 5) - (b ? 1 : 0), pernaSombra);
      retangulo(6, 26 - (a ? 1 : 0), 4, 2, '#f4eef4');
      retangulo(12, 26 - (b ? 1 : 0), 4, 2, '#d8d0e0');
    }
    if (fantasia) acessorios(fantasia, pose);
  });
}

// bebê grande, para as cenas de perto
export function bebeGrande(q, cx, cy, ex, fralda) {
  const p = PELE[q],
    pano = PANO[q],
    pele = [p[0], p[1], p[2]],
    cab = '#38242a';
  // braços e pernas (vestidos com a roupa de cada um)
  const membro = fralda ? pele : pano,
    bate = (k) => (ex === 'chora' ? ((((relogio.quadro / 5) | 0) + k) % 2) * 3 : 0);
  esfera(cx - 23, cy + 8 + bate(0), 9, 6, membro);
  esfera(cx + 23, cy + 8 + bate(1), 9, 6, membro);
  if (!fralda) {
    esfera(cx - 30, cy + 9 + bate(0), 4, 4, pele);
    esfera(cx + 30, cy + 9 + bate(1), 4, 4, pele);
  }
  esfera(cx - 14, cy + 40, 8, 11, q === 'ellie' ? pele : membro);
  esfera(cx + 14, cy + 40, 8, 11, q === 'ellie' ? pele : membro);
  esfera(cx - 16, cy + 52, 6, 4, fralda ? pele : ['#f8f4fa', '#d0c8dc', '#ffffff']);
  esfera(cx + 16, cy + 52, 6, 4, fralda ? pele : ['#f8f4fa', '#d0c8dc', '#ffffff']);
  esfera(cx, cy + 18, 18, 22, fralda ? pele : pano);
  if (fralda) {
    pixel(cx, cy + 28, p[1]);
    pixel(cx + 1, cy + 28, p[1]);
  } else if (q === 'ellie') {
    vestidoGrande(cx, cy, pano);
  } else {
    retangulo(cx - 9, cy - 2, 18, 2, pano[2]);
    for (let y = cy + 6; y < cy + 30; y += 7) elipse(cx, y, 1, 1, '#ffffff');
  }
  // cabeça
  esfera(cx - 20, cy - 20, 4, 5, pele);
  esfera(cx + 20, cy - 20, 4, 5, pele);
  esfera(cx, cy - 22, 21, 19, pele);
  elipse(cx, cy - 39, q === 'joel' ? 10 : 14, 4, cab);
  elipse(cx + 3, cy - 42, 5, 2, cab);
  if (q === 'ellie') tiaraGrande(cx, cy, cab);
  for (const s of [-1, 1]) {
    const x = cx + s * 9,
      y = cy - 22;
    if (ex === 'dorme' || ex === 'pisca') {
      retangulo(x - 3, y + 1, 7, 1, '#3a1e2c');
      pixel(x - 4, y, '#3a1e2c');
      pixel(x + 4, y, '#3a1e2c');
    } else if (ex === 'riso') {
      retangulo(x - 2, y - 1, 5, 1, '#3a1e2c');
      pixel(x - 3, y, '#3a1e2c');
      pixel(x + 3, y, '#3a1e2c');
    } else if (ex === 'chora') {
      retangulo(x - 3, y, 7, 1, '#3a1e2c');
      pixel(x - 3 * s, y - 1, '#3a1e2c');
      retangulo(x - 2 * s - 1, y - 2, 2, 1, '#3a1e2c');
    } else {
      elipse(x, y, 3, 4, '#2b1522');
      retangulo(x - 2, y - 2, 2, 2, '#fff');
      pixel(x + 1, y + 2, '#fff');
    }
    elipse(cx + s * 14, cy - 15, 3, 1, '#ee9080');
  }
  retangulo(cx - 1, cy - 17, 3, 1, p[1]);
  if (ex === 'chora') {
    elipse(cx, cy - 9, 5, 5, '#5a1a2a');
    elipse(cx, cy - 7, 3, 2, '#e07078');
    for (const s of [-1, 1])
      for (let k = 0; k < 2; k++)
        esfera(
          cx + s * (13 + k * 2),
          cy - 17 + ((relogio.quadro + k * 9 + (s > 0 ? 4 : 0)) % 18),
          1,
          2,
          ['#9fe0ff', '#6ab4e8', '#fff'],
        );
  } else if (ex === 'riso') {
    elipse(cx, cy - 10, 5, 3, '#5a1a2a');
    retangulo(cx - 4, cy - 13, 9, 2, p[0]);
    retangulo(cx - 2, cy - 8, 5, 1, '#e87a80');
  } else {
    retangulo(cx - 3, cy - 10, 7, 1, '#9a4048');
    pixel(cx - 4, cy - 11, '#9a4048');
    pixel(cx + 4, cy - 11, '#9a4048');
  }
}

function vestidoGrande(cx, cy, [base, sombra, luz]) {
  for (let i = 0; i < 20; i++) {
    const meia = 17 + i * 0.6;
    retangulo(cx - meia, cy + 20 + i, meia * 2, 1, base);
    retangulo(cx + meia - 6, cy + 20 + i, 6, 1, sombra);
  }
  for (let x = -27; x <= 24; x += 6) elipse(cx + x + 2, cy + 40, 3, 2, luz);
  retangulo(cx - 17, cy + 19, 34, 2, LACO[0]);
  elipse(cx - 7, cy - 1, 6, 3, '#fff4f8');
  elipse(cx + 7, cy - 1, 6, 3, '#fff4f8');
  // coraçãozinho no peito
  retangulo(cx - 4, cy + 7, 3, 2, '#fff4f8');
  retangulo(cx + 1, cy + 7, 3, 2, '#fff4f8');
  retangulo(cx - 4, cy + 9, 8, 2, '#fff4f8');
  retangulo(cx - 2, cy + 11, 4, 1, '#fff4f8');
}

function tiaraGrande(cx, cy, cabelo) {
  const [fita, escura, clara] = LACO;
  elipse(cx - 14, cy - 34, 6, 6, cabelo);
  elipse(cx + 14, cy - 34, 6, 6, cabelo);
  for (let x = -19; x <= 19; x++) {
    const y = cy - 36 + Math.round((x * x) / 60);
    retangulo(cx + x, y, 1, 3, fita);
    pixel(cx + x, y, clara);
  }
  esfera(cx + 6, cy - 42, 6, 5, [fita, escura, clara]);
  esfera(cx + 19, cy - 39, 6, 5, [fita, escura, clara]);
  esfera(cx + 12, cy - 40, 3, 3, [escura, escura, fita]);
  for (const s of [-1, 1]) {
    // brinquinhos e cílios
    esfera(cx + s * 21, cy - 14, 1, 1, ['#ffd34d', '#d8922a', '#fff0a0']);
    pixel(cx + s * 13, cy - 26, '#2b1522');
    pixel(cx + s * 14, cy - 27, '#2b1522');
    pixel(cx + s * 11, cy - 27, '#2b1522');
  }
}
