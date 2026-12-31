/** Cartões de tela cheia: capítulo, passagem de tempo e "passe o celular". */
import { gemeosRevelados } from '../sistemas/save.js';
import { escrever, quebrarLinhas } from '../arte/fonte.js';
import { adulto } from '../arte/personagens/adulto.js';
import { bebe } from '../arte/personagens/bebe.js';
import { tocarSom } from '../audio/efeitos.js';
import { coracao } from '../cenarios/moveis.js';
import { caixa, desenharImagem, pixel, retangulo, ruido } from '../nucleo/desenho.js';
import { jogo, zeraTela } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { DUPLA, NOMES } from './identidade.js';

export function cartao(desenha, min = 0.7) {
  zeraTela();
  return new Promise((ok) => {
    jogo.cartao = { desenha, t: 0, min: min * 30, ok };
  });
}

export function cartaoCap(sobre, titulo, quando) {
  tocarSom('pagina');
  return cartao((t) => {
    retangulo(0, 0, LARGURA, vista.altura, '#1e1434');
    for (let i = 0; i < 40; i++)
      if (((relogio.quadro / 10 + i) | 0) % 7)
        pixel(ruido(i) * LARGURA, ruido(i + 2) * vista.altura, '#6a5890');
    const y = vista.altura / 2 - 70;
    escrever(sobre, 90, y, '#c8a8f0', { al: 'c' });
    quebrarLinhas(titulo, 160, 2).forEach((l, i) =>
      escrever(l, 90, y + 18 + i * 22, '#ffffff', { al: 'c', e: 2, sombra: '#8668c0' }),
    );
    retangulo(60, y + 66, 60, 1, '#8668c0');
    coracao(90, y + 62);
    escrever(quando, 90, y + 82, '#ffd9a0', { al: 'c' });
    if (!gemeosRevelados()) {
      // antes da surpresa, só o casal aparece
      desenharImagem(adulto('lucas', { ex: 'sorri' }), 52, y + 96);
      desenharImagem(adulto('larissa', { ex: 'sorri' }), 90, y + 96);
    } else {
      const pose = titulo === 'Um ano' ? 'sentado' : 'manta';
      desenharImagem(bebe('joel', pose, t % 80 < 50 ? 'dorme' : ''), 44, y + 104, 2);
      desenharImagem(bebe('ellie', pose, t % 66 < 20 ? '' : 'dorme'), 88, y + 104, 2);
    }
    if (t > 20 && ((relogio.quadro / 15) | 0) % 2)
      escrever('toque para continuar', 90, vista.altura - 26, '#8a7ca8', { al: 'c' });
  });
}

// troca de mãos: só aparece quando muda quem segura o celular
export async function passar(quem) {
  if (quem === 'juntos' || jogo.portador === quem) return;
  jogo.portador = quem;
  const i = DUPLA.indexOf(quem);
  tocarSom('pagina');
  await cartao((t) => {
    retangulo(0, 0, LARGURA, vista.altura, i ? '#1f6c62' : '#a85420');
    for (let y = 0; y < vista.altura; y += 12)
      for (let x = y % 24 ? 6 : 0; x < LARGURA; x += 12) pixel(x, y, '#ffffff22');
    const y = vista.altura / 2 - 96;
    escrever('Passa o celular pra', 90, y, '#fff4e0', { al: 'c' });
    escrever(NOMES[quem], 90, y + 14, '#ffffff', { al: 'c', e: 3, sombra: '#1a1028' });
    desenharImagem(
      adulto(quem, {
        pose: t % 50 < 25 ? 'acena' : '',
        ex: 'sorri',
        chapeu: i ? undefined : 'bone',
      }),
      90 - 38,
      y + 46,
      2,
    );
    if (t > 12) {
      caixa(34, vista.altura - 58, 112, 26, '#1a1028');
      caixa(35, vista.altura - 57, 110, 24, '#fbf1e0');
      escrever('Tô com o celular', 90, vista.altura - 48, '#33203c', { al: 'c' });
    }
  }, 0.4);
}
