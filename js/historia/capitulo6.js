/** Capítulo 6, "A noite da cólica": choro, ninar, discussão e reconciliação. */
import { escrever, quebrarLinhas } from '../arte/fonte.js';
import { adulto } from '../arte/personagens/adulto.js';
import { bebe, bebeGrande } from '../arte/personagens/bebe.js';
import { tocarSom } from '../audio/efeitos.js';
import { P0, ator, comAbajur, contou, lugar } from '../cena/atores.js';
import { sala } from '../cenarios/casa.js';
import { penumbra } from '../cenarios/elementos.js';
import { coracao } from '../cenarios/moveis.js';
import { fone } from './comum.js';
import { circulos } from '../minijogos/gestos.js';
import { ninar, respirar } from '../minijogos/saude.js';
import { caixa, desenharImagem, pixel, retangulo, ruido } from '../nucleo/desenho.js';
import { cenario, espera, jogo } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { salvar, save } from '../sistemas/save.js';
import { escolher } from '../ui/botoes.js';
import { passar } from '../ui/cartoes.js';
import { chip, falar } from '../ui/dialogo.js';
import { coracoes, ganhaCoracao, lembrar } from '../ui/efeitos.js';
import { COR, NOMES } from '../ui/identidade.js';

export async function c6_choro() {
  const la = ator('larissa', 62, P0(), { roupa: 'pijama', ex: 'cansado', pose: 'colo' }),
    lu = ator('lucas', 118, P0(), { roupa: 'pijama', ex: 'cansado' });
  lugar(() => sala('madrugada', save.casa), [la, lu], {
    luz: comAbajur(12, vista.chao - 40),
    musica: null,
    frente: () => {
      desenharImagem(bebe('ellie', 'manta', 'chora'), la.x - 11, la.y - 34);
    },
  });
  tocarSom('choro', true);
  await falar('larissa', 'Duas horas de choro, Lucas. A Ellie não para.', 'chora');
  await falar('lucas', 'Já mamou, a fralda tá limpa e não tem febre. Deve ser cólica.', 'cansado');
  await passar('larissa');
  const cx = 90,
    cy = Math.round(vista.alturaCena * 0.48);
  let calma = 0;
  cenario(
    () => {
      retangulo(0, 0, LARGURA, vista.alturaCena, '#4a4070');
      caixa(24, 24, 132, vista.alturaCena - 34, '#e8d4b4');
      caixa(32, 31, 116, vista.alturaCena - 48, '#bfe3dc');
      bebeGrande('ellie', cx, cy, calma > 70 ? 'pisca' : 'chora', false);
    },
    { luz: comAbajur(90, cy), musica: 'noite' },
  );
  await circulos('larissa', 'Círculos na barriguinha, com carinho.', cx, cy + 18, {
    raio: 18,
    desenha: (p) => (calma = p),
  });
  contou('larissa');
}

export async function c6_ninar() {
  const lu = ator('lucas', 90, P0(), { roupa: 'pijama', pose: 'colo', ex: 'cansado' });
  lugar(
    () => sala('madrugada', save.casa),
    [lu, ator('larissa', 150, P0(), { roupa: 'pijama', ex: 'cansado' })],
    {
      luz: comAbajur(12, vista.chao - 40),
      musica: 'noite',
      frente: () => {
        lu.x = 90 + ((jogo.mini && jogo.mini.balanco) || 0);
        desenharImagem(bebe('ellie', 'manta', 'pisca'), lu.x - 11, lu.y - 34);
      },
    },
  );
  await falar('larissa', 'Melhorou um pouquinho... e voltou. Tenta ninar.', 'cansado');
  await passar('lucas');
  await ninar('lucas', 'ellie');
  contou('lucas');
}

export async function c6_briga() {
  const la = ator('larissa', 52, P0(), { roupa: 'pijama', ex: 'bravo' }),
    lu = ator('lucas', 128, P0(), { roupa: 'pijama', ex: 'triste', pose: 'colo' });
  lugar(() => sala('madrugada', save.casa), [la, lu], {
    luz: comAbajur(12, vista.chao - 40),
    musica: null,
    frente: () => desenharImagem(bebe('ellie', 'manta', 'chora'), lu.x - 11, lu.y - 34),
  });
  const [l, a] = save.feitos,
    maisEla = a > l;
  tocarSom('choro', true);
  await falar('larissa', 'Voltou de novo... Você tá balançando do jeito errado.', 'bravo');
  lu.ex = 'bravo';
  await falar('lucas', 'Então faz você! Nada do que eu faço tá bom.', 'bravo');
  la.ex = 'chora';
  await falar(
    'larissa',
    maisEla
      ? 'Eu faço tudo o dia inteiro. É isso que eu faço.'
      : 'Eu sei que você faz. Eu vejo. E mesmo assim parece que é só comigo.',
    'chora',
  );
  lu.ex = 'triste';
  la.ex = 'triste';
  await espera(1);
  await falar('', 'Ninguém aqui é o vilão. Cada um vai dizer, escondido, o que está sentindo.');
}

export async function c6_segredo() {
  const op = {
      larissa: ['Cansaço', 'Medo de errar', 'Carregando sozinha'],
      lucas: ['Cansaço', 'Me sinto inútil', 'Medo de não dar conta'],
    },
    r = {};
  for (const q of ['larissa', 'lucas']) {
    jogo.portador = null;
    cenario(
      () => {
        retangulo(0, 0, LARGURA, vista.alturaCena, '#241a3e');
        for (let i = 0; i < 30; i++)
          if (((relogio.quadro / 12 + i) | 0) % 5)
            pixel(ruido(i) * LARGURA, ruido(i + 4) * vista.alturaCena, '#6a5890');
        coracao(90, vista.alturaCena / 2 - 44);
        escrever(NOMES[q], 90, vista.alturaCena / 2 - 26, '#ffffff', { al: 'c', e: 2 });
        escrever('só você olha a tela', 90, vista.alturaCena / 2, '#c8a8f0', { al: 'c' });
        desenharImagem(adulto(q, { roupa: 'pijama', ex: 'triste' }), 71, vista.alturaCena / 2 + 14);
      },
      { musica: 'noite' },
    );
    await passar(q);
    r[q] = await escolher(q, 'O que você sente agora?', op[q]);
  }
  save.escolhas.sent = [op.larissa[r.larissa], op.lucas[r.lucas]];
  save.escolhas.ri = [r.larissa, r.lucas];
  salvar();
  const t0 = relogio.quadro;
  cenario(
    () => {
      retangulo(0, 0, LARGURA, vista.alturaCena, '#241a3e');
      const t = relogio.quadro - t0;
      [
        ['larissa', 0],
        ['lucas', 1],
      ].forEach(([q, i]) => {
        const w = Math.min(1, t / 18) * 156,
          y = 36 + i * ((vista.alturaCena - 60) / 2);
        caixa(90 - w / 2, y, w, (vista.alturaCena - 60) / 2 - 10, '#fbf1e0');
        if (t > 18) {
          chip(20, y + 6, NOMES[q], COR[q]);
          desenharImagem(adulto(q, { roupa: 'pijama', ex: 'triste' }), 18, y + 22);
          quebrarLinhas(save.escolhas.sent[i], 90).forEach((l, k) =>
            escrever(l, 108, y + 34 + k * 12, '#33203c', { al: 'c' }),
          );
        }
      });
      if (t > 30) {
        coracao(90, 26);
      }
    },
    { musica: 'noite' },
  );
  jogo.portador = null;
  await falar('juntos', 'Vejam juntos.');
}

export async function c6_paz() {
  const [a, b] = save.escolhas.ri || [0, 0];
  const la = ator('larissa', 66, P0(), { roupa: 'pijama', ex: 'triste' }),
    lu = ator('lucas', 116, P0(), { roupa: 'pijama', ex: 'triste' });
  lugar(() => sala('madrugada', save.casa), [la, lu], {
    luz: comAbajur(12, vista.chao - 40),
    musica: 'noite',
  });
  if (!a && !b) {
    await falar('juntos', 'A gente tava sentindo a mesma coisa.');
  }
  await falar(
    'lucas',
    [
      'Então o próximo turno é meu. Você dorme.',
      'Você não erra sozinha. A gente aprende junto.',
      'Desculpa, minha nega. Me diz do que precisa, ou deixa que eu descubro.',
    ][a],
    'sorri',
  );
  await falar(
    'larissa',
    [
      'Então a gente reveza, meu nego. Duas horas cada um.',
      'Inútil? Quem fez o Joel arrotar foi você.',
      'Ninguém dá conta de tudo. A gente dá conta junto.',
    ][b],
    'sorri',
  );
  la.ex = lu.ex = 'sorri';
  la.x = 80;
  lu.x = 104;
  coracoes(92, vista.chao - 20, 16);
  ganhaCoracao(2);
  await fone(
    'marina',
    'Cólica passa. Se não aguentar, deixe no berço com segurança e respire. Nunca sacuda. Febre ou choro diferente: me liguem.',
  );
}

export async function c6_amanhece() {
  let dia = false;
  const la = ator('larissa', 70, P0(), { roupa: 'pijama', pose: 'colo', ex: 'sorri' }),
    lu = ator('lucas', 112, P0(), { roupa: 'pijama', ex: 'sorri' });
  lugar(() => sala(dia ? 'manha' : 'madrugada', save.casa), [la, lu], {
    musica: 'noite',
    frente: () => {
      desenharImagem(bebe('ellie', 'manta', dia ? 'dorme' : 'pisca'), la.x - 11, la.y - 34);
      if (!dia) {
        penumbra('#a89cd8');
      }
    },
  });
  await passar('juntos');
  await respirar(2);
  await falar('larissa', 'Agora sim. Vem cá, minha filha. A gente tá mais calmo.', 'feliz');
  await espera(0.6);
  dia = true;
  tocarSom('brilho');
  await falar('lucas', 'Amanheceu. Ela dormiu.', 'sorri');
  await falar('larissa', 'E a gente continua do mesmo lado.', 'feliz');
  lembrar('colica');
  await espera(1.6);
}
