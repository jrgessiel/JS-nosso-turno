/** Capítulo 3, "O grande dia": bolsa, mala, carro, parto e primeiras visitas. */
import { semErros } from '../sistemas/conquistas.js';
import { escrever } from '../arte/fonte.js';
import { adulto } from '../arte/personagens/adulto.js';
import { bebe } from '../arte/personagens/bebe.js';
import { tocarSom } from '../audio/efeitos.js';
import { P0, ator, comAbajur, lugar, noite, tempo } from '../cena/atores.js';
import { quarto, sala } from '../cenarios/casa.js';
import { carro, rua } from '../cenarios/exteriores.js';
import { camaHospital, hospital } from '../cenarios/hospital.js';
import { coracao } from '../cenarios/moveis.js';
import { arrastar } from '../minijogos/gestos.js';
import { mala } from '../minijogos/casa.js';
import { juntos, respirar } from '../minijogos/saude.js';
import { desenharImagem, retangulo } from '../nucleo/desenho.js';
import { cenario, espera } from '../nucleo/estado.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { save } from '../sistemas/save.js';
import { cartao, passar } from '../ui/cartoes.js';
import { falar } from '../ui/dialogo.js';
import { coracoes, ganhaCoracao, lembrar } from '../ui/efeitos.js';

export async function c3_bolsa() {
  let lue = 'dorme',
    lae = 'dorme';
  cenario(() => quarto('madrugada', false, { lucas: lue, larissa: lae }), {
    luz: comAbajur(170, vista.chao),
    musica: 'noite',
  });
  await espera(1.2);
  lae = 'susto';
  await falar('larissa', 'Lucas. Lucas! A bolsa estourou.', 'susto');
  lue = 'susto';
  await falar('lucas', 'Agora? Mas eles marcaram pra daqui a duas semanas!', 'susto');
  await falar('larissa', 'Avisa eles, então. A mala. PEGA A MALA.', 'triste');
}

export async function c3_mala() {
  const lu = ator('lucas', 24, P0() + 6, { roupa: 'passeio', chapeu: '', ex: 'susto' });
  lugar(() => sala('madrugada', save.casa), [lu], { luz: noite('#b4acdc'), musica: 'casa' });
  await passar('juntos');
  semErros('mala', await mala());
  await falar('lucas', 'Mala fechada. Chave. Onde eu botei a chave?', 'susto');
  await falar('larissa', 'Na sua mão, meu nego.');
}

export async function c3_carro() {
  let anda_ = 0;
  cenario(
    () => {
      rua(anda_);
      anda_ += 3;
      carro(46, vista.chao - 4);
    },
    { musica: null },
  );
  tocarSom('carro');
  await falar('lucas', 'Sinal vermelho. Claro. No dia de hoje.', 'susto');
  await falar('larissa', 'Olha pra mim só um segundo. Respira comigo.');
  await respirar(2);
  await falar('larissa', 'Isso. Agora dirige.', 'feliz');
}

export async function c3_parto() {
  const la = ator('larissa', 80, vista.chao + 4, {
      roupa: 'hospital',
      ex: 'triste',
      semSombra: true,
    }),
    lu = ator('lucas', 34, P0() + 8, { roupa: 'passeio', chapeu: '', ex: 'triste' }),
    dr = ator('marina', 156, P0(), {});
  let chegou = 0;
  lugar(
    () => {
      hospital('parto');
      camaHospital(50, vista.chao + 4);
    },
    [dr, la, lu],
    {
      musica: 'hospital',
      frente: () => {
        if (chegou > 0) desenharImagem(bebe('joel', 'manta', 'chora'), 96, vista.chao - 30);
        if (chegou > 1) desenharImagem(bebe('ellie', 'manta', 'chora'), 118, vista.chao - 24);
      },
    },
  );
  await falar('marina', 'Chegou a hora. Lucas, segura a mão dela e não solta.');
  await juntos('Segurem firme, os dois, até o fim.');
  la.ex = 'cansado';
  await cartao((t) => {
    retangulo(0, 0, LARGURA, vista.altura, '#fff6e8');
    if (t === 8) tocarSom('choro', false);
    if (t === 38) tocarSom('choro', true);
    if (t > 8) desenharImagem(bebe('joel', 'manta', 'chora'), 34, vista.altura / 2 - 60, 3);
    if (t > 38) desenharImagem(bebe('ellie', 'manta', 'chora'), 84, vista.altura / 2 - 20, 3);
    if (t > 50) {
      escrever('Joel chegou primeiro.', 90, vista.altura / 2 + 80, '#33203c', { al: 'c' });
      escrever('Três minutos depois, a Ellie.', 90, vista.altura / 2 + 94, '#33203c', { al: 'c' });
    }
  }, 2);
  chegou = 2;
  la.ex = 'feliz';
  lu.ex = 'chora';
  await falar('lucas', 'Eles são tão pequenos... eu não tô chorando. Tô sim.', 'chora');
  await falar('larissa', 'Vem. Pele com pele, um pra cada.', 'feliz');
  chegou = 0;
  lembrar('nascimento');
  await espera(0.8);
}

export async function c3_colo() {
  const e = { j: false, el: false };
  cenario(
    () => {
      retangulo(0, 0, LARGURA, vista.alturaCena, '#f2d8cc');
      for (let y = 10; y < vista.alturaCena; y += 18)
        for (let x = y % 36 ? 9 : 0; x < LARGURA; x += 18) coracao(x, y, '#f8c8c0');
      const yb = vista.alturaCena - 124;
      desenharImagem(
        adulto('larissa', {
          roupa: 'hospital',
          ex: e.j ? 'feliz' : 'cansado',
          pose: e.j ? 'colo' : '',
        }),
        6,
        yb,
        2,
      );
      desenharImagem(
        adulto('lucas', {
          roupa: 'passeio',
          chapeu: '',
          ex: e.el ? 'chora' : 'sorri',
          pose: e.el ? 'colo' : '',
        }),
        98,
        yb,
        2,
      );
      if (e.j) desenharImagem(bebe('joel', 'manta', 'dorme'), 21, yb + 56, 2);
      if (e.el) desenharImagem(bebe('ellie', 'manta', 'dorme'), 113, yb + 56, 2);
    },
    { musica: 'hospital' },
  );
  await passar('larissa');
  await arrastar(
    'larissa',
    'Leve o Joel até o peito, com calma.',
    (x, y) => desenharImagem(bebe('joel', 'manta', ''), x - 23, y - 34, 2),
    [134, 56],
    [43, vista.alturaCena - 48],
    { alvo: () => {} },
  );
  e.j = true;
  coracoes(43, vista.alturaCena - 80, 10);
  await passar('lucas');
  await arrastar(
    'lucas',
    'Agora a Ellie, pra você.',
    (x, y) => desenharImagem(bebe('ellie', 'manta', ''), x - 23, y - 34, 2),
    [44, 56],
    [135, vista.alturaCena - 48],
    { alvo: () => {} },
  );
  e.el = true;
  coracoes(135, vista.alturaCena - 80, 10);
  ganhaCoracao(1);
  await falar('larissa', 'Oi, meus amores. A gente tava esperando vocês.', 'feliz');
  lembrar('colo');
  await espera(1);
}

export async function c3_avos() {
  await tempo('Dois dias depois', 'A primeira visita');
  const ne = ator('neneco', 20, P0() - 6, { ex: 'chora' }),
    fl = ator('flavia', 48, P0(), {}),
    al = ator('alessandra', 132, P0(), {}),
    as = ator('assis', 160, P0() - 6, {}),
    lu = ator('lucas', 74, P0() + 22, { pose: 'colo', ex: 'sorri' }),
    la = ator('larissa', 106, P0() + 22, { pose: 'colo', ex: 'sorri' });
  lugar(() => sala('dia', save.casa), [ne, fl, al, as, lu, la], {
    musica: 'casa',
    frente: () => {
      desenharImagem(bebe('joel', 'manta', 'dorme'), lu.x - 11, lu.y - 34);
      desenharImagem(bebe('ellie', 'manta', 'dorme'), la.x - 11, la.y - 34);
    },
  });
  await falar('alessandra', 'Meu Deus. É a cara da minha filha.', 'feliz');
  await falar('assis', 'A cara é dela. A boca aberta dormindo é do pai.', 'riso');
  await falar('flavia', 'Neneco, você tá chorando?', 'riso');
  await falar('neneco', 'Tô não. É cimento no olho.', 'chora');
  await falar('flavia', 'Há vinte anos que é cimento.', 'riso');
  coracoes(90, vista.chao - 40, 16);
  await falar('alessandra', 'Quatro avós na mesma sala sem uma discussão. Anota a data.', 'riso');
  lembrar('avos');
  await espera(1.2);
}
