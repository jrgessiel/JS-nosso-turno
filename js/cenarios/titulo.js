/**
 * Cena da tela inicial: a casa ao entardecer. Quem aparece nela acompanha a
 * história do casal, sem nunca adiantar o que ainda não aconteceu.
 */
import { adulto } from '../arte/personagens/adulto.js';
import { bebe } from '../arte/personagens/bebe.js';
import { brilho } from './elementos.js';
import { coracao, estrela, planta } from './moveis.js';
import { desenharImagem, elipse, esfera, pixel, retangulo, ruido } from '../nucleo/desenho.js';
import { relogio } from '../nucleo/relogio.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { save } from '../sistemas/save.js';

const CEU = [
  '#171445',
  '#221b57',
  '#332468',
  '#503079',
  '#7a3d7e',
  '#ab4f78',
  '#d86e6c',
  '#f19a6a',
];

function ceuDeEntardecer(fundo) {
  const faixa = fundo / CEU.length;
  CEU.forEach((cor, i) => {
    const y = Math.round(i * faixa);
    retangulo(0, y, LARGURA, Math.ceil(faixa) + 1, cor);
    // transição pontilhada entre as faixas
    if (i) for (let x = i % 2; x < LARGURA; x += 2) pixel(x, y - 1, cor);
  });
  for (let i = 0; i < 46; i++) {
    if (((relogio.quadro / 9 + i * 5) | 0) % 13 === 0) continue;
    const x = ruido(i + 3) * LARGURA;
    const y = ruido(i + 11) * fundo * 0.55;
    pixel(x, y, i % 7 ? '#d8d0ff' : '#fff6c0');
    if (i % 11 === 0) {
      pixel(x - 1, y, '#8a80c0');
      pixel(x + 1, y, '#8a80c0');
    }
  }
}

function morros(chao) {
  for (let x = 0; x < LARGURA; x++) {
    const alto = 26 + Math.sin(x / 23) * 9 + Math.sin(x / 9 + 2) * 3;
    retangulo(x, chao - alto, 1, alto, '#3a2a66');
    const baixo = 14 + Math.sin(x / 31 + 3) * 7;
    retangulo(x, chao - baixo, 1, baixo, '#2a1f52');
  }
  for (let i = 0; i < 14; i++) {
    if (((relogio.quadro / 20 + i) | 0) % 9 === 0) continue;
    pixel(8 + ruido(i + 70) * 164, chao - 4 - ruido(i + 90) * 12, '#ffd878');
  }
}

function casaIluminada(x, chao) {
  const y = chao - 66;
  // paredes e telhado
  retangulo(x, y, 76, 66, '#e0907a');
  retangulo(x + 62, y, 14, 66, '#b96466');
  for (let i = 0; i < 26; i++) {
    retangulo(x - 8 + i * 1.8, y - i, 92 - i * 3.6, 1, i % 4 === 0 ? '#b4566a' : '#8a3c58');
  }
  retangulo(x - 8, y, 92, 3, '#6a2a48');
  // chaminé com fumaça
  retangulo(x + 54, y - 30, 9, 18, '#8a5a50');
  retangulo(x + 52, y - 32, 13, 3, '#a06a5c');
  for (let i = 0; i < 4; i++) {
    const t = (relogio.quadro / 4 + i * 12) % 46;
    elipse(
      x + 58 + Math.sin(relogio.quadro / 22 + i * 2) * 3 + i,
      y - 36 - t,
      2 + (t > 18),
      2,
      'rgba(225,210,250,.22)',
    );
  }
  // porta
  retangulo(x + 44, chao - 36, 20, 36, '#6b4440');
  retangulo(x + 46, chao - 34, 16, 34, '#8a5a40');
  retangulo(x + 49, chao - 30, 10, 10, '#a06a48');
  retangulo(x + 58, chao - 16, 2, 3, '#f4c24a');
  // janela grande, com cortina e luz quente
  const jx = x + 9;
  const jy = chao - 48;
  retangulo(jx - 3, jy - 3, 30, 30, '#f6ead8');
  retangulo(jx, jy, 24, 24, '#ffd878');
  retangulo(jx, jy, 5, 24, '#e2708c');
  retangulo(jx + 19, jy, 5, 24, '#e2708c');
  retangulo(jx + 11, jy, 2, 24, '#f6ead8');
  retangulo(jx, jy + 11, 24, 2, '#f6ead8');
  retangulo(jx - 5, jy + 27, 34, 3, '#e2cdb4');
  brilho(jx + 12, jy + 14, 34, '255,196,100', 0.06);
  // lampião ao lado da porta
  retangulo(x + 68, chao - 32, 5, 7, '#ffe6a8');
  retangulo(x + 67, chao - 34, 7, 2, '#4a3040');
  brilho(x + 70, chao - 28, 22, '255,200,110', 0.07);
}

function mangueira(x, chao) {
  retangulo(x, chao - 62, 10, 62, '#6a4030');
  retangulo(x + 7, chao - 62, 3, 62, '#4c2c28');
  const balanco = Math.round(Math.sin(relogio.quadro / 40));
  const copa = [
    [4, -82, 24],
    [-16, -68, 17],
    [24, -70, 17],
    [6, -100, 16],
  ];
  for (const [dx, dy, r] of copa) {
    esfera(x + dx + balanco, chao + dy, r, Math.round(r * 0.8), ['#3d7452', '#274f46', '#5c9c60']);
  }
  for (const [dx, dy] of [
    [-10, -62],
    [20, -76],
    [0, -70],
    [28, -62],
    [-4, -92],
  ]) {
    esfera(x + dx + balanco, chao + dy, 3, 4, ['#ffb838', '#e07c28', '#ffe070']);
  }
}

function jardim(chao) {
  retangulo(0, chao, LARGURA, vista.altura - chao, '#2f5a4c');
  retangulo(0, chao, LARGURA, 2, '#4a8060');
  for (let i = 0; i < 90; i++) {
    const x = ruido(i) * LARGURA;
    const y = chao + 4 + ruido(i + 3) * (vista.altura - chao);
    retangulo(x, y, 1, 3, '#1f4440');
    pixel(x + 1, y + 1, '#5c9c60');
  }
  // caminho até a porta
  for (let i = 0; i < 24; i++) {
    const t = i / 24;
    retangulo(108 - t * 46, chao + i * 4, 18 + t * 40, 3, i % 2 ? '#8a7c94' : '#9a8ca2');
  }
  planta(170, chao + 6);
  for (let i = 0; i < 12; i++) {
    const x = 6 + ruido(i + 40) * 50;
    const y = chao + 8 + ruido(i + 55) * 24;
    pixel(x, y, ['#ff94aa', '#ffd44a', '#c8b8ff'][i % 3]);
    pixel(x, y + 1, '#5c9c60');
  }
}

function vagalumes(chao) {
  for (let i = 0; i < 16; i++) {
    if (((relogio.quadro / 9 + i * 3) | 0) % 5 > 2) continue;
    const x = ruido(i + 140) * LARGURA + Math.sin(relogio.quadro / 26 + i) * 7;
    const y = chao - 46 + ruido(i + 160) * 66 + Math.cos(relogio.quadro / 31 + i) * 5;
    pixel(x, y, '#eaff9a');
    brilho(x, y, 7, '220,255,120', 0.08);
  }
}

/** Fase da vida mostrada na capa. */
export function faseDaFamilia() {
  if (save.zerou) return 'familia';
  if (save.lembrancas.includes('nascimento')) return 'bebes';
  if (save.lembrancas.includes('teste')) return 'gravidez';
  return 'casal';
}

/** O casal no caminho do jardim; `pes` é a linha do chão. */
export function casalNaCapa(pes) {
  const fase = faseDaFamilia();
  const respira = ((relogio.quadro / 20) | 0) % 2;
  const pisca = relogio.quadro % 110 < 4 ? 'pisca' : 'sorri';
  const colo = fase === 'bebes' || fase === 'familia';
  const larissa = adulto('larissa', {
    ex: pisca,
    resp: 1 - respira,
    roupa: fase === 'gravidez' ? 'gestante' : 'casa',
    barriga: fase === 'gravidez' ? 2 : 0,
    pose: colo ? 'colo' : fase === 'gravidez' ? 'barriga' : '',
  });
  const lucas = adulto('lucas', {
    ex: relogio.quadro % 97 < 4 ? 'pisca' : 'feliz',
    resp: respira,
    pose: colo ? 'colo' : '',
  });
  elipse(72, pes, 16, 3, 'rgba(10,0,30,.35)');
  elipse(108, pes, 16, 3, 'rgba(10,0,30,.35)');
  desenharImagem(lucas, 53, pes - 57);
  desenharImagem(larissa, 89, pes - 57);
  if (colo) {
    desenharImagem(
      bebe('joel', 'manta', relogio.quadro % 140 < 100 ? 'dorme' : ''),
      61,
      pes - 33 + respira,
    );
    desenharImagem(
      bebe('ellie', 'manta', relogio.quadro % 120 < 40 ? 'riso' : 'dorme'),
      97,
      pes - 33 + 1 - respira,
    );
  }
  // um coração sobe entre os dois de vez em quando
  const t = relogio.quadro % 150;
  if (t < 60)
    coracao(90 + Math.sin(t / 8) * 3, pes - 52 - t / 3, t % 8 < 4 ? '#ff5d7a' : '#ff94aa');
}

export function cenaDoTitulo(chao) {
  ceuDeEntardecer(chao);
  // lua crescente
  elipse(24, 96, 7, 7, '#fff0c0');
  elipse(27, 93, 6, 6, '#3f2870');
  morros(chao);
  casaIluminada(94, chao);
  mangueira(20, chao);
  jardim(chao);
  vagalumes(chao);
}

/** Estrela dourada que fica na capa depois da platina. */
export function seloPlatina(x, y) {
  brilho(x, y, 16, '255,220,100', 0.09);
  estrela(x, y, '#ffd44a');
}
