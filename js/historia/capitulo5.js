/** Capítulo 5, "Contas e palpites": bico, contas, mercado, palpites e folga. */
import { conquistar, semErros } from '../sistemas/conquistas.js';
import { escrever } from '../arte/fonte.js';
import { adulto } from '../arte/personagens/adulto.js';
import { tocarSom } from '../audio/efeitos.js';
import { P0, ator, comAbajur, contou, lugar } from '../cena/atores.js';
import { cozinha, sala } from '../cenarios/casa.js';
import { balcao, farmacia, posProduto } from '../cenarios/comercio.js';
import { obra } from '../cenarios/exteriores.js';
import { coracao, sofa, sofaFrente } from '../cenarios/moveis.js';
import { fone } from './comum.js';
import { tarefa } from '../minijogos/base.js';
import { arrastar } from '../minijogos/gestos.js';
import { assentar } from '../minijogos/trabalho.js';
import { caixa, desenharImagem, elipse, retangulo } from '../nucleo/desenho.js';
import { cenario, espera, jogo } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { salvar, save } from '../sistemas/save.js';
import { escolher } from '../ui/botoes.js';
import { cartao, passar } from '../ui/cartoes.js';
import { falar, instruir } from '../ui/dialogo.js';
import { coracoes, dinheiro, ganhaCoracao, lembrar } from '../ui/efeitos.js';

export async function c5_bico() {
  const la = ator('larissa', 62, P0(), { ex: 'triste' }),
    lu = ator('lucas', 116, P0(), {});
  lugar(() => sala('dia', save.casa), [la, lu], { musica: 'casa' });
  await falar('larissa', 'Chegaram as contas. E a fralda tá acabando.');
  await falar('lucas', 'Me chamaram pra um bico no sábado. Um muro, trezentos reais.');
  const k = await escolher('juntos', 'O que vocês decidem?', [
    { rot: 'Pegar o bico', sub: '+R$ 300' },
    { rot: 'Ficar em casa', sub: '+1 ♥' },
  ]);
  save.escolhas.fica = k;
  salvar();
  if (k) {
    ganhaCoracao(1);
    la.ex = 'riso';
    await falar('larissa', 'Então o sábado é nosso. A gente aperta aqui e ali.');
  } else {
    await falar('larissa', 'Vai lá. Eu chamo minha mãe pra me ajudar.');
    lugar(() => obra(0), [ator('lucas', 22, P0(), { roupa: 'trabalho', ex: 'sorri' })], {
      musica: 'casa',
    });
    await passar('lucas');
    semErros('pedreiro', await assentar(8));
    dinheiro(300);
    contou('lucas');
  }
}

export async function c5_contas() {
  const contas = [
    ['Luz', 120],
    ['Água', 60],
    ['Internet', 90],
  ];
  cenario(
    () => {
      cozinha('noite');
      retangulo(0, vista.chao + 4, LARGURA, vista.altura, '#8f5c3e');
      retangulo(0, vista.chao + 4, LARGURA, 4, '#c28c60');
      for (let y = vista.chao + 18; y < vista.alturaCena; y += 14)
        retangulo(0, y, LARGURA, 1, '#7a4c34');
      caixa(64, vista.alturaCena - 50, 52, 42, '#1a1028');
      caixa(65, vista.alturaCena - 49, 50, 40, '#4cc0aa');
      retangulo(65, vista.alturaCena - 49, 50, 7, '#90e4d0');
      retangulo(78, vista.alturaCena - 47, 24, 3, '#1a4038');
      escrever('pagar', 90, vista.alturaCena - 30, '#0c2c28', { al: 'c' });
    },
    { musica: 'casa' },
  );
  const boleto = (n, v) => (x, y) => {
    caixa(x - 27, y - 16, 54, 32, '#1a1028');
    caixa(x - 26, y - 15, 52, 30, '#fbf1e0');
    retangulo(x - 26, y - 15, 52, 4, '#e2607a');
    escrever(n, x, y - 7, '#33203c', { al: 'c' });
    escrever('R$ ' + v, x, y + 4, '#a03450', { al: 'c' });
  };
  for (const [n, v] of contas) {
    await arrastar(
      'lucas',
      'Arraste a conta até o pote.',
      boleto(n, v),
      [90, vista.chao - 44],
      [90, vista.alturaCena - 34],
      { alvo: () => {} },
    );
    dinheiro(-v);
  }
  await falar('lucas', 'Pago. Respira, carteira.', 'riso');
}

export async function c5_mercado() {
  const itens = [
      ['Arroz', '#f8f4ee'],
      ['Fralda P', '#8fd0f2'],
      ['Café', '#d9a870'],
      ['Pilha', '#ffd44a'],
      ['Sabão neutro', '#bfe8d8'],
      ['Chocolate', '#e2a0a0'],
    ],
    certos = [1, 2, 4],
    pegos = [];
  lugar(
    () => cozinha('manha'),
    [ator('larissa', 62, P0() + 8, { ex: 'sorri' }), ator('lucas', 116, P0() + 8, { ex: 'sorri' })],
    { musica: 'casa' },
  );
  await falar('larissa', 'Vai no mercado? Vou te falar a lista. Uma vez só.', 'sorri');
  await passar('larissa');
  await cartao(() => {
    retangulo(0, 0, LARGURA, vista.altura, '#1f6c62');
    escrever('Só a Larissa olha', 90, vista.altura / 2 - 80, '#c8f4e8', { al: 'c' });
    caixa(30, vista.altura / 2 - 58, 120, 100, '#fbf1e0');
    ['Fralda P', 'Sabão neutro', 'Café'].forEach((l, i) =>
      escrever(l, 90, vista.altura / 2 - 40 + i * 24, '#33203c', { al: 'c', e: 1 }),
    );
    escrever('Diga em voz alta e passe', 90, vista.altura / 2 + 60, '#ffffff', { al: 'c' });
    escrever('o celular. Toque depois.', 90, vista.altura / 2 + 72, '#ffffff', { al: 'c' });
  }, 1);
  await passar('lucas');
  cenario(
    () => {
      farmacia(itens, pegos);
      retangulo(0, 0, LARGURA, 22, '#c8605c');
      escrever('MERCADO', 90, 8, '#ffffff', { al: 'c' });
      balcao(vista.chao + 22);
      desenharImagem(
        adulto('lucas', { ex: pegos.length ? 'sorri' : 'susto' }),
        70,
        vista.chao - 34,
      );
    },
    { musica: 'casa' },
  );
  instruir('lucas', 'O que estava mesmo na lista?');
  let erros = 0;
  const compras = await tarefa((fim) => ({
    toque(x, y) {
      const i = itens.findIndex((_, i) => {
        const [a, b] = posProduto(i);
        return x >= a && x <= a + 80 && y >= b && y <= b + 24;
      });
      if (i < 0 || pegos.includes(i)) return;
      if (!certos.includes(i)) {
        erros++;
        tocarSom('errado');
        instruir('lucas', erros > 1 ? 'Pergunta pra ela, vai. Ela sabe.' : 'Hmm... isso não tava.');
        return;
      }
      pegos.push(i);
      dinheiro(-30);
      if (pegos.length === 3) fim();
    },
  }));
  if (!erros) ganhaCoracao(1);
  if (!erros && !compras.pulou) conquistar('mercado');
  lugar(
    () => sala('tarde', save.casa),
    [ator('larissa', 66, P0(), { ex: 'riso' }), ator('lucas', 116, P0(), { ex: 'sorri' })],
    { musica: 'casa' },
  );
  await falar(
    'lucas',
    erros
      ? 'Trouxe tudo. Só errei umas coisinhas no caminho.'
      : 'Tudo certo. E nem trouxe o chocolate.',
    'riso',
  );
}

export async function c5_palpites() {
  const la = ator('larissa', 76, P0() + 14, {}),
    lu = ator('lucas', 108, P0() + 14, {}),
    al = ator('alessandra', 24, P0(), {}),
    as = ator('assis', 50, P0() - 8, {}),
    ne = ator('neneco', 132, P0() - 8, {}),
    fl = ator('flavia', 158, P0(), {});
  lugar(() => sala('dia', save.casa), [al, as, ne, fl, la, lu], { musica: 'casa' });
  await falar('alessandra', 'Cadê meus netos? Trouxe sopa e opinião.', 'riso');
  await falar('neneco', 'E eu trouxe os outros avós. Todo mundo na mesma carona.', 'riso');
  let certos = 0;
  for (const [quem, dito, certo, doutora] of [
    [
      'alessandra',
      'No meu tempo, um chazinho passava qualquer cólica.',
      1,
      'Até os seis meses é só leite materno. Nem chá, nem água.',
    ],
    [
      'flavia',
      'Quando eles dormirem, vocês descansem também.',
      0,
      'Essa eu assino. Descansar também é cuidar.',
    ],
    [
      'assis',
      'Põe de bruços que dorme a noite inteira.',
      1,
      'Pra dormir, sempre de barriga pra cima.',
    ],
  ]) {
    await falar(quem, dito);
    const r = await escolher('juntos', 'E aí?', ['Boa, vamos fazer', 'Agradecer e deixar passar']);
    if (r === certo) {
      certos++;
      tocarSom('certo');
      la.ex = lu.ex = 'sorri';
      coracoes(90, vista.chao - 20, 8);
    } else {
      tocarSom('errado');
      la.ex = lu.ex = 'triste';
    }
    await fone('marina', (r === certo ? 'Isso! ' : 'Cuidado! ') + doutora);
    la.ex = lu.ex = '';
  }
  if (certos > 1) ganhaCoracao(1);
  if (certos === 3) conquistar('avos');
  await falar('larissa', 'Obrigada, gente, de verdade. Agora a gente filtra junto.', 'feliz');
  await falar('assis', 'Tradução: vamos embora que eles querem dormir.', 'riso');
  lembrar('palpites');
}

export async function c5_folga() {
  let k = -1;
  lugar(
    () => {
      sala('noite', save.casa);
      sofa(vista.chao + 8);
    },
    [
      ator('lucas', 68, vista.chao + 34, { roupa: 'pijama', ex: 'sorri', semSombra: true }),
      ator('larissa', 112, vista.chao + 34, { roupa: 'pijama', ex: 'sorri', semSombra: true }),
    ],
    {
      luz: comAbajur(90, vista.chao),
      musica: 'noite',
      frente: () => {
        sofaFrente(vista.chao + 8);
        if (k === 1) {
          caixa(66, vista.alturaCena - 32, 48, 22, '#c8a070');
          elipse(90, vista.alturaCena - 22, 18, 8, '#e8b060');
          elipse(90, vista.alturaCena - 23, 14, 6, '#ffd860');
          for (const [a, b] of [
            [82, -24],
            [94, -22],
            [90, -27],
          ])
            retangulo(a, vista.alturaCena + b, 4, 3, '#c0392b');
        }
        if (k === 2) {
          const q = ((relogio.quadro / 30) | 0) % 2 ? 112 : 68;
          caixa(q - 16, vista.chao - 52, 32, 18, '#ffffff');
          retangulo(q - 2, vista.chao - 34, 4, 4, '#ffffff');
          if (relogio.quadro % 30 < 15) coracao(q, vista.chao - 47);
          else escrever('...', q, vista.chao - 45, '#33203c', { al: 'c' });
        }
      },
    },
  );
  await falar('lucas', 'Minha nega. Os dois dormiram. Ao mesmo tempo.', 'susto');
  await falar('larissa', 'E agora? O que uma pessoa faz?', 'susto');
  k = await escolher('juntos', 'Vocês têm uma hora.', ['Dormir', 'Pizza fria', 'Conversar']);
  ganhaCoracao(1);
  save.escolhas.folga = k;
  if (k === 0) conquistar('soneca');
  salvar();
  if (k === 0) {
    jogo.atores[0].ex = jogo.atores[1].ex = 'dorme';
    await falar('lucas', 'Só cinco minutinhos aqui mesmo...', 'dorme');
  } else if (k === 1) {
    jogo.atores[0].ex = jogo.atores[1].ex = 'feliz';
    await falar('larissa', 'Nunca comi nada tão bom na vida.', 'feliz');
  } else {
    jogo.atores[0].ex = jogo.atores[1].ex = 'riso';
    await falar('larissa', 'Me conta uma coisa que não seja fralda.', 'riso');
  }
  await espera(1.5);
}
