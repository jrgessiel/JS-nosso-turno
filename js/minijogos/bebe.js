/** Cuidados de perto: troca de fralda, banho e levar ao berço. */
import { semErros } from '../sistemas/conquistas.js';
import { escrever } from '../arte/fonte.js';
import { bebeGrande } from '../arte/personagens/bebe.js';
import { tocarSom } from '../audio/efeitos.js';
import { contou } from '../cena/atores.js';
import { banheira, banheiro } from '../cenarios/casa.js';
import { errou, distancia, tarefa } from './base.js';
import { arrastar, esfregar } from './gestos.js';
import { caixa, elipse, pixel, retangulo, ruido } from '../nucleo/desenho.js';
import { cenario, jogo } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { escolher } from '../ui/botoes.js';
import { falar, instruir } from '../ui/dialogo.js';

export function aguaBanho(estado) {
  instruir('lucas', 'Ajuste a água no termômetro. Depois teste com o cotovelo.');
  const tx = 12,
    y0 = 40,
    alt = vista.alturaCena - 86;
  jogo.guia = [tx + 6, y0 + alt * 0.2, 'arrasta', tx + 6, y0 + alt * 0.55];
  return tarefa((fim) => {
    let h = false;
    const ajusta = (y) => {
      estado.temp = Math.max(0, Math.min(100, 100 - ((y - y0) / alt) * 100));
      estado.aviso = '';
    };
    return {
      toque(x, y) {
        if (x < 36) {
          h = true;
          ajusta(y);
        } else if (distancia(x, y, 90, vista.alturaCena - 22) < 34) {
          if (estado.temp > 62) {
            estado.aviso = 'Tá quente demais!';
            errou();
          } else if (estado.temp < 38) {
            estado.aviso = 'Ai, gelada!';
            errou();
          } else {
            estado.aviso = 'Morninha!';
            tocarSom('brilho');
            fim();
          }
        }
      },
      move(x, y) {
        if (h) {
          ajusta(y);
          if (relogio.quadro % 5 === 0) tocarSom('agua');
        }
      },
      solta() {
        h = false;
      },
      desenha() {
        caixa(tx - 2, y0 - 4, 17, alt + 20, '#1a1028');
        retangulo(tx, y0 - 2, 13, alt + 16, '#f8f8fc');
        retangulo(tx + 2, y0 + alt * 0.38, 9, alt * 0.24, '#bfe8c8');
        const h2 = (estado.temp / 100) * alt;
        retangulo(
          tx + 4,
          y0 + alt - h2,
          5,
          h2 + 4,
          estado.temp > 62 ? '#e2574c' : estado.temp < 38 ? '#4a86e0' : '#3fae7a',
        );
        elipse(
          tx + 6,
          y0 + alt + 8,
          6,
          6,
          estado.temp > 62 ? '#e2574c' : estado.temp < 38 ? '#4a86e0' : '#3fae7a',
        );
        caixa(56, vista.alturaCena - 32, 68, 20, '#1a1028');
        caixa(57, vista.alturaCena - 31, 66, 18, '#ffc94a');
        escrever('Cotovelo', 90, vista.alturaCena - 26, '#3a1e1a', { al: 'c' });
        if (estado.aviso)
          escrever(estado.aviso, 96, vista.alturaCena - 46, '#ffffff', {
            al: 'c',
            sombra: '#1a1028',
          });
      },
    };
  });
}

// troca de fralda, de perto
export async function trocarFralda(q, quem) {
  const e = { fr: 'suja', abas: 0 };
  const cx = 90,
    cy = Math.round(vista.alturaCena * 0.5);
  const fralda = (x, y, suja, abas) => {
    retangulo(x - 19, y - 10, 38, 9, '#1a1028');
    retangulo(x - 18, y - 9, 36, 7, suja ? '#f4e8c0' : '#ffffff');
    caixa(x - 13, y - 4, 26, 17, suja ? '#f4e8c0' : '#ffffff');
    retangulo(x - 13, y + 10, 26, 3, '#d8d4e8');
    if (suja) {
      elipse(x + 1, y + 3, 8, 4, '#c09030');
      elipse(x - 3, y + 1, 4, 3, '#d8a840');
    } else if (abas !== undefined) {
      for (const [i, d] of [-14, 14].entries())
        retangulo(x + d - 4, y - 8, 8, 6, abas > i ? '#4fb0d8' : '#ffd44a');
    }
  };
  const cara = () => (e.fr === 'limpa' && e.abas >= 2 ? 'riso' : e.suja ? 'chora' : '');
  e.suja = true;
  cenario(
    () => {
      retangulo(0, 0, LARGURA, vista.alturaCena, '#4a4070');
      caixa(24, 24, 132, vista.alturaCena - 34, '#1a1028');
      caixa(25, 25, 130, vista.alturaCena - 36, '#e8d4b4');
      caixa(32, 31, 116, vista.alturaCena - 48, '#bfe3dc');
      bebeGrande(q, cx, cy, cara(), true);
      if (!e.fr) {
        caixa(cx - 13, cy + 29, 26, 11, '#f4faff');
        retangulo(cx - 13, cy + 29, 26, 3, '#bfe0f4');
      }
      if (e.fr) fralda(cx, cy + 34, e.fr === 'suja', e.fr === 'limpa' ? e.abas : undefined);
      caixa(3, vista.alturaCena - 44, 34, 34, '#8a8ea8');
      retangulo(5, vista.alturaCena - 44, 30, 4, '#c0c4d8');
      escrever('lixo', 20, vista.alturaCena - 28, '#ffffff', { al: 'c' });
      caixa(142, vista.alturaCena - 42, 36, 32, '#d9a870');
      fralda(160, vista.alturaCena - 28, false);
    },
    { musica: 'casa' },
  );
  tocarSom('choro', q === 'ellie');
  const cima = (x, y) => fralda(x, y, true);
  e.fr = null;
  await arrastar(
    quem,
    'Tire a fralda suja e leve até o lixo.',
    cima,
    [cx, cy + 34],
    [20, vista.alturaCena - 30],
    { alvo: () => {} },
  );
  e.suja = false;
  e.fr = null;
  await esfregar(quem, 'Limpe com cuidado, passando o dedo.', [cx, cy + 34, 30, 22], {
    marca: '#d8f0fa',
  });
  await arrastar(
    quem,
    'Agora leve a fralda limpa até o bumbum.',
    (x, y) => fralda(x, y, false),
    [160, vista.alturaCena - 28],
    [cx, cy + 34],
    { alvo: () => {} },
  );
  e.fr = 'limpa';
  instruir(quem, 'Feche as duas abas.');
  jogo.guia = [cx - 14, cy + 29, 'toca'];
  await tarefa((fim) => ({
    toque(x, y) {
      if (y < cy + 12 || y > cy + 52) return;
      const lado = x < cx ? 0 : 1;
      if (lado === e.abas) {
        e.abas++;
        tocarSom('certo_leve');
        if (e.abas === 2) fim();
      }
    },
    desenha() {},
  }));
  contou(quem);
}

export async function banhoCompleto(q, quem) {
  const e = { temp: 88, aviso: '', dentro: false, espuma: false };
  const cx = 90,
    cy = Math.round(vista.alturaCena * 0.62);
  cenario(
    () => {
      banheiro('tarde');
      banheira(cx, cy, e.temp > 62 ? '#f0a890' : e.temp < 38 ? '#8ab4f0' : '#9fe0d4');
      if (e.dentro) {
        vista.ctx.save();
        vista.ctx.beginPath();
        vista.ctx.rect(0, 0, LARGURA, cy + 2);
        vista.ctx.clip();
        bebeGrande(q, cx, cy + 2, e.espuma ? 'riso' : '', true);
        vista.ctx.restore();
        elipse(cx, cy + 6, 44, 7, '#c4f0e8');
      }
      if (e.espuma)
        for (let i = 0; i < 16; i++)
          elipse(
            cx - 44 + ruido(i) * 88,
            cy + ruido(i + 3) * 10,
            (3 + ruido(i + 7) * 3) | 0,
            3,
            '#ffffff',
          );
      for (let i = 0; i < 5; i++) {
        const v = (relogio.quadro * 0.5 + i * 21) % 60;
        pixel(
          cx - 40 + i * 20 + Math.sin(relogio.quadro / 12 + i) * 3,
          cy - 14 - v,
          'rgba(255,255,255,.7)',
        );
      }
    },
    { musica: 'casa' },
  );
  semErros('banho', await aguaBanho(e));
  e.aviso = '';
  e.dentro = true;
  await esfregar(quem, 'Agora ela entra. Faça espuma bem de leve.', [cx, cy - 6, 44, 40]);
  e.espuma = true;
  tocarSom('riso');
  contou(quem);
}

export async function deitar(q, quem) {
  for (;;) {
    const i = await escolher(quem, 'Como deitar no berço?', [
      'De barriga pra cima',
      'De lado',
      'De bruços',
    ]);
    if (i === 0) break;
    errou();
    await falar(
      quem === 'lucas' ? 'larissa' : 'lucas',
      'Não, ' +
        (quem === 'lucas' ? 'meu nego' : 'minha nega') +
        '. Pra dormir é sempre de barriga pra cima.',
      'triste',
    );
  }
  tocarSom('certo');
}
