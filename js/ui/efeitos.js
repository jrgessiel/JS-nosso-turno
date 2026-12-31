/** Retorno visual e tátil: corações, confete, valores flutuantes e vibração. */
import { avisarLembranca } from './avisos.js';
import { escrever } from '../arte/fonte.js';
import { tocarSom } from '../audio/efeitos.js';
import { coracao } from '../cenarios/moveis.js';
import { retangulo, ruido } from '../nucleo/desenho.js';
import { jogo } from '../nucleo/estado.js';
import { LARGURA } from '../nucleo/tela.js';
import { config, salvar, save } from '../sistemas/save.js';

export function coracoes(x, y, n = 8) {
  for (let i = 0; i < n; i++)
    jogo.efeitos.push({
      t: 0,
      v: 36,
      d(t) {
        coracao(
          x + Math.sin(i * 2.4) * (6 + t * 0.6),
          y - t * 1.1 - ((i * 3) % 14) + Math.cos(i) * 4,
          i % 2 ? '#ff5d7a' : '#ff94aa',
        );
      },
    });
}

export function confete(n = 60) {
  for (let i = 0; i < n; i++)
    jogo.efeitos.push({
      t: 0,
      v: 80,
      d(t) {
        const x = ruido(i) * LARGURA + Math.sin(t / 6 + i) * 5,
          y = -10 + t * (2 + ruido(i + 1) * 2.4);
        retangulo(x, y, 2, 3, ['#ffd44a', '#ff5d7a', '#4fb0d8', '#7cc880'][i % 4]);
      },
    });
}

export function faiscas(x, y, c = '#fff0a0') {
  for (let i = 0; i < 10; i++)
    jogo.efeitos.push({
      t: 0,
      v: 14,
      d(t) {
        const a = (i / 10) * 6.28;
        retangulo(x + Math.cos(a) * t * 1.5, y + Math.sin(a) * t * 1.5, 2, 2, c);
      },
    });
}

export function flutua(s, x, y, c = '#ffffff') {
  jogo.efeitos.push({
    t: 0,
    v: 40,
    d(t) {
      escrever(s, x, y - t * 0.6, c, { al: 'c', sombra: '#2a1030' });
    },
  });
}

export function ganhaCoracao(n = 1) {
  save.coracoes += n;
  flutua('+' + n + ' ♥', 34, 30, '#ff94aa');
  tocarSom('brilho');
}

export function dinheiro(v) {
  save.dinheiro = Math.max(0, save.dinheiro + v);
  flutua((v > 0 ? '+' : '-') + 'R$ ' + Math.abs(v), 130, 30, v > 0 ? '#a0f0b8' : '#ffb0a0');
  tocarSom('moeda');
}

export const vibra = (ms) => {
  try {
    if (config.vibra && navigator.vibrate) navigator.vibrate(ms);
  } catch {
    // Aparelho sem vibração.
  }
};

/** Guarda uma foto no diário. */
export function lembrar(id) {
  if (save.lembrancas.includes(id)) return;
  save.lembrancas.push(id);
  salvar();
  avisarLembranca();
}
