/**
 * As fotos do diário. Cada uma é uma cena de 80x66 montada com os próprios
 * personagens, mostrando o momento com os dois presentes. A miniatura é
 * desenhada em 1x e a foto aberta em 2x, sempre em pixels inteiros.
 */
import { escrever } from '../arte/fonte.js';
import { adulto } from '../arte/personagens/adulto.js';
import { bebe } from '../arte/personagens/bebe.js';
import { coracao, estrela } from '../cenarios/moveis.js';
import {
  caixa,
  criarCanvas,
  desenharEm,
  desenharImagem,
  elipse,
  esfera,
  pixel,
  retangulo,
  ruido,
} from '../nucleo/desenho.js';

export const FOTO_LARGURA = 80;
export const FOTO_ALTURA = 66;

// ---- fundos ----
function comodo(parede, detalhe, piso, rodape = '#f3e6d4') {
  retangulo(0, 0, 80, 66, parede);
  for (let y = 5; y < 50; y += 10)
    for (let x = y % 20 ? 4 : 10; x < 80; x += 12) pixel(x, y, detalhe);
  retangulo(0, 51, 80, 2, rodape);
  retangulo(0, 53, 80, 13, piso);
}

function ceuAberto(ceu, horizonte, chao) {
  retangulo(0, 0, 80, 26, ceu);
  retangulo(0, 26, 80, 20, horizonte);
  retangulo(0, 46, 80, 20, chao);
}

function janelinha(x, y, ceu, lua) {
  retangulo(x - 2, y - 2, 24, 22, '#f6ead8');
  retangulo(x, y, 20, 18, ceu);
  if (lua) elipse(x + 13, y + 6, 3, 3, '#fff0b8');
  else elipse(x + 13, y + 13, 4, 4, '#ffe678');
  retangulo(x + 9, y, 1, 18, '#f6ead8');
}

function bandeirinhas(y) {
  for (let x = 2; x < 80; x += 8) {
    const desce = Math.round(Math.sin((x / 80) * 3.14) * 4);
    const cor = ['#ffcf4a', '#f2806c', '#4fb0d8', '#7cc880'][(x >> 3) % 4];
    retangulo(x - 2, y + desce, 5, 2, cor);
    retangulo(x - 1, y + desce + 2, 3, 1, cor);
    pixel(x, y + desce + 3, cor);
  }
}

// ---- gente ----
const eu = (quem, x, o = {}, y = 9) =>
  desenharImagem(adulto(quem, { chapeu: '', ex: 'sorri', ...o }), x, y);
const nenem = (quem, x, y, pose = 'manta', ex = '') => desenharImagem(bebe(quem, pose, ex), x, y);

/** Os dois lado a lado: a base de quase toda foto. */
function casal(lucas = {}, larissa = {}, y = 9) {
  eu('lucas', 4, lucas, y);
  eu('larissa', 38, larissa, y);
}

function avosAoFundo() {
  eu('neneco', -5, { ex: 'feliz' }, -2);
  eu('flavia', 17, { ex: 'sorri' }, -4);
  eu('alessandra', 40, { ex: 'feliz' }, -4);
  eu('assis', 58, { ex: 'sorri' }, -2);
}

const foto = (id, grupo, titulo, legenda, cena) => ({ id, grupo, titulo, legenda, cena });

export const FOTOS = [
  foto(
    'teste',
    'historia',
    'Dois risquinhos',
    'O minuto mais comprido do mundo. E depois, tudo mudou.',
    () => {
      comodo('#cfeae6', '#aed4d2', '#c6c9da');
      janelinha(56, 8, '#8fd0f4');
      casal({ ex: 'susto' }, { ex: 'riso', pose: 'frente' });
      caixa(33, 40, 15, 8, '#1a1028');
      retangulo(34, 41, 13, 6, '#ffffff');
      retangulo(37, 42, 1, 4, '#e2457a');
      retangulo(40, 42, 1, 4, '#e2457a');
    },
  ),
  foto(
    'gemeos',
    'historia',
    'Dois corações',
    'Um. E mais um. O papai quase sentou no chão.',
    () => {
      comodo('#d4ece8', '#b8dcd8', '#c2c4d6', '#4cb0a0');
      casal({ ex: 'susto' }, { ex: 'riso', roupa: 'hospital' }, 14);
      caixa(24, 3, 32, 25, '#1a1028');
      retangulo(25, 4, 30, 23, '#ffffff');
      retangulo(27, 6, 26, 17, '#141226');
      elipse(34, 14, 5, 4, '#7a8aa8');
      elipse(46, 16, 5, 4, '#7a8aa8');
      coracao(34, 9, '#ff5d7a');
      coracao(46, 11, '#ff5d7a');
    },
  ),
  foto(
    'nomes',
    'historia',
    'Joel e Ellie',
    'Um envelope, um menino, uma menina e dois nomes.',
    () => {
      comodo('#e7b7a8', '#f3cdbd', '#b07a52');
      casal({ ex: 'riso' }, { ex: 'riso', roupa: 'gestante', barriga: 1, pose: 'barriga' }, 16);
      bandeirinhas(1);
      caixa(5, 9, 30, 13, '#3584b4');
      escrever('Joel', 20, 12, '#ffffff', { al: 'c' });
      caixa(44, 9, 32, 13, '#c9527f');
      escrever('Ellie', 60, 12, '#ffffff', { al: 'c' });
    },
  ),
  foto(
    'quarto',
    'historia',
    'O ninho pronto',
    'Parede no capricho, estrelas coladas e dois berços esperando.',
    () => {
      comodo('#cbb6e0', '#dccbee', '#b07a52');
      for (const [x, y] of [
        [12, 8],
        [28, 4],
        [52, 6],
        [68, 10],
        [40, 12],
      ])
        estrela(x, y);
      for (const x of [1, 55]) {
        retangulo(x, 30, 24, 2, '#c98a5a');
        for (let i = 2; i < 24; i += 5) retangulo(x + i, 32, 2, 18, '#c98a5a');
        retangulo(x, 46, 24, 4, '#f0bc84');
      }
      casal({ ex: 'feliz' }, { ex: 'feliz', roupa: 'gestante', barriga: 2, pose: 'barriga' });
    },
  ),
  foto(
    'nascimento',
    'historia',
    'Choro duplo',
    'Joel primeiro. Três minutos depois, a Ellie.',
    () => {
      comodo('#fff0d8', '#f2dcb8', '#c2c4d6', '#4cb0a0');
      casal(
        { ex: 'chora', pose: 'colo', roupa: 'passeio' },
        { ex: 'feliz', pose: 'colo', roupa: 'hospital' },
      );
      nenem('joel', 11, 34, 'manta', 'chora');
      nenem('ellie', 46, 34, 'manta', 'chora');
    },
  ),
  foto('colo', 'historia', 'Pele com pele', 'Um pra cada colo. O resto do mundo esperou.', () => {
    comodo('#f2d8cc', '#f8c8c0', '#c2c4d6');
    casal(
      { ex: 'feliz', pose: 'colo', roupa: 'passeio' },
      { ex: 'dorme', pose: 'colo', roupa: 'hospital' },
    );
    nenem('joel', 11, 34, 'manta', 'dorme');
    nenem('ellie', 46, 34, 'manta', 'dorme');
    coracao(40, 6);
    coracao(8, 14, '#ff94aa');
    coracao(72, 12, '#ff94aa');
  }),
  foto(
    'avos',
    'historia',
    'Quatro avós',
    'Todos na mesma sala e nenhuma discussão. Anota a data.',
    () => {
      comodo('#e7b7a8', '#f3cdbd', '#b07a52');
      avosAoFundo();
      casal({ pose: 'colo' }, { pose: 'colo' }, 25);
      nenem('joel', 11, 48, 'manta', 'dorme');
      nenem('ellie', 46, 48, 'manta', 'dorme');
    },
  ),
  foto('madrugada', 'historia', 'Três da manhã', 'Ninguém dormiu. Ninguém desistiu.', () => {
    comodo('#3a3a70', '#54548c', '#6c4658', '#8a86b8');
    janelinha(54, 5, '#161b40', true);
    caixa(27, 3, 26, 13, '#1a1028');
    escrever('3:00', 40, 6, '#ff8a70', { al: 'c' });
    casal({ ex: 'cansado', pose: 'colo', roupa: 'pijama' }, { ex: 'boceja', roupa: 'pijama' }, 14);
    nenem('joel', 11, 39, 'manta', 'chora');
  }),
  foto(
    'palpites',
    'historia',
    'Sopa e opinião',
    'Vó trouxe os dois. A gente ficou com a sopa.',
    () => {
      comodo('#f4e4c8', '#e4ccaa', '#b07a52');
      eu('alessandra', -5, { ex: 'riso', pose: 'frente' });
      eu('larissa', 21, { ex: 'sorri' });
      eu('lucas', 46, { ex: 'susto' });
      caixa(8, 46, 20, 11, '#1a1028');
      retangulo(9, 47, 18, 9, '#8a8ea8');
      elipse(18, 47, 8, 2, '#d9772e');
      for (const x of [13, 19, 23]) retangulo(x, 38 + (x % 5), 1, 5, '#ffffff');
    },
  ),
  foto(
    'colica',
    'historia',
    'Do mesmo lado',
    'Amanheceu. Ela dormiu. Vocês continuaram juntos.',
    () => {
      comodo('#f5c4a0', '#ffd9b8', '#a87450');
      janelinha(30, 5, '#ffb078');
      casal({ ex: 'feliz', roupa: 'pijama' }, { ex: 'feliz', roupa: 'pijama', pose: 'colo' });
      nenem('ellie', 46, 34, 'manta', 'dorme');
    },
  ),
  foto('sorriso', 'historia', '1º sorriso', 'Ele olhou, pensou e sorriu pra vocês dois.', () => {
    comodo('#bfe8c8', '#a4d8b0', '#b07a52');
    casal({ ex: 'riso' }, { ex: 'riso', roupa: 'trabalho' });
    nenem('joel', 29, 37, 'sentado', 'riso');
    coracao(40, 8);
  }),
  foto('ano', 'historia', 'Um ano', 'Vela soprada a quatro mãos e os primeiros passos.', () => {
    comodo('#ffd0a8', '#ffbc8c', '#6cae54', '#e8b48c');
    bandeirinhas(1);
    casal({ ex: 'riso', roupa: 'festa' }, { ex: 'riso', roupa: 'festa' }, 6);
    retangulo(14, 52, 52, 4, '#ffffff');
    retangulo(14, 56, 52, 10, '#f4c0d0');
    caixa(32, 43, 16, 9, '#fff0d8');
    retangulo(32, 43, 16, 3, '#f2809c');
    retangulo(39, 37, 2, 6, '#4fb0d8');
    retangulo(39, 34, 2, 3, '#ffcf4a');
    nenem('joel', 6, 37, 'sentado', 'riso');
    nenem('ellie', 52, 37, 'sentado', 'riso');
  }),
  foto('dente', 'casa', '1º dente', 'Pequeno, branco e comemorado como gol.', () => {
    comodo('#bfe3dc', '#a0d0c8', '#b07a52');
    casal({ ex: 'riso' }, { ex: 'susto' }, 5);
    nenem('ellie', 29, 37, 'sentado', 'riso');
    retangulo(39, 50, 2, 2, '#ffffff');
    estrela(58, 8);
  }),
  foto('palavra', 'casa', '1ª palavra', 'A disputa acabou. Até a próxima palavra.', () => {
    comodo('#f4c8e0', '#e8acd0', '#b07a52');
    casal({ ex: 'riso' }, { ex: 'riso' }, 14);
    nenem('joel', 29, 40, 'sentado', 'o');
    caixa(20, 2, 40, 13, '#ffffff');
    retangulo(38, 15, 4, 3, '#ffffff');
    escrever('pa-ma!', 40, 5, '#553c8a', { al: 'c' });
  }),
  foto('mangueira', 'casa', 'Mangueira', 'Era pra regar a planta.', () => {
    ceuAberto('#8fd0f4', '#e8b48c', '#6cae54');
    casal({ ex: 'riso', pose: 'frente' }, { ex: 'riso' }, 2);
    nenem('joel', 6, 39, 'sentado', 'riso');
    nenem('ellie', 54, 39, 'sentado', 'riso');
    for (let i = 0; i < 40; i++) {
      const k = i / 40;
      pixel(30 + k * 30, 40 - Math.sin(k * 3.14) * 16 + ruido(i) * 5, '#dff4ff');
      if (i % 3 === 0) retangulo(30 - k * 18, 42 - Math.sin(k * 3.14) * 10, 2, 2, '#dff4ff');
    }
  }),
  foto('domingo', 'casa', 'Domingão', 'Farofa da família toda, grelha de ninguém.', () => {
    ceuAberto('#f4b078', '#e8b48c', '#6cae54');
    bandeirinhas(0);
    avosAoFundo();
    casal({ ex: 'riso' }, { ex: 'riso' }, 26);
    nenem('joel', 29, 46, 'sentado', 'riso');
  }),
  foto('apagao', 'casa', 'Sombras', 'Faltou luz no bairro. Sobrou uma vela e uma parede.', () => {
    comodo('#2a2448', '#3a3260', '#2c2038', '#4a4070');
    elipse(40, 16, 8, 7, '#120c24');
    retangulo(34, 1, 4, 10, '#120c24');
    retangulo(42, 1, 4, 10, '#120c24');
    casal({ ex: 'riso' }, { ex: 'sorri' }, 14);
    nenem('ellie', 29, 37, 'sentado', 'o');
    retangulo(38, 58, 4, 8, '#f8f0e6');
    elipse(40, 55, 2, 3, '#ffd34d');
    elipse(40, 52, 14, 10, 'rgba(255,180,80,.16)');
  }),
  foto('danca', 'casa', 'Dança na sala', 'Pisando no pé há anos, e sem reclamar.', () => {
    comodo('#8c4a78', '#a86090', '#7a4c44', '#c890b0');
    janelinha(56, 4, '#161b40', true);
    eu('lucas', 13, { ex: 'feliz', roupa: 'pijama' });
    eu('larissa', 31, { ex: 'feliz', roupa: 'pijama' });
    coracao(12, 10);
    coracao(24, 4, '#ff94aa');
    coracao(68, 34, '#ff94aa');
  }),
  foto(
    'desenho',
    'casa',
    'Arte na parede',
    'O primeiro quadro do artista. Técnica: parede da sala.',
    () => {
      comodo('#f8ecd0', '#ecdcb4', '#b07a52');
      for (let i = 0; i < 70; i++) {
        const cor = ['#e2457a', '#4fb0d8', '#f4a020'][i % 3];
        retangulo(4 + ruido(i) * 72, 3 + Math.sin(i / 4) * 8 + ruido(i + 5) * 14, 3, 2, cor);
      }
      casal({ ex: 'susto' }, { ex: 'susto' }, 14);
      nenem('joel', 29, 40, 'sentado', 'riso');
    },
  ),
  foto('praca', 'passeio', 'Pracinha', 'Balanço, pombo e sorvete derretendo.', () => {
    ceuAberto('#8fd0f4', '#c4ecfa', '#8cc064');
    esfera(10, 16, 12, 10, ['#4e9450', '#336a44', '#74b860']);
    retangulo(9, 26, 3, 24, '#7a4c34');
    retangulo(52, 6, 28, 2, '#8a86a0');
    retangulo(58, 8, 1, 30, '#c0c4d8');
    retangulo(72, 8, 1, 30, '#c0c4d8');
    retangulo(56, 38, 19, 3, '#c23c48');
    casal({ ex: 'riso', roupa: 'passeio' }, { ex: 'riso', roupa: 'passeio', pose: 'colo' });
    nenem('ellie', 46, 34, 'manta', 'riso');
    nenem('joel', 58, 16, 'sentado', 'riso');
  }),
  foto('feira', 'passeio', 'Dia de feira', 'Saíram pra comprar manga. Voltaram com pastel.', () => {
    ceuAberto('#8fd0f4', '#f4e4c8', '#b0a8b8');
    for (let x = 0; x < 80; x += 8) retangulo(x, 0, 8, 8, x % 16 ? '#e2607a' : '#ffffff');
    casal({ ex: 'sorri', pose: 'colo' }, { ex: 'riso' }, 7);
    nenem('joel', 11, 32, 'manta', 'riso');
    retangulo(0, 49, 80, 4, '#c28c60');
    retangulo(0, 53, 80, 13, '#8f5c3e');
    for (let i = 0; i < 14; i++) {
      esfera(
        4 + i * 6,
        47 - (i % 2) * 2,
        3,
        3,
        i % 3 ? ['#ffb838', '#e07c28', '#ffe070'] : ['#7cc880', '#4a9458', '#b0e4b0'],
      );
    }
  }),
  foto('praia', 'passeio', 'Primeira praia', 'Areia na fralda, no cabelo e até na alma.', () => {
    ceuAberto('#8fd0f4', '#4fb0d8', '#f0d4a0');
    elipse(66, 9, 7, 7, '#ffe678');
    for (let x = 0; x < 80; x += 9) retangulo(x, 30 + (x % 2) * 6, 5, 1, '#c4ecfa');
    casal({ ex: 'riso', roupa: 'casa' }, { ex: 'riso' }, 4);
    nenem('joel', 6, 41, 'sentado', 'riso');
    nenem('ellie', 54, 41, 'sentado', 'riso');
    retangulo(36, 56, 9, 8, '#e2607a');
    retangulo(35, 54, 11, 2, '#ffcf4a');
  }),
  foto(
    'encontro',
    'passeio',
    'Só os dois',
    'Os avós ficaram. Vocês lembraram como é jantar quente.',
    () => {
      comodo('#4a2848', '#6a3c60', '#3a2030', '#8a5070');
      janelinha(30, 4, '#161b40', true);
      casal({ ex: 'feliz', roupa: 'festa' }, { ex: 'riso', roupa: 'festa' }, 7);
      retangulo(10, 50, 60, 4, '#ffffff');
      retangulo(10, 54, 60, 12, '#c23c48');
      for (const x of [22, 58]) elipse(x, 50, 7, 2, '#e8e0d0');
      retangulo(39, 41, 2, 9, '#f8f0e6');
      elipse(40, 38, 1, 2, '#ffd34d');
      coracao(40, 26);
    },
  ),
  foto(
    'sitio',
    'passeio',
    'Sítio do vô',
    'Galinha, lama e o neto querendo levar as duas coisas.',
    () => {
      ceuAberto('#8fd0f4', '#8cc064', '#c09468');
      for (let x = 0; x < 80; x += 12) retangulo(x, 26, 2, 14, '#8a5a40');
      retangulo(0, 29, 80, 2, '#a8764c');
      casal({ ex: 'riso' }, { ex: 'riso', pose: 'colo' });
      nenem('ellie', 46, 34, 'manta', 'riso');
      for (const x of [8, 68]) {
        elipse(x, 58, 6, 4, '#ffffff');
        elipse(x + 4, 53, 3, 3, '#ffffff');
        retangulo(x + 3, 49, 3, 2, '#e2457a');
        retangulo(x + 7, 54, 2, 2, '#ffb838');
      }
    },
  ),
  foto('varanda', 'sonho', 'A varanda', 'Rede, café e dois pés pequenos correndo.', () => {
    ceuAberto('#f4a070', '#ffd0a0', '#a8764c');
    for (let x = 0; x < 80; x += 10) retangulo(x, 53, 1, 13, '#8a5a40');
    for (let x = 0; x < 80; x++) {
      retangulo(
        x,
        30 + Math.round(Math.sin((x / 80) * 3.14) * 9),
        1,
        8,
        x % 8 < 4 ? '#4cc0aa' : '#f4f0fa',
      );
    }
    casal({ ex: 'feliz' }, { ex: 'feliz' }, 7);
    nenem('joel', 29, 40, 'sentado', 'riso');
  }),
  foto('viagem', 'sonho', 'A viagem', 'Quatro malas, duas fraldas extras, nenhuma pressa.', () => {
    ceuAberto('#5aa8e8', '#c4ecfa', '#b0b4c8');
    elipse(58, 12, 14, 4, '#ffffff');
    retangulo(52, 6, 5, 6, '#e2607a');
    retangulo(52, 12, 8, 7, '#e8e4ec');
    casal({ ex: 'riso', roupa: 'passeio' }, { ex: 'riso', roupa: 'passeio', pose: 'colo' });
    nenem('ellie', 46, 34, 'manta', 'riso');
    nenem('joel', 0, 41, 'sentado', 'riso');
    caixa(28, 49, 14, 17, '#c8605c');
    retangulo(32, 45, 6, 4, '#3a1e2c');
  }),
  foto('chave', 'sonho', 'A chave', 'A casa agora é de vocês. De verdade.', () => {
    ceuAberto('#8fd0f4', '#c4ecfa', '#6cae54');
    retangulo(16, 14, 48, 38, '#e0907a');
    for (let i = 0; i < 12; i++) retangulo(12 + i * 2.4, 14 - i, 56 - i * 4.8, 1, '#8a3c58');
    retangulo(34, 30, 13, 22, '#8a5a40');
    casal({ ex: 'riso' }, { ex: 'riso', pose: 'acena' });
    elipse(40, 8, 5, 5, '#ffd44a');
    elipse(40, 8, 2, 2, '#c4ecfa');
    retangulo(39, 12, 3, 10, '#ffd44a');
    retangulo(42, 18, 3, 2, '#ffd44a');
  }),
];

export const fotoPorId = (id) => FOTOS.find((f) => f.id === id);

const imagens = new Map();

export function imagemDaFoto(f) {
  let imagem = imagens.get(f.id);
  if (!imagem) {
    imagem = desenharEm(criarCanvas(FOTO_LARGURA, FOTO_ALTURA), f.cena);
    imagens.set(f.id, imagem);
  }
  return imagem;
}

/** Foto instantânea com moldura. `escala` 1 é a miniatura; 2, a foto aberta. */
export function polaroid(f, x, y, tem = true, escala = 1) {
  const largura = FOTO_LARGURA * escala + 4;
  const altura = FOTO_ALTURA * escala + 15;
  caixa(x - 1, y - 1, largura + 2, altura + 2, '#1a1028');
  caixa(x, y, largura, altura, '#fbf5ea');
  if (tem) desenharImagem(imagemDaFoto(f), x + 2, y + 2, escala);
  else {
    retangulo(x + 2, y + 2, FOTO_LARGURA * escala, FOTO_ALTURA * escala, '#8a7c9c');
    escrever('?', x + largura / 2, y + FOTO_ALTURA / 2 - 5, '#fbf5ea', { al: 'c', e: 2 });
  }
  escrever(tem ? f.titulo : '...', x + largura / 2, y + FOTO_ALTURA * escala + 5, '#33203c', {
    al: 'c',
  });
}
