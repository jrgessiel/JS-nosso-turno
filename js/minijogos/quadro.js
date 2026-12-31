/** Quadro de tarefas na geladeira e a energia de cada um. */
import { escrever, larguraTexto } from '../arte/fonte.js';
import { tocarSom } from '../audio/efeitos.js';
import { tarefa } from './base.js';
import { caixa, elipse, pixel, retangulo } from '../nucleo/desenho.js';
import { cenario, jogo } from '../nucleo/estado.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { save } from '../sistemas/save.js';
import { botao } from '../ui/botoes.js';
import { chip, instruir } from '../ui/dialogo.js';
import { vibra } from '../ui/efeitos.js';
import { COR, DUPLA, NOMES } from '../ui/identidade.js';

export const TAREFAS = {
  cafe: ['Café', 1, '#ffd44a'],
  fralda: ['Fralda', 2, '#8fd0f2'],
  roupa: ['Roupa', 2, '#bfe8c8'],
  banho: ['Banho', 2, '#f29ab0'],
  jantar: ['Jantar', 2, '#f4a860'],
  ninar: ['Ninar', 2, '#c9b3ee'],
  brinquedos: ['Brinquedos', 1, '#ff9a8a'],
  brincar: ['Brincar', 1, '#fff0a0'],
};

/** Energia que sobra pra cada um; com cafeteira em casa o dia pesa menos. */
export function energia(q, quadro) {
  const custo = save.casa.cafeteira ? 1.1 : 1.5;
  return Object.entries(quadro).reduce(
    (v, [id, dono]) => v - (dono === q ? TAREFAS[id][1] * custo : 0),
    10,
  );
}

export function quadroTarefas(ids) {
  const quadro = {};
  cenario(
    () => {
      retangulo(0, 0, LARGURA, vista.alturaCena, '#c8d0de');
      caixa(3, 22, 174, vista.alturaCena - 26, '#eef2f8');
      retangulo(6, 25, 3, vista.alturaCena - 32, '#ffffff');
      retangulo(89, 58, 2, vista.alturaCena - 66, '#c8d0de');
      DUPLA.forEach((q, i) => {
        const x = i ? 134 : 46;
        chip(x - larguraTexto(NOMES[q]) / 2 - 5, 27, NOMES[q], COR[q]);
        const e = Math.max(0, energia(q, quadro));
        caixa(x - 33, 43, 66, 8, '#1a1028');
        retangulo(
          x - 32,
          44,
          (64 * e) / 10,
          6,
          e > 5 ? '#4fbf6a' : e > 2.5 ? '#f2c94c' : '#e2574c',
        );
      });
      const passo_ = Math.min(27, (vista.alturaCena - 64) / ids.length);
      ids.forEach((id, k) => {
        const [n, peso, c] = TAREFAS[id],
          d = quadro[id],
          x = d === 'lucas' ? 12 : d === 'larissa' ? 100 : 56,
          y = 58 + k * passo_,
          h = passo_ - 5;
        caixa(x - 1, y - 1, 70, h + 2, '#1a1028');
        caixa(x, y, 68, h, c);
        retangulo(x + 2, y + 1, 64, 2, '#ffffff88');
        elipse(x + 34, y, 3, 3, '#e2457a');
        pixel(x + 33, y - 1, '#fff');
        escrever(n, x + 34, y + h / 2 - 3, '#2a1830', { al: 'c' });
        for (let i = 0; i < peso; i++) elipse(x + 62 - i * 5, y + h - 4, 1, 1, '#2a1830');
      });
    },
    { musica: 'casa' },
  );
  instruir('juntos', 'Toquem nos ímãs para dividir o dia. Bolinhas são o peso.');
  jogo.guia = [90, 64, 'toca'];
  const passo_ = Math.min(27, (vista.alturaCena - 64) / ids.length);
  return tarefa(
    (fim) => ({
      toque(x, y) {
        const k = Math.floor((y - 56) / passo_);
        if (k < 0 || k >= ids.length || y > vista.alturaCena) return;
        const id = ids[k],
          d = quadro[id];
        quadro[id] = !d ? (x < 90 ? 'lucas' : 'larissa') : d === 'lucas' ? 'larissa' : 'lucas';
        tocarSom('folha');
        vibra(8);
        if (ids.every((i) => i in quadro) && !jogo.botoes.length)
          botao(
            44,
            vista.alturaCena - 24,
            92,
            20,
            'Fechar o quadro',
            () => {
              jogo.botoes = [];
              fim();
            },
            { estilo: 'ouro' },
          );
      },
    }),
    { festa: false },
  ).then(() => quadro);
}
