/** Os turnos de trabalho: parede de tijolos e balcão da farmácia. */
import { escrever } from '../arte/fonte.js';
import { adulto } from '../arte/personagens/adulto.js';
import { tocarSom } from '../audio/efeitos.js';
import { PRODUTOS, balcao, farmacia, posProduto } from '../cenarios/comercio.js';
import { errou, tarefa } from './base.js';
import { desenharImagem, retangulo } from '../nucleo/desenho.js';
import { cenario, jogo } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { instruir } from '../ui/dialogo.js';
import { dinheiro, flutua, vibra } from '../ui/efeitos.js';

export function atender(pedidos, quem = 'larissa') {
  let n = 0,
    pegos = [];
  cenario(
    () => {
      farmacia(PRODUTOS, pegos);
      balcao(vista.chao + 22);
      desenharImagem(
        adulto(quem, {
          roupa: quem === 'larissa' ? 'trabalho' : 'casa',
          ex: pegos.length ? 'sorri' : '',
        }),
        12,
        vista.chao - 30,
      );
      desenharImagem(
        adulto('cliente', { ex: ((relogio.quadro / 40) | 0) % 2 ? 'fala' : '' }),
        128,
        vista.chao - 30,
      );
      retangulo(0, vista.chao + 28, LARGURA, vista.altura, '#a8764c');
      retangulo(0, vista.chao + 28, LARGURA, 3, '#e8b880');
    },
    { musica: 'casa' },
  );
  const pede = () => instruir('cliente', '"' + pedidos[n][0] + '"');
  pede();
  jogo.guia = [48, 44, 'toca'];
  return tarefa((fim) => ({
    toque(x, y) {
      const i = PRODUTOS.findIndex((_, i) => {
        const [a, b] = posProduto(i);
        return x >= a && x <= a + 80 && y >= b && y <= b + 24;
      });
      if (i < 0 || pegos.includes(i)) return;
      if (!pedidos[n][1].includes(i)) {
        errou();
        instruir('cliente', 'Esse não... "' + pedidos[n][0] + '"');
        return;
      }
      pegos.push(i);
      tocarSom('certo_leve');
      if (pedidos[n][1].every((k) => pegos.includes(k))) {
        dinheiro(40);
        if (++n >= pedidos.length) return fim();
        pegos = [];
        pede();
      }
    },
  }));
}

export function assentar(n, aoAssentar) {
  instruir('lucas', 'Toque quando o tijolo estiver sobre o lugar marcado.');
  jogo.guia = [90, vista.chao - 40, 'toca'];
  return tarefa((fim) => {
    let i = 0,
      fase = 0,
      cai = null;
    const alvo = () => ({
      x: 50 + (i % 5) * 17 + (((i / 5) | 0) % 2) * 8,
      y: vista.chao + 12 - ((i / 5) | 0) * 9,
    });
    const atual = () => (cai ? cai.x : 90 + Math.sin(fase) * 62);
    return {
      toque(x, y) {
        if (cai || y > vista.alturaCena) return;
        const a = alvo(),
          bx = atual();
        if (Math.abs(bx - (a.x + 8)) < 13) {
          cai = { x: a.x + 8, y: vista.chao - 52 };
        } else {
          errou();
          flutua('quase!', bx, vista.chao - 60);
        }
      },
      passo() {
        fase += 0.07;
        if (cai) {
          cai.y += 5;
          if (cai.y >= alvo().y) {
            cai = null;
            i++;
            tocarSom('martelo');
            vibra(20);
            if (aoAssentar) aoAssentar(i);
            if (i >= n) fim();
          }
        }
      },
      desenha() {
        const parede = (k) => {
          const x = 50 + (k % 5) * 17 + (((k / 5) | 0) % 2) * 8,
            y = vista.chao + 12 - ((k / 5) | 0) * 9;
          retangulo(x, y, 16, 8, '#c4603c');
          retangulo(x, y, 16, 2, '#e88458');
          retangulo(x + 14, y + 2, 2, 6, '#9c4430');
          retangulo(x, y + 8, 16, 1, '#e4d4c0');
        };
        for (let k = 0; k < i; k++) parede(k);
        if (i < n) {
          const a = alvo();
          vista.ctx.globalAlpha = 0.35 + 0.2 * Math.sin(relogio.quadro / 6);
          retangulo(a.x, a.y, 16, 8, '#ffffff');
          vista.ctx.globalAlpha = 1;
          const x = atual(),
            y = cai ? cai.y : vista.chao - 52;
          retangulo(x - 1, 0, 1, y, '#5a4a40');
          retangulo(x - 8, y, 16, 8, '#c4603c');
          retangulo(x - 8, y, 16, 2, '#e88458');
        }
        escrever(i + ' de ' + n, 90, vista.alturaCena - 14, '#3a1e1a', { al: 'c' });
      },
    };
  });
}
