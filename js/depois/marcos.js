/** Os marcos do segundo ano, um por dia, cada um com sua cena jogável. */
import { adulto } from '../arte/personagens/adulto.js';
import { bebe, bebeGrande } from '../arte/personagens/bebe.js';
import { tocarSom } from '../audio/efeitos.js';
import { definirClimaMusical } from '../audio/musica.js';
import { ator, comAbajur, lugar, tempo } from '../cena/atores.js';
import { brilho, penumbra } from '../cenarios/elementos.js';
import { festa, quintal } from '../cenarios/exteriores.js';
import { casaCom } from './casa.js';
import { tarefa } from '../minijogos/base.js';
import { juntos } from '../minijogos/saude.js';
import { desenharImagem, elipse, retangulo, ruido } from '../nucleo/desenho.js';
import { cenario, espera, jogo } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { salvar, save } from '../sistemas/save.js';
import { escolher } from '../ui/botoes.js';
import { falar, instruir } from '../ui/dialogo.js';
import { coracoes, flutua, ganhaCoracao } from '../ui/efeitos.js';

export const MARCOS = {
  async dente() {
    await tempo('Olha isso', 'Tem novidade na boca dela');
    const cx = 90,
      cy = Math.round(vista.alturaCena * 0.5);
    cenario(
      () => {
        retangulo(0, 0, LARGURA, vista.alturaCena, '#bfe3dc');
        bebeGrande('ellie', cx, cy, 'riso', false);
        retangulo(cx - 2, cy - 13, 3, 3, '#ffffff');
      },
      { musica: 'casa' },
    );
    await falar('larissa', 'Meu nego, corre aqui! Um dente. UM DENTE.', 'susto');
    await falar('lucas', 'Já pode churrasco?', 'riso');
    coracoes(90, cy - 20, 14);
  },
  async palavra() {
    const [l, a] = save.feitos,
      pai = l >= a;
    lugar(
      () => casaCom('tarde'),
      [
        ator('lucas', 44, vista.chao + 44, { ex: 'sorri' }),
        ator('larissa', 136, vista.chao + 44, { ex: 'sorri' }),
        ator('joel', 90, vista.chao + 44, { bebe: 'sentado', ex: 'o' }),
      ],
      { musica: 'casa' },
    );
    await falar('larissa', 'Fala "mamãe", Joel. Ma-mãe.');
    await falar('lucas', 'Pa-pai. É mais fácil, pode confiar.', 'riso');
    jogo.atores[2].ex = 'riso';
    tocarSom('riso');
    flutua(pai ? 'pa-PÁ!' : 'ma-MÃ!', 90, vista.chao - 10, '#ffd44a');
    await espera(1.2);
    jogo.atores[pai ? 0 : 1].ex = 'chora';
    jogo.atores[pai ? 1 : 0].ex = 'susto';
    await falar(
      pai ? 'lucas' : 'larissa',
      pai
        ? 'Ele disse papai. Anota a data, a hora e a umidade do ar.'
        : 'Mamãe! Eu ouvi. Você ouviu. Todo mundo ouviu.',
      'chora',
    );
    await falar(pai ? 'larissa' : 'lucas', 'Foi sorte. Amanhã ele se corrige.', 'triste');
  },
  async mangueira() {
    let n = 0;
    cenario(
      () => {
        quintal('dia');
        desenharImagem(adulto('larissa', { ex: 'riso' }), 142, vista.chao - 22);
        desenharImagem(adulto('lucas', { ex: 'riso', pose: 'frente' }), 2, vista.chao - 20);
        const pose = ((relogio.quadro / 8) | 0) % 2 ? 'sentado' : 'pe';
        desenharImagem(bebe('joel', pose, 'riso'), 76, vista.chao + 6);
        desenharImagem(bebe('ellie', 'sentado', 'riso'), 112, vista.chao + 10);
        retangulo(27, vista.chao + 6, 12, 4, '#4cbc86');
      },
      { musica: 'festa' },
    );
    instruir('lucas', 'Toque neles para espirrar água.');
    jogo.guia = [100, vista.chao + 24, 'toca'];
    await tarefa((fim) => ({
      toque(x, y) {
        if (y > vista.alturaCena) return;
        n++;
        tocarSom('agua');
        if (n % 3 === 0) tocarSom('riso');
        for (let i = 0; i < 14; i++)
          jogo.efeitos.push({
            t: 0,
            v: 18,
            d(t) {
              const k = t / 18;
              retangulo(
                36 + (x - 36) * k + Math.sin(i) * 6 * k,
                vista.chao + 8 + (y - vista.chao - 8) * k - Math.sin(k * 3.14) * 24 + (i % 5) * 3,
                2,
                3,
                '#c8ecff',
              );
            },
          });
        if (n >= 8) fim();
      },
    }));
    await falar('larissa', 'Agora são três pra dar banho. Contando você.', 'riso');
  },
  async domingo() {
    lugar(
      () => {
        festa();
      },
      [
        ator('neneco', 20, vista.chao + 20, { ex: 'riso' }),
        ator('flavia', 50, vista.chao + 26, {}),
        ator('alessandra', 130, vista.chao + 26, {}),
        ator('assis', 160, vista.chao + 20, {}),
        ator('lucas', 74, vista.chao + 42, { ex: 'sorri' }),
        ator('larissa', 106, vista.chao + 42, { ex: 'sorri' }),
        ator('joel', 40, vista.chao + 42, { bebe: 'sentado', ex: 'riso' }),
        ator('ellie', 140, vista.chao + 42, { bebe: 'pe', ex: 'riso' }),
      ],
      { musica: 'festa' },
    );
    await falar('neneco', 'Churrasco é comigo. Ninguém encosta na grelha.');
    await falar('assis', 'Encostei. Tava queimando.', 'riso');
    await falar('flavia', 'Alessandra, essa sua farofa tem receita ou é segredo de família?');
    await falar('alessandra', 'Agora é da família toda. Te mando.', 'feliz');
    await falar('lucas', 'Quem diria. Todo mundo na mesma mesa.', 'feliz');
  },
  async apagao() {
    let k = 0;
    cenario(
      () => {
        casaCom('noite');
        penumbra('#5a50a0');
        brilho(150, vista.chao + 20, 60, '255,170,70', 0.07);
        retangulo(148, vista.chao + 22, 5, 12, '#f8f0e6');
        elipse(150, vista.chao + 17, 2, 4 + (((relogio.quadro / 3) | 0) % 2), '#ffd34d');
        const cx = 90,
          cy = vista.chao - 56;
        vista.ctx.globalAlpha = 0.75;
        const c = '#140c28';
        if (k % 3 === 0) {
          elipse(cx, cy + 8, 16, 12, c);
          elipse(cx - 6, cy - 10, 4, 14, c);
          elipse(cx + 6, cy - 10, 4, 14, c);
        } else if (k % 3 === 1) {
          elipse(cx, cy, 9, 7, c);
          for (let i = 0; i < 22; i++) {
            const a = Math.sin(relogio.quadro / 6) * i * 0.45;
            retangulo(cx - 10 - i, cy - a, 2, 9 - i / 3, c);
            retangulo(cx + 8 + i, cy - a, 2, 9 - i / 3, c);
          }
          elipse(cx + 9, cy - 5, 4, 4, c);
        } else {
          elipse(cx, cy + 4, 18, 11, c);
          elipse(cx + 16, cy - 4, 9, 8, c);
          retangulo(cx + 20, cy - 4, 12, 6 + (((relogio.quadro / 8) | 0) % 2) * 3, c);
          elipse(cx + 10, cy - 13, 3, 7, c);
        }
        vista.ctx.globalAlpha = 1;
        desenharImagem(adulto('lucas', { ex: 'riso', chapeu: '' }), 6, vista.chao - 16);
        desenharImagem(adulto('larissa', { ex: 'sorri' }), 46, vista.chao - 14);
        const ex = relogio.quadro % 60 < 30 ? 'o' : 'riso';
        desenharImagem(bebe('ellie', 'sentado', ex), 108, vista.chao + 12);
      },
      { musica: 'noite' },
    );
    await falar('', 'Faltou luz no bairro. Sobrou uma vela e uma parede.');
    instruir('lucas', 'Toque para mudar o bicho da sombra.');
    jogo.guia = [90, vista.chao - 50, 'toca'];
    await tarefa((fim) => ({
      toque(x, y) {
        if (y > vista.alturaCena) return;
        k++;
        tocarSom('riso');
        flutua(
          ['au au!', 'é um coelho!', 'piu piu!'][k % 3 === 0 ? 1 : k % 3 === 1 ? 2 : 0],
          90,
          vista.chao - 80,
          '#ffe8a0',
        );
        if (k >= 5) fim();
      },
    }));
  },
  async danca() {
    const la = ator('larissa', 76, vista.chao + 44, { ex: 'feliz' }),
      lu = ator('lucas', 104, vista.chao + 44, { ex: 'feliz', chapeu: '' });
    let d = false;
    lugar(
      () => {
        casaCom('noite');
        if (d) {
          const s = Math.sin(relogio.quadro / 10) * 16;
          lu.x = 104 + s;
          la.x = 76 + s;
          lu.passo = la.passo = (((relogio.quadro / 10) | 0) % 2) + 1;
          if (relogio.quadro % 14 === 0) coracoes(90 + s, vista.chao - 24, 3);
        }
      },
      [la, lu],
      { musica: 'noite', luz: comAbajur(12, vista.chao - 40) },
    );
    await falar('larissa', 'Eles dormiram. Dança comigo, meu nego?', 'sorri');
    await juntos('Um dedo de cada um para dançar.');
    d = true;
    definirClimaMusical('titulo');
    await espera(5);
    await falar('lucas', 'Eu piso no teu pé há anos e você continua aceitando.', 'riso');
  },
  async desenho() {
    lugar(
      () => {
        casaCom('dia');
        for (let i = 0; i < 60; i++) {
          const x = 112 + ruido(i) * 40,
            y = vista.chao - 60 + Math.sin(i / 4) * 14 + ruido(i + 5) * 8;
          retangulo(x, y, 3, 2, ['#e2457a', '#4fb0d8', '#f4a020'][(i / 20) | 0]);
        }
      },
      [
        ator('lucas', 40, vista.chao + 44, { ex: 'susto' }),
        ator('larissa', 80, vista.chao + 44, { ex: 'susto' }),
        ator('joel', 128, vista.chao + 30, { bebe: 'pe', ex: 'riso' }),
      ],
      { musica: 'casa' },
    );
    await falar('larissa', 'Joel. O que é isso na parede?', 'susto');
    const k = await escolher('juntos', 'A primeira obra do artista.', [
      'Colocar moldura em volta',
      'Explicar que parede não',
    ]);
    if (k) {
      await falar('lucas', 'Filho, parede se pinta de uma cor só. Quem te ensina sou eu.', 'sorri');
    } else {
      save.casa.desenho = true;
      salvar();
      ganhaCoracao(1);
      await falar('larissa', 'Moldura. Daqui a vinte anos isso vale ouro pra gente.', 'feliz');
    }
  },
};
