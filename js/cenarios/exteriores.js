/** Quintal, obra, rua, festa e fachada da casa. */
import { adulto } from '../arte/personagens/adulto.js';
import { brilho, ceu, sombraChao } from './elementos.js';
import { planta } from './moveis.js';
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

export function quintal(hora, o = {}) {
  if (o.chuva) {
    retangulo(0, 0, LARGURA, vista.chao, '#6e7894');
    for (let i = 0; i < 4; i++) {
      const x = ((relogio.quadro / 10 + i * 55) % 240) - 30;
      elipse(x, 18 + (i % 2) * 14, 26, 9, '#8c96b0');
      elipse(x + 16, 14 + (i % 2) * 14, 16, 9, '#8c96b0');
    }
  } else {
    ceu(0, 0, LARGURA, vista.chao - 30, hora);
  }
  // mangueira (pé de manga) e muro
  retangulo(146, vista.chao - 60, 9, 52, '#7a4c34');
  retangulo(152, vista.chao - 60, 3, 52, '#5a3628');
  for (const [x, y, r] of [
    [150, -78, 22],
    [132, -66, 14],
    [168, -68, 16],
    [152, -96, 14],
  ])
    esfera(x, vista.chao + y, r, Math.round(r * 0.8), ['#4e9450', '#336a44', '#74b860']);
  for (const [x, y] of [
    [136, -64],
    [160, -74],
    [148, -58],
    [168, -60],
  ])
    esfera(x, vista.chao + y, 3, 4, ['#ffb838', '#e07c28', '#ffe070']);
  retangulo(0, vista.chao - 30, LARGURA, 34, '#e8b48c');
  retangulo(0, vista.chao - 32, LARGURA, 4, '#c8825c');
  for (let y = vista.chao - 26, j = 0; y < vista.chao + 2; y += 7, j++) {
    retangulo(0, y, LARGURA, 1, '#d8996e');
    for (let x = (j % 2) * 9; x < LARGURA; x += 18) retangulo(x, y, 1, 7, '#d8996e');
  }
  retangulo(0, vista.chao + 4, LARGURA, vista.altura, '#6cae54');
  for (let i = 0; i < 60; i++) {
    const x = ruido(i) * LARGURA,
      y = vista.chao + 8 + ruido(i + 3) * (vista.altura - vista.chao);
    retangulo(x, y, 1, 3, '#4e8c44');
    pixel(x + 1, y + 1, '#8cc868');
  }
  planta(16, vista.chao + 8);
  if (o.chuva)
    for (let i = 0; i < 60; i++) {
      const x = (ruido(i) * LARGURA + relogio.quadro) % LARGURA,
        y = (ruido(i + 7) * vista.alturaCena + relogio.quadro * 5) % vista.alturaCena;
      retangulo(x, y, 1, 4, 'rgba(210,230,255,.7)');
    }
}

export function varal(y) {
  for (const x of [14, 132]) {
    retangulo(x, y - 8, 3, vista.chao + 14 - y + 8, '#8a5a40');
    retangulo(x - 3, y - 8, 9, 3, '#a8764c');
  }
  for (let x = 15; x < 134; x++)
    pixel(x, y - 5 + Math.round(Math.sin(((x - 15) / 119) * Math.PI) * 4), '#4a3040');
}

export function roupinha(i, x, y) {
  const c = [
    ['#4fb0d8', '#3584b4'],
    ['#f2806c', '#c95a5c'],
    ['#ffcf4a', '#d8922a'],
    ['#f4f0fa', '#c8c0dc'],
  ][i];
  retangulo(x - 6, y - 8, 12, 16, c[0]);
  retangulo(x - 11, y - 8, 5, 7, c[0]);
  retangulo(x + 6, y - 8, 5, 7, c[1]);
  retangulo(x + 3, y - 8, 3, 16, c[1]);
  retangulo(x - 2, y - 8, 4, 3, '#6b4440');
  retangulo(x - 6, y + 8, 4, 3, c[0]);
  retangulo(x + 2, y + 8, 4, 3, c[1]);
  retangulo(x - 2, y - 12, 4, 4, '#d9a870');
}

export function obra(tijolos) {
  ceu(0, 0, LARGURA, vista.chao, 'dia');
  for (const [x, w, h] of [
    [0, 30, 44],
    [28, 22, 30],
    [146, 34, 56],
  ]) {
    retangulo(x, vista.chao - h, w, h, '#a8b4d8');
    for (let j = vista.chao - h + 5; j < vista.chao - 6; j += 10)
      for (let i = x + 4; i < x + w - 4; i += 8) retangulo(i, j, 3, 4, '#8a96bc');
  }
  retangulo(0, vista.chao, LARGURA, vista.altura, '#c09468');
  for (let i = 0; i < 70; i++)
    retangulo(
      ruido(i) * LARGURA,
      vista.chao + ruido(i + 1) * (vista.altura - vista.chao),
      2,
      1,
      i % 2 ? '#a87c54' : '#d8b084',
    );
  // betoneira ao fundo, atrás da parede que sobe
  retangulo(141, vista.chao, 3, 16, '#4a4a60');
  retangulo(157, vista.chao, 3, 16, '#4a4a60');
  esfera(150, vista.chao - 6, 13, 11, ['#e8883c', '#b45c30', '#ffb060']);
  elipse(144, vista.chao - 12, 5, 4, '#4a3040');
  const base = vista.chao + 16;
  for (let i = 0; i < tijolos; i++) {
    const l = (i / 7) | 0,
      x = 50 + (i % 7) * 15 + (l % 2) * 7,
      y = base - l * 8;
    retangulo(x, y, 14, 7, '#c4603c');
    retangulo(x, y, 14, 1, '#e88458');
    retangulo(x + 12, y + 1, 2, 6, '#9c4430');
    retangulo(x, y + 7, 14, 1, '#e4d4c0');
  }
  // betoneira e monte de areia
  elipse(162, vista.chao + 32, 20, 7, '#e4c088');
  elipse(160, vista.chao + 28, 12, 6, '#f0d4a0');
}

export function rua(anda) {
  ceu(0, 0, LARGURA, vista.chao - 10, 'madrugada');
  for (let k = 0; k < 12; k++) {
    const x = ((((k * 34 - anda * 0.35) % 408) + 408) % 408) - 40,
      h = (40 + ruido(k) * 44) | 0;
    retangulo(x, vista.chao - 10 - h, 28, h, '#232a54');
    for (let j = vista.chao - h - 4; j < vista.chao - 20; j += 11)
      for (let i = x + 4; i < x + 24; i += 8)
        retangulo(i, j, 3, 5, ruido(k + i - x + j) > 0.6 ? '#ffd878' : '#343c70');
  }
  for (let k = 0; k < 4; k++) {
    const x = ((((k * 80 - anda) % 320) + 320) % 320) - 30;
    retangulo(x, vista.chao - 66, 2, 66, '#5a5478');
    retangulo(x - 8, vista.chao - 68, 10, 3, '#5a5478');
    retangulo(x - 10, vista.chao - 65, 5, 3, '#fff0b0');
    brilho(x - 8, vista.chao - 60, 18, '255,220,130', 0.08);
  }
  retangulo(0, vista.chao - 10, LARGURA, 12, '#6c6484');
  retangulo(0, vista.chao + 2, LARGURA, vista.altura, '#38344c');
  for (let k = 0; k < 8; k++) {
    const x = ((((k * 40 - anda * 1.6) % 320) + 320) % 320) - 30;
    retangulo(x, vista.chao + 26, 20, 3, '#e8d478');
  }
}

export function carro(x, y, { vazio = false } = {}) {
  const t = ((relogio.quadro / 3) | 0) % 2;
  y += t && 1;
  sombraChao(x + 42, y + 28, 46);
  caixa(x + 16, y - 22, 52, 24, '#e85a50');
  caixa(x, y - 2, 86, 22, '#e85a50');
  retangulo(x, y + 14, 86, 6, '#b83c44');
  retangulo(x + 2, y - 1, 80, 2, '#ff8c78');
  retangulo(x + 20, y - 18, 20, 17, '#9fd4f0');
  retangulo(x + 44, y - 18, 20, 17, '#9fd4f0');
  if (!vazio) {
    vista.ctx.save();
    vista.ctx.beginPath();
    vista.ctx.rect(x + 20, y - 18, 44, 17);
    vista.ctx.clip();
    desenharImagem(adulto('lucas', { roupa: 'passeio', chapeu: '', ex: 'susto' }), x + 35, y - 27);
    desenharImagem(adulto('larissa', { roupa: 'gestante', ex: 'boceja' }), x + 9, y - 26);
    vista.ctx.restore();
  }
  retangulo(x + 40, y - 20, 4, 20, '#b83c44');
  retangulo(x + 82, y + 3, 5, 5, '#fff6b0');
  retangulo(x - 1, y + 3, 4, 5, '#ff7060');
  for (const cx of [x + 18, x + 68]) {
    elipse(cx, y + 20, 9, 9, '#241c34');
    elipse(cx, y + 20, 4, 4, '#c8c4dc');
    pixel(cx + (t ? 2 : -2), y + 20, '#241c34');
  }
  if (!vazio) brilho(x + 100, y + 6, 20, '255,240,170', 0.1);
}

export function festa() {
  ceu(0, 0, LARGURA, vista.chao - 20, 'tarde');
  retangulo(0, vista.chao - 28, LARGURA, 32, '#e8b48c');
  retangulo(0, vista.chao - 30, LARGURA, 4, '#c8825c');
  for (const [x, y, r] of [
    [8, -58, 20],
    [172, -62, 22],
    [30, -40, 12],
  ])
    esfera(x, vista.chao + y, r, Math.round(r * 0.85), ['#4e9450', '#336a44', '#74b860']);
  retangulo(0, vista.chao + 4, LARGURA, vista.altura, '#6cae54');
  for (let i = 0; i < 50; i++)
    retangulo(
      ruido(i) * LARGURA,
      vista.chao + 8 + ruido(i + 3) * (vista.altura - vista.chao),
      1,
      3,
      '#4e8c44',
    );
  for (let k = 0; k < 2; k++) {
    const y0 = vista.chao - 112 + k * 20;
    for (let x = 0; x < LARGURA; x++)
      pixel(x, y0 + Math.round(Math.sin(x / 28 + k) * 5), '#4a3040');
    for (let x = 6, i = 0; x < LARGURA; x += 14, i++) {
      const y = y0 + 1 + Math.round(Math.sin(x / 28 + k) * 5),
        c = ['#ffcf4a', '#f2806c', '#4fb0d8', '#7cc880'][(i + k) % 4];
      retangulo(x - 3, y, 7, 3, c);
      retangulo(x - 2, y + 3, 5, 2, c);
      pixel(x, y + 5, c);
    }
  }
  for (const [x, c, d] of [
    [14, '#f2806c', 0],
    [24, '#4fb0d8', 9],
    [160, '#ffcf4a', 4],
    [169, '#b695d8', 13],
  ]) {
    const s = Math.round(Math.sin(relogio.quadro / 16 + d) * 2);
    for (let i = 0; i < 28; i++) pixel(x + (s * i) / 28, vista.chao - 40 + i, '#f8f0e0');
    esfera(x, vista.chao - 48, 7, 9, [c, '#8a4a68', '#ffffff']);
  }
}

export function mesaBolo(x, y, vela) {
  retangulo(x - 32, y, 64, 6, '#ffffff');
  retangulo(x - 32, y + 6, 64, 12, '#f4c0d0');
  for (let i = -30; i < 30; i += 8) retangulo(x + i, y + 18, 5, 3, '#f4c0d0');
  retangulo(x - 28, y + 18, 4, 16, '#8a5a40');
  retangulo(x + 24, y + 18, 4, 16, '#8a5a40');
  caixa(x - 16, y - 14, 32, 14, '#fff0d8');
  retangulo(x - 16, y - 14, 32, 4, '#f2809c');
  for (let i = -13; i < 14; i += 6) retangulo(x + i, y - 10, 2, 3, '#f2809c');
  retangulo(x - 16, y - 4, 32, 4, '#e0c4a0');
  retangulo(x - 1, y - 24, 3, 10, '#4fb0d8');
  retangulo(x - 1, y - 21, 3, 2, '#fff');
  if (vela) {
    retangulo(x - 1, y - 30 + (((relogio.quadro / 3) | 0) % 2), 3, 5, '#ffcf4a');
    pixel(x, y - 28, '#fff8d0');
    brilho(x, y - 28, 14, '255,200,90', 0.1);
  }
}

export function fachada() {
  ceu(0, 0, LARGURA, vista.chao + 10, 'noite');
  for (const [x, y, r] of [
    [12, -24, 24],
    [170, -34, 26],
    [150, -12, 14],
  ])
    esfera(x, vista.chao + y, r, r, ['#2c5a50', '#1e3f42', '#427860']);
  retangulo(36, vista.chao - 58, 108, 66, '#d8806c');
  retangulo(126, vista.chao - 58, 18, 66, '#b45c58');
  for (let k = 0; k < 30; k++)
    retangulo(28 + k * 2, vista.chao - 58 - k, 124 - k * 4, 1, k % 4 ? '#8a3c50' : '#a84c5c');
  retangulo(122, vista.chao - 92, 10, 18, '#8a5a50');
  for (let i = 0; i < 4; i++)
    elipse(
      127 + Math.sin(relogio.quadro / 20 + i * 2) * 3 + i * 2,
      vista.chao - 100 - ((relogio.quadro / 4 + i * 11) % 40),
      3 + (i % 2),
      3,
      'rgba(200,190,230,.25)',
    );
  retangulo(80, vista.chao - 28, 22, 36, '#6b4440');
  retangulo(82, vista.chao - 26, 18, 34, '#8a5a40');
  pixel(96, vista.chao - 8, '#f4c24a');
  for (const x of [46, 112]) {
    retangulo(x - 2, vista.chao - 42, 24, 24, '#f6ead8');
    retangulo(x, vista.chao - 40, 20, 20, '#ffd878');
    retangulo(x + 9, vista.chao - 40, 2, 20, '#f6ead8');
    retangulo(x, vista.chao - 31, 20, 2, '#f6ead8');
    brilho(x + 10, vista.chao - 30, 24, '255,200,100', 0.07);
  }
  elipse(53, vista.chao - 24, 4, 4, '#3a2030');
  elipse(61, vista.chao - 23, 3, 3, '#3a2030');
  retangulo(49, vista.chao - 21, 16, 3, '#3a2030');
  elipse(122, vista.chao - 22, 3, 3, '#3a2030');
  retangulo(0, vista.chao + 8, LARGURA, vista.altura, '#35604c');
  for (let i = 0; i < 22; i++)
    retangulo(84 - i * 1.4, vista.chao + 8 + i * 5, 14 + i * 2.8, 3, '#8a7c94');
  for (let i = 0; i < 14; i++) {
    const x = ruido(i + 40) * LARGURA,
      y = vista.chao - 10 + ruido(i + 60) * 50;
    if (((relogio.quadro / 9 + i * 3) | 0) % 5 < 3)
      pixel(
        x + Math.sin(relogio.quadro / 25 + i) * 6,
        y + Math.cos(relogio.quadro / 30 + i) * 4,
        '#e8ff90',
      );
  }
}
