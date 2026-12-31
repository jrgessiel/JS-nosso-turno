/** Farmácia e mercado: prateleiras, produtos e balcão. */
import { escrever } from '../arte/fonte.js';
import { assoalho, papel } from './elementos.js';
import { caixa, retangulo, ruido } from '../nucleo/desenho.js';
import { LARGURA, vista } from '../nucleo/tela.js';

export const PRODUTOS = [
  ['Fralda', '#8fd0f2'],
  ['Pomada', '#f29ab0'],
  ['Soro', '#bfe8d8'],
  ['Termômetro', '#ffd44a'],
  ['Algodão', '#f8f4ee'],
  ['Protetor', '#f4a860'],
];

export const posProduto = (i) => [8 + (i % 2) * 84, 30 + ((i / 2) | 0) * 29];

export function farmacia(itens, pegos) {
  papel(0, vista.chao + 4, '#e2f4ee', '#d2ebe4', 1);
  retangulo(0, 0, LARGURA, 22, '#2f9e68');
  escrever('FARMÁCIA', 90, 8, '#ffffff', { al: 'c', sombra: '#1c6c48' });
  retangulo(14, 7, 4, 11, '#ffffff');
  retangulo(10, 10, 12, 4, '#ffffff');
  if (!itens) {
    for (let y = 44; y < vista.chao - 20; y += 28) {
      retangulo(10, y, 160, 4, '#a8764c');
      for (let x = 14, i = 0; x < 164; x += 11, i++) {
        const h = (9 + ruido(i + y) * 8) | 0;
        retangulo(x, y - h, 8, h, PRODUTOS[(i + y) % 6][1]);
        retangulo(x + 1, y - h + 3, 6, 3, '#ffffff99');
      }
    }
  } else
    itens.forEach(([n, c], i) => {
      const [x, y] = posProduto(i);
      retangulo(x, y + 22, 80, 4, '#a8764c');
      caixa(x + 2, y, 76, 22, c);
      retangulo(x + 2, y + 17, 76, 5, 'rgba(60,20,60,.14)');
      retangulo(x + 5, y + 3, 3, 10, '#ffffffaa');
      escrever(n, x + 40, y + 8, '#2a1830', { al: 'c' });
      if (pegos && pegos.includes(i)) {
        caixa(x + 66, y - 3, 13, 11, '#2f9e68');
        escrever('✓', x + 70, y - 1, '#fff');
      }
    });
  assoalho(vista.chao + 40, '#c9ccda', '#b0b4c8', '#d8dbe6');
  if (itens)
    for (let y = 146; y < vista.chao - 6; y += 24) {
      retangulo(6, y, 168, 3, '#c0a080');
      for (let x = 10, i = 0; x < 170; x += 9, i++) {
        const h = (7 + ruido(i + y) * 9) | 0;
        retangulo(
          x,
          y - h,
          7,
          h,
          ['#a8d0e8', '#e8c0d0', '#c8e0d0', '#f0dca0', '#e4ded8', '#ecc8a8'][(i + y) % 6],
        );
        retangulo(x + 1, y - h + 2, 5, 2, '#ffffff88');
      }
    }
}

export const balcao = (y) => {
  retangulo(0, y, LARGURA, 5, '#e8b880');
  retangulo(0, y + 5, LARGURA, vista.altura - y, '#a8764c');
  for (let x = 6; x < LARGURA; x += 30) retangulo(x, y + 10, 24, vista.altura, '#8f5c3e');
};
