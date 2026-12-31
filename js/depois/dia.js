/** Um dia do pós-jogo: divisão de tarefas, trabalho, visitas, noite e pagamento. */
import { escrever, quebrarLinhas } from '../arte/fonte.js';
import { adulto } from '../arte/personagens/adulto.js';
import { bebe } from '../arte/personagens/bebe.js';
import { tocarSom } from '../audio/efeitos.js';
import { P0, ator, comAbajur, lugar, tempo } from '../cena/atores.js';
import { cozinha, fogao } from '../cenarios/casa.js';
import { brilho, penumbra } from '../cenarios/elementos.js';
import { obra } from '../cenarios/exteriores.js';
import { sofaFrente } from '../cenarios/moveis.js';
import { casaCom, casaHub } from './casa.js';
import { MARCOS } from './marcos.js';
import {
  conferirConquistas,
  fantasiaDasCriancas,
  roupaDe,
  sonhoFeito,
  temItem,
} from './progresso.js';
import { SONHOS } from './catalogo.js';
import { atingir, conquistar, contar } from '../sistemas/conquistas.js';
import { fundoQuarto } from '../historia/comum.js';
import { banhoCompleto, trocarFralda } from '../minijogos/bebe.js';
import { cadeAchou, guardarBrinquedos } from '../minijogos/brincadeiras.js';
import { circulos } from '../minijogos/gestos.js';
import { passarCafe, pendurar } from '../minijogos/casa.js';
import { TAREFAS, energia, quadroTarefas } from '../minijogos/quadro.js';
import { ninar } from '../minijogos/saude.js';
import { assentar, atender } from '../minijogos/trabalho.js';
import { caixa, desenharImagem, elipse, retangulo } from '../nucleo/desenho.js';
import { aborta, cenario, jogo, zeraTela } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { salvar, save } from '../sistemas/save.js';
import { escolher } from '../ui/botoes.js';
import { cartao, cartaoCap, passar } from '../ui/cartoes.js';
import { falar } from '../ui/dialogo.js';
import { coracoes, dinheiro, ganhaCoracao, lembrar } from '../ui/efeitos.js';

export const VISITAS = [
  [['flavia', 'Vim só dar um cheiro neles. E lavar essa louça.']],
  [['neneco', 'Trouxe um carrinho de madeira que eu mesmo fiz.']],
  [
    ['alessandra', 'Fiz comida pra semana. Não reclama, congela.'],
    ['assis', 'Eu carreguei as panelas. Quero o crédito.'],
  ],
  [
    ['flavia', 'A gente combinou de vir junto.'],
    ['neneco', 'Combinou nada. Ela me viu no portão.'],
  ],
  [
    ['alessandra', 'Hoje vocês saem. A gente fica com eles.'],
    ['neneco', 'Os quatro. Pode confiar.'],
    ['flavia', 'Confia em três.'],
    ['assis', 'Ela tá falando do Neneco.'],
  ],
];

export async function visita() {
  const v = VISITAS[(save.dia * 7) % VISITAS.length];
  const xs = [24, 58, 122, 156];
  lugar(
    () => casaCom('dia'),
    v
      .map(([q], i) => ator(q, xs[i], vista.chao + 30, { ex: 'sorri' }))
      .concat([
        ator('joel', 78, vista.chao + 40, {
          bebe: 'sentado',
          ex: 'riso',
          fantasia: fantasiaDasCriancas(),
        }),
        ator('ellie', 106, vista.chao + 43, { bebe: 'engatinha', fantasia: fantasiaDasCriancas() }),
      ]),
    { musica: 'casa' },
  );
  await falar('', 'Campainha.');
  for (const [q, t] of v) await falar(q, t);
}

export async function executa(id, q, clima) {
  const bb = (save.dia + id.length) % 2 ? 'joel' : 'ellie';
  if (id === 'cafe') await passarCafe();
  else if (id === 'fralda') await trocarFralda(bb, q);
  else if (id === 'roupa') await pendurar(clima === 'chuva');
  else if (id === 'banho') await banhoCompleto(bb, q);
  else if (id === 'jantar') {
    let a = 0;
    cenario(
      () => {
        cozinha('noite');
        fogao(100);
        caixa(102, vista.chao - 52, 38, 20, '#1a1028');
        caixa(103, vista.chao - 51, 36, 18, '#8a8ea8');
        elipse(121, vista.chao - 51, 17, 4, '#d9772e');
        retangulo(121 + Math.cos(a) * 9, vista.chao - 78 + Math.sin(a) * 2, 3, 30, '#8a5a40');
        desenharImagem(
          adulto(q, { ex: 'sorri', chapeu: '', roupa: roupaDe(q) }),
          50,
          vista.chao - 28,
        );
      },
      {
        musica: 'casa',
        luz:
          clima === 'luz'
            ? () => {
                penumbra('#b09898');
                brilho(150, vista.chao - 20, 50, '255,170,70', 0.08);
              }
            : null,
      },
    );
    await circulos(q, 'Mexa a panela em círculos.', 121, vista.chao - 48, {
      raio: 20,
      desenha: (p, n) => (a = n),
    });
  } else if (id === 'ninar') {
    const ad = ator(q, 90, P0(), { roupa: 'pijama', pose: 'colo', ex: 'sorri' });
    lugar(fundoQuarto('noite'), [ad], {
      musica: 'noite',
      luz: comAbajur(90, vista.chao - 20),
      frente: () => {
        ad.x = 90 + ((jogo.mini && jogo.mini.balanco) || 0);
        desenharImagem(bebe(bb, 'manta', 'pisca'), ad.x - 11, ad.y - 34);
      },
    });
    await ninar(q, bb, { inicio: temItem('baba') ? 35 : 0 });
  } else if (id === 'brinquedos') await guardarBrinquedos(temItem('organizador') ? 2 : 4);
  else if (id === 'brincar') await cadeAchou(q);
}

export async function viverDia() {
  aborta();
  const f = jogo.ficha;
  save.dia++;
  salvar();
  jogo.hud = true;
  const meio = ['fralda', 'roupa', 'banho', 'jantar', 'brinquedos', 'brincar'];
  for (let i = meio.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [meio[i], meio[j]] = [meio[j], meio[i]];
  }
  const ids = ['cafe', meio[0], meio[1], 'ninar'];
  let clima = ['', 'chuva', '', 'luz'][(Math.random() * 4) | 0];
  if (clima === 'chuva' && temItem('secadora')) clima = '';
  cenario(null);
  await cartaoCap(
    'Dia ' + save.dia,
    'Mais um turno',
    'Joel e Ellie: 1 ano e ' + save.dia + (save.dia === 1 ? ' dia' : ' dias'),
  );
  await usarFralda();
  const quadro = await quadroTarefas(ids);
  const energiaHoje = { lucas: energia('lucas', quadro), larissa: energia('larissa', quadro) };
  const feitos = { lucas: 0, larissa: 0 };
  for (let n = 0; n < ids.length; n++) {
    const id = ids[n];
    let q = quadro[id];
    if (n === 2) {
      // meio do dia: trabalho, visita ou marco
      const marco = Object.keys(MARCOS).find((k) => !save.lembrancas.includes(k));
      if (save.dia % 2) {
        await tempo('Meio-dia', 'Hora do trabalho');
        if (save.dia % 4 === 1) {
          lugar(() => obra(0), [ator('lucas', 22, P0(), { roupa: 'trabalho' })], {
            musica: 'casa',
          });
          await passar('lucas');
          await assentar(6);
          dinheiro(220);
        } else {
          await passar('larissa');
          await atender([
            ['Vitamina C? Tem protetor solar?', [5]],
            ['Fralda e algodão, por favor.', [0, 4]],
          ]);
          dinheiro(200);
        }
      } else {
        await visita();
        dinheiro(150);
        await falar('', 'O bico da semana rendeu R$ 150 pra casa.');
      }
      if (marco) {
        await MARCOS[marco]();
        lembrar(marco);
      }
    }
    const nome = TAREFAS[id][0];
    cenario(
      () => {
        casaCom(['manha', 'dia', 'tarde', 'noite'][n]);
        desenharImagem(
          adulto(q, { ex: energiaHoje[q] <= 3 ? 'cansado' : 'sorri', roupa: roupaDe(q) }),
          71,
          vista.chao - 8,
        );
      },
      { musica: n === 3 ? 'noite' : 'casa' },
    );
    await passar(q);
    const r = await escolher(
      q,
      'Agora: ' + nome + (clima === 'chuva' && id === 'roupa' ? ' (chovendo!)' : ''),
      [energiaHoje[q] <= 3 ? 'Começar (tô só o pó)' : 'Começar', { rot: 'Me ajuda', sub: '+1 ♥' }],
    );
    if (r) {
      q = q === 'lucas' ? 'larissa' : 'lucas';
      ganhaCoracao(1);
      contar('ajuda');
      await passar(q);
    }
    zeraTela();
    await executa(id, q, clima);
    feitos[q]++;
    save.feitos[q === 'larissa' ? 1 : 0]++;
    salvar();
  }
  await noiteSofa(feitos);
  if (f !== jogo.ficha) return;
  if (save.dia % 5 === 0) await diaDePagamento();
  if (f !== jogo.ficha) return;
  conferirConquistas();
  casaHub();
}

/** Cada dia gasta um pacote do estoque; sem estoque, a compra de emergência sai mais cara. */
async function usarFralda() {
  if (save.fraldas < 1) {
    lugar(
      () => casaCom('manha'),
      [ator('lucas', 90, vista.chao + 44, { ex: 'susto', roupa: roupaDe('lucas') })],
      { musica: 'casa' },
    );
    await falar('', 'Acabou a fralda! Compra de emergência na farmácia: R$ 60.');
    dinheiro(-60);
    save.fraldas += 6;
  }
  save.fraldas -= 1;
  salvar();
}

const SALARIOS = 900;

async function diaDePagamento() {
  const casaPropria = sonhoFeito(SONHOS.find((s) => s.id === 'chave'));
  const contas = casaPropria ? 180 : 420;
  save.dinheiro += SALARIOS - contas;
  salvar();
  tocarSom('moeda');
  await cartao((t) => {
    retangulo(0, 0, LARGURA, vista.altura, '#1e1434');
    const meio = Math.round(vista.altura / 2);
    escrever('Dia de pagamento', 90, meio - 70, '#ffd9a0', { al: 'c' });
    caixa(19, meio - 50, 142, 80, '#1a1028');
    caixa(20, meio - 49, 140, 78, '#fbf1e0');
    const linha = (rotulo, valor, y, cor) => {
      escrever(rotulo, 30, meio + y, '#33203c');
      escrever(valor, 150, meio + y, cor, { al: 'd' });
    };
    linha('Salários', `+ ${SALARIOS}`, -38, '#2a6c4c');
    linha(casaPropria ? 'Luz e água' : 'Aluguel e contas', `- ${contas}`, -22, '#a03450');
    retangulo(30, meio - 8, 120, 1, '#c2a98a');
    linha('Sobrou', `R$ ${SALARIOS - contas}`, 0, '#553c8a');
    linha('Em caixa', `R$ ${save.dinheiro}`, 14, '#33203c');
    if (t > 20 && ((relogio.quadro / 15) | 0) % 2) {
      escrever('toque para continuar', 90, vista.altura - 30, '#8a7ca8', { al: 'c' });
    }
  }, 0.8);
}

export const FINAIS = {
  equilibrio: 'Meio a meio',
  lucas: 'O nego segurou o turno',
  larissa: 'A nega segurou o turno',
};

export async function noiteSofa(feitos) {
  await tempo('22h', 'Sofá');
  const a = feitos.lucas,
    b = feitos.larissa,
    fim = Math.abs(a - b) < 2 ? 'equilibrio' : a > b ? 'lucas' : 'larissa';
  const lu = ator('lucas', 62, vista.chao + 34, {
      roupa: 'pijama',
      ex: 'cansado',
      semSombra: true,
    }),
    la = ator('larissa', 118, vista.chao + 34, { roupa: 'pijama', ex: 'cansado', semSombra: true });
  lugar(() => casaCom('noite'), [lu, la], {
    musica: 'noite',
    luz: comAbajur(90, vista.chao),
    frente: () => sofaFrente(vista.chao + 6, save.sofa || 0),
  });
  jogo.portador = null;
  const junta = () => {
    lu.x = 74;
    la.x = 108;
    lu.ex = la.ex = 'feliz';
    coracoes(91, vista.chao, 14);
  };
  if (fim === 'equilibrio') {
    junta();
    await falar('larissa', 'Hoje foi meio a meio, meu nego.');
    await falar('lucas', 'E sobrou energia pra sentar do teu lado, minha nega.');
  } else if (fim === 'lucas') {
    await falar('larissa', 'Você fez ' + a + ' tarefas hoje e eu ' + b + '. Eu vi, tá?', 'sorri');
    await escolher('larissa', 'Como agradecer?', ['Massagem nos pés', 'Amanhã é meu turno']);
    junta();
    await falar('lucas', 'Minha nega, pode continuar aí a noite toda.', 'feliz');
  } else {
    await falar('larissa', 'Eu fiz ' + b + ' tarefas hoje. Você, ' + a + '.', 'triste');
    const r = await escolher('lucas', 'O que responder?', [
      'Reconhecer e assumir amanhã',
      'Lembrar que o trabalho cansa',
    ]);
    if (r) {
      tocarSom('errado');
      lu.ex = 'triste';
      la.ex = 'bravo';
      await falar('larissa', 'O balcão também cansa, Lucas.', 'bravo');
      await falar('lucas', '...Você tem razão. Foi mal, minha nega.', 'triste');
      junta();
      await falar('larissa', 'Amanhã a gente divide direito.', 'sorri');
    } else {
      await falar('lucas', 'É verdade. Desculpa, minha nega. Amanhã o pesado é meu.', 'triste');
      junta();
      await falar('larissa', 'Vem cá, meu nego.', 'feliz');
    }
  }
  const vistos = (save.escolhas.finais = [...new Set([...(save.escolhas.finais || []), fim])]);
  salvar();
  if (fim === 'equilibrio') conquistar('meio');
  atingir('noites', vistos.length);
  await cartao((t) => {
    retangulo(0, 0, LARGURA, vista.altura, '#1e1434');
    escrever('Fim do dia ' + save.dia, 90, vista.altura / 2 - 60, '#c8a8f0', { al: 'c' });
    quebrarLinhas(FINAIS[fim], 150, 2).forEach((l, i) =>
      escrever(l, 90, vista.altura / 2 - 38 + i * 22, '#ffffff', {
        al: 'c',
        e: 2,
        sombra: '#8668c0',
      }),
    );
    escrever(
      'noites diferentes vistas: ' + vistos.length + ' de 3',
      90,
      vista.altura / 2 + 24,
      '#ffd9a0',
      { al: 'c' },
    );
    escrever(
      '♥ ' + save.coracoes + '     R$ ' + save.dinheiro,
      90,
      vista.altura / 2 + 44,
      '#ffffff',
      { al: 'c' },
    );
    if (t > 20 && ((relogio.quadro / 15) | 0) % 2)
      escrever('toque para voltar pra casa', 90, vista.altura - 30, '#8a7ca8', { al: 'c' });
  }, 0.8);
}
