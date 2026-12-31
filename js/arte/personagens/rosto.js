/** Cabeça, barba, coberturas e expressões do rosto. */
import { pixel, retangulo } from '../../nucleo/desenho.js';

// cabeça base 22x20
export const CABECA = [
  '......SSSSSSSSSS......',
  '....SSttttSSSSSSSS....',
  '...SttttttSSSSSSSSs...',
  '..SttttttSSSSSSSSSSs..',
  '..SttttSSSSSSSSSSSSs..',
  '.SSttSSSSSSSSSSSSSSss.',
  '.SStSSSSSSSSSSSSSSSss.',
  '.SSSSSSSSSSSSSSSSSSss.',
  'SSSSSSSSSSSSSSSSSSSsss',
  'sSSSSSSSSSSSSSSSSSSsss',
  'sSSSSSSSSSSSSSSSSSSsss',
  '.SSSSSSSSSSSSSSSSSSss.',
  '.SSSSSSSSSSSSSSSSSSss.',
  '.SSSSSSSSSSSSSSSSSSss.',
  '..SSSSSSSSSSSSSSSSss..',
  '..SSSSSSSSSSSSSSSsss..',
  '...SSSSSSSSSSSSSSss...',
  '....sSSSSSSSSSSsss....',
  '......ssSSSSSsss......',
  '........ssssss........',
];

// barba curta do Lucas
export const BARBA = [
  '......................',
  '......................',
  '......................',
  '......................',
  '......................',
  '......................',
  '......................',
  '......................',
  '.b..................b.',
  '.b..................b.',
  '.bb................bb.',
  '.bb................bb.',
  '.BB................BB.',
  '.BBb..............bBB.',
  '..BBb..bbbbbbbb..bBB..',
  '..BBBBb........bBBBB..',
  '...BBBBBb.bb.bBBBBB...',
  '....BBBBBBBBBBBBBB....',
  '......BBBBBBBBBB......',
  '........BBBBBB........',
];

export const BONE = [
  '.......wwwwCCCCC........',
  '.....wwwCCCCCCCCCc......',
  '....wwCCCCCCCCCCCCc.....',
  '...wCCCCCCCgGCCCCCCc....',
  '..wCCCCCCCgGGgCCCCCcc...',
  '..CCCCCCCCCggCCCCCCcc...',
  '.CCCCCCCCCCCCCCCCCCccc..',
  '.kkkkkkkkkkkkkkkkkkkkk..',
  '..CCCCCCCCCCCCCCCCCCCCC.',
  '....ccccccccccccccccccc.',
];

export const CAPACETE = [
  '.........YYyy...........',
  '......wwYYYYYYYy........',
  '....wwYYYYYYYYYYYy......',
  '...wwYYYYYYYYYYYYYy.....',
  '..wYYYYYYYYYYYYYYYYy....',
  '..YYYYYYYYYYYYYYYYyy....',
  '..YYYYYYYYYYYYYYYYyy....',
  'yYYYYYYYYYYYYYYYYYYyyy..',
  '.kkkkkkkkkkkkkkkkkkkk...',
];

// rosto: olhos, sobrancelhas, boca
export function rosto(hx, hy, ex, pele, o) {
  const olho = '#2b1522',
    br = o.brow,
    lab = o.lab || '#8c3d44';
  for (const [ox, lado] of [
    [5, 0],
    [15, 1],
  ]) {
    const x = hx + ox,
      y = hy + 10;
    if (ex === 'pisca' || (ex === 'cansado' && 0)) {
      retangulo(x - (lado ? 0 : 1), y + 1, 3, 1, olho);
    } else if (ex === 'dorme') {
      pixel(x - 1, y + 1, olho);
      retangulo(x, y + 2, 2, 1, olho);
      pixel(x + 2, y + 1, olho);
    } else if (ex === 'feliz' || ex === 'riso') {
      pixel(x - 1, y + 2, olho);
      retangulo(x, y + 1, 2, 1, olho);
      pixel(x + 2, y + 2, olho);
    } else if (ex === 'susto') {
      retangulo(x - 1, y - 1, 4, 4, '#fff');
      retangulo(x, y, 2, 2, olho);
    } else if (ex === 'cansado') {
      retangulo(x, y + 1, 2, 2, olho);
      retangulo(x - 1, y, 4, 1, pele[1]);
      pixel(x - 1, y + 3, pele[1]);
      retangulo(x, y + 3, 2, 1, pele[1]);
    } else {
      retangulo(x, y, 2, 3, olho);
      pixel(x, y, '#ffffff');
      if (o.cilio) {
        pixel(lado ? x + 2 : x - 1, y, olho);
        pixel(lado ? x + 2 : x - 1, y - 1, olho);
      }
    }
    const by = hy + 8,
      bx = hx + (lado ? 14 : 4);
    if (ex === 'triste' || ex === 'chora') {
      retangulo(bx + (lado ? 0 : 2), by - 1, 2, 1, br);
      retangulo(bx + (lado ? 2 : 0), by, 2, 1, br);
    } else if (ex === 'bravo') {
      retangulo(bx + (lado ? 0 : 2), by + 1, 2, 1, br);
      retangulo(bx + (lado ? 2 : 0), by, 2, 1, br);
    } else retangulo(bx, by + (ex === 'susto' ? -2 : 0), 4, 1, br);
  }
  retangulo(hx + 10, hy + 13, 2, 1, pele[1]);
  const bl = ex === 'riso' || ex === 'feliz' ? '#ec7a78' : '#e08a7c';
  retangulo(hx + 2, hy + 13, 3, 1, bl);
  retangulo(hx + 17, hy + 13, 3, 1, bl);
  const m = hy + 15;
  if (ex === 'fala') {
    retangulo(hx + 9, m - 1, 4, 3, '#4a1522');
    retangulo(hx + 10, m + 1, 2, 1, '#d8686c');
  } else if (ex === 'boceja' || ex === 'chora') {
    retangulo(hx + 9, m - 1, 4, 5, '#4a1522');
    retangulo(hx + 10, m + 3, 2, 1, '#d8686c');
  } else if (ex === 'susto') {
    retangulo(hx + 10, m - 1, 2, 3, '#4a1522');
  } else if (ex === 'riso') {
    retangulo(hx + 8, m - 1, 6, 1, lab);
    retangulo(hx + 9, m, 4, 1, '#ffffff');
    retangulo(hx + 10, m + 1, 2, 1, lab);
  } else if (ex === 'feliz' || ex === 'sorri' || !ex || ex === 'pisca') {
    pixel(hx + 8, m - 1, lab);
    retangulo(hx + 9, m, 4, 1, lab);
    pixel(hx + 13, m - 1, lab);
    if (o.cilio) retangulo(hx + 9, m + 1, 4, 1, lab);
  } else if (ex === 'triste' || ex === 'bravo') {
    pixel(hx + 8, m + 1, lab);
    retangulo(hx + 9, m, 4, 1, lab);
    pixel(hx + 13, m + 1, lab);
  } else {
    retangulo(hx + 9, m, 4, 1, lab);
  }
}
