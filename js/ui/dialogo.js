/** Falas, instruções e o painel abaixo da cena. */
import { escrever, larguraTexto, quebrarLinhas } from '../arte/fonte.js';
import { adulto } from '../arte/personagens/adulto.js';
import { PELE } from '../arte/personagens/paleta.js';
import { tocarSom } from '../audio/efeitos.js';
import { caixa, pixel, retangulo } from '../nucleo/desenho.js';
import { jogo, zeraTela } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { LARGURA, PAINEL, vista } from '../nucleo/tela.js';
import { COR, NOMES } from './identidade.js';

export const larguraChip = (quem) => (quem ? larguraTexto(NOMES[quem] || quem) + 10 : 0);

export const linhasPergunta = (quem, t) => quebrarLinhas(t, LARGURA - 16 - larguraChip(quem));

export function falar(quem, t, ex) {
  zeraTela();
  const tem = !!PELE[quem],
    larg = tem ? 126 : 156,
    linhas = quebrarLinhas(t, larg);
  return new Promise((ok) => {
    jogo.fala = { quem, tem, ex, linhas, pag: 0, k: 0, nome: NOMES[quem] || quem, ok };
    jogo.falando = quem;
  });
}

export function avancaFala() {
  const F = jogo.fala,
    tot = F.linhas.slice(F.pag, F.pag + 5).join('').length;
  if (F.k < tot) {
    F.k = tot;
    return;
  }
  if (F.pag + 5 < F.linhas.length) {
    F.pag += 5;
    F.k = 0;
    return;
  }
  const ok = F.ok;
  jogo.fala = null;
  jogo.falando = null;
  tocarSom('folha');
  ok();
}

export const narrar = (t) => falar('', t);

// instrução de tarefa
export function instruir(quem, t) {
  jogo.instrucao = { quem, t };
  jogo.fala = null;
}

export function chip(x, y, rot, cor) {
  const w = larguraTexto(rot) + 10;
  caixa(x - 1, y - 1, w + 2, 15, '#1a1028');
  caixa(x, y, w, 13, cor);
  retangulo(x + 2, y + 1, w - 4, 1, '#ffffff55');
  escrever(rot, x + 5, y + 3, '#ffffff');
  return w;
}

export function desenhaPainel() {
  retangulo(0, vista.alturaCena, LARGURA, vista.altura, '#2a1e44');
  retangulo(0, vista.alturaCena, LARGURA, 1, '#1a1028');
  retangulo(0, vista.alturaCena + 1, LARGURA, 1, '#8668c0');
  retangulo(0, vista.alturaCena + 2, LARGURA, 1, '#4a3a68');
  for (let y = vista.alturaCena + 8; y < vista.alturaCena + PAINEL; y += 8)
    for (let x = y % 16 ? 4 : 8; x < LARGURA; x += 8) pixel(x, y, '#35275a');
  if (jogo.fala) {
    const F = jogo.fala,
      y = vista.alturaCena + 9;
    caixa(3, y, 174, vista.alturaCena + PAINEL - y - 4, '#1a1028');
    caixa(4, y + 1, 172, vista.alturaCena + PAINEL - y - 6, '#fbf1e0');
    retangulo(6, y + 2, 168, 1, '#ffffff');
    let tx = 12;
    if (F.tem) {
      caixa(8, y + 9, 34, 36, '#6a5090');
      caixa(9, y + 10, 32, 34, COR[F.quem]);
      retangulo(9, y + 28, 32, 16, '#00000022');
      const falando = F.k < F.linhas.slice(F.pag, F.pag + 5).join('').length,
        c = adulto(F.quem, {
          ex:
            falando && ((relogio.quadro / 4) | 0) % 2
              ? 'fala'
              : F.ex || (relogio.quadro % 90 < 4 ? 'pisca' : ''),
          chapeu:
            F.quem === 'lucas'
              ? jogo.cena && jogo.cena.chapeuLucas !== undefined
                ? jogo.cena.chapeuLucas
                : 'bone'
              : undefined,
          roupa: jogo.cena && jogo.cena.roupa && jogo.cena.roupa[F.quem],
        });
      vista.ctx.drawImage(c, 3, 1, 32, 34, 9, y + 10, 32, 34);
      tx = 47;
    }
    if (F.nome) chip(F.tem ? tx - 3 : 10, y - 7, F.nome, COR[F.quem] || '#6a5090');
    let k = F.k;
    F.linhas.slice(F.pag, F.pag + 5).forEach((l, i) => {
      const v = l.slice(0, Math.max(0, k));
      k -= l.length;
      escrever(v, tx, y + (F.nome ? 13 : 10) + i * 13, '#33203c');
    });
    if (k >= 0 && ((relogio.quadro / 10) | 0) % 2)
      escrever('▼', 167, vista.alturaCena + PAINEL - 14, '#8668c0');
  } else if (jogo.instrucao) {
    const I = jogo.instrucao;
    const y = vista.alturaCena + 8;
    if (I.curto) {
      if (I.t) {
        const w = I.quem ? chip(6, y - 1, NOMES[I.quem] || I.quem, COR[I.quem]) : 0;
        linhasPergunta(I.quem, I.t)
          .slice(0, 3)
          .forEach((l, i) => escrever(l, 10 + w, y + 2 + i * 10 - (i ? 0 : 0), '#f4ecff'));
      }
    } else {
      if (I.quem) chip(8, y, NOMES[I.quem] || I.quem, COR[I.quem]);
      quebrarLinhas(I.t, 164).forEach((l, i) =>
        escrever(l, 90, y + 22 + i * 12, '#f4ecff', { al: 'c' }),
      );
    }
  }
}
