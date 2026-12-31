/** Faixas de "nova lembrança" e "conquista": entram em fila e sobrevivem à troca de tela. */
import { desenharIcone } from '../arte/icones.js';
import { caixa, retangulo } from '../nucleo/desenho.js';
import { escrever, larguraTexto } from '../arte/fonte.js';
import { tocarSom } from '../audio/efeitos.js';
import { TOPO } from '../nucleo/tela.js';

const DURACAO = 80;
const fila = [];
let atual = null;

const NIVEIS = {
  bronze: ['#e8a070', '#8a4a30', 'Conquista de bronze'],
  prata: ['#dfe6f4', '#59618a', 'Conquista de prata'],
  ouro: ['#ffd44a', '#8a5a10', 'Conquista de ouro'],
  platina: ['#bff4ff', '#1d5a78', 'PLATINA!'],
};

export const avisarConquista = (conquista) => {
  const [fundo, tinta, rotulo] = NIVEIS[conquista.nivel];
  fila.push({ icone: 'trofeu', titulo: conquista.nome, rotulo, fundo, tinta });
};

export const avisarLembranca = () =>
  fila.push({
    icone: 'livro',
    titulo: 'Foto no diário',
    rotulo: 'Nova lembrança',
    fundo: '#fbf1e0',
    tinta: '#553c8a',
  });

export function passoAvisos() {
  if (!atual) {
    const proximo = fila.shift();
    if (!proximo) return;
    atual = { ...proximo, t: 0 };
    tocarSom('brilho');
  }
  if (++atual.t > DURACAO) atual = null;
}

export function desenharAvisos() {
  if (!atual) return;
  const { t, icone, titulo, rotulo, fundo, tinta } = atual;
  const alvo = TOPO + 3;
  const entrada = Math.min(1, t / 8, (DURACAO - t) / 8);
  const y = Math.round(-30 + (alvo + 30) * entrada);
  const largura = Math.max(124, larguraTexto(titulo) + 36, larguraTexto(rotulo) + 36);
  const x = Math.round(90 - largura / 2);
  caixa(x - 1, y - 1, largura + 2, 28, '#1a1028');
  caixa(x, y, largura, 26, fundo);
  retangulo(x + 2, y + 1, largura - 4, 1, '#ffffff');
  desenharIcone(icone, x + 8, y + 8);
  escrever(rotulo, x + 27, y + 4, tinta);
  escrever(titulo, x + 27, y + 15, '#2a1830');
}
