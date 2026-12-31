/** Tarefas de reforma do quarto: nivelar, martelar, pintar e colar estrelas. */
import { instruir } from '../ui/dialogo.js';
import { jogo } from '../nucleo/estado.js';
import { vista } from '../nucleo/tela.js';
import { distancia, tarefa } from './base.js';
import { caixa, elipse, retangulo } from '../nucleo/desenho.js';
import { tocarSom } from '../audio/efeitos.js';
import { faiscas, flutua, vibra } from '../ui/efeitos.js';
import { relogio } from '../nucleo/relogio.js';
import { barra } from '../ui/guia.js';
import { escrever } from '../arte/fonte.js';

export function nivelar(prat) {
  instruir('larissa', 'Arraste a ponta da prateleira até a bolha ficar no meio.');
  jogo.guia = [146, vista.chao - 42, 'arrasta', 146, vista.chao - 58];
  return tarefa((fim) => {
    let h = null;
    return {
      toque(x, y) {
        if (x > 96 && y > vista.chao - 84 && y < vista.chao - 10) h = [y, prat.inc];
      },
      move(x, y) {
        if (h) {
          prat.inc = Math.max(-12, Math.min(12, h[1] + (y - h[0]) / 1.6));
          prat.inc = Math.round(prat.inc * 2) / 2;
        }
      },
      solta() {
        if (h && Math.abs(prat.inc) <= 1.5) {
          prat.inc = 0;
          fim();
        }
        h = null;
      },
      desenha() {
        const b = Math.max(-14, Math.min(14, -prat.inc * 1.6));
        caixa(108, vista.chao - 30, 42, 11, '#1a1028');
        caixa(109, vista.chao - 29, 40, 9, '#ffd44a');
        retangulo(113, vista.chao - 27, 32, 5, '#f4fce8');
        retangulo(123, vista.chao - 27, 1, 5, '#3a3050');
        retangulo(134, vista.chao - 27, 1, 5, '#3a3050');
        elipse(129 + b, vista.chao - 25, 4, 2, Math.abs(prat.inc) <= 1.5 ? '#3fbe6a' : '#e8744c');
      },
    };
  });
}

export function martelar(pregos) {
  instruir('lucas', 'Três marteladas em cada prego.');
  jogo.guia = [pregos[0].x, pregos[0].y - 6, 'toca'];
  return tarefa((fim) => {
    let bate = 0,
      onde = null;
    return {
      toque(x, y) {
        const p = pregos.find((p) => p.n < 3 && distancia(x, y, p.x, p.y - 4) < 14);
        if (!p) return;
        p.n++;
        bate = 7;
        onde = p;
        tocarSom('martelo');
        vibra(20);
        flutua('toc!', p.x, p.y - 22, '#fff0a0');
        if (pregos.every((p) => p.n >= 3)) fim();
      },
      passo() {
        if (bate) bate--;
      },
      desenha() {
        for (const p of pregos) {
          const h = 12 - p.n * 3.5;
          retangulo(p.x - 1, p.y - h, 2, h, '#8a90a8');
          retangulo(p.x - 3, p.y - h - 2, 6, 2, '#e8ecf8');
          if (p.n < 3 && ((relogio.quadro / 10) | 0) % 2) {
            vista.ctx.globalAlpha = 0.4;
            elipse(p.x, p.y - h - 1, 7, 5, '#ffffff');
            vista.ctx.globalAlpha = 1;
          }
        }
        if (onde) {
          const up = bate > 3 ? 0 : -10;
          retangulo(onde.x - 9, onde.y - 20 + up, 14, 8, '#6a6e88');
          retangulo(onde.x - 9, onde.y - 20 + up, 14, 2, '#a8acc4');
          retangulo(onde.x - 2, onde.y - 12 + up, 4, 18, '#8a5a40');
        }
      },
    };
  });
}

export function pintar(tinta) {
  instruir('lucas', 'Passe o rolo na parede que está no reboco.');
  jogo.guia = [118, vista.chao - 88, 'arrasta', 160, vista.chao - 30];
  const total = tinta.length * tinta[0].length;
  return tarefa((fim) => {
    let r = null;
    const p = (x, y) => {
      r = [x, y];
      tinta.forEach((l, j) =>
        l.forEach((v, i) => {
          if (!v && distancia(x, y, 105 + i * 10, vista.chao - 95 + j * 10) < 14) {
            l[i] = 1;
            if (relogio.quadro % 3 === 0) tocarSom('rolo');
          }
        }),
      );
      if (tinta.flat().filter(Boolean).length >= total * 0.9) {
        tinta.forEach((l) => l.fill(1));
        r = null;
        fim();
      }
    };
    return {
      toque: p,
      move(x, y) {
        if (r) p(x, y);
      },
      solta() {
        r = null;
      },
      desenha() {
        if (r) {
          const [x, y] = r;
          retangulo(x - 9, y - 6, 18, 11, '#1a1028');
          retangulo(x - 8, y - 5, 16, 9, '#cbb6e0');
          retangulo(x - 8, y - 5, 16, 2, '#e8daf8');
          retangulo(x, y + 5, 2, 8, '#8a90a8');
          retangulo(x - 1, y + 13, 4, 12, '#8a5a40');
        }
        barra((tinta.flat().filter(Boolean).length / total / 0.9) * 100);
      },
    };
  });
}

export function colarEstrelas(lista, n = 5) {
  instruir('larissa', 'Toque na parede para colar ' + n + ' estrelas onde você quiser.');
  jogo.guia = [130, vista.chao - 70, 'toca'];
  return tarefa((fim) => ({
    toque(x, y) {
      if (y < 34 || y > vista.chao - 12 || lista.length >= n) return;
      lista.push([Math.round(x), Math.round(y)]);
      faiscas(x, y);
      tocarSom('brilho');
      if (lista.length >= n) fim();
    },
    desenha() {
      escrever(lista.length + ' de ' + n, 90, vista.alturaCena - 14, '#ffffff', {
        al: 'c',
        sombra: '#1a1028',
      });
    },
  }));
}
