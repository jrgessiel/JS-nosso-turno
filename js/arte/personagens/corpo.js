/** Corpo, braços, pernas e roupas de cada pessoa. */
import { esfera, pixel, retangulo } from '../../nucleo/desenho.js';
import { PELE, ROUPA } from './paleta.js';

// corpo: tronco y 25..40, pernas 40..55, largura 36 (centro 18)
export function pernas(rp, pele, passo, vestido) {
  const [, , , ca, cs, sap] = rp;
  [
    [12, passo === 1 ? 2 : 0],
    [19, passo === 2 ? 2 : 0],
  ].forEach(([x, sobe], i) => {
    if (vestido) {
      retangulo(x + 1, 46, 3, 9 - sobe, pele[0]);
      retangulo(x + 3, 46, 1, 9 - sobe, pele[1]);
    } else {
      retangulo(x, 39, 5, 16 - sobe, ca);
      retangulo(x + (i ? 3 : 4), 40, i ? 2 : 1, 15 - sobe, cs);
    }
    retangulo(x - (i ? 0 : 1), 53 - sobe, 6, 3, sap);
    retangulo(x - (i ? 0 : 1), 55 - sobe, 6, 1, '#6a5668');
    pixel(x, 53 - sobe, '#ffffff77');
  });
  if (!vestido) {
    retangulo(12, 39, 12, 3, ca);
    retangulo(17, 42, 1, 3, cs);
    retangulo(18, 42, 1, 3, cs);
  }
}

export function braco(x, y, len, rp, pele) {
  const manga = rp[6],
    c = rp[0],
    s = rp[1],
    l = manga === 'longa' ? len - 3 : manga === 'alca' ? 0 : 5;
  retangulo(x, y, 4, len, pele[0]);
  retangulo(x + 3, y, 1, len, pele[1]);
  retangulo(x, y, 4, l, c);
  retangulo(x + 3, y, 1, l, s);
  pixel(x, y, rp[2]);
  retangulo(x, y + len - 1, 4, 1, pele[1]);
}

export function corpo(quem, roupa, pose, o) {
  const pele = PELE[quem],
    rp = ROUPA[quem][roupa],
    [c, s, l] = rp,
    vest =
      (roupa === 'festa' && quem !== 'lucas' && quem !== 'neneco' && quem !== 'assis') ||
      (quem === 'larissa' && (roupa === 'florido' || roupa === 'dourado')) ||
      roupa === 'hospital';
  const largo = quem === 'lucas' || quem === 'neneco' || quem === 'assis',
    x0 = largo ? 10 : 11,
    w = largo ? 16 : 14;
  retangulo(16, 23, 5, 4, pele[1]);
  retangulo(x0 + 1, 25, w - 2, 1, c);
  retangulo(x0, 26, w, largo ? 14 : 13, c);
  retangulo(x0 + w - 3, 27, 3, largo ? 13 : 12, s);
  retangulo(x0, 26, 2, 9, l);
  if (!largo) {
    retangulo(x0, 33, 1, 3, s);
    retangulo(x0 + w - 1, 33, 1, 3, s);
    retangulo(x0 + 1, 39, w - 2, 2, c);
    retangulo(x0 + w - 3, 39, 2, 2, s);
  }
  if (vest) {
    retangulo(10, 39, 16, 3, c);
    retangulo(9, 42, 18, 3, c);
    retangulo(8, 45, 20, 4, c);
    retangulo(8, 49, 20, 1, s);
    retangulo(22, 39, 4, 10, s);
    retangulo(11, 40, 1, 8, l);
  }
  // detalhes por pessoa e roupa
  if (quem === 'lucas') {
    if (roupa === 'casa') {
      retangulo(15, 25, 6, 1, s);
      retangulo(16, 26, 4, 1, s);
      retangulo(14, 33, 3, 1, s);
    }
    if (roupa === 'pijama')
      for (let x = x0 + 2; x < x0 + w; x += 4) retangulo(x, 27, 1, 13, '#b4c4ea');
    if (roupa === 'trabalho') {
      retangulo(x0, 32, w, 2, '#e6f27a');
      retangulo(x0 + 4, 26, 2, 13, '#e6f27a');
      retangulo(x0 + 10, 26, 2, 13, '#e6f27a');
      retangulo(x0, 39, w, 2, '#5a3a22');
      retangulo(x0 + 2, 40, 3, 4, '#8a5a32');
      pixel(17, 39, '#ffd34d');
    }
    if (roupa === 'festa') {
      retangulo(17, 27, 1, 13, '#1d4a40');
      for (let y = 29; y < 39; y += 3) pixel(17, y, '#f4e6c0');
      retangulo(14, 25, 3, 2, l);
      retangulo(19, 25, 3, 2, l);
    }
    if (roupa === 'passeio') {
      retangulo(14, 25, 8, 3, s);
      retangulo(16, 28, 1, 4, '#e8e4ec');
      retangulo(19, 28, 1, 4, '#e8e4ec');
      retangulo(13, 35, 10, 1, s);
    }
  } else if (quem === 'larissa') {
    retangulo(15, 25, 6, 2, pele[0]);
    retangulo(16, 27, 4, 1, pele[0]);
    if (roupa !== 'pijama' && roupa !== 'hospital') {
      for (const [x, y] of [
        [14, 26],
        [15, 27],
        [16, 28],
        [17, 28],
        [18, 28],
        [19, 28],
        [20, 27],
        [21, 26],
      ])
        pixel(x, y, '#f4c24a');
      pixel(17, 29, '#ffe48a');
    }
    if (roupa === 'trabalho') {
      retangulo(14, 27, 2, 8, s);
      retangulo(20, 27, 2, 8, s);
      retangulo(16, 29, 4, 12, '#3fae98');
      retangulo(17, 28, 2, 1, '#3fae98');
      retangulo(21, 32, 4, 3, '#ffffff');
      retangulo(22, 32, 2, 3, '#2e9e5b');
      retangulo(21, 33, 4, 1, '#2e9e5b');
    }
    if (roupa === 'pijama')
      for (const [x, y] of [
        [13, 30],
        [21, 29],
        [18, 34],
        [13, 37],
        [22, 37],
      ]) {
        pixel(x, y, '#f8ecff');
        pixel(x + 1, y, '#f8ecff');
      }
    if (roupa === 'hospital')
      for (let y = 30; y < 46; y += 4)
        for (let x = 12 + (y % 8 ? 2 : 0); x < 25; x += 4) pixel(x, y, '#6a9ac0');
    if (roupa === 'festa') {
      retangulo(x0, 26, 2, 4, pele[0]);
      retangulo(x0 + w - 2, 26, 2, 4, pele[1]);
      retangulo(x0, 38, w, 2, '#f4c24a');
    }
  } else if (quem === 'neneco') {
    retangulo(15, 25, 2, 2, l);
    retangulo(19, 25, 2, 2, l);
    retangulo(17, 26, 2, 4, pele[1]);
    retangulo(x0 + 2, 31, 4, 4, s);
    if (roupa === 'casa') retangulo(x0, 39, w, 2, '#4a3424');
  } else if (quem === 'flavia') {
    retangulo(15, 25, 6, 2, pele[0]);
    pixel(17, 27, '#f4c24a');
    pixel(18, 27, '#f4c24a');
    retangulo(x0 + 1, 34, w - 2, 1, s);
  } else if (quem === 'alessandra') {
    retangulo(15, 25, 6, 2, pele[0]);
    for (const x of [14, 15, 16, 19, 20, 21]) pixel(x, 27, '#f2e6f0');
    retangulo(17, 28, 2, 2, '#f2e6f0');
  } else if (quem === 'assis') {
    retangulo(17, 26, 2, 14, '#e4e8f4');
    retangulo(14, 25, 3, 2, l);
    retangulo(19, 25, 3, 2, l);
    if (roupa === 'casa') retangulo(x0 + 2, 31, 4, 4, s);
  } else if (quem === 'marina') {
    retangulo(15, 26, 6, 14, '#4aa8a0');
    retangulo(14, 25, 2, 10, s);
    retangulo(20, 25, 2, 10, s);
    retangulo(21, 28, 1, 8, '#555a70');
    retangulo(20, 36, 3, 2, '#c0c6d8');
  }
  detalhesDoGuardaRoupa(quem, roupa, x0, w, pele);
  if (o.barriga) {
    const b = o.barriga,
      ry = 3 + b,
      rx = 5 + b;
    esfera(18, 36, rx, ry, [c, s, l]);
    retangulo(15, 36 + ry, 7, 1, s);
  }
  // braços
  const xe = x0 - 3,
    xd = x0 + w - 1,
    by = 27;
  if (pose === 'acima') {
    braco(xe - 1, 13, 15, rp, pele);
    braco(xd + 1, 13, 15, rp, pele);
  } else if (pose === 'colo') {
    braco(xe, by, 9, rp, pele);
    braco(xd, by, 9, rp, pele);
    retangulo(xe + 2, 34, 7, 4, pele[0]);
    retangulo(xd - 5, 34, 7, 4, pele[0]);
    retangulo(xe + 2, 37, 7, 1, pele[1]);
    retangulo(xd - 5, 37, 7, 1, pele[1]);
  } else if (pose === 'acena') {
    braco(xe, by, 14, rp, pele);
    retangulo(xd, by - 1, 4, 5, rp[6] === 'alca' ? pele[0] : c);
    retangulo(xd + 2, by - 7, 4, 9, pele[0]);
    retangulo(xd + 5, by - 7, 1, 9, pele[1]);
    retangulo(xd + 2, by - 10, 4, 4, pele[0]);
  } else if (pose === 'frente') {
    braco(xe, by, 10, rp, pele);
    braco(xd, by, 10, rp, pele);
    retangulo(xe + 1, 36, 6, 3, pele[0]);
    retangulo(xd - 3, 36, 6, 3, pele[0]);
  } else if (pose === 'barriga') {
    braco(xe, by, 10, rp, pele);
    braco(xd, by, 14, rp, pele);
    retangulo(xe + 2, 35, 7, 3, pele[0]);
    retangulo(xe + 2, 37, 7, 1, pele[1]);
  } else {
    braco(xe, by, 14, rp, pele);
    braco(xd, by, 14, rp, pele);
  }
}

/** Estampas das roupas compradas no pós-jogo. */
function detalhesDoGuardaRoupa(quem, roupa, x0, w, pele) {
  if (roupa === 'time') {
    for (let x = x0 + 2; x < x0 + w - 1; x += 4) retangulo(x, 27, 2, 13, '#f4f0fa');
    retangulo(15, 25, 6, 1, '#ffd44a');
  } else if (roupa === 'florida') {
    for (const [x, y] of [
      [12, 28],
      [22, 29],
      [15, 33],
      [20, 36],
      [12, 37],
    ]) {
      retangulo(x, y, 3, 1, '#ffe070');
      retangulo(x + 1, y - 1, 1, 3, '#ffe070');
      pixel(x + 1, y, '#ffffff');
    }
    retangulo(15, 25, 6, 1, pele[0]);
    retangulo(16, 26, 4, 2, pele[0]);
    retangulo(17, 28, 2, 2, pele[1]);
  } else if (roupa === 'chef') {
    retangulo(13, 29, 10, 16, '#f8f4fa');
    retangulo(21, 29, 2, 16, '#d0c8dc');
    retangulo(14, 25, 1, 5, '#f8f4fa');
    retangulo(21, 25, 1, 5, '#f8f4fa');
    retangulo(15, 36, 6, 4, '#d0c8dc');
    retangulo(16, 37, 4, 3, '#f8f4fa');
  } else if (roupa === 'moletom') {
    retangulo(14, 25, 8, 2, '#8f70b6');
    retangulo(16, 27, 1, 4, '#f4f0fa');
    retangulo(19, 27, 1, 4, '#f4f0fa');
    // coraçãozinho combinando
    retangulo(15, 32, 2, 1, '#e2607a');
    retangulo(19, 32, 2, 1, '#e2607a');
    retangulo(15, 33, 6, 1, '#e2607a');
    retangulo(16, 34, 4, 1, '#e2607a');
    retangulo(17, 35, 2, 1, '#e2607a');
  } else if (roupa === 'florido') {
    for (const [x, y] of [
      [13, 29],
      [21, 31],
      [15, 35],
      [11, 43],
      [20, 41],
      [15, 46],
      [24, 46],
    ]) {
      pixel(x, y - 1, '#ffffff');
      pixel(x - 1, y, '#ffffff');
      pixel(x, y, '#ffd44a');
      pixel(x + 1, y, '#ffffff');
      pixel(x, y + 1, '#ffffff');
    }
  } else if (roupa === 'jeans') {
    retangulo(15, 25, 6, 15, '#f4f0fa');
    retangulo(20, 26, 1, 14, '#cbc4d4');
    retangulo(x0 + 2, 31, 2, 3, '#36507a');
    retangulo(x0 + w - 4, 31, 2, 3, '#36507a');
    for (const y of [28, 33, 38]) pixel(14, y, '#f4c24a');
  } else if (roupa === 'listrada') {
    for (let y = 28; y < 40; y += 3) retangulo(x0, y, w, 1, '#3c80b0');
  } else if (roupa === 'dourado') {
    for (const [x, y] of [
      [13, 28],
      [22, 33],
      [15, 37],
      [20, 27],
    ]) {
      pixel(x, y - 1, '#ffffff');
      pixel(x - 1, y, '#ffffff');
      pixel(x, y, '#ffffff');
      pixel(x + 1, y, '#ffffff');
      pixel(x, y + 1, '#ffffff');
    }
    retangulo(x0, 38, w, 2, '#fff4d0');
  }
}
