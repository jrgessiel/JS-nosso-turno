/** Cômodos da casa e os móveis que aparecem neles. */
import { escrever } from '../arte/fonte.js';
import { adulto } from '../arte/personagens/adulto.js';
import { assoalho, janela, ladrilho, papel, xadrez } from './elementos.js';
import { coracao, estrela, lampada, planta, quadrinho, teto } from './moveis.js';
import {
  caixa,
  desenharImagem,
  elipse,
  esfera,
  pixel,
  retangulo,
  ruido,
} from '../nucleo/desenho.js';
import { relogio } from '../nucleo/relogio.js';
import { LARGURA, vista } from '../nucleo/tela.js';

/** Cores de parede à venda: [fundo, detalhe]. */
export const PAREDES = {
  padrao: ['#e7b7a8', '#f3cdbd'],
  parede1: ['#b8d8c0', '#cce8d0'],
  parede2: ['#b4c4e8', '#c8d6f4'],
};

export function sala(hora, casa = {}) {
  papel(0, vista.chao, ...(PAREDES[casa.parede] ?? PAREDES.padrao));
  teto(40);
  janela(
    66,
    vista.chao - 86,
    48,
    42,
    hora,
    casa.cortina ? ['#3fa0a0', '#60c0b8', '#2a7880'] : ['#c85a78', '#e27c94', '#a03c60'],
  );
  quadrinho(16, vista.chao - 78, 26, 22, 'coracao');
  if (casa.luzinhas) luzinhas(vista.chao - 102);
  if (casa.movel) movel(112, vista.chao - 110);
  if (casa.quadro) quadrinho(136, vista.chao - 84, 32, 28, 'familia');
  else quadrinho(140, vista.chao - 74, 22, 18, 'bebes');
  retangulo(24, vista.chao - 40, 30, 3, '#8a5a40');
  if (casa.aquario) aquario(25, vista.chao - 55);
  else {
    retangulo(28, vista.chao - 48, 4, 8, '#4fb0d8');
    retangulo(33, vista.chao - 46, 4, 6, '#f4c24a');
    retangulo(38, vista.chao - 49, 4, 9, '#f2806c');
    elipse(48, vista.chao - 43, 3, 3, '#e8dcc8');
  }
  if (casa.estante) estante(132, vista.chao - 48);
  assoalho(vista.chao);
  elipse(90, vista.chao + 30, 66, 13, casa.tapete ? '#3f8f8a' : '#7a5aa0');
  elipse(90, vista.chao + 30, 56, 9, casa.tapete ? '#66b8a8' : '#9478bc');
  elipse(90, vista.chao + 30, 34, 5, casa.tapete ? '#f4d488' : '#b49cd4');
  if (casa.planta) planta(164, vista.chao + 10);
  else planta(166, vista.chao + 4);
  if (casa.luminaria) {
    lampada(12, vista.chao - 40);
  }
  if (casa.cavalo) {
    const b = Math.round(Math.sin(relogio.quadro / 12) * 1);
    esfera(150, vista.chao + 30 + b, 9, 6, ['#e8a860', '#b87840', '#f8cc88']);
    esfera(158, vista.chao + 22 + b, 5, 6, ['#e8a860', '#b87840', '#f8cc88']);
    retangulo(155, vista.chao + 15 + b, 3, 4, '#5a3428');
    retangulo(143, vista.chao + 34, 3, 7, '#b87840');
    retangulo(154, vista.chao + 34, 3, 7, '#b87840');
    retangulo(139, vista.chao + 40, 24, 2, '#c23c48');
  }
}

export function luzinhas(y) {
  for (let x = 0; x < LARGURA; x++) {
    pixel(x, y + Math.round(Math.abs(Math.sin(x / 14)) * 6), '#5a4058');
  }
  for (let i = 0; i < 13; i++) {
    const x = 6 + i * 14;
    const fio = y + Math.round(Math.abs(Math.sin(x / 14)) * 6);
    const acesa = ((relogio.quadro / 20 + i) | 0) % 3 !== 0;
    const cor = ['#ffd44a', '#ff8aa8', '#8ad8f0', '#a8e890'][i % 4];
    retangulo(x - 1, fio + 1, 3, 4, acesa ? cor : '#8a7ca0');
    if (acesa) pixel(x, fio + 2, '#ffffff');
  }
}

export function movel(x, y) {
  retangulo(x + 12, y - 20, 1, 24, '#8a6a70');
  const giro = Math.sin(relogio.quadro / 25) * 12;
  retangulo(x + 12 - Math.abs(giro), y + 4, Math.abs(giro) * 2 + 1, 1, '#8a5a40');
  for (const [d, cor, altura] of [
    [-giro, '#ffd44a', 12],
    [0, '#8ad8f0', 16],
    [giro, '#ff8aa8', 10],
  ]) {
    retangulo(x + 12 + d, y + 5, 1, altura - 6, '#8a6a70');
    estrela(x + 12 + d, y + altura, cor);
  }
}

export function aquario(x, y) {
  caixa(x, y, 28, 16, '#4a3040');
  retangulo(x + 2, y + 2, 24, 12, '#6ac0e4');
  retangulo(x + 2, y + 2, 24, 2, '#c4ecfa');
  retangulo(x + 2, y + 12, 24, 2, '#e8c888');
  const nado = Math.round(Math.sin(relogio.quadro / 22) * 7);
  elipse(x + 13 + nado, y + 8, 3, 2, '#ff8a3c');
  retangulo(x + (Math.cos(relogio.quadro / 22) > 0 ? 8 : 17) + nado, y + 6, 2, 5, '#ff8a3c');
  pixel(x + 14 + nado, y + 7, '#2a1830');
  pixel(x + 22, y + 9 - ((relogio.quadro / 8) % 7), '#ffffff');
  retangulo(x + 5, y + 8, 1, 4, '#4a9458');
}

export function estante(x, y) {
  caixa(x, y, 36, 46, '#8a5a40');
  for (const linha of [3, 18, 33]) {
    retangulo(x + 3, y + linha, 30, 12, '#6a4230');
    let px = x + 4;
    for (let i = 0; i < 6; i++) {
      const alto = 7 + ((i * 3 + linha) % 5);
      const cor = ['#4fb0d8', '#f4c24a', '#f2806c', '#7cc880', '#c9b3ee'][(i + linha) % 5];
      retangulo(px, y + linha + 12 - alto, 4, alto, cor);
      px += 5;
    }
  }
}

export function cachorro(x, y) {
  const rabo = Math.round(Math.sin(relogio.quadro / 5) * 3);
  const pelo = ['#d9984c', '#a86c2c', '#f4bc74'];
  elipse(x, y - 1, 13, 3, 'rgba(30,10,40,.26)');
  retangulo(x - 12, y - 14 - rabo, 3, 6 + rabo, pelo[0]);
  esfera(x - 3, y - 8, 9, 6, pelo);
  for (const d of [-9, -4, 2, 5]) retangulo(x + d, y - 4, 3, 4, pelo[1]);
  esfera(x + 7, y - 15, 6, 6, pelo);
  retangulo(x + 1, y - 22, 4, 7, pelo[1]);
  retangulo(x + 10, y - 21, 3, 6, pelo[1]);
  retangulo(x + 9, y - 14, 6, 4, pelo[2]);
  pixel(x + 14, y - 14, '#2a1830');
  retangulo(x + 7, y - 17, 2, 2, '#2a1830');
  pixel(x + 7, y - 17, '#ffffff');
  if (relogio.quadro % 90 < 30) retangulo(x + 11, y - 10, 2, 3, '#ff7a90');
}

export function cozinha(hora) {
  ladrilho(0, vista.chao - 20, '#f4e4c8', '#e4ccaa');
  retangulo(0, vista.chao - 20, LARGURA, 24, '#f4e4c8');
  teto(62);
  janela(14, vista.chao - 92, 34, 30, hora, null);
  for (const x of [62, 96]) {
    retangulo(x, vista.chao - 100, 32, 30, '#a86c48');
    retangulo(x + 2, vista.chao - 98, 28, 26, '#c48458');
    retangulo(x + (x > 80 ? 4 : 24), vista.chao - 86, 3, 6, '#f4c24a');
  }
  retangulo(134, vista.chao - 70, 36, 74, '#e8ecf4');
  retangulo(136, vista.chao - 68, 32, 26, '#f8faff');
  retangulo(136, vista.chao - 40, 32, 42, '#f8faff');
  retangulo(139, vista.chao - 58, 2, 12, '#8a90a8');
  retangulo(139, vista.chao - 36, 2, 12, '#8a90a8');
  for (const [x, y, c] of [
    [148, -64, '#ffcf4a'],
    [156, -60, '#4fb0d8'],
    [150, -34, '#f2806c'],
    [159, -28, '#7cc880'],
  ]) {
    retangulo(x, vista.chao + y, 6, 5, c);
    pixel(x + 2, vista.chao + y, '#e2457a');
  }
  retangulo(0, vista.chao - 30, 132, 5, '#d9a870');
  retangulo(0, vista.chao - 25, 132, 3, '#a8764c');
  retangulo(2, vista.chao - 22, 128, 26, '#8f5c3e');
  for (let x = 6; x < 128; x += 32) {
    retangulo(x, vista.chao - 19, 27, 21, '#a86c48');
    retangulo(x + 11, vista.chao - 16, 6, 2, '#f4c24a');
  }
  assoalho(vista.chao + 4, '#c89870', '#a87450', '#dcae84');
}

export function fogao(x) {
  retangulo(x, vista.chao - 33, 42, 4, '#3a3448');
  retangulo(x + 3, vista.chao - 22, 36, 20, '#dcdce8');
  retangulo(x + 8, vista.chao - 18, 26, 14, '#3a3448');
  for (let i = 0; i < 3; i++) retangulo(x + 8 + i * 10, vista.chao - 22, 4, 2, '#e2457a');
}

export function banheiro(hora) {
  ladrilho(0, vista.chao + 6, '#cfeae6', '#aed4d2', 16);
  janela(128, vista.chao - 92, 34, 28, hora, null);
  retangulo(18, vista.chao - 100, 38, 48, '#8a90a8');
  retangulo(20, vista.chao - 98, 34, 44, '#e4f4fa');
  retangulo(24, vista.chao - 94, 4, 26, '#ffffff');
  retangulo(30, vista.chao - 94, 2, 14, '#ffffff');
  retangulo(14, vista.chao - 48, 46, 5, '#d9a870');
  for (const [x, c] of [
    [20, '#f2806c'],
    [30, '#4fb0d8'],
    [40, '#f4c24a'],
  ]) {
    retangulo(x, vista.chao - 58, 6, 10, c);
    retangulo(x + 2, vista.chao - 61, 2, 3, '#f8f8fc');
  }
  retangulo(112, vista.chao - 46, 4, 30, '#8a90a8');
  retangulo(104, vista.chao - 44, 20, 28, '#f2a0b4');
  retangulo(106, vista.chao - 44, 4, 28, '#f8c0cc');
  xadrez(vista.chao + 6, '#d8dcea', '#bcc0d4');
}

export function banheira(cx, cy, agua) {
  esfera(cx, cy + 8, 58, 22, ['#ffffff', '#cfd4e4', '#ffffff']);
  elipse(cx, cy, 56, 14, '#e8ecf6');
  elipse(cx, cy + 1, 50, 11, agua);
}

export function quartoBebe(hora, o = {}) {
  // parede: metade no reboco até ser pintada
  papel(0, vista.chao, '#cbb6e0', '#dccbee', 1);
  if (!o.mobile) teto(64);
  if (o.tinta) {
    for (let j = 0; j < o.tinta.length; j++)
      for (let i = 0; i < o.tinta[0].length; i++)
        if (!o.tinta[j][i]) {
          const x = 100 + i * 10,
            y = vista.chao - 100 + j * 10;
          retangulo(x, y, 10, 10, '#b3a89c');
          for (let k = 0; k < 5; k++)
            retangulo(
              x + ruido(i * 31 + j * 7 + k) * 8,
              y + ruido(i * 13 + j * 17 + k) * 9,
              2,
              1,
              k % 2 ? '#988d82' : '#c9bfb2',
            );
        }
  }
  janela(36, vista.chao - 92, 42, 34, hora, ['#e2708c', '#f29ab0', '#b84e6c']);
  if (o.estrelas) for (const [a, b] of o.estrelas) estrela(a, b);
  if (o.prat) {
    const t = o.prat.inc || 0;
    for (let i = 0; i < 50; i++)
      retangulo(102 + i, vista.chao - 48 + Math.round((t * (i - 25)) / 25), 1, 4, '#8a5a40');
    for (const x of [108, 144]) retangulo(x, vista.chao - 44, 2, 6, '#6b4440');
    if (o.prat.cheia) {
      retangulo(108, vista.chao - 58, 6, 10, '#4fb0d8');
      retangulo(116, vista.chao - 56, 5, 8, '#f4c24a');
      elipse(130, vista.chao - 53, 5, 5, '#c98d68');
      elipse(127, vista.chao - 58, 2, 2, '#c98d68');
      elipse(133, vista.chao - 58, 2, 2, '#c98d68');
      retangulo(140, vista.chao - 60, 4, 12, '#f2806c');
    }
  }
  if (o.mobile) {
    retangulo(89, 0, 1, vista.chao - 104, '#8a7ca8');
    retangulo(66, vista.chao - 104, 48, 2, '#8a5a40');
    [
      [68, '#4fb0d8'],
      [82, '#ffcf4a'],
      [97, '#7cc880'],
      [110, '#f2806c'],
    ].forEach(([x, c], i) => {
      const d = Math.round(Math.sin(relogio.quadro / 20 + i * 1.7) * 2);
      retangulo(x + d, vista.chao - 102, 1, 7 + (i % 2) * 4, '#8a7ca8');
      estrela(x + d, vista.chao - 92 + (i % 2) * 4, c);
    });
  }
  quadrinho(8, vista.chao - 66, 22, 20, 'bebes');
  assoalho(vista.chao);
  elipse(90, vista.chao + 34, 60, 11, '#6ca8b0');
  elipse(90, vista.chao + 34, 48, 7, '#8cc4c4');
}

export function quarto(hora, dormindo, o = {}) {
  papel(0, vista.chao, '#8c86b8', '#9c96c8', 1);
  teto(40);
  janela(68, vista.chao - 92, 44, 32, hora, ['#4c5a98', '#6272b0', '#38447c']);
  quadrinho(20, vista.chao - 78, 28, 22, 'coracao');
  quadrinho(134, vista.chao - 76, 24, 20, 'bebes');
  assoalho(vista.chao, '#8a6070', '#6c4658', '#9c7080');
  const y = vista.chao + 4;
  retangulo(20, y - 46, 140, 50, '#7a4c44');
  retangulo(20, y - 46, 140, 5, '#9c6a58');
  retangulo(24, y - 38, 132, 36, '#8c5a4c');
  for (const x of [34, 102]) {
    caixa(x, y - 30, 44, 24, '#ffffff');
    retangulo(x + 3, y - 9, 38, 3, '#cfc8e0');
  }
  const resp = ((relogio.quadro / 20) | 0) % 2;
  for (const [q, x, d] of [
    ['lucas', 38, 0],
    ['larissa', 106, 1],
  ]) {
    if (o.sem === q) continue;
    desenharImagem(
      adulto(q, { roupa: 'pijama', ex: dormindo ? 'dorme' : o[q] || '', resp: (resp + d) % 2 }),
      x,
      y - 42,
    );
  }
  caixa(16, y - 2, 148, 58, '#5c6cb4');
  retangulo(18, y - 2, 144, 6, '#f4f0ff');
  retangulo(18, y + 4, 144, 2, '#c8c0e4');
  for (let x = 26; x < 156; x += 20)
    for (let j = 14; j < 48; j += 14) {
      coracao(x + (j % 28 ? 10 : 0), y + j, '#7c8cd0');
    }
  retangulo(18, y + 50, 144, 6, '#46549a');
  retangulo(162, y + 4, 16, 30, '#6b4440');
  retangulo(164, y - 10, 12, 15, '#eceaf4');
  retangulo(167, y - 7, 6, 4, '#4fd07a');
  retangulo(174, y - 18, 1, 8, '#6b4440');
  if (dormindo)
    for (let i = 0; i < 3; i++)
      escrever(
        'z',
        82 + i * 8 + Math.sin(relogio.quadro / 15 + i) * 2,
        y - 40 - ((relogio.quadro / 2 + i * 13) % 34),
        '#ffffff',
      );
}
