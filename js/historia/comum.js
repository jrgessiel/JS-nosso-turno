/** Peças usadas por mais de um capítulo. */
import { escrever, quebrarLinhas } from '../arte/fonte.js';
import { adulto } from '../arte/personagens/adulto.js';
import { tocarSom } from '../audio/efeitos.js';
import { quartoBebe } from '../cenarios/casa.js';
import { berco } from '../cenarios/moveis.js';
import { caixa, desenharImagem, retangulo } from '../nucleo/desenho.js';
import { cenario, jogo } from '../nucleo/estado.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { save } from '../sistemas/save.js';
import { botao } from '../ui/botoes.js';
import { instruir } from '../ui/dialogo.js';

export const QUARTO_PRONTO = () => ({
  mobile: true,
  estrelas: save.escolhas.estrelas || [
    [116, vista.chao - 78],
    [140, vista.chao - 66],
    [160, vista.chao - 86],
    [104, vista.chao - 58],
    [150, vista.chao - 98],
  ],
  prat: { inc: 0, cheia: true },
});

export const fundoQuarto = (hora, o) => () => {
  quartoBebe(hora, o || QUARTO_PRONTO());
};

export const tinta = () => Array.from({ length: 10 }, () => Array(8).fill(0));

// berços à frente, para as noites
export const bercos = (joel, ellie) => () => {
  const y = vista.chao + 18;
  if (joel !== null) berco(32, y, joel === false ? null : 'joel', joel || 'dorme');
  if (ellie !== null) berco(148, y, ellie === false ? null : 'ellie', ellie || 'dorme');
};

export async function fone(quem, t) {
  tocarSom('celular');
  jogo.efeitos = jogo.efeitos.filter((e) => e.fixo);
  const linhas = quebrarLinhas(t, 112);
  const antes = jogo.cena;
  cenario(() => {
    antes();
    retangulo(0, 0, LARGURA, vista.alturaCena, 'rgba(10,5,25,.6)');
    const h = Math.max(100, linhas.length * 11 + 56),
      y = Math.max(20, (vista.alturaCena - h) / 2);
    caixa(26, y, 128, h, '#1a1028');
    caixa(28, y + 2, 124, h - 4, '#efe9f8');
    retangulo(28, y + 4, 124, 22, '#2e7d6b');
    desenharImagem(adulto('marina'), 31, y + 4, 1);
    retangulo(31, y + 26, 40, 40, '#efe9f8');
    escrever('Dra. Marina', 96, y + 12, '#ffffff', { al: 'c' });
    caixa(32, y + 34, 116, linhas.length * 11 + 10, '#ffffff');
    linhas.forEach((l, i) => escrever(l, 37, y + 40 + i * 11, '#33203c'));
  });
  instruir('juntos', 'Mensagem da médica.');
  await new Promise((ok) => {
    botao(
      28,
      vista.alturaCena + 44,
      124,
      22,
      'Guardar o celular',
      () => {
        jogo.botoes = [];
        ok();
      },
      { estilo: 'ouro' },
    );
  });
  cenario(antes);
  jogo.instrucao = null;
}
