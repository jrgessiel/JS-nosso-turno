/** Capítulo 7, "De volta ao balcão": divisão do dia e o primeiro sorriso. */
import { conquistar, semErros } from '../sistemas/conquistas.js';
import { adulto } from '../arte/personagens/adulto.js';
import { bebe } from '../arte/personagens/bebe.js';
import { tocarSom } from '../audio/efeitos.js';
import { P0, anda, ator, contou, lugar, tempo } from '../cena/atores.js';
import { cozinha, fogao, sala } from '../cenarios/casa.js';
import { distancia, tarefa } from '../minijogos/base.js';
import { banhoCompleto } from '../minijogos/bebe.js';
import { circulos } from '../minijogos/gestos.js';
import { passarCafe, pendurar } from '../minijogos/casa.js';
import { quadroTarefas } from '../minijogos/quadro.js';
import { atender } from '../minijogos/trabalho.js';
import { caixa, desenharImagem, elipse, retangulo } from '../nucleo/desenho.js';
import { cenario, espera, jogo } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { vista } from '../nucleo/tela.js';
import { salvar, save } from '../sistemas/save.js';
import { escolher } from '../ui/botoes.js';
import { passar } from '../ui/cartoes.js';
import { falar, instruir } from '../ui/dialogo.js';
import { coracoes, ganhaCoracao, lembrar } from '../ui/efeitos.js';

export async function c7_quadro() {
  lugar(
    () => cozinha('manha'),
    [
      ator('larissa', 62, P0() + 8, { roupa: 'trabalho', ex: 'triste' }),
      ator('lucas', 116, P0() + 8, { ex: 'sorri' }),
    ],
    { musica: 'casa' },
  );
  await falar('larissa', 'Hoje eu volto pro balcão. Tô com um nó na garganta.', 'triste');
  await falar('lucas', 'Vai tranquila, minha nega. Antes, a gente divide o dia na geladeira.');
  await passar('juntos');
  save.escolhas.quadro = await quadroTarefas(['cafe', 'roupa', 'jantar']);
  salvar();
}

export async function c7_cafe() {
  const d = (save.escolhas.quadro || {}).cafe || 'lucas';
  await passar(d);
  semErros('cafe', await passarCafe());
  contou(d);
  lugar(
    () => cozinha('manha'),
    [
      ator('larissa', 62, P0() + 8, { roupa: 'trabalho', ex: 'sorri' }),
      ator('lucas', 116, P0() + 8, { ex: 'sorri' }),
    ],
    { musica: 'casa' },
  );
  await falar('larissa', 'Café tomado. Deixa um recado na geladeira pra mim?');
  const r = await escolher('larissa', 'Que recado você deixa pra ele?', [
    'Um bilhete carinhoso',
    'Uma lista detalhada',
  ]);
  save.escolhas.bilhete = r;
  salvar();
  await falar(
    'lucas',
    r
      ? 'Três páginas, frente e verso. Tá bom.'
      : '"Te amo. Você consegue." Vou ler umas dez vezes.',
    'riso',
  );
}

export async function c7_casa() {
  const q = save.escolhas.quadro || {};
  const d = q.roupa || 'lucas';
  await tempo('10h da manhã', 'Lucas segura a casa');
  await passar(d);
  await pendurar(false, 'dia');
  contou(d);
  await passar('lucas');
  await banhoCompleto('ellie', 'lucas');
  await falar('lucas', 'Banho tomado. Sem choro nenhum. Eu sou um profissional.', 'riso');
}

export async function c7_balcao() {
  await tempo('15h', 'Na farmácia');
  await passar('larissa');
  const atendimento = await atender([
    ['Meu neto tá com o nariz entupido.', [2]],
    ['Ele já fez um ano. Vai pegar sol no parque.', [5]],
  ]);
  semErros('farmacia', atendimento);
  await falar(
    'cliente',
    'Última coisa. Sou pai de primeira viagem, meu bebê de um mês chora muito. Dou um chá?',
  );
  const k = await escolher('larissa', 'O que responder?', [
    'Nada de chá. Fale com o pediatra',
    'Um chazinho resolve',
  ]);
  if (k) {
    tocarSom('errado');
    await falar(
      'larissa',
      'Pera, me enganei. Antes dos seis meses, nada de chá, nem água. Fala com o pediatra.',
      'susto',
    );
  } else {
    ganhaCoracao(1);
    conquistar('cha');
    await falar(
      'larissa',
      'Antes dos seis meses, nada de chá, nem água. E olha... lá em casa a gente também passou por isso.',
      'sorri',
    );
  }
  await falar('cliente', 'Obrigado. Achei que era só com a gente.');
}

export async function c7_volta() {
  const q = save.escolhas.quadro || {};
  await passar(q.jantar || 'lucas');
  let ang = 0;
  cenario(
    () => {
      cozinha('noite');
      fogao(100);
      caixa(102, vista.chao - 52, 38, 20, '#1a1028');
      caixa(103, vista.chao - 51, 36, 18, '#8a8ea8');
      elipse(121, vista.chao - 51, 17, 4, '#d9772e');
      retangulo(121 + Math.cos(ang) * 9, vista.chao - 78 + Math.sin(ang) * 2, 3, 30, '#8a5a40');
      for (let i = 0; i < 4; i++)
        retangulo(
          108 + i * 8 + Math.sin(relogio.quadro / 8 + i) * 3,
          vista.chao - 58 - ((relogio.quadro + i * 11) % 30),
          2,
          5,
          'rgba(255,255,255,.6)',
        );
      desenharImagem(adulto(q.jantar || 'lucas', { ex: 'sorri', chapeu: '' }), 50, vista.chao - 28);
    },
    { musica: 'casa' },
  );
  await circulos(q.jantar || 'lucas', 'Mexa a panela em círculos.', 121, vista.chao - 48, {
    raio: 20,
    desenha: (p, a) => (ang = a),
  });
  contou(q.jantar || 'lucas');
  let s = false;
  const la = ator('larissa', -20, P0(), { roupa: 'trabalho' }),
    lu = ator('lucas', 110, P0(), { pose: 'colo', ex: 'cansado' });
  lugar(() => sala('noite', save.casa), [la, lu], {
    musica: 'casa',
    frente: () => {
      desenharImagem(bebe('joel', 'manta', s ? 'riso' : ''), lu.x - 11, lu.y - 34);
    },
  });
  await anda(la, 58);
  await falar('larissa', 'Cheguei! Como foi?', 'sorri');
  await falar(
    'lucas',
    save.escolhas.bilhete
      ? 'Um banho, duas fraldas e a tua lista toda riscada. Tô inteiro.'
      : 'Um banho, duas fraldas e o teu bilhete decorado. Tô inteiro.',
    'riso',
  );
  instruir('larissa', 'Toque no Joel.');
  jogo.guia = [lu.x, lu.y - 26, 'toca'];
  await tarefa((fim) => ({
    toque(x, y) {
      if (distancia(x, y, lu.x, lu.y - 26) < 26) fim();
    },
  }));
  s = true;
  coracoes(lu.x, vista.chao, 18);
  la.ex = lu.ex = 'riso';
  await falar('larissa', 'Ele sorriu! Lucas, ele sorriu pra gente.', 'riso');
  lembrar('sorriso');
  await espera(1.4);
}
