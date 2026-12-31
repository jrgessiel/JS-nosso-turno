/** Os passeios: uma cena curta, um gesto e uma foto pro diário. */
import { bebe } from '../arte/personagens/bebe.js';
import { tocarSom } from '../audio/efeitos.js';
import { ator, lugar, tempo } from '../cena/atores.js';
import {
  banca,
  castelo,
  feira,
  galinha,
  mesaDeJantar,
  praca,
  praia,
  restaurante,
  sitio,
} from '../cenarios/passeios.js';
import { tarefa } from '../minijogos/base.js';
import { juntos } from '../minijogos/saude.js';
import { desenharImagem } from '../nucleo/desenho.js';
import { aborta, espera, jogo } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { vista } from '../nucleo/tela.js';
import { salvar, save } from '../sistemas/save.js';
import { falar, instruir } from '../ui/dialogo.js';
import { coracoes, flutua, ganhaCoracao, lembrar } from '../ui/efeitos.js';
import { casaHub } from './casa.js';
import { conferirConquistas, fantasiaDasCriancas } from './progresso.js';

/** Quem comprou roupa passeia com ela; senão, usa a de sair. */
const vestindo = (quem, padrao) => save.vestindo[quem] ?? padrao;

function dupla(padrao = 'passeio', extra = {}) {
  return [
    ator('lucas', 34, vista.chao + 40, { roupa: vestindo('lucas', padrao), ex: 'sorri', ...extra }),
    ator('larissa', 146, vista.chao + 40, {
      roupa: vestindo('larissa', padrao),
      ex: 'sorri',
      ...extra,
    }),
  ];
}

const crianca = (quem, pose, x, y, ex = 'riso') =>
  desenharImagem(bebe(quem, pose, ex, fantasiaDasCriancas()), x, y);

/** Espera o toque em um dos alvos `[x, y, raio]` até `meta` acertos. */
function tocar(quem, texto, alvos, meta, aoAcertar) {
  instruir(quem, texto);
  const [x0, y0] = alvos()[0];
  jogo.guia = [x0, y0, 'toca'];
  let acertos = 0;
  return tarefa((fim) => ({
    toque(x, y) {
      const i = alvos().findIndex(([ax, ay, r]) => Math.hypot(x - ax, y - ay) < r);
      if (i < 0) return;
      jogo.guia = null;
      aoAcertar(i, ++acertos);
      if (acertos >= meta) fim();
    },
  }));
}

const ROTEIROS = {
  async praca() {
    let forca = 0.12;
    let fase = 0;
    const atores = dupla();
    lugar(
      () => {
        fase += 0.06;
        const [x, y] = praca(Math.sin(fase) * forca);
        crianca('ellie', 'sentado', x - 12, y - 25);
        crianca('joel', 'sentado', 92, vista.chao + 14, '');
      },
      atores,
      { musica: 'festa' },
    );
    await falar('larissa', 'Olha a carinha dela. Empurra, meu nego. Devagar!', 'riso');
    await tocar(
      'lucas',
      'Toque no balanço para empurrar.',
      () => [[90, vista.chao - 16, 46]],
      6,
      () => {
        forca = Math.min(0.8, forca + 0.12);
        tocarSom('riso');
        coracoes(90, vista.chao - 40, 4);
      },
    );
    await falar('lucas', 'Joel, sua vez. Depois a gente toma sorvete.', 'feliz');
    await falar('larissa', 'A gente toma. Eles olham.', 'riso');
  },

  async feira() {
    const sacola = [];
    const atores = dupla();
    lugar(
      () => {
        feira();
        sacola.forEach((tipo, i) => banca(68 + i * 22, vista.chao + 26, tipo));
      },
      atores,
      { musica: 'festa' },
    );
    await falar(
      'lucas',
      'Olha a manga, olha o tomate! Pega a fruta que eu seguro a sacola.',
      'riso',
    );
    await tocar(
      'larissa',
      'Toque nas frutas para encher a sacola.',
      () => [34, 90, 146].map((x) => [x, vista.chao - 46, 22]),
      3,
      (i) => {
        sacola.push(i);
        tocarSom('certo_leve');
      },
    );
    await falar('larissa', 'Manga pra eles, pastel pra nós. É a lei da feira.', 'feliz');
    await falar('lucas', 'Nunca discuti com uma lei tão boa.', 'riso');
  },

  async sitio() {
    const galinhas = [
      { x: 68, y: vista.chao + 18, pulo: 0 },
      { x: 108, y: vista.chao + 8, pulo: 0 },
      { x: 90, y: vista.chao + 42, pulo: 0 },
    ];
    const atores = [...dupla(), ator('neneco', 90, vista.chao - 2, { ex: 'riso' })];
    lugar(sitio, atores, {
      musica: 'casa',
      frente: () => {
        galinhas.forEach((g, i) => {
          if (g.pulo > 0) g.pulo -= 1;
          galinha(
            g.x + Math.round(Math.sin(relogio.quadro / 40 + i * 2) * 8),
            g.y,
            g.pulo,
            i % 2 ? -1 : 1,
          );
        });
        crianca('ellie', 'engatinha', 48, vista.chao + 14);
      },
    });
    await falar('neneco', 'Aqui o menino aprende cedo: galinha não é brinquedo. É quase.', 'riso');
    await tocar(
      'lucas',
      'Toque nas galinhas.',
      () => galinhas.map((g) => [g.x, g.y - 10, 20]),
      5,
      (i) => {
        galinhas[i].pulo = 14;
        flutua('có!', galinhas[i].x, galinhas[i].y - 24, '#ffffff');
        tocarSom('riso');
      },
    );
    await falar(
      'neneco',
      'Quando ele crescer, ensino a assentar tijolo. Igual ensinei o pai.',
      'feliz',
    );
    await falar('lucas', 'E eu fico olhando e dando palpite, pai.', 'riso');
  },

  async praia() {
    let nivel = 0;
    const atores = dupla('casa', {});
    lugar(praia, atores, {
      musica: 'festa',
      frente: () => {
        castelo(90, vista.chao + 40, nivel);
        crianca('joel', 'sentado', 56, vista.chao + 10);
        crianca('ellie', 'sentado', 102, vista.chao + 10);
      },
    });
    await falar('larissa', 'Primeira vez deles no mar. Passa o protetor de novo.', 'sorri');
    await tocar(
      'juntos',
      'Toquem na areia para construir o castelo.',
      () => [[90, vista.chao + 30, 40]],
      5,
      () => {
        nivel++;
        tocarSom('folha');
      },
    );
    coracoes(90, vista.chao, 12);
    await falar('lucas', 'Obra entregue no prazo. Primeira da história.', 'riso');
    await falar('larissa', 'E o Joel já demoliu a torre.', 'susto');
  },

  async encontro() {
    const atores = [
      ator('lucas', 54, vista.chao + 26, {
        roupa: vestindo('lucas', 'festa'),
        ex: 'feliz',
        chapeu: '',
      }),
      ator('larissa', 126, vista.chao + 26, { roupa: vestindo('larissa', 'festa'), ex: 'feliz' }),
    ];
    lugar(restaurante, atores, {
      musica: 'noite',
      frente: () => mesaDeJantar(90, vista.chao + 8),
    });
    await falar('larissa', 'Os avós ficaram com eles. Já olhei o celular três vezes.', 'sorri');
    await falar('lucas', 'Quatro. Me dá aqui. Hoje é só a gente, minha nega.', 'feliz');
    await juntos('Um dedo de cada um para brindar.');
    tocarSom('brilho');
    coracoes(90, vista.chao - 20, 18);
    await falar('larissa', 'Lembra quando a gente achava que ia saber o que fazer?', 'riso');
    await falar('lucas', 'Não sabe ainda. Mas sabe com quem.', 'feliz');
  },
};

export async function passear(id) {
  aborta();
  const ficha = jogo.ficha;
  jogo.hud = true;
  await tempo('Passeio', 'Um dia fora de casa');
  if (ficha !== jogo.ficha) return;
  await ROTEIROS[id]();
  if (ficha !== jogo.ficha) return;
  if (!save.passeios.includes(id)) {
    save.passeios.push(id);
    ganhaCoracao(2);
  } else ganhaCoracao(1);
  salvar();
  lembrar(id);
  conferirConquistas();
  await espera(1);
  casaHub();
}
