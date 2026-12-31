/** Escolha de capítulo para rever. O que ainda não aconteceu fica escondido. */
import { escrever } from '../arte/fonte.js';
import { desenharIcone } from '../arte/icones.js';
import { CAPS, jogar } from '../historia/indice.js';
import { caixa, retangulo } from '../nucleo/desenho.js';
import { aborta, jogo } from '../nucleo/estado.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { save } from '../sistemas/save.js';
import { botao } from '../ui/botoes.js';
import { inicio, telaCheia } from './titulo.js';

function cartaoDeCapitulo(indice, aberto) {
  return (b, p) => {
    const y = b.y + p;
    const meio = y + Math.floor((b.h - 2) / 2);
    caixa(b.x + 4, meio - 8, 17, 16, aberto ? '#553c8a' : '#2c2044');
    escrever(String(indice + 1), b.x + 13, meio - 3, '#ffffff', { al: 'c' });
    if (!aberto) {
      desenharIcone('cadeado', b.x + 28, meio - 4);
      escrever('???', b.x + 46, meio - 3, '#a898c8');
      return;
    }
    escrever(CAPS[indice].titulo, b.x + 27, meio - 3, '#33203c');
  };
}

export function rever() {
  aborta();
  const ultimo = save.zerou ? CAPS.length - 1 : save.caps;
  telaCheia(() => {
    retangulo(0, 0, LARGURA, vista.altura, '#2a1e44');
    for (let y = 6; y < vista.altura; y += 10)
      for (let x = y % 20 ? 4 : 9; x < LARGURA; x += 10) retangulo(x, y, 1, 1, '#3c2c60');
    escrever('Capítulos', 90, 12, '#ffffff', { al: 'c', e: 2, sombra: '#8668c0' });
  });
  const altura = Math.min(27, Math.floor((vista.altura - 70) / CAPS.length) - 3);
  CAPS.forEach((_, i) => {
    const aberto = i <= ultimo;
    botao(
      14,
      34 + i * (altura + 3),
      152,
      altura,
      `Capítulo ${i + 1}`,
      () => {
        jogo.antes = JSON.stringify(save);
        jogar(i, 0, true);
      },
      { desab: !aberto, desenhaExtra: cartaoDeCapitulo(i, aberto) },
    );
  });
  botao(50, vista.altura - 28, 80, 22, 'Voltar', inicio, { estilo: 'roxo' });
}
