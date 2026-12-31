/** Barra superior: corações, dinheiro e tempo da história. */
import { escrever, larguraTexto } from '../arte/fonte.js';
import { coracao } from '../cenarios/moveis.js';
import { CAPS } from '../historia/indice.js';
import { caixa, retangulo } from '../nucleo/desenho.js';
import { jogo } from '../nucleo/estado.js';
import { desenhaIconePausa } from '../nucleo/laco.js';
import { LARGURA, TOPO } from '../nucleo/tela.js';
import { save } from '../sistemas/save.js';

export function quandoAgora() {
  return save.zerou && !jogo.antes
    ? save.dia
      ? 'Dia ' + save.dia
      : 'Nossa casa'
    : save.quando || (CAPS[save.cap] || {}).curto || '';
}

export function hud() {
  retangulo(0, 0, LARGURA, TOPO, '#2a1e44');
  retangulo(0, TOPO - 2, LARGURA, 1, '#8668c0');
  retangulo(0, TOPO - 1, LARGURA, 1, '#1a1028');
  const chipH = (x, w) => {
    caixa(x, 3, w, 15, '#1a1028');
    caixa(x + 1, 4, w - 2, 13, '#fbf1e0');
  };
  chipH(3, 32);
  coracao(12, 7, '#e8466a');
  escrever(String(save.coracoes), 24, 7, '#33203c', { al: 'c' });
  const d = 'R$ ' + save.dinheiro,
    w = larguraTexto(d) + 10;
  chipH(38, w);
  escrever(d, 43, 7, '#2a6c4c');
  const meio = (38 + w + 157) / 2,
    q = quandoAgora();
  if (larguraTexto(q) <= 157 - 38 - w - 6) escrever(q, meio, 7, '#c8a8f0', { al: 'c' });
  desenhaIconePausa();
}
