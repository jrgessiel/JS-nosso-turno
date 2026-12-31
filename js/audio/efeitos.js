/** Efeitos sonoros sintetizados e a "voz" de cada personagem. */
import { audio, chiado, nota, sequencia } from './motor.js';

export const SONS = {
  toque: () => nota(520, 0.06, { tipo: 'triangle', vol: 0.14, ate: 380 }),
  certo_leve: () => sequencia([523, 784], 0.07, { tipo: 'triangle', vol: 0.14, dur: 0.2 }),
  certo: () => sequencia([523, 659, 784, 1047], 0.09, { tipo: 'triangle', vol: 0.16, dur: 0.35 }),
  errado: () => sequencia([330, 262], 0.16, { tipo: 'triangle', vol: 0.15, dur: 0.3 }),
  martelo: () => {
    nota(150, 0.12, { tipo: 'square', vol: 0.16, ate: 70 });
    chiado(0.07, 2400, { vol: 0.28 });
  },
  rolo: () => chiado(0.14, 700, { vol: 0.12, ate: 1100 }),
  moeda: () => sequencia([988, 1319], 0.07, { tipo: 'square', vol: 0.05, dur: 0.18 }),
  brilho: () => sequencia([1568, 2093, 2637], 0.05, { vol: 0.08, dur: 0.3 }),
  folha: () => chiado(0.1, 3400, { vol: 0.07, ate: 4800 }),
  pagina: () => chiado(0.24, 2600, { vol: 0.16, ate: 5200 }),
  celular: () => sequencia([880, 1175], 0.11, { vol: 0.14, dur: 0.2 }),
  choro: (a) => {
    const f = a ? 520 : 440;
    for (const em of [0, 0.42]) {
      nota(f, 0.36, { tipo: 'sawtooth', vol: 0.03, em, ate: f * 1.3, ataque: 0.08 });
      nota(f * 1.01, 0.36, { tipo: 'triangle', vol: 0.07, em, ate: f * 0.82, ataque: 0.05 });
    }
  },
  arroto: () => {
    nota(110, 0.28, { tipo: 'sawtooth', vol: 0.14, ate: 65 });
    chiado(0.2, 240, { vol: 0.18 });
  },
  glub: () => nota(240, 0.12, { vol: 0.16, ate: 520 }),
  riso: () => sequencia([700, 900, 760, 980], 0.08, { tipo: 'triangle', vol: 0.12, dur: 0.09 }),
  coracao: () => {
    nota(75, 0.14, { vol: 0.45, ate: 45 });
    nota(70, 0.14, { vol: 0.3, em: 0.18, ate: 42 });
  },
  sopro: () => chiado(0.6, 900, { vol: 0.3, ate: 300 }),
  passo: () => chiado(0.07, 500, { vol: 0.16, tipo: 'lowpass' }),
  ar: (s) => chiado(1.4, s ? 350 : 700, { vol: 0.09, ate: s ? 800 : 280 }),
  agua: () => chiado(0.2, 1500, { vol: 0.07, ate: 900 }),
  carro: () => nota(70, 0.5, { tipo: 'sawtooth', vol: 0.05, ate: 90, ataque: 0.1 }),
};

export const tocarSom = (n, a) => {
  if (audio.c && SONS[n]) SONS[n](a);
};

export const TOM = {
  lucas: 190,
  larissa: 430,
  neneco: 150,
  flavia: 340,
  alessandra: 370,
  assis: 135,
  marina: 400,
  cliente: 220,
};

export const tocarVoz = (q) => {
  if (TOM[q])
    nota(TOM[q] * (1 + (Math.random() - 0.5) * 0.12), 0.05, { tipo: 'square', vol: 0.018 });
};
