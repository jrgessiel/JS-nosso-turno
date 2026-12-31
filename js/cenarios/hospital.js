/** Consultório, sala de espera e sala de parto. */
import { escrever } from '../arte/fonte.js';
import { brilho, janela, xadrez } from './elementos.js';
import { caixa, elipse, retangulo } from '../nucleo/desenho.js';
import { relogio } from '../nucleo/relogio.js';
import { LARGURA, vista } from '../nucleo/tela.js';

export function hospital(tipo) {
  retangulo(0, 0, LARGURA, vista.chao, '#d4ece8');
  retangulo(0, vista.chao - 42, LARGURA, 4, '#4cb0a0');
  retangulo(0, vista.chao - 38, LARGURA, 38, '#c0e0dc');
  xadrez(vista.chao, '#d4d6e4', '#c2c4d6');
  retangulo(52, vista.chao - 112, 76, 14, '#2a6f8c');
  escrever('MATERNIDADE', 90, vista.chao - 108, '#ffffff', { al: 'c' });
  retangulo(16, vista.chao - 104, 8, 20, '#e2457a');
  retangulo(10, vista.chao - 98, 20, 8, '#e2457a');
  if (tipo === 'espera') {
    for (const x of [34, 62, 90, 118]) {
      retangulo(x, vista.chao - 18, 24, 6, '#4cb0a0');
      retangulo(x, vista.chao - 36, 24, 16, '#66c4b4');
      retangulo(x + 2, vista.chao - 12, 3, 18, '#8a86a0');
      retangulo(x + 19, vista.chao - 12, 3, 18, '#8a86a0');
    }
    elipse(150, vista.chao - 70, 10, 10, '#ffffff');
    retangulo(149, vista.chao - 77, 2, 8, '#2a1830');
    retangulo(150, vista.chao - 71, Math.cos(relogio.quadro / 15) * 6, 1, '#e2457a');
  } else if (tipo !== 'parto') {
    janela(140, vista.chao - 92, 28, 26, 'dia', null);
  } else {
    retangulo(10, vista.chao - 80, 40, 56, '#8a86a0');
    retangulo(13, vista.chao - 77, 34, 26, '#10202c');
    for (let i = 0; i < 32; i++) {
      const v = ((i + relogio.quadro / 2) | 0) % 16;
      retangulo(
        14 + i,
        vista.chao - 64 + (v === 7 ? -9 : v === 8 ? 6 : 0),
        1,
        v === 7 || v === 8 ? 9 : 1,
        '#5cf08c',
      );
    }
    retangulo(150, 0, 2, vista.chao - 96, '#8a86a0');
    caixa(134, vista.chao - 96, 34, 9, '#c0c4d8');
    retangulo(138, vista.chao - 87, 26, 3, '#fff8d8');
    brilho(151, vista.chao - 80, 26, '220,235,255', 0.05);
  }
}

export function camaHospital(x, y) {
  retangulo(x, y, 90, 10, '#4cb0a0');
  retangulo(x, y - 6, 90, 7, '#f8f8ff');
  retangulo(x, y - 16, 22, 11, '#ffffff');
  retangulo(x + 4, y + 10, 4, 16, '#8a86a0');
  retangulo(x + 80, y + 10, 4, 16, '#8a86a0');
  retangulo(x - 4, y - 24, 4, 44, '#8a86a0');
  retangulo(x + 90, y - 8, 4, 28, '#8a86a0');
}
