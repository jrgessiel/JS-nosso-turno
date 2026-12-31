/** Cenários dos passeios do pós-jogo. */
import { ceu } from './elementos.js';
import { caixa, elipse, esfera, pixel, retangulo, ruido } from '../nucleo/desenho.js';
import { relogio } from '../nucleo/relogio.js';
import { LARGURA, vista } from '../nucleo/tela.js';

const VERDE = ['#4e9450', '#336a44', '#74b860'];

function gramado(cor = '#8cc064', fio = '#5a9448') {
  retangulo(0, vista.chao - 8, LARGURA, vista.altura, cor);
  for (let i = 0; i < 70; i++) {
    const y = vista.chao + ruido(i + 3) * (vista.altura - vista.chao);
    retangulo(ruido(i) * LARGURA, y, 1, 3, fio);
  }
}

function arvore(x, pe, raio) {
  retangulo(x - 3, pe - raio * 2, 7, raio * 2, '#7a4c34');
  retangulo(x + 2, pe - raio * 2, 2, raio * 2, '#5a3628');
  esfera(x, pe - raio * 2, raio, Math.round(raio * 0.85), VERDE);
}

/** Praça com balanço. `angulo` em radianos, do jeito que o brinquedo está. */
export function praca(angulo = 0) {
  ceu(0, 0, LARGURA, vista.chao - 8, 'dia');
  gramado();
  arvore(16, vista.chao + 2, 22);
  arvore(170, vista.chao - 6, 17);
  // caminho de terra
  elipse(90, vista.chao + 44, 80, 16, '#d8b888');
  // balanço
  const topo = vista.chao - 62;
  for (const x of [58, 122]) {
    retangulo(x - 2, topo, 4, 68, '#c23c48');
    retangulo(x - 6, topo + 64, 12, 4, '#8a2c38');
  }
  retangulo(52, topo - 3, 76, 5, '#e2607a');
  const sx = 90 + Math.sin(angulo) * 38;
  const sy = topo + Math.cos(angulo) * 48;
  for (const d of [-8, 8]) {
    for (let i = 0; i <= 20; i++) {
      pixel(90 + d + ((sx - 90) * i) / 20, topo + ((sy - topo) * i) / 20, '#6a6480');
    }
  }
  caixa(Math.round(sx) - 11, Math.round(sy), 22, 5, '#ffcf4a');
  return [Math.round(sx), Math.round(sy)];
}

const FRUTAS = [
  ['#ffb838', '#e07c28', '#ffe070'],
  ['#e2574c', '#a83c48', '#ff9a8a'],
  ['#7cc880', '#4a9458', '#b0e4b0'],
];

export function banca(x, y, tipo) {
  if (tipo === 1) {
    for (const d of [-9, 0, 9]) esfera(x + d, y, 5, 5, FRUTAS[1]);
  } else if (tipo === 2) {
    esfera(x, y - 1, 12, 8, FRUTAS[2]);
    for (let d = -8; d <= 8; d += 5) retangulo(x + d, y - 7, 1, 12, '#336a44');
  } else {
    for (const [dx, dy] of [
      [-8, 1],
      [8, 1],
      [0, -5],
    ])
      esfera(x + dx, y + dy, 6, 5, FRUTAS[0]);
  }
}

export function feira() {
  ceu(0, 0, LARGURA, vista.chao - 8, 'manha');
  retangulo(0, vista.chao - 8, LARGURA, vista.altura, '#b0a8b8');
  for (let y = vista.chao; y < vista.altura; y += 12)
    for (let x = (y % 24) / 2; x < LARGURA; x += 24) retangulo(x, y, 14, 1, '#9a92a4');
  // toldo listrado
  const t = vista.chao - 100;
  for (let x = 6, i = 0; x < 174; x += 12, i++) {
    const cor = i % 2 ? '#f4f0fa' : '#e2607a';
    retangulo(x, t, 12, 16, cor);
    elipse(x + 6, t + 16, 5, 3, cor);
  }
  for (const x of [10, 168]) retangulo(x, t + 14, 3, 80, '#8a5a40');
  // balcão com as frutas
  retangulo(10, vista.chao - 40, 160, 7, '#c28c60');
  retangulo(10, vista.chao - 33, 160, 26, '#8f5c3e');
  for (let x = 14; x < 168; x += 20) retangulo(x, vista.chao - 33, 1, 26, '#7a4a30');
  [34, 90, 146].forEach((x, i) => banca(x, vista.chao - 46, i));
}

export function galinha(x, y, pulo = 0, vira = 1) {
  const yy = y - pulo;
  elipse(x, y + 1, 8, 2, 'rgba(30,10,40,.22)');
  for (const d of [-3, 2]) retangulo(x + d, yy - 4, 1, 5, '#ffb838');
  esfera(x, yy - 9, 8, 6, ['#f8f4fa', '#c8c0d4', '#ffffff']);
  esfera(x + 6 * vira, yy - 16, 4, 4, ['#f8f4fa', '#c8c0d4', '#ffffff']);
  retangulo(x + 5 * vira, yy - 22, 3, 3, '#e2457a');
  retangulo(x + (vira > 0 ? 10 : -12), yy - 16, 3, 2, '#ffb838');
  pixel(x + 7 * vira, yy - 17, '#2a1830');
  retangulo(x - 9 * vira - 1, yy - 14, 3, 5, '#c8c0d4');
}

export function sitio() {
  ceu(0, 0, LARGURA, vista.chao - 8, 'dia');
  // morro e casinha
  elipse(44, vista.chao - 8, 80, 34, '#7aac58');
  retangulo(114, vista.chao - 66, 46, 38, '#f4e4c8');
  for (let k = 0; k < 14; k++)
    retangulo(108 + k * 2.2, vista.chao - 66 - k, 58 - k * 4.4, 1, '#c25a3c');
  retangulo(130, vista.chao - 48, 12, 20, '#8a5a40');
  retangulo(147, vista.chao - 56, 9, 9, '#8fd0f4');
  gramado('#c09468', '#a87c50');
  arvore(12, vista.chao - 4, 20);
  // cerca
  for (let x = 4; x < LARGURA; x += 22) retangulo(x, vista.chao - 26, 4, 24, '#8a5a40');
  for (const y of [vista.chao - 22, vista.chao - 12]) retangulo(0, y, LARGURA, 3, '#a8764c');
}

export function praia() {
  ceu(0, 0, LARGURA, vista.chao - 40, 'dia');
  retangulo(0, vista.chao - 40, LARGURA, 34, '#3fa8d0');
  for (let i = 0; i < 26; i++) {
    const x = (ruido(i) * LARGURA + relogio.quadro / 6) % (LARGURA + 10);
    retangulo(x - 5, vista.chao - 38 + ruido(i + 5) * 28, 6, 1, '#9fdcf0');
  }
  const onda = Math.round(Math.sin(relogio.quadro / 24) * 3);
  retangulo(0, vista.chao - 8 + onda, LARGURA, 4, '#f4fbff');
  retangulo(0, vista.chao - 4 + onda, LARGURA, vista.altura, '#f0d4a0');
  for (let i = 0; i < 90; i++) {
    pixel(
      ruido(i + 20) * LARGURA,
      vista.chao + 6 + ruido(i) * (vista.altura - vista.chao),
      '#d8b478',
    );
  }
  // guarda-sol
  retangulo(150, vista.chao - 40, 2, 62, '#e8e4ec');
  for (let k = 0; k < 14; k++) {
    for (let x = -k * 2; x <= k * 2; x++) {
      pixel(151 + x, vista.chao - 54 + k, Math.floor((x + 40) / 9) % 2 ? '#f4f0fa' : '#e2607a');
    }
  }
}

/** Castelinho de areia que cresce a cada toque (0 a 5). */
export function castelo(x, y, nivel) {
  const areia = ['#e0b870', '#b89050', '#f4d494'];
  if (nivel < 1) return;
  caixa(x - 18, y - 9, 36, 9, areia[0]);
  if (nivel >= 2) for (const d of [-18, 8]) caixa(x + d, y - 20, 10, 12, areia[0]);
  if (nivel >= 3) caixa(x - 7, y - 24, 14, 16, areia[2]);
  if (nivel >= 4) for (let d = -18; d < 18; d += 6) retangulo(x + d, y - 12, 3, 3, areia[2]);
  if (nivel >= 5) {
    retangulo(x, y - 36, 1, 12, '#8a5a40');
    retangulo(x + 1, y - 36, 8, 5, '#e2457a');
  }
  retangulo(x - 3, y - 6, 6, 6, areia[1]);
}

export function restaurante() {
  retangulo(0, 0, LARGURA, vista.chao, '#4a2848');
  for (let y = 8; y < vista.chao - 30; y += 14)
    for (let x = y % 28 ? 6 : 13; x < LARGURA; x += 14) pixel(x, y, '#6a3c60');
  // janela grande pra cidade
  retangulo(33, vista.chao - 106, 114, 62, '#c8a0b8');
  ceu(36, vista.chao - 103, 108, 56, 'noite');
  for (let i = 0; i < 9; i++) {
    const h = 12 + ruido(i) * 22;
    retangulo(36 + i * 12, vista.chao - 47 - h, 12, h, '#1c1838');
    for (let j = 4; j < h - 3; j += 6) {
      if (ruido(i * 9 + j) > 0.4) retangulo(39 + i * 12, vista.chao - 47 - h + j, 3, 2, '#ffd878');
    }
  }
  retangulo(89, vista.chao - 103, 2, 56, '#c8a0b8');
  retangulo(0, vista.chao - 24, LARGURA, 28, '#3a2038');
  retangulo(0, vista.chao + 4, LARGURA, vista.altura, '#5a3838');
  for (let x = 0; x < LARGURA; x += 16) retangulo(x, vista.chao + 4, 1, vista.altura, '#4a2c30');
}

export function mesaDeJantar(x, y) {
  retangulo(x - 28, y, 56, 5, '#ffffff');
  retangulo(x - 28, y + 5, 56, 18, '#c23c48');
  retangulo(x + 16, y + 5, 12, 18, '#9c2c3c');
  for (const d of [-17, 17]) {
    elipse(x + d, y, 8, 2, '#e8e0d0');
    elipse(x + d, y - 1, 4, 1, '#d8922a');
  }
  retangulo(x - 1, y - 12, 3, 12, '#f8f0e6');
  elipse(x, y - 15 + (((relogio.quadro / 4) | 0) % 2), 1, 3, '#ffd34d');
}
