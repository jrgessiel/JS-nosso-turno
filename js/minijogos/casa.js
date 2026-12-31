/** Tarefas de casa: café, varal e mala da maternidade. */
import { cenario, jogo } from '../nucleo/estado.js';
import { cozinha } from '../cenarios/casa.js';
import { caixa, desenharImagem, pixel, retangulo } from '../nucleo/desenho.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { PELE } from '../arte/personagens/paleta.js';
import { relogio } from '../nucleo/relogio.js';
import { adulto } from '../arte/personagens/adulto.js';
import { instruir } from '../ui/dialogo.js';
import { distancia, errou, tarefa } from './base.js';
import { tocarSom } from '../audio/efeitos.js';
import { barra } from '../ui/guia.js';
import { quintal, roupinha, varal } from '../cenarios/exteriores.js';
import { arrastar } from './gestos.js';
import { faiscas, flutua } from '../ui/efeitos.js';
import { escrever, larguraTexto } from '../arte/fonte.js';

export function passarCafe() {
  cenario(null);
  let p = 0,
    h = false;
  const x = 108;
  cenario(
    () => {
      cozinha('manha');
      retangulo(x - 20, vista.chao - 34, 40, 4, '#5a5470');
      // jarra de vidro
      caixa(x - 16, vista.chao - 62, 32, 28, '#1a1028');
      retangulo(x - 15, vista.chao - 61, 30, 26, '#d8ecf4');
      const n = Math.min(25, p * 0.25);
      retangulo(x - 15, vista.chao - 35 - n, 30, n, '#6b3a22');
      retangulo(x - 15, vista.chao - 35 - n, 30, 2, '#a8683c');
      retangulo(x + 16, vista.chao - 56, 5, 14, '#3a3448');
      retangulo(x - 15, vista.chao - 55, 30, 1, '#e2457a');
      retangulo(x - 12, vista.chao - 60, 3, 22, '#ffffff99');
      caixa(x - 12, vista.chao - 76, 24, 13, '#1a1028');
      retangulo(x - 11, vista.chao - 75, 22, 11, '#f4f0fa');
      retangulo(x - 6, vista.chao - 64, 12, 3, '#8a5a40');
      // chaleira de bico fino, na mão de quem passa o café
      const ky = h ? vista.chao - 92 : vista.chao - 98,
        ix = x + 30;
      caixa(ix - 11, ky - 7, 22, 17, '#c0c6dc');
      retangulo(ix - 11, ky - 7, 22, 3, '#e8ecf8');
      retangulo(ix + 6, ky - 4, 4, 13, '#8a90a8');
      retangulo(ix - 7, ky - 10, 14, 3, '#8a90a8');
      retangulo(ix - 2, ky - 13, 4, 3, '#3a3448');
      retangulo(ix + 12, ky - 5, 4, 13, '#3a3448');
      retangulo(ix + 10, ky - 5, 3, 3, '#3a3448');
      retangulo(ix + 10, ky + 5, 3, 3, '#3a3448');
      retangulo(ix - 16, ky + 3, 5, 3, '#8a90a8');
      retangulo(ix - 20, ky, 5, 3, '#8a90a8');
      retangulo(ix - 23, ky - 3, 4, 3, '#c0c6dc');
      if (h) {
        retangulo(ix + 13, ky - 1, 6, 8, PELE.lucas[0]);
      }
      if (h) {
        retangulo(x + 6, ky - 1, 3, vista.chao - 74 - ky, '#9fd4f0');
        for (let i = 0; i < 3; i++)
          pixel(x - 4 + i * 4, vista.chao - 80 - ((relogio.quadro + i * 7) % 16), '#ffffff');
      }
      desenharImagem(
        adulto('lucas', { ex: h ? 'feliz' : 'cansado', chapeu: '' }),
        22,
        vista.chao - 30,
      );
    },
    { musica: 'casa' },
  );
  instruir('lucas', 'Segure para passar o café. Solte na linha vermelha.');
  jogo.guia = [x, vista.chao - 50, 'segura'];
  return tarefa((fim) => ({
    toque() {
      h = true;
    },
    solta() {
      h = false;
      if (p >= 72) {
        fim();
      }
    },
    passo() {
      if (h) {
        p += 1.1;
        if (relogio.quadro % 6 === 0) tocarSom('agua');
        if (p > 108) {
          p = 0;
          h = false;
          errou();
          instruir('lucas', 'Derramou! De novo, com calma.');
        }
      }
    },
    desenha() {
      barra(p, vista.alturaCena - 14, '#a8683c', 80);
    },
  }));
}

export async function pendurar(chuva, hora = 'tarde') {
  const postos = [];
  cenario(
    () => {
      quintal(hora, { chuva });
      if (chuva) {
        retangulo(0, 0, LARGURA, 24, '#8a5a40');
        retangulo(0, 22, LARGURA, 5, '#c8825c');
      }
      varal(vista.chao - 56);
      for (const i of postos)
        roupinha(i, 34 + i * 37, vista.chao - 45 + Math.round(Math.sin(relogio.quadro / 18 + i)));
      desenharImagem(adulto('lucas', { ex: 'sorri' }), 2, vista.chao - 32);
      caixa(104, vista.chao + 10, 60, 24, '#1a1028');
      caixa(105, vista.chao + 11, 58, 22, '#d9a870');
      for (let i = 110; i < 160; i += 9) retangulo(i, vista.chao + 14, 3, 18, '#b9824f');
    },
    { musica: 'casa' },
  );
  for (let i = 0; i < 4; i++) {
    await arrastar(
      'lucas',
      chuva
        ? 'Vai chover mais! Pendure debaixo da área coberta.'
        : 'Pendure as roupinhas no varal.',
      (x, y) => roupinha(i, x, y),
      [134, vista.chao + 8],
      [34 + i * 37, vista.chao - 45],
    );
    postos.push(i);
  }
}

export function mala() {
  const certos = ['Fraldas', 'Body', 'Manta', 'Documentos', 'Chinelo', 'Escova'],
    todos = [
      'Fraldas',
      'Furadeira',
      'Body',
      'Documentos',
      'Videogame',
      'Manta',
      'Chinelo',
      'Salto alto',
      'Escova',
    ];
  const cor = {
    Fraldas: '#8fd0f2',
    Furadeira: '#f4a860',
    Body: '#f29ab0',
    Documentos: '#f8f4ee',
    Videogame: '#b695d8',
    Manta: '#bfe8c8',
    Chinelo: '#ffd44a',
    'Salto alto': '#e2607a',
    Escova: '#8fe0d0',
  };
  const itens = todos.map((n, i) => ({
    n,
    x0: 30 + (i % 3) * 60,
    y0: 36 + ((i / 3) | 0) * 26,
    fora: false,
  }));
  let pego = null,
    dentro_ = 0;
  const bx = 90,
    by = vista.alturaCena - 48;
  instruir('juntos', 'A bolsa estourou! Arraste só o que vai pra maternidade.');
  jogo.guia = [itens[0].x0, itens[0].y0 + 4, 'arrasta', bx, by];
  return tarefa((fim) => ({
    toque(x, y) {
      const it = itens.find((i) => !i.fora && Math.abs(x - i.x0) < 28 && Math.abs(y - i.y0) < 13);
      if (it) pego = { it, x, y };
    },
    move(x, y) {
      if (pego) {
        pego.x = x;
        pego.y = y;
      }
    },
    solta() {
      if (!pego) return;
      const { it, x, y } = pego;
      pego = null;
      if (distancia(x, y, bx, by) > 34) return;
      if (certos.includes(it.n)) {
        it.fora = true;
        dentro_++;
        tocarSom('certo_leve');
        faiscas(bx, by - 10);
        if (dentro_ === certos.length) fim();
      } else {
        errou();
        flutua(
          it.n === 'Furadeira' ? 'Lucas, não.' : it.n === 'Videogame' ? 'Sério?' : 'Hoje não!',
          bx,
          by - 34,
          '#ffd0c0',
        );
      }
    },
    desenha() {
      retangulo(0, 0, LARGURA, vista.alturaCena, 'rgba(20,12,40,.4)');
      caixa(bx - 34, by - 12, 68, 34, '#1a1028');
      caixa(bx - 33, by - 11, 66, 32, '#c8605c');
      retangulo(bx - 33, by - 11, 66, 5, '#e8847a');
      retangulo(bx - 14, by - 20, 28, 9, '#1a1028');
      retangulo(bx - 11, by - 17, 22, 6, '#c8605c');
      escrever(dentro_ + ' de 6', bx, by + 3, '#ffffff', { al: 'c' });
      const chipI = (n, x, y) => {
        const w = Math.max(46, larguraTexto(n) + 10);
        caixa(x - w / 2 - 1, y - 10, w + 2, 21, '#1a1028');
        caixa(x - w / 2, y - 9, w, 19, cor[n]);
        escrever(n, x, y - 3, '#2a1830', { al: 'c' });
      };
      for (const i of itens) if (!i.fora && (!pego || pego.it !== i)) chipI(i.n, i.x0, i.y0);
      if (pego) chipI(pego.it.n, pego.x, pego.y);
    },
  }));
}
