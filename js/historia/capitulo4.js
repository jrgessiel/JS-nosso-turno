/** Capítulo 4, "Três da manhã": mamada, arroto, berço, fralda e conversa. */
import { semErros } from '../sistemas/conquistas.js';
import { escrever } from '../arte/fonte.js';
import { bebe } from '../arte/personagens/bebe.js';
import { tocarSom } from '../audio/efeitos.js';
import { P0, ator, comAbajur, contou, lugar } from '../cena/atores.js';
import { quarto, sala } from '../cenarios/casa.js';
import { berco } from '../cenarios/moveis.js';
import { bercos, fundoQuarto } from './comum.js';
import { deitar, trocarFralda } from '../minijogos/bebe.js';
import { arrastar } from '../minijogos/gestos.js';
import { arrotar, mamar } from '../minijogos/saude.js';
import { desenharImagem } from '../nucleo/desenho.js';
import { cenario, espera, jogo } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { vista } from '../nucleo/tela.js';
import { save } from '../sistemas/save.js';
import { escolher } from '../ui/botoes.js';
import { passar } from '../ui/cartoes.js';
import { falar } from '../ui/dialogo.js';
import { ganhaCoracao, lembrar } from '../ui/efeitos.js';

export async function c4_joel() {
  let j = 'chora';
  const el = 'dorme';
  const la = ator('larissa', 80, P0() + 6, { roupa: 'pijama', ex: 'cansado' }),
    lu = ator('lucas', 106, P0() + 6, { roupa: 'pijama', ex: 'cansado' });
  lugar(fundoQuarto('madrugada'), [la, lu], {
    luz: comAbajur(90, vista.chao - 20),
    musica: null,
    frente: () => {
      bercos(j, el)();
      if (j === 'chora' && relogio.quadro % 40 < 20)
        escrever('buá!', 32, vista.chao - 32, '#ffffff', { al: 'c', sombra: '#1a1028' });
    },
  });
  tocarSom('choro', false);
  await falar('larissa', 'Três da manhã. Lucas... alguém tá chorando.', 'cansado');
  for (;;) {
    const k = await escolher('juntos', 'O Joel está chupando a mãozinha. O que é?', [
      'Fome',
      'Fralda suja',
      'Quer colo',
    ]);
    if (k === 0) break;
    tocarSom('choro', false);
    await falar('larissa', 'Não passou... Olha a mãozinha na boca, meu nego.', 'triste');
  }
  tocarSom('certo');
  j = '';
  lugar(
    () => {
      sala('madrugada', save.casa);
    },
    [
      ator('larissa', 70, P0(), { roupa: 'pijama', pose: 'colo', ex: 'sorri' }),
      ator('lucas', 140, P0(), { roupa: 'pijama', ex: 'cansado' }),
    ],
    {
      luz: comAbajur(12, vista.chao - 40),
      musica: 'noite',
      frente: () =>
        desenharImagem(
          bebe('joel', 'manta', ((relogio.quadro / 8) | 0) % 2 ? 'o' : 'pisca'),
          58,
          vista.chao - 4,
        ),
    },
  );
  await passar('larissa');
  await mamar();
  contou('larissa');
  await falar('larissa', 'Quando ele solta, acabou. Quem manda no tempo é ele. Sua vez.');
  const lu2 = ator('lucas', 60, P0(), { roupa: 'pijama', pose: 'colo', ex: 'sorri' });
  lugar(
    () => {
      sala('madrugada', save.casa);
    },
    [lu2, ator('larissa', 140, P0(), { roupa: 'pijama', ex: 'cansado' })],
    {
      luz: comAbajur(12, vista.chao - 40),
      musica: 'noite',
      frente: () => desenharImagem(bebe('joel', 'manta', 'pisca'), 48, vista.chao - 14),
    },
  );
  await passar('lucas');
  semErros('arroto', await arrotar());
  contou('lucas');
  await falar('lucas', 'Ganhei um arroto. Nunca fiquei tão orgulhoso.', 'riso');
  await deitar('joel', 'lucas');
}

export async function c4_berco() {
  let j = false;
  const lu = ator('lucas', 90, P0() + 6, { roupa: 'pijama' });
  lugar(fundoQuarto('madrugada'), [lu], {
    luz: comAbajur(90, vista.chao - 20),
    musica: 'noite',
    frente: bercos(null, null),
  });
  const fr = jogo.cena;
  cenario(
    () => {
      fr();
      berco(32, vista.chao + 18, j ? 'joel' : null, 'dorme');
      berco(148, vista.chao + 18, 'ellie', 'dorme');
    },
    { luz: comAbajur(90, vista.chao - 20) },
  );
  await passar('lucas');
  const resultado = await arrastar(
    'lucas',
    'Leve o Joel até o berço. Bem devagar.',
    (x, y) => desenharImagem(bebe('joel', 'manta', 'dorme'), x - 12, y - 18),
    [90, vista.chao + 8],
    [32, vista.chao + 4],
    { lento: true, alvo: () => {} },
  );
  j = true;
  semErros('berco', resultado);
  await falar('lucas', 'Dormiu. Ninguém. Se. Mexe.', 'susto');
}

export async function c4_ellie() {
  const e = 'chora';
  lugar(
    fundoQuarto('madrugada'),
    [
      ator('lucas', 68, P0() + 6, { roupa: 'pijama', ex: 'cansado' }),
      ator('larissa', 106, P0() + 6, { roupa: 'pijama', ex: 'cansado' }),
    ],
    { luz: comAbajur(90, vista.chao - 20), musica: null, frente: () => bercos('dorme', e)() },
  );
  tocarSom('choro', true);
  await falar('lucas', 'Era bom demais. Agora é ela. E subiu um cheirinho suspeito.', 'susto');
  await falar('larissa', 'Fralda é contigo. Eu te guio.', 'sorri');
  await passar('lucas');
  await trocarFralda('ellie', 'lucas');
  lugar(
    fundoQuarto('madrugada'),
    [
      ator('lucas', 68, P0() + 6, { roupa: 'pijama', ex: 'sorri' }),
      ator('larissa', 106, P0() + 6, { roupa: 'pijama', ex: 'riso' }),
    ],
    { luz: comAbajur(90, vista.chao - 20), musica: 'noite', frente: bercos('dorme', 'dorme') },
  );
  await falar('larissa', 'Olha só. Sem travar.', 'riso');
}

export async function c4_cama() {
  let lue = '',
    lae = '',
    dormem = false;
  cenario(() => quarto('madrugada', dormem, { lucas: lue, larissa: lae }), {
    luz: comAbajur(170, vista.chao),
    musica: 'noite',
  });
  lue = 'triste';
  await falar('lucas', 'Minha nega... eu tô com medo de não ser bom nisso.', 'triste');
  await falar('larissa', 'Você acabou de trocar uma fralda às três da manhã.');
  lue = 'sorri';
  await falar('lucas', 'Do avesso, quase.');
  lae = 'sorri';
  await falar('larissa', 'Quase. Eu também tô com medo. Só que com você do lado, é menos.');
  ganhaCoracao(1);
  await espera(1);
  dormem = true;
  await espera(3);
  lembrar('madrugada');
  await espera(1.5);
}
