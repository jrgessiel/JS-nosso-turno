/** Momentos de saúde e de casal: teste, ultrassom, respiração, mamada, arroto e ninar. */
import { contar } from '../sistemas/conquistas.js';
import { escrever } from '../arte/fonte.js';
import { tocarSom } from '../audio/efeitos.js';
import { nota } from '../audio/motor.js';
import { frequencia } from '../audio/musica.js';
import { coracao } from '../cenarios/moveis.js';
import { errou, distancia, tarefa } from './base.js';
import { caixa, elipse, pixel, retangulo } from '../nucleo/desenho.js';
import { DEDOS, jogo } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { LARGURA, PAINEL, vista } from '../nucleo/tela.js';
import { instruir } from '../ui/dialogo.js';
import { faiscas, flutua, vibra } from '../ui/efeitos.js';
import { barra } from '../ui/guia.js';
import { COR, NOMES } from '../ui/identidade.js';

export function testeGravidez() {
  instruir('larissa', 'Segure o dedo na tela enquanto o teste fica pronto.');
  jogo.guia = [90, vista.chao - 20, 'segura'];
  return tarefa((fim) => {
    let p = 0,
      h = false;
    const y = vista.chao - 30;
    return {
      toque() {
        h = true;
      },
      solta() {
        h = false;
      },
      passo() {
        if (h) {
          p += 1.6;
          if (relogio.quadro % 20 === 0) tocarSom('coracao');
          if (p >= 100) {
            p = 100;
            fim();
          }
        }
      },
      desenha() {
        retangulo(0, 0, LARGURA, vista.alturaCena, 'rgba(30,14,50,.45)');
        caixa(29, y - 17, 122, 36, '#1a1028');
        caixa(30, y - 16, 120, 34, '#fbf1e0');
        retangulo(34, y - 12, 28, 26, '#2fa08c');
        retangulo(36, y - 10, 24, 4, '#90e4d0');
        retangulo(74, y - 9, 52, 19, '#8a90a8');
        retangulo(75, y - 8, 50, 17, '#e8f4f8');
        if (p > 35) {
          vista.ctx.globalAlpha = Math.min(1, (p - 35) / 30);
          retangulo(88, y - 7, 4, 15, '#e2457a');
          vista.ctx.globalAlpha = 1;
        }
        if (p > 70) {
          vista.ctx.globalAlpha = Math.min(1, (p - 70) / 30);
          retangulo(104, y - 7, 4, 15, '#e2457a');
          vista.ctx.globalAlpha = 1;
        }
        barra(p);
      },
    };
  });
}

export function ultrassom() {
  instruir('lucas', 'Passe o aparelho devagar e procure o coraçãozinho.');
  const y0 = 34,
    h = vista.alturaCena - 58,
    pts = [
      [62, y0 + h * 0.4],
      [116, y0 + h * 0.68],
    ],
    ach = [0, 0];
  jogo.guia = [46, y0 + 30, 'arrasta', 130, y0 + h - 30];
  return tarefa((fim) => {
    let d = null;
    return {
      toque(x, y) {
        d = [x, y];
      },
      move(x, y) {
        if (d) d = [x, y];
      },
      solta() {
        d = null;
      },
      passo() {
        pts.forEach(([a, b], i) => {
          if (d && distancia(...d, a, b) < 20 && ach[i] < 30) {
            ach[i]++;
            if (ach[i] % 9 === 1) tocarSom('coracao');
            if (ach[i] === 30) {
              faiscas(a, b);
              vibra(40);
            }
          }
        });
        if (relogio.quadro % 24 === 0 && ach.some((v) => v >= 30)) tocarSom('coracao');
        if (ach.every((v) => v >= 30)) fim();
      },
      desenha() {
        retangulo(0, 0, LARGURA, vista.alturaCena, '#b8dcd8');
        caixa(10, 26, 160, h + 16, '#1a1028');
        caixa(11, 27, 158, h + 14, '#54506a');
        retangulo(18, y0, 144, h, '#0b0a16');
        for (let j = 2; j < h - 2; j += 3) {
          const meia = 14 + j * 0.55;
          for (let x = 90 - Math.min(meia, 70); x < 90 + Math.min(meia, 70); x += 3)
            pixel(
              x + (j % 7),
              y0 + j,
              ['#1c2234', '#2c364c', '#3c4a62'][
                Math.floor(x * 13 + j * 7 + relogio.quadro / 3) % 3
              ] || '#1c2234',
            );
        }
        pts.forEach(([a, b], i) => {
          const perto = d ? Math.max(0, 1 - distancia(...d, a, b) / 44) : 0,
            v = Math.max(perto * 0.7, ach[i] / 30);
          if (v > 0.15) {
            vista.ctx.globalAlpha = v;
            elipse(a, b, 17, 13, '#5a6c88');
            elipse(a - 5, b - 2, 8, 8, '#a8bcd0');
            elipse(a + 6, b + 3, 7, 5, '#8298b4');
            vista.ctx.globalAlpha = 1;
          }
          if (ach[i] >= 30) {
            const s = ((relogio.quadro / 9) | 0) % 2;
            coracao(a + 4, b - 4 - s, '#ff5d7a');
          } else if (ach[i] > 0) retangulo(a - 10, b + 16, ach[i] * 0.66, 2, '#ff5d7a');
        });
        if (d) {
          vista.ctx.globalAlpha = 0.35;
          elipse(d[0], d[1], 9, 9, '#ffffff');
          vista.ctx.globalAlpha = 1;
          elipse(d[0], d[1], 3, 3, '#ffffff');
        }
        const n = ach.filter((v) => v >= 30).length;
        escrever(n + (n === 1 ? ' coração' : ' corações'), 90, vista.alturaCena - 14, '#2a1830', {
          al: 'c',
        });
      },
    };
  });
}

export function juntos(texto) {
  instruir('juntos', texto);
  return tarefa((fim) => {
    let p = 0;
    const y = vista.alturaCena + PAINEL - 30,
      alvos = [
        [44, y, 'lucas'],
        [136, y, 'larissa'],
      ],
      mouse = [0, 0];
    const apertado = (i) =>
      mouse[i] ||
      [...DEDOS.values()].some(
        (d) => d[2] !== 'mouse' && distancia(d[0], d[1], alvos[i][0], y) < 30,
      );
    return {
      toque(x, yy, e) {
        if (e.pointerType === 'mouse')
          alvos.forEach(([a], i) => {
            if (distancia(x, yy, a, y) < 30) mouse[i] ^= 1;
          });
      },
      passo() {
        if (apertado(0) && apertado(1)) {
          p += 2.2;
          if (relogio.quadro % 12 === 0) {
            tocarSom('coracao');
            vibra(20);
          }
        } else p = Math.max(0, p - 3);
        if (p >= 100) fim();
      },
      painel() {
        alvos.forEach(([a, , q], i) => {
          const on = apertado(i),
            c = y + 3;
          elipse(a, c, 21, 21, '#1a1028');
          elipse(a, c, 20, 20, on ? '#ffffff' : '#fbf1e0');
          elipse(a, c, 18, 18, COR[q]);
          // o progresso dá a volta nos dois círculos
          for (let k = 0; k < 20; k++) {
            const r = (k / 20) * 6.283 - 1.571;
            retangulo(
              a + Math.cos(r) * 24 - 1,
              c + Math.sin(r) * 24 - 1,
              3,
              3,
              k * 5 < p ? '#ffd44a' : '#4a3a68',
            );
          }
          escrever(NOMES[q], a, c - 3, '#ffffff', { al: 'c', sombra: '#1a1028' });
        });
      },
    };
  }).then((resultado) => {
    if (!resultado.pulou) contar('juntos');
    return resultado;
  });
}

export function respirar(vezes = 3) {
  instruir('juntos', 'Segure para puxar o ar. Solte devagar para soltar.');
  jogo.guia = [90, vista.chao - 30, 'segura'];
  return tarefa((fim) => {
    let h = false,
      r = 0,
      cheio = false,
      n = 0;
    const cy = vista.chao - 46;
    return {
      toque() {
        h = true;
      },
      solta() {
        h = false;
      },
      passo() {
        r = Math.max(0, Math.min(30, r + (h ? 0.75 : -0.6)));
        if (r >= 30 && !cheio) {
          cheio = true;
          tocarSom('ar', false);
        }
        if (h && relogio.quadro % 45 === 0 && !cheio) tocarSom('ar', true);
        if (cheio && r <= 0) {
          cheio = false;
          n++;
          if (n >= vezes) fim();
        }
      },
      desenha() {
        retangulo(0, 0, LARGURA, vista.alturaCena, 'rgba(30,30,80,.55)');
        vista.ctx.globalAlpha = 0.5;
        elipse(90, cy, 46, 46, '#6a78c0');
        vista.ctx.globalAlpha = 1;
        elipse(90, cy, 14 + r, 14 + r, '#3fae98');
        elipse(90 - 4, cy - 5, 8 + r * 0.5, 8 + r * 0.5, '#66cab4');
        escrever(cheio ? 'agora solte...' : h ? 'puxe o ar...' : 'segure', 90, cy - 3, '#ffffff', {
          al: 'c',
          sombra: '#1a4038',
        });
        for (let i = 0; i < vezes; i++)
          elipse(78 + i * 12, cy + 58, 4, 4, i < n ? '#ffd44a' : '#ffffff55');
      },
    };
  });
}

export function ninar(quem, quemBebe, { inicio = 0 } = {}) {
  instruir(quem, 'Siga o coração com o dedo, no ritmo do balanço.');
  const by = vista.chao - 72;
  jogo.guia = [90, by, 'arrasta', 140, by];
  return tarefa((fim) => {
    let d = null,
      p = inicio,
      fase = 0;
    const hx = () => 90 + Math.sin(fase) * 52;
    const m = {
      toque(x, y) {
        d = [x, y];
      },
      move(x, y) {
        if (d) d = [x, y];
      },
      solta() {
        d = null;
      },
      balanco: 0,
      passo() {
        fase += 0.075;
        const bom = d && Math.abs(d[0] - hx()) < 26;
        m.balanco = Math.round(Math.sin(fase) * 4);
        m.p = p;
        if (bom) {
          p += 0.5;
          if (relogio.quadro % 30 === 0)
            nota(frequencia(76 + [0, 3, 7][((relogio.quadro / 30) | 0) % 3]), 0.6, { vol: 0.08 });
        }
        if (p >= 100) fim();
      },
      desenha() {
        retangulo(30, by, 120, 2, '#ffffff55');
        coracao(hx(), by - 4, d && Math.abs(d[0] - hx()) < 26 ? '#ffd44a' : '#ff5d7a');
        if (d) {
          vista.ctx.globalAlpha = 0.45;
          elipse(d[0], by, 6, 6, '#ffffff');
          vista.ctx.globalAlpha = 1;
        }
        barra(p);
      },
    };
    return m;
  });
}

export function mamar() {
  instruir('larissa', 'Segure enquanto ele mama. Solte quando ele parar.');
  jogo.guia = [130, vista.alturaCena - 40, 'segura'];
  return tarefa((fim) => {
    let h = false,
      p = 0;
    const y = vista.alturaCena - 36;
    return {
      toque() {
        h = true;
      },
      solta() {
        if (!h) return;
        h = false;
        if (p >= 100) fim();
        else {
          errou();
          instruir('larissa', 'Ele ainda quer mais. Segure de novo.');
        }
      },
      passo() {
        if (h && p < 100) {
          p += 1;
          if (relogio.quadro % 14 === 0) {
            tocarSom('glub');
            flutua('glub', 64, vista.chao - 34, '#bfe8ff');
          }
          if (p >= 100) {
            instruir('larissa', 'Ele parou. Pode soltar.');
            vibra(30);
          }
        }
      },
      desenha() {
        elipse(130, y, 21, 21, '#1a1028');
        elipse(130, y, 19, 19, p >= 100 ? '#ffd44a' : h ? '#4cc0aa' : '#2fa08c');
        escrever(p >= 100 ? 'solte' : 'segure', 130, y - 3, p >= 100 ? '#3a2410' : '#ffffff', {
          al: 'c',
        });
        barra(p, vista.alturaCena - 70, '#4fb0d8');
      },
    };
  });
}

export function arrotar() {
  instruir('lucas', 'Tapinhas devagar nas costas. Um de cada vez.');
  jogo.guia = [60, vista.chao - 6, 'toca'];
  return tarefa((fim) => {
    let p = 0,
      u = -99;
    return {
      toque(x, y) {
        if (y > vista.alturaCena) return;
        if (relogio.quadro - u < 14) {
          p = Math.max(0, p - 12);
          flutua('mais devagar', x, y - 10, '#ffd0c0');
          errou();
        } else {
          p += 17;
          tocarSom('passo');
          vibra(12);
          flutua('tap', x, y - 10);
        }
        u = relogio.quadro;
        if (p >= 100) {
          p = 100;
          tocarSom('arroto');
          flutua('BURP!', 90, vista.chao - 60, '#ffd44a');
          fim();
        }
      },
      desenha() {
        barra(p);
      },
    };
  });
}
