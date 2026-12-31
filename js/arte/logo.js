/** Letreiro do título, desenhado letra a letra (não é a fonte do jogo ampliada). */
import { contorno } from './sprite.js';
import { criarCanvas, desenharEm, desenharImagem, retangulo } from '../nucleo/desenho.js';

const LETRAS = {
  B: '#######.|########|##....##|##...###|#######.|#######.|##...###|##....##|########|#######.',
  D: '#####...|######..|##..###.|##...###|##....##|##....##|##...###|##..###.|######..|#####...',
  E: '########|########|##......|##......|######..|######..|##......|##......|########|########',
  M: '##....##|###..###|########|########|##.##.##|##.##.##|##....##|##....##|##....##|##....##',
  N: '##....##|###...##|####..##|####..##|##.##.##|##.##.##|##..####|##..####|##...###|##....##',
  O: '..####..|.######.|###..###|##....##|##....##|##....##|##....##|###..###|.######.|..####..',
  R: '#######.|########|##....##|##....##|########|#######.|##.###..|##..###.|##...###|##....##',
  S: '.######.|########|##......|###.....|.#####..|..#####.|.....###|......##|########|.######.',
  T: '########|########|...##...|...##...|...##...|...##...|...##...|...##...|...##...|...##...',
  U: '##....##|##....##|##....##|##....##|##....##|##....##|##....##|###..###|.######.|..####..',
};

const CORES = {
  claro: ['#ffffff', '#f4ecff', '#d8c8f8', '#b49ce8'],
  ouro: ['#fff2a8', '#ffd44a', '#ffb23c', '#e8802c'],
};

const cache = new Map();

/** Monta a palavra em 1x com degradê e contorno; é ampliada na hora de desenhar. */
function palavra(texto, tom) {
  const chave = `${texto}:${tom}`;
  if (cache.has(chave)) return cache.get(chave);
  const largura = [...texto].reduce((soma, c) => soma + (c === ' ' ? 4 : 9), -1);
  const base = desenharEm(criarCanvas(largura, 11), () => {
    let x = 0;
    for (const letra of texto) {
      if (letra === ' ') {
        x += 4;
        continue;
      }
      LETRAS[letra].split('|').forEach((linha, j) => {
        const cor = CORES[tom][Math.min(3, Math.floor(j / 2.6))];
        for (let i = 0; i < linha.length; i++) {
          if (linha[i] === '#') retangulo(x + i, j, 1, 1, cor);
        }
      });
      x += 9;
    }
  });
  const pronto = contorno(base);
  cache.set(chave, pronto);
  return pronto;
}

function centralizar(imagem, y, escala) {
  const x = Math.round((180 - imagem.width * escala) / 2);
  // sombra projetada
  desenharImagem(silhueta(imagem), x + escala, y + escala, escala);
  desenharImagem(imagem, x, y, escala);
}

const silhuetas = new WeakMap();
function silhueta(imagem) {
  let s = silhuetas.get(imagem);
  if (!s) {
    s = criarCanvas(imagem.width, imagem.height);
    const ctx = s.getContext('2d');
    ctx.drawImage(imagem, 0, 0);
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = 'rgba(30, 8, 50, 0.65)';
    ctx.fillRect(0, 0, s.width, s.height);
    silhuetas.set(imagem, s);
  }
  return s;
}

/**
 * "Nosso Turno" até o casal descobrir a surpresa; depois o nome completo.
 * Ocupa cerca de 62px de altura a partir de `y`.
 */
export function desenharLogo(y, revelado) {
  if (revelado) {
    centralizar(palavra('TURNO', 'claro'), y, 3);
    centralizar(palavra('EM DOBRO', 'ouro'), y + 38, 2);
  } else {
    centralizar(palavra('NOSSO', 'ouro'), y, 2);
    centralizar(palavra('TURNO', 'claro'), y + 25, 3);
  }
}
