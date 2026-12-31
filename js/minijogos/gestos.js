/** Gestos básicos reaproveitados pelas tarefas: arrastar, esfregar e girar. */
import { instruir } from '../ui/dialogo.js';
import { jogo } from '../nucleo/estado.js';
import { distancia, errou, tarefa } from './base.js';
import { relogio } from '../nucleo/relogio.js';
import { vista } from '../nucleo/tela.js';
import { elipse, pixel, ruido } from '../nucleo/desenho.js';
import { tocarSom } from '../audio/efeitos.js';
import { barra } from '../ui/guia.js';

export function arrastar(quem, texto, desenhaObj, de, para, { lento, raio = 24, alvo } = {}) {
  instruir(quem, texto);
  jogo.guia = [de[0], de[1], 'arrasta', para[0], para[1]];
  return tarefa((fim) => {
    let x = de[0],
      y = de[1],
      h = false,
      m = null,
      t0 = 0,
      tremor = 0;
    const volta = (msg) => {
      h = false;
      x = de[0];
      y = de[1];
      tremor = 14;
      errou();
      if (msg) instruir(quem, msg);
    };
    return {
      toque(a, b) {
        if (distancia(a, b, x, y) < 28) {
          h = true;
          m = [a, b, relogio.quadro];
          t0 = relogio.quadro;
        }
      },
      move(a, b) {
        if (!h) return;
        if (lento && relogio.quadro - m[2] >= 3) {
          if (distancia(a, b, m[0], m[1]) > 15)
            return volta('Rápido demais, abriu o olho. De novo, bem devagar.');
          m = [a, b, relogio.quadro];
        }
        x = a;
        y = b;
      },
      solta() {
        if (!h) return;
        h = false;
        if (distancia(x, y, ...para) > raio) {
          x = de[0];
          y = de[1];
        } else if (lento && relogio.quadro - t0 < 20) volta('Calma... leva mais devagar.');
        else {
          x = para[0];
          y = para[1];
          fim();
        }
      },
      passo() {
        if (tremor) tremor--;
      },
      desenha() {
        if (alvo) alvo(...para);
        else if (((relogio.quadro / 8) | 0) % 2) {
          vista.ctx.globalAlpha = 0.5;
          elipse(para[0], para[1] + 8, 16, 5, '#ffffff');
          vista.ctx.globalAlpha = 1;
        }
        desenhaObj(x + (tremor ? (relogio.quadro % 2 ? 2 : -2) : 0), y, h);
      },
    };
  });
}

export function esfregar(quem, texto, area, { marca = '#ffffff', desenha } = {}) {
  instruir(quem, texto);
  const [cx, cy, rx, ry] = area;
  jogo.guia = [cx - rx / 2, cy, 'arrasta', cx + rx / 2, cy];
  return tarefa((fim) => {
    let h = null,
      p = 0;
    const bolhas = [];
    return {
      toque(x, y) {
        h = [x, y];
      },
      solta() {
        h = null;
      },
      move(x, y) {
        if (!h) return;
        const d = distancia(x, y, ...h);
        h = [x, y];
        if (Math.abs(x - cx) < rx && Math.abs(y - cy) < ry) {
          p += d * 0.28;
          if (relogio.quadro % 3 === 0) {
            bolhas.push([
              x + ruido(relogio.quadro) * 10 - 5,
              y + ruido(relogio.quadro + 1) * 10 - 5,
              (2 + ruido(relogio.quadro + 2) * 3) | 0,
            ]);
            tocarSom(marca === '#ffffff' ? 'agua' : 'rolo');
          }
          if (p >= 100) {
            p = 100;
            fim();
          }
        }
      },
      desenha() {
        for (const [x, y, r] of bolhas.slice(-40)) {
          elipse(x, y, r, r, marca);
          pixel(x - 1, y - 1, '#cfe8ff');
        }
        if (desenha) desenha(p);
        barra(p);
      },
    };
  });
}

export function circulos(quem, texto, cx, cy, { raio = 18, desenha } = {}) {
  instruir(quem, texto);
  jogo.guia = [cx, cy, 'gira', raio];
  return tarefa((fim) => {
    let u = null,
      p = 0,
      d = null,
      ang = 0;
    const a = (x, y) => Math.atan2(y - cy, x - cx);
    return {
      toque(x, y) {
        u = a(x, y);
        d = [x, y];
      },
      solta() {
        u = null;
        d = null;
      },
      move(x, y) {
        if (u == null) return;
        const n = a(x, y),
          dif = Math.abs(Math.atan2(Math.sin(n - u), Math.cos(n - u)));
        u = n;
        d = [x, y];
        ang = n;
        if (distancia(x, y, cx, cy) < raio * 3) {
          p += dif * 3.6;
          if (p >= 100) {
            p = 100;
            fim();
          }
        }
      },
      desenha() {
        if (desenha) desenha(p, ang);
        if (d) {
          vista.ctx.globalAlpha = 0.4;
          elipse(d[0], d[1], 7, 7, '#ffffff');
          vista.ctx.globalAlpha = 1;
        }
        barra(p);
      },
    };
  });
}
