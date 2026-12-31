/** Quando um sonho fica pago, ele acontece em cena. */
import { bebe } from '../arte/personagens/bebe.js';
import { tocarSom } from '../audio/efeitos.js';
import { ator, lugar, tempo } from '../cena/atores.js';
import { carro, fachada, quintal } from '../cenarios/exteriores.js';
import { coracao } from '../cenarios/moveis.js';
import { caixa, desenharImagem, elipse, retangulo } from '../nucleo/desenho.js';
import { aborta, espera, jogo } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { vista } from '../nucleo/tela.js';
import { falar } from '../ui/dialogo.js';
import { confete, coracoes, ganhaCoracao, lembrar } from '../ui/efeitos.js';
import { casaHub } from './casa.js';
import { conferirConquistas, fantasiaDasCriancas, roupaDe } from './progresso.js';

const dupla = (y, o = {}) => [
  ator('lucas', 44, y, { roupa: roupaDe('lucas'), ex: 'feliz', ...o }),
  ator('larissa', 136, y, { roupa: roupaDe('larissa'), ex: 'feliz', ...o }),
];

const crianca = (quem, pose, x, y) =>
  desenharImagem(bebe(quem, pose, 'riso', fantasiaDasCriancas()), x, y);

function rede(y) {
  for (const x of [46, 134]) retangulo(x - 2, y - 40, 4, 62, '#8a5a40');
  for (let x = 48; x < 132; x++) {
    const barriga = Math.round(Math.sin(((x - 48) / 84) * 3.14) * 18);
    const balanco = Math.round(Math.sin(relogio.quadro / 30) * 2);
    const faixa = (x >> 3) % 2 ? '#4cc0aa' : '#f4f0fa';
    retangulo(x, y - 24 + barriga + balanco, 1, 8, faixa);
  }
}

/** Bagagem amarrada no teto do carro. */
function malas(x, y) {
  for (const [dx, largura, altura, cor] of [
    [18, 20, 12, '#4a9ad0'],
    [40, 26, 15, '#c8945c'],
    [46, 12, 22, '#7cc880'],
  ]) {
    caixa(x + dx, y - altura, largura, altura, cor);
    retangulo(x + dx + 3, y - altura + 3, largura - 6, 2, '#ffffff');
  }
}

const CENAS = {
  async varanda() {
    const fundo = () => {
      quintal('tarde');
      rede(vista.chao + 6);
    };
    lugar(fundo, dupla(vista.chao + 44), {
      musica: 'casa',
      frente: () => {
        crianca('joel', 'sentado', 68, vista.chao + 14);
        crianca('ellie', 'sentado', 92, vista.chao + 14);
      },
    });
    await falar('lucas', 'Gancho chumbado por mim. Aguenta a família inteira.', 'riso');
    await falar('larissa', 'Fim de tarde, café e você. Era isso o sonho, meu nego.', 'feliz');
  },
  async viagem() {
    const atores = [
      ator('lucas', 22, vista.chao + 44, { roupa: 'passeio', chapeu: '', ex: 'feliz' }),
      ator('larissa', 158, vista.chao + 44, { roupa: 'passeio', ex: 'feliz' }),
    ];
    lugar(() => quintal('manha'), atores, {
      musica: 'festa',
      frente: () => {
        carro(47, vista.chao + 6, { vazio: true });
        malas(54, vista.chao - 16);
        crianca('joel', 'sentado', 58, vista.chao + 15);
        crianca('ellie', 'pe', 100, vista.chao + 15);
      },
    });
    await falar('larissa', 'Fralda, mamadeira, documento, remédio, boia... pegou a boia?', 'susto');
    await falar('lucas', 'Peguei duas. E a gente nem sabe nadar direito.', 'riso');
    await falar('larissa', 'Então vamos. Antes que alguém suje a roupa.', 'riso');
  },
  async chave() {
    lugar(fachada, dupla(vista.chao + 34), {
      musica: 'titulo',
      frente: () => {
        const y = vista.chao - 120 + Math.round(Math.sin(relogio.quadro / 14) * 3);
        elipse(84, y, 8, 8, '#ffd44a');
        elipse(84, y, 3, 3, '#6a5aa8');
        retangulo(92, y - 2, 18, 5, '#ffd44a');
        retangulo(102, y + 3, 3, 5, '#ffd44a');
        retangulo(108, y + 3, 3, 4, '#ffd44a');
        crianca('joel', 'pe', 66, vista.chao + 12);
        crianca('ellie', 'sentado', 92, vista.chao + 14);
        coracao(90, vista.chao - 30, '#ff94aa');
      },
    });
    await falar('lucas', 'Nossa. De papel passado. Cada tijolo dessa casa agora é nosso.', 'chora');
    await falar('larissa', 'E cada risco de giz na parede também.', 'riso');
    await falar('lucas', 'Obrigado por nunca ter soltado a minha mão, minha nega.', 'feliz');
  },
};

export async function realizarSonho(id) {
  aborta();
  const ficha = jogo.ficha;
  jogo.hud = true;
  await tempo('Conseguimos', 'Um sonho virou endereço');
  if (ficha !== jogo.ficha) return;
  tocarSom('certo');
  confete(90);
  await CENAS[id]();
  if (ficha !== jogo.ficha) return;
  coracoes(90, vista.chao - 10, 24);
  ganhaCoracao(5);
  lembrar(id);
  conferirConquistas();
  await espera(1.2);
  casaHub();
}
