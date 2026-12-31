/** Botões e perguntas de múltipla escolha. */
import { escrever, larguraTexto, quebrarLinhas } from '../arte/fonte.js';
import { desenharIcone } from '../arte/icones.js';
import { tocarSom } from '../audio/efeitos.js';
import { caixa, retangulo } from '../nucleo/desenho.js';
import { jogo, zeraTela } from '../nucleo/estado.js';
import { PAINEL, vista } from '../nucleo/tela.js';
import { linhasPergunta } from './dialogo.js';

export function botao(x, y, w, h, rot, acao, o = {}) {
  const b = { x, y, w, h, rot, acao, ...o };
  (o.lista || jogo.botoes).push(b);
  return b;
}

export const SUBCOR = { ouro: '#7a4610', creme: '#8a6a4c', verde: '#0e4a34' };

export const ESTILO = {
  ouro: ['#ffc94a', '#c8821f', '#fff0b0', '#3a1e1a'],
  creme: ['#fbf1e0', '#c2a98a', '#ffffff', '#33203c'],
  roxo: ['#8668c0', '#553c8a', '#aa8ee0', '#ffffff'],
  verde: ['#4cbc86', '#2a7c5c', '#88e0b0', '#0e2e24'],
  vinho: ['#e2607a', '#a03450', '#fa94a4', '#ffffff'],
  lucas: ['#f29a48', '#b05a24', '#ffc080', '#361a10'],
  larissa: ['#4cc0aa', '#287c70', '#90e4d0', '#0c2c28'],
  escuro: ['#4a3a68', '#2c2044', '#6a5890', '#f0e8ff'],
};

/** Ícone e texto lado a lado, centralizados no botão. */
function rotuloComIcone({ x, y, w, h, rot, icone, desab }, p, cor) {
  const largura = larguraTexto(rot) + 17;
  const x0 = Math.round(x + (w - largura) / 2);
  const meio = y + p + Math.floor((h - 2) / 2);
  if (desab) desenharIcone('cadeado', x0, meio - 4);
  else desenharIcone(icone, x0, meio - 5);
  escrever(rot, x0 + 17, meio - 3, cor);
}

function rotuloCentralizado(b, p, cor, luz) {
  const { x, y, w, h } = b;
  const linhas = quebrarLinhas(b.rot, w - 8);
  const altura = linhas.length * 10 - 3;
  const y0 = y + p + Math.floor((h - 2 - altura) / 2) + (b.sub ? -4 : 0);
  linhas.forEach((linha, i) => escrever(linha, x + w / 2, y0 + i * 10, cor, { al: 'c' }));
  if (!b.sub) return;
  const corSub = b.desab ? '#8a7ca8' : (SUBCOR[b.estilo || 'creme'] ?? luz);
  escrever(b.sub, x + w / 2, y0 + linhas.length * 10 + 1, corSub, { al: 'c' });
}

export function desenhaBotao(b) {
  const [c, s, l, t] = ESTILO[b.desab ? 'escuro' : b.estilo || 'creme'],
    p = jogo.apertado === b && !b.desab ? 2 : 0,
    { x, y, w, h } = b;
  caixa(x - 1, y - 1 + p, w + 2, h + 2 - p, '#1a1028');
  caixa(x, y + p, w, h - 2, c);
  retangulo(x + 2, y + h - 2, w - 4, 2 - p, s);
  retangulo(x + 2, y + 1 + p, w - 4, 1, l);
  const cor = b.desab ? '#8a7ca8' : t;
  if (b.desenhaExtra) b.desenhaExtra(b, p, cor);
  else if (b.icone) rotuloComIcone(b, p, cor);
  else rotuloCentralizado(b, p, cor, l);
  if (b.marca) {
    caixa(x + w - 9, y - 3, 11, 11, '#2f9e68');
    escrever('✓', x + w - 6, y - 1, '#fff');
  }
}

// escolhas empilhadas no painel, ao alcance do polegar
export function escolher(quem, pergunta, ops) {
  zeraTela();
  jogo.instrucao = { quem, t: pergunta, curto: true };
  const f = jogo.ficha;
  return new Promise((ok) => {
    const n = ops.length,
      linhas = pergunta ? linhasPergunta(quem, pergunta).length : 0,
      topo = vista.alturaCena + (linhas > 1 ? 32 : linhas ? 24 : 6),
      alt = Math.min(24, Math.floor((vista.alturaCena + PAINEL - topo - 4) / n) - 3);
    ops.forEach((op, i) => {
      const x = typeof op === 'string' ? { rot: op } : op;
      botao(
        8,
        topo + i * (alt + 4),
        164,
        alt,
        x.rot,
        () => {
          if (f !== jogo.ficha) return;
          zeraTela();
          tocarSom('certo_leve');
          ok(i);
        },
        { estilo: x.estilo || 'creme', desab: x.desab, sub: x.sub },
      );
    });
  });
}
