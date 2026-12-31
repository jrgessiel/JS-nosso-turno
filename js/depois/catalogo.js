/**
 * Tudo o que se compra no pós-jogo. `arte(x, y)` desenha a vitrine do item,
 * centrada em (x, y), numa área de 78x46.
 */
import { adulto } from '../arte/personagens/adulto.js';
import { bebe } from '../arte/personagens/bebe.js';
import { PAREDES, aquario, cachorro, estante, luzinhas, movel } from '../cenarios/casa.js';
import { COR_SOFA, planta, quadrinho } from '../cenarios/moveis.js';
import { caixa, desenharImagem, elipse, esfera, retangulo } from '../nucleo/desenho.js';
import { relogio } from '../nucleo/relogio.js';
import { vista } from '../nucleo/tela.js';

const tapete = (x, y) => {
  elipse(x, y, 32, 12, '#3f8f8a');
  elipse(x, y, 25, 8, '#66b8a8');
  elipse(x, y, 13, 4, '#f4d488');
};

const cortina = (x, y) => {
  retangulo(x - 24, y - 18, 48, 36, '#8fd0f4');
  retangulo(x - 26, y - 21, 52, 3, '#8a5a40');
  for (const lado of [-26, 14]) {
    retangulo(x + lado, y - 18, 12, 38, '#3fa0a0');
    for (let i = 2; i < 12; i += 4) retangulo(x + lado + i, y - 18, 1, 38, '#2a7880');
  }
};

const abajur = (x, y) => {
  retangulo(x - 1, y - 6, 2, 24, '#4a3040');
  retangulo(x - 7, y + 17, 14, 3, '#4a3040');
  retangulo(x - 8, y - 20, 16, 4, '#ffe6a8');
  retangulo(x - 11, y - 16, 22, 11, '#ffd478');
  retangulo(x - 11, y - 7, 22, 2, '#e8a050');
};

const cavalinho = (x, y) => {
  esfera(x - 3, y + 6, 12, 8, ['#e8a860', '#b87840', '#f8cc88']);
  esfera(x + 8, y - 4, 6, 8, ['#e8a860', '#b87840', '#f8cc88']);
  retangulo(x + 4, y - 14, 3, 6, '#5a3428');
  for (const d of [-11, 4]) retangulo(x + d, y + 10, 3, 8, '#b87840');
  retangulo(x - 18, y + 18, 34, 2, '#c23c48');
};

const sofaMini = (cor) => (x, y) => {
  const [a, b, c] = COR_SOFA[cor];
  caixa(x - 25, y - 14, 50, 26, a);
  retangulo(x - 23, y - 14, 46, 3, c);
  caixa(x - 25, y + 2, 50, 12, c);
  retangulo(x - 25, y + 10, 50, 4, b);
  for (const d of [-33, 24]) caixa(x + d, y - 6, 10, 22, a);
  for (const d of [-30, 27]) retangulo(x + d, y + 16, 3, 4, '#4a2c28');
};

const tinta = (id) => (x, y) => {
  retangulo(x - 24, y - 18, 48, 36, PAREDES[id][0]);
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 5; i++)
      retangulo(x - 20 + i * 10 + (j % 2) * 4, y - 14 + j * 9, 2, 2, PAREDES[id][1]);
  caixa(x + 10, y + 2, 18, 18, '#d8d4e4');
  retangulo(x + 12, y + 4, 14, 4, PAREDES[id][0]);
  retangulo(x + 10, y + 1, 18, 2, '#8a86a0');
};

const item = (id, nome, preco, arte, extra = {}) => ({ id, nome, preco, arte, ...extra });

/** Coisas da casa (contam para "A nossa cara"). */
export const CASA = [
  item('planta', 'Samambaia', 60, (x, y) => planta(x, y + 20)),
  item('luminaria', 'Abajur', 90, abajur),
  item('cortina', 'Cortina', 120, cortina),
  item('luzinhas', 'Luzinhas', 130, (x, y) => {
    retangulo(x - 38, y - 20, 76, 40, '#2c2450');
    recortar(x - 38, y - 20, 76, 40, () => luzinhas(y - 8));
  }),
  item('tapete', 'Tapete', 150, tapete),
  item('movel', 'Móbile', 160, (x, y) => movel(x - 12, y - 4)),
  item('quadro', 'Foto grande', 180, (x, y) => quadrinho(x - 18, y - 17, 36, 32, 'familia')),
  item('aquario', 'Aquário', 200, (x, y) => aquario(x - 14, y - 8)),
  item('cavalo', 'Cavalinho', 220, cavalinho),
  item('estante', 'Estante', 240, (x, y) => estante(x - 18, y - 23)),
  item('parede1', 'Parede verde', 260, tinta('parede1'), { grupo: 'parede' }),
  item('parede2', 'Parede azul', 260, tinta('parede2'), { grupo: 'parede' }),
  item('cachorro', 'Caramelo', 300, (x, y) => cachorro(x - 2, y + 18)),
  item('sofa1', 'Sofá verde', 350, sofaMini(1), { grupo: 'sofa' }),
  item('sofa2', 'Sofá barro', 350, sofaMini(2), { grupo: 'sofa' }),
];

function recortar(x, y, w, h, desenhar) {
  const ctx = vista.ctx;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  desenhar();
  ctx.restore();
}

/** Mostra o personagem usando a roupa, do boné até a barra. */
const vestidoCom =
  (quem, roupa) =>
  (x, y, dx = 0) =>
    recortar(x - 39, y - 23, 78, 46, () =>
      desenharImagem(adulto(quem, { roupa, ex: 'sorri' }), x - 19 + dx, y - 27),
    );

const doisVestidos = (roupa) => (x, y) => {
  vestidoCom('lucas', roupa)(x, y, -17);
  vestidoCom('larissa', roupa)(x, y, 17);
};

const fantasiados = (fantasia) => (x, y) => {
  const balanco = ((relogio.quadro / 20) | 0) % 2;
  desenharImagem(bebe('joel', 'sentado', 'riso', fantasia), x - 26, y - 9 - balanco);
  desenharImagem(bebe('ellie', 'sentado', '', fantasia), x + 3, y - 10 + balanco);
};

const roupa = (id, quem, nome, preco, extra) =>
  item(
    id,
    nome,
    preco,
    quem === 'casal'
      ? doisVestidos(extra.peca)
      : quem === 'criancas'
        ? fantasiados(extra.peca)
        : vestidoCom(quem, extra.peca),
    { quem, ...extra },
  );

/** Roupas. `peca` é o nome do desenho; `quem` veste. */
export const ROUPAS = [
  roupa('lucas-time', 'lucas', 'Do time', 120, { peca: 'time' }),
  roupa('lucas-florida', 'lucas', 'Florida', 130, { peca: 'florida' }),
  roupa('lucas-chef', 'lucas', 'Avental', 110, { peca: 'chef' }),
  roupa('larissa-florido', 'larissa', 'Vestido', 150, { peca: 'florido' }),
  roupa('larissa-jeans', 'larissa', 'Jaqueta', 160, { peca: 'jeans' }),
  roupa('larissa-listrada', 'larissa', 'Listrada', 110, { peca: 'listrada' }),
  roupa('casal-moletom', 'casal', 'Moletom par', 240, { peca: 'moletom' }),
  roupa('criancas-abelha', 'criancas', 'Abelhinhas', 180, { peca: 'abelha' }),
  roupa('criancas-dino', 'criancas', 'Dinossauros', 180, { peca: 'dino' }),
  roupa('criancas-marinheiro', 'criancas', 'Marinheiros', 150, { peca: 'marinheiro' }),
  // presentes da platina
  roupa('casal-dourado', 'casal', 'De ouro', 0, { peca: 'dourado', platina: true }),
  roupa('criancas-dourado', 'criancas', 'Reizinhos', 0, { peca: 'dourado', platina: true }),
];

/** Melhorias que facilitam o dia a dia. */
export const AJUDAS = [
  item(
    'cafeteira',
    'Cafeteira',
    260,
    (x, y) => {
      caixa(x - 14, y - 20, 28, 40, '#c23c48');
      retangulo(x - 10, y - 16, 20, 8, '#2a1830');
      retangulo(x - 8, y - 2, 16, 18, '#2a1830');
      retangulo(x - 6, y + 4, 12, 11, '#e8e4ec');
      retangulo(x - 4, y + 6, 8, 4, '#6a4230');
    },
    { efeito: 'Mais energia pros dois todo dia.' },
  ),
  item(
    'organizador',
    'Organizador',
    200,
    (x, y) => {
      caixa(x - 24, y - 16, 48, 34, '#e8c080');
      for (const [dx, dy, cor] of [
        [-20, -12, '#4fb0d8'],
        [2, -12, '#f2806c'],
        [-20, 4, '#7cc880'],
        [2, 4, '#c9b3ee'],
      ]) {
        caixa(x + dx, y + dy, 18, 12, cor);
        retangulo(x + dx + 6, y + dy + 3, 6, 2, '#ffffff');
      }
    },
    { efeito: 'Menos brinquedo pelo chão.' },
  ),
  item(
    'baba',
    'Babá eletrônica',
    220,
    (x, y) => {
      caixa(x - 12, y - 12, 24, 30, '#f4f0fa');
      retangulo(x - 8, y - 8, 16, 12, '#2a2a4a');
      elipse(x, y - 2, 4, 4, '#8ad8f0');
      elipse(x, y + 11, 3, 3, '#4cbc86');
      retangulo(x + 7, y - 22, 2, 11, '#8a86a0');
    },
    { efeito: 'O sono chega mais rápido.' },
  ),
  item(
    'secadora',
    'Secadora',
    600,
    (x, y) => {
      caixa(x - 18, y - 20, 36, 42, '#e8ecf4');
      retangulo(x - 14, y - 16, 28, 6, '#c8ccd8');
      elipse(x, y + 6, 12, 12, '#8a90a8');
      elipse(x, y + 6, 9, 9, '#4a5070');
      elipse(x + Math.round(Math.cos(relogio.quadro / 6) * 4), y + 6, 3, 3, '#8ad8f0');
    },
    { efeito: 'Pode chover à vontade.' },
  ),
  item(
    'fraldas',
    'Fraldas',
    45,
    (x, y) => {
      caixa(x - 18, y - 14, 36, 30, '#8ad8f0');
      retangulo(x - 14, y - 8, 28, 14, '#ffffff');
      elipse(x, y - 1, 5, 5, '#f4bc74');
      retangulo(x - 5, y - 20, 10, 6, '#5aa8e8');
    },
    { efeito: 'Dá pra mais 8 dias.', repetivel: true },
  ),
];

/** Passeios: a foto do diário serve de vitrine. */
export const PASSEIOS = [
  { id: 'praca', nome: 'Pracinha', preco: 40 },
  { id: 'feira', nome: 'Feira', preco: 70 },
  { id: 'sitio', nome: 'Sítio do vô', preco: 120 },
  { id: 'encontro', nome: 'Só os dois', preco: 150 },
  { id: 'praia', nome: 'Praia', preco: 350 },
];

/** Grandes sonhos: juntados aos poucos. */
export const SONHOS = [
  { id: 'varanda', nome: 'A varanda', preco: 800, texto: 'Uma rede e um fim de tarde.' },
  { id: 'viagem', nome: 'A viagem', preco: 1500, texto: 'A primeira em quatro.' },
  { id: 'chave', nome: 'A chave', preco: 2500, texto: 'A casa própria.' },
];
