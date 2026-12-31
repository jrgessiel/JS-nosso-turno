/** Momentos com as crianças: brinquedos, cadê-achou e os primeiros passos. */
import { vista } from '../nucleo/tela.js';
import { caixa, desenharImagem, elipse, esfera, pixel, retangulo } from '../nucleo/desenho.js';
import { escrever } from '../arte/fonte.js';
import { cenario, jogo } from '../nucleo/estado.js';
import { sala } from '../cenarios/casa.js';
import { save } from '../sistemas/save.js';
import { bebe } from '../arte/personagens/bebe.js';
import { arrastar } from './gestos.js';
import { instruir } from '../ui/dialogo.js';
import { adulto } from '../arte/personagens/adulto.js';
import { PELE } from '../arte/personagens/paleta.js';
import { tarefa } from './base.js';
import { relogio } from '../nucleo/relogio.js';
import { tocarSom } from '../audio/efeitos.js';
import { flutua } from '../ui/efeitos.js';

export async function guardarBrinquedos(quantos = 4) {
  const fora = [0, 1, 2, 3].slice(0, quantos),
    onde = [
      [34, vista.chao + 30],
      [74, vista.chao + 14],
      [112, vista.chao + 34],
      [50, vista.chao - 6],
    ];
  const brinq = (i, x, y) => {
    if (i === 0) {
      esfera(x, y, 9, 9, ['#e2607a', '#a83c58', '#ffb0c0']);
      retangulo(x - 9, y - 1, 19, 3, '#ffd44a');
    } else if (i === 1) {
      esfera(x, y, 7, 7, ['#c8945c', '#9c6c40', '#ecc090']);
      esfera(x - 5, y - 6, 3, 3, ['#c8945c', '#9c6c40', '#ecc090']);
      esfera(x + 5, y - 6, 3, 3, ['#c8945c', '#9c6c40', '#ecc090']);
      pixel(x - 2, y - 1, '#2a1830');
      pixel(x + 2, y - 1, '#2a1830');
    } else if (i === 2) {
      retangulo(x - 10, y - 4, 20, 9, '#4fb0d8');
      retangulo(x - 4, y - 10, 9, 6, '#4fb0d8');
      elipse(x - 6, y + 6, 3, 3, '#2a1830');
      elipse(x + 6, y + 6, 3, 3, '#2a1830');
    } else {
      retangulo(x - 8, y - 8, 16, 16, '#7cc880');
      retangulo(x - 8, y - 8, 16, 3, '#b0e4b0');
      escrever('A', x, y - 3, '#1c5c30', { al: 'c' });
    }
  };
  const cx = 146,
    cy = vista.chao + 4;
  for (const i of [...fora]) {
    cenario(
      () => {
        sala('tarde', save.casa);
        caixa(cx - 24, cy - 14, 48, 30, '#1a1028');
        caixa(cx - 23, cy - 13, 46, 28, '#d9a870');
        retangulo(cx - 23, cy - 13, 46, 5, '#f0c890');
        for (const k of fora) if (k !== i) brinq(k, ...onde[k]);
        desenharImagem(bebe(i % 2 ? 'ellie' : 'joel', 'sentado', 'riso'), 8, vista.chao + 8, 1);
      },
      { musica: 'casa' },
    );
    await arrastar('lucas', 'Guarde os brinquedos na caixa.', (x, y) => brinq(i, x, y), onde[i], [
      cx,
      cy - 8,
    ]);
    fora.splice(fora.indexOf(i), 1);
  }
}

export function cadeAchou(quem) {
  instruir(quem, 'Segure para esconder o rosto. Solte quando ela olhar!');
  jogo.guia = [90, vista.chao - 30, 'segura'];
  let h = false,
    n = 0,
    olha = false,
    rindo = 0,
    t0 = 0;
  cenario(
    () => {
      sala('dia', save.casa);
      // o adulto fica bem perto, abaixado na altura de quem está no chão
      const perto = adulto(quem, { ex: h ? '' : 'riso', chapeu: '' });
      desenharImagem(perto, 4, vista.chao - 86, 2);
      if (h) {
        const [pele, sombra] = PELE[quem];
        for (const x of [20, 44]) {
          caixa(x, vista.chao - 66, 22, 22, pele);
          for (let d = 5; d < 18; d += 6) retangulo(x + d, vista.chao - 66, 1, 12, sombra);
        }
      }
      desenharImagem(
        bebe('ellie', 'sentado', rindo ? 'riso' : olha ? 'o' : 'dorme'),
        112,
        vista.chao - 22,
        2,
      );
      if (olha && !rindo)
        escrever('!', 134, vista.chao - 34, '#ffd44a', { al: 'c', e: 2, sombra: '#1a1028' });
      for (let i = 0; i < 3; i++)
        elipse(72 + i * 12, vista.alturaCena - 14, 4, 4, i < n ? '#ffd44a' : '#ffffff77');
    },
    { musica: 'casa' },
  );
  return tarefa((fim) => ({
    toque() {
      h = true;
      t0 = relogio.quadro;
    },
    solta() {
      if (!h) return;
      h = false;
      if (olha) {
        n++;
        rindo = 30;
        olha = false;
        tocarSom('riso');
        flutua('ACHOU!', 90, vista.chao - 56, '#ffd44a');
        if (n >= 3) fim();
      } else flutua('espera ela olhar', 90, vista.chao - 44);
    },
    passo() {
      if (rindo) rindo--;
      if (h && relogio.quadro - t0 > 24 + n * 9) olha = true;
      if (!h) olha = false;
    },
  }));
}

export function passinhos() {
  const p = [0, 0];
  instruir('juntos', 'Chamem os gêmeos: cada um toca no seu lado.');
  jogo.guia = [34, vista.chao + 20, 'toca'];
  return tarefa((fim) => ({
    toque(x, y) {
      if (y > vista.alturaCena) return;
      const i = x < 90 ? 0 : 1;
      if (p[i] < 5) {
        p[i]++;
        tocarSom('passo');
        flutua(i ? 'vem, Ellie!' : 'vem, Joel!', i ? 136 : 44, vista.chao - 44);
      }
      if (p[0] + p[1] >= 10) fim();
    },
    desenha() {
      const q = ['joel', 'ellie'];
      [0, 1].forEach((i) => {
        const x = i ? 92 + p[i] * 9 : 66 - p[i] * 9;
        desenharImagem(
          bebe(
            q[i],
            p[i] >= 5 ? 'sentado' : p[i] % 2 ? 'anda1' : p[i] ? 'anda2' : 'pe',
            p[i] >= 5 ? 'riso' : '',
          ),
          x,
          vista.chao + 8,
        );
      });
    },
  }));
}
