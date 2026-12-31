/** Monta um adulto completo (cabelo, corpo e rosto) e guarda o resultado em cache. */
import { CABELO, GENTE, PELE, ROUPA } from './paleta.js';
import { mapa, sprite } from '../sprite.js';
import { BARBA, BONE, CABECA, CAPACETE, rosto } from './rosto.js';
import { elipse, pixel, retangulo, ruido } from '../../nucleo/desenho.js';
import { cabeloAtras, cabeloFrente, cabeloLisoCurto, cachos } from './cabelo.js';
import { vista } from '../../nucleo/tela.js';
import { corpo, pernas } from './corpo.js';

export function cabecaDe(quem, ex, o) {
  const pele = PELE[quem],
    pal = { S: pele[0], s: pele[1], t: pele[2] },
    hx = 7,
    hy = 5,
    h = CABELO[quem];
  mapa(CABECA, pal, hx, hy);
  if (quem === 'lucas') {
    mapa(BARBA, { B: '#33211f', b: '#6a4233' }, hx, hy);
  }
  if (quem === 'neneco') {
    for (let i = 0; i < 16; i++) {
      pixel(hx + 3 + Math.floor(ruido(i) * 16), hy + 16 + Math.floor(ruido(i + 40) * 3), '#d9c8c8');
    }
  }
  rosto(hx, hy, ex, pele, GENTE[quem]);
  if (quem === 'lucas') {
    retangulo(hx + 8, hy + 14, 6, 1, '#4a2d27');
    if (o.chapeu === 'bone')
      mapa(
        BONE,
        { C: '#efe6cf', c: '#cbbd9e', w: '#fffaea', g: '#c9962c', G: '#ffdd6a', k: '#b4a384' },
        hx - 1,
        hy - 3,
      );
    else if (o.chapeu === 'capacete')
      mapa(CAPACETE, { Y: '#ffcb3c', y: '#d8922a', w: '#ffe98c', k: '#8a5c2a' }, hx - 1, hy - 3);
    else {
      retangulo(hx + 6, hy + 2, 4, 1, '#d89a70');
      pixel(hx + 5, hy + 3, '#d89a70');
    }
  }
  if (quem === 'neneco') {
    const [b, s, l] = h;
    retangulo(hx + 5, hy - 2, 12, 1, b);
    retangulo(hx + 3, hy - 1, 16, 2, b);
    retangulo(hx + 1, hy + 1, 20, 2, b);
    retangulo(hx, hy + 3, 6, 3, b);
    retangulo(hx + 16, hy + 3, 6, 3, b);
    retangulo(hx, hy + 6, 3, 5, b);
    retangulo(hx + 19, hy + 6, 3, 5, b);
    retangulo(hx + 6, hy + 3, 10, 1, b);
    for (let i = 2; i < 20; i += 3) {
      retangulo(hx + i, hy + 1, 1, 4, s);
    }
    retangulo(hx + 20, hy + 2, 2, 8, s);
    retangulo(hx + 5, hy - 1, 7, 1, l);
    retangulo(hx + 3, hy + 1, 4, 1, l);
    pixel(hx + 14, hy + 4, pele[0]);
    pixel(hx + 15, hy + 4, pele[0]);
  }
  if (quem === 'flavia') cabeloLisoCurto(hx, hy, h);
  if (quem === 'assis') {
    const [b, s, l] = h;
    cachos(
      [
        [11, 7, 4],
        [15, 5, 4],
        [20, 5, 4],
        [24, 7, 4],
        [8, 10, 2.5],
        [27, 10, 2.5],
      ],
      [b, s, l],
      0,
      0,
      5,
      true,
    );
    retangulo(hx + 6, hy + 14, 10, 2, '#4a3638');
    retangulo(hx + 5, hy + 15, 2, 1, '#4a3638');
    retangulo(hx + 15, hy + 15, 2, 1, '#4a3638');
    retangulo(hx + 8, hy + 14, 3, 1, '#8a7680');
  }
  if (quem === 'alessandra') {
    cachos(
      [
        [12, 7, 4],
        [18, 6, 4.5],
        [24, 7, 4],
        [8, 11, 3],
        [28, 11, 3],
      ],
      h,
      0,
      0,
      11,
      true,
    );
    pixel(hx, hy + 14, '#f4c24a');
    pixel(hx + 21, hy + 14, '#f4c24a');
  }
  if (quem === 'larissa') {
    cachos(
      [
        [12, 8, 4],
        [16, 6, 4],
        [21, 6, 4],
        [25, 8, 4],
        [9, 11, 3],
        [27, 11, 3],
        [7, 15, 2.4],
        [29, 15, 2.4],
      ],
      h,
      0,
      0,
      23,
    );
    pixel(hx + 1, hy + 15, '#f4c24a');
    pixel(hx + 20, hy + 15, '#f4c24a');
  }
  if (quem === 'marina') {
    const [b, , l] = h;
    elipse(18, 3, 5, 3, b);
    retangulo(hx + 4, hy, 14, 3, b);
    retangulo(hx + 2, hy + 2, 18, 2, b);
    retangulo(hx, hy + 4, 5, 3, b);
    retangulo(hx + 17, hy + 4, 5, 3, b);
    retangulo(hx, hy + 7, 2, 6, b);
    retangulo(hx + 20, hy + 7, 2, 6, b);
    retangulo(hx + 6, hy, 6, 1, l);
    for (const x of [3, 13]) {
      retangulo(hx + x, hy + 9, 6, 1, '#4a4a62');
      retangulo(hx + x, hy + 13, 6, 1, '#4a4a62');
      retangulo(hx + x, hy + 10, 1, 3, '#4a4a62');
      retangulo(hx + x + 5, hy + 10, 1, 3, '#4a4a62');
    }
    retangulo(hx + 9, hy + 10, 4, 1, '#4a4a62');
  }
  if (quem === 'cliente') {
    const [b, , l] = h;
    retangulo(hx + 4, hy - 1, 14, 3, b);
    retangulo(hx + 2, hy + 2, 18, 2, b);
    retangulo(hx, hy + 4, 4, 5, b);
    retangulo(hx + 18, hy + 4, 4, 5, b);
    retangulo(hx + 6, hy, 6, 1, l);
  }
}

// sprite completo de adulto: 36x57 (mais 1px de contorno)
export function adulto(quem, o = {}) {
  const roupa = o.roupa || 'casa',
    ex = o.ex || '',
    pose = o.pose || '',
    passo = o.passo || 0,
    barriga = o.barriga || 0,
    resp = o.resp ? 1 : 0;
  const chapeu =
    o.chapeu !== undefined
      ? o.chapeu
      : quem === 'lucas'
        ? roupa === 'casa'
          ? 'bone'
          : roupa === 'trabalho'
            ? 'capacete'
            : ''
        : '';
  return sprite([quem, roupa, ex, pose, passo, barriga, chapeu, resp].join(), 36, 57, () => {
    const sobe = (f) => {
      vista.ctx.save();
      vista.ctx.translate(0, resp);
      f();
      vista.ctx.restore();
    };
    const rp = ROUPA[quem][roupa],
      vest =
        roupa === 'hospital' ||
        (roupa === 'festa' && (quem === 'larissa' || quem === 'flavia' || quem === 'alessandra'));
    sobe(() => cabeloAtras(quem));
    pernas(rp, PELE[quem], passo, vest);
    sobe(() => {
      corpo(quem, roupa, pose, { barriga });
      cabecaDe(quem, ex, { chapeu });
      cabeloFrente(quem);
    });
  });
}
