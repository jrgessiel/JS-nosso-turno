/** Capítulo 2, "O ninho": avós, prateleira, pintura, trabalho e berços. */
import { semErros } from '../sistemas/conquistas.js';
import { tocarSom } from '../audio/efeitos.js';
import { P0, anda, ator, contou, lugar, tempo } from '../cena/atores.js';
import { quartoBebe } from '../cenarios/casa.js';
import { obra } from '../cenarios/exteriores.js';
import { berco } from '../cenarios/moveis.js';
import { tinta } from './comum.js';
import { colarEstrelas, martelar, nivelar, pintar } from '../minijogos/obra.js';
import { assentar, atender } from '../minijogos/trabalho.js';
import { caixa, retangulo } from '../nucleo/desenho.js';
import { espera } from '../nucleo/estado.js';
import { vista } from '../nucleo/tela.js';
import { salvar, save } from '../sistemas/save.js';
import { escolher } from '../ui/botoes.js';
import { passar } from '../ui/cartoes.js';
import { falar } from '../ui/dialogo.js';
import { coracoes, dinheiro, faiscas, ganhaCoracao, lembrar } from '../ui/efeitos.js';

export async function c2_vos() {
  const q = { tinta: tinta(), prat: { inc: 9 } };
  const lu = ator('lucas', 92, P0(), { ex: 'sorri' }),
    la = ator('larissa', 134, P0(), { roupa: 'gestante', barriga: 2, pose: 'barriga' }),
    ne = ator('neneco', -20, P0()),
    fl = ator('flavia', -48, P0());
  lugar(() => quartoBebe('manha', q), [lu, la, ne, fl], { musica: 'casa' });
  anda(ne, 52);
  await anda(fl, 22);
  await falar('neneco', 'Sobrou tinta boa da obra. Pros meus netos, só do melhor.');
  await falar('flavia', 'E eu trouxe café. Separados a gente é. Mas de vó e vô, somos um time.');
  await falar('neneco', 'Lembra do que te ensinei, filho: primeiro o nível, depois o prego.');
  await falar('lucas', 'Tá bom, pai. Quer dizer... vô.', 'riso');
  await falar(
    'flavia',
    'Olha a cara dele. Neneco, ele ficou igualzinho a você quando descobriu.',
    'riso',
  );
  anda(ne, -24);
  await anda(fl, -52);
  save.escolhas.ninho = true;
}

export async function c2_prateleira() {
  const q = { tinta: tinta(), prat: { inc: 9 } };
  const lu = ator('lucas', 40, P0(), { ex: 'sorri', chapeu: '' }),
    la = ator('larissa', 78, P0(), { roupa: 'gestante', barriga: 2 });
  lugar(() => quartoBebe('manha', q), [lu, la], { musica: 'casa' });
  await falar('larissa', 'Antes de pintar, a prateleira. Eu cuido do nível, você do martelo.');
  await passar('larissa');
  await nivelar(q.prat);
  await passar('lucas');
  await martelar([
    { x: 108, y: vista.chao - 48, n: 0 },
    { x: 127, y: vista.chao - 48, n: 0 },
    { x: 146, y: vista.chao - 48, n: 0 },
  ]);
  q.prat.cheia = true;
  contou('lucas');
  await falar('lucas', 'Reta! Primeira prateleira feita a quatro mãos.', 'riso');
}

export async function c2_parede() {
  const q = { tinta: tinta(), prat: { inc: 0, cheia: true }, estrelas: [] };
  const lu = ator('lucas', 44, P0(), { ex: 'sorri', chapeu: '' }),
    la = ator('larissa', 80, P0(), { roupa: 'gestante', barriga: 2, pose: 'barriga' });
  lugar(() => quartoBebe('dia', q), [lu, la], { musica: 'casa' });
  await passar('lucas');
  await pintar(q.tinta);
  contou('lucas');
  lu.ex = 'feliz';
  await falar('lucas', 'Parede pronta. Falta o teu toque.');
  await passar('larissa');
  await colarEstrelas(q.estrelas, 5);
  save.escolhas.estrelas = q.estrelas;
  contou('larissa');
  salvar();
  la.ex = 'riso';
  coracoes(90, vista.chao - 30, 12);
  await falar('larissa', 'Agora sim é o quarto deles.');
}

export async function c2_trabalho() {
  await tempo('Semana 30', 'Contas pra pagar, turno pra cumprir');
  lugar(
    () => obra(0),
    [ator('lucas', 22, P0(), { roupa: 'trabalho', ex: 'sorri' }), ator('neneco', 160, P0(), {})],
    { musica: 'casa' },
  );
  await falar('neneco', 'Muro do vizinho. Quinze tijolos, prumo certo, e o dinheiro é teu.');
  await passar('lucas');
  semErros('pedreiro', await assentar(10));
  dinheiro(250);
  contou('lucas');
  await falar('neneco', 'Esse é meu filho.', 'feliz');
  await tempo('Enquanto isso', 'Na farmácia');
  await passar('larissa');
  const atendimento = await atender([
    ['Fralda tamanho P, por favor.', [0]],
    ['Assadura no bumbum: pomada e algodão.', [1, 4]],
    ['Quero medir a febre e levar soro.', [3, 2]],
  ]);
  semErros('farmacia', atendimento);
  contou('larissa');
}

export async function c2_bercos() {
  const q = {
    mobile: false,
    estrelas: save.escolhas.estrelas || [],
    prat: { inc: 0, cheia: true },
  };
  let feitos = 0;
  const lu = ator('lucas', 68, P0() + 14, { ex: 'sorri', chapeu: '' }),
    la = ator('larissa', 112, P0() + 14, { roupa: 'gestante', barriga: 2, pose: 'barriga' });
  lugar(
    () => {
      quartoBebe('tarde', q);
      for (const [i, x] of [32, 148].entries()) {
        if (feitos > i) berco(x, vista.chao + 16, null);
        else if (save.escolhas.berco === 0) {
          retangulo(x - 24, vista.chao + 22, 48, 4, '#c98a5a');
          retangulo(x - 22, vista.chao + 17, 44, 4, '#e0a870');
          retangulo(x - 18, vista.chao + 12, 36, 4, '#b87c50');
        } else {
          caixa(x - 18, vista.chao + 4, 36, 22, '#c8a070');
          retangulo(x - 2, vista.chao + 4, 4, 22, '#e8c890');
        }
      }
    },
    [lu, la],
    { musica: 'casa' },
  );
  await falar('lucas', 'Falta o berço. Dois berços. Eu faço, ou a gente compra?');
  const i = await escolher(
    'juntos',
    'Decidam juntos.',
    [
      { rot: 'Lucas faz (R$ 240)', desab: save.dinheiro < 240 },
      {
        rot: 'Comprar prontos (R$ 700)',
        desab: save.dinheiro < 700,
        sub: save.dinheiro < 700 ? 'falta dinheiro' : '',
      },
    ].concat(save.dinheiro < 240 ? [{ rot: 'Pedir ajuda ao Neneco' }] : []),
  );
  save.escolhas.berco = i;
  salvar();
  if (i === 0) {
    dinheiro(-240);
    await passar('lucas');
    await martelar([
      { x: 32, y: vista.chao + 10, n: 0 },
      { x: 148, y: vista.chao + 10, n: 0 },
    ]);
    feitos = 2;
    contou('lucas');
    await falar('larissa', 'Levou o sábado inteiro, mas tem carinho em cada parafuso.', 'riso');
  } else {
    if (i === 1) dinheiro(-700);
    await espera(0.3);
    feitos = 1;
    tocarSom('martelo');
    await espera(0.5);
    feitos = 2;
    tocarSom('martelo');
    ganhaCoracao(1);
    await falar(
      'larissa',
      i === 1
        ? 'Chegaram montados. E sobrou energia pra gente jantar junto.'
        : 'Seu pai montou os dois em uma tarde. E ainda jantou aqui.',
    );
  }
  q.mobile = true;
  tocarSom('brilho');
  faiscas(90, vista.chao - 90);
  await falar('lucas', 'Olha esse quarto. Agora só faltam eles.', 'feliz');
  lembrar('quarto');
  await espera(1.4);
}
