/** Atores em cena: posição, caminhada, balão de fala e montagem de um lugar. */
import { escrever, quebrarLinhas } from '../arte/fonte.js';
import { adulto } from '../arte/personagens/adulto.js';
import { bebe } from '../arte/personagens/bebe.js';
import { tocarSom } from '../audio/efeitos.js';
import { brilho, penumbra, sombraChao } from '../cenarios/elementos.js';
import { coracao } from '../cenarios/moveis.js';
import { desenharImagem, pixel, retangulo } from '../nucleo/desenho.js';
import { cenario, jogo } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { salvar, save } from '../sistemas/save.js';
import { cartao } from '../ui/cartoes.js';

export function pessoa(q, x, y, o = {}) {
  const dt = q.length * 17;
  let ex = o.ex || '';
  if (
    jogo.falando === q &&
    jogo.fala &&
    jogo.fala.k < jogo.fala.linhas.slice(jogo.fala.pag, jogo.fala.pag + 5).join('').length &&
    ((relogio.quadro / 4) | 0) % 2
  )
    ex = 'fala';
  else if ((!ex || ex === 'sorri') && (relogio.quadro + dt * 3) % 97 < 4) ex = 'pisca';
  const c = adulto(q, { ...o, ex, resp: o.resp ?? (((relogio.quadro + dt) / 20) | 0) % 2 });
  if (!o.semSombra) sombraChao(x, y - 1, 13);
  desenharImagem(c, x - 19, y - 58, 1, o.vira);
  if (jogo.falando === q && jogo.fala) {
    const yy = y - 66 + (((relogio.quadro / 8) | 0) % 2);
    retangulo(x - 3, yy, 7, 1, '#fff');
    retangulo(x - 2, yy + 1, 5, 1, '#fff');
    retangulo(x - 1, yy + 2, 3, 1, '#fff');
    pixel(x, yy + 3, '#fff');
  }
}

export const ator = (q, x, y, o = {}) => ({ q, x, y, ...o });

// monta um lugar com quem está nele; os atores podem andar e mudar de expressão
export function lugar(fundo, atores = [], o = {}) {
  jogo.atores = atores;
  const desenhaAtores = () => {
    [...jogo.atores]
      .sort((a, b) => a.y - b.y)
      .forEach((a) => {
        if (a.some) return;
        if (a.bebe) {
          sombraChao(a.x, a.y - 1, 9);
          desenharImagem(bebe(a.q, a.bebe, a.ex || '', a.fantasia), a.x - 12, a.y - 28, 1, a.vira);
          return;
        }
        pessoa(a.q, Math.round(a.x), a.y, a);
      });
  };
  cenario(() => {
    fundo();
    desenhaAtores();
    if (o.frente) o.frente();
  }, o);
  jogo.cena.chapeuLucas = undefined;
  const l = atores.find((a) => a.q === 'lucas');
  jogo.cena.roupa = {};
  for (const a of atores) jogo.cena.roupa[a.q] = a.roupa || 'casa';
  if (l) {
    jogo.cena.chapeuLucas =
      l.chapeu !== undefined
        ? l.chapeu
        : (l.roupa || 'casa') === 'casa'
          ? 'bone'
          : l.roupa === 'trabalho'
            ? 'capacete'
            : '';
  }
}

export const anda = (a, x) =>
  new Promise((ok) => {
    a.alvo = x;
    a.chegou = ok;
  });

export function movimenta() {
  for (const a of jogo.atores) {
    if (a.alvo == null) continue;
    const d = a.alvo - a.x;
    a.x += Math.sign(d) * Math.min(1.8, Math.abs(d));
    if (a.bebe) {
      a.bebe = ((relogio.quadro / 5) | 0) % 2 ? 'anda1' : 'anda2';
    } else {
      a.passo = (((relogio.quadro / 5) | 0) % 2) + 1;
      if (relogio.quadro % 10 === 0) tocarSom('passo');
    }
    if (Math.abs(a.alvo - a.x) < 0.5) {
      a.x = a.alvo;
      a.alvo = null;
      a.passo = 0;
      if (a.bebe) a.bebe = 'pe';
      const ok = a.chegou;
      a.chegou = null;
      if (ok) ok();
    }
  }
}

export const P0 = () => vista.chao + 30;

// linha do chão onde os adultos ficam
export const noite = (c) => () => {
  penumbra(c || '#9a92d4');
};

export const comAbajur = (x, y) => () => {
  penumbra('#a89cd8');
  brilho(x, y, 46, '255,180,90', 0.07);
};

// cartela curta de tempo, sem parar o jogo por muito tempo
export async function tempo(quando, onde) {
  tocarSom('pagina');
  if (/^Semana/.test(quando)) {
    save.quando = quando;
    salvar();
  }
  await cartao(() => {
    retangulo(0, 0, LARGURA, vista.altura, '#1e1434');
    escrever(quando, 90, vista.altura / 2 - 24, '#ffd9a0', { al: 'c', e: 2 });
    const ls = quebrarLinhas(onde, 152);
    ls.forEach((l, i) => escrever(l, 90, vista.altura / 2 + 4 + i * 12, '#c8a8f0', { al: 'c' }));
    coracao(90, vista.altura / 2 + 10 + ls.length * 12);
  }, 0.3);
}

// revezamento: em histórias de dupla, quem agiu fica anotado
export function contou(q) {
  save.feitos[q === 'larissa' ? 1 : 0]++;
}
