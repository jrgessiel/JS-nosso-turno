/** Nosso diário: fotos das lembranças e lista de conquistas. */
import { escrever, quebrarLinhas } from '../arte/fonte.js';
import { desenharIcone } from '../arte/icones.js';
import { tocarSom } from '../audio/efeitos.js';
import { casaHub } from '../depois/casa.js';
import { caixa, elipse, retangulo } from '../nucleo/desenho.js';
import { aborta, jogo } from '../nucleo/estado.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { contador, temConquista, totalObtidas } from '../sistemas/conquistas.js';
import { LISTA } from '../sistemas/lista-conquistas.js';
import { save } from '../sistemas/save.js';
import { botao } from '../ui/botoes.js';
import { FOTOS, polaroid } from './fotos.js';
import { inicio, telaCheia } from './titulo.js';

const FOTOS_POR_PAGINA = 6;
const CONQUISTAS_POR_PAGINA = 5;
const voltar = () => (save.zerou ? casaHub() : inicio());

function papelDeParede() {
  retangulo(0, 0, LARGURA, vista.altura, '#5a3c38');
  for (let y = 0; y < vista.altura; y += 9) retangulo(0, y, LARGURA, 1, '#66463f');
}

/** Abas no topo e paginação embaixo, iguais nas duas telas. */
function navegacao(aba, pagina, paginas, ir) {
  const abaBotao = (i, rot, icone, acao) =>
    botao(8 + i * 84, 5, 80, 21, rot, acao, { icone, estilo: aba === i ? 'ouro' : 'escuro' });
  abaBotao(0, 'Fotos', 'livro', () => diario(0));
  abaBotao(1, 'Troféus', 'trofeu', () => conquistasAbertas(0));
  const y = vista.altura - 26;
  botao(8, y, 36, 20, '◀', () => ir((pagina + paginas - 1) % paginas));
  botao(58, y, 64, 20, 'Voltar', voltar, { estilo: 'roxo' });
  botao(136, y, 36, 20, '▶', () => ir((pagina + 1) % paginas));
}

function abrirFoto(f) {
  tocarSom('pagina');
  const fechar = () => (jogo.menu = null);
  jogo.menu = {
    botoes: [],
    toque: fechar,
    desenha() {
      retangulo(0, 0, LARGURA, vista.altura, 'rgba(18,10,34,.93)');
      const y = Math.round(vista.altura / 2 - 104);
      polaroid(f, 8, y, true, 2);
      quebrarLinhas(f.legenda, 156).forEach((linha, i) =>
        escrever(linha, 90, y + 158 + i * 12, '#ffe8c8', { al: 'c' }),
      );
      escrever('toque para fechar', 90, vista.altura - 22, '#a898c8', { al: 'c' });
    },
  };
}

export function diario(pagina = 0) {
  aborta();
  const paginas = Math.ceil(FOTOS.length / FOTOS_POR_PAGINA);
  const daPagina = FOTOS.slice(pagina * FOTOS_POR_PAGINA, (pagina + 1) * FOTOS_POR_PAGINA);
  const tem = (f) => save.lembrancas.includes(f.id);
  const posicao = (i) => [5 + (i % 2) * 86, 30 + Math.floor(i / 2) * 84];

  telaCheia(() => {
    papelDeParede();
    daPagina.forEach((f, i) => polaroid(f, ...posicao(i), tem(f)));
    const total = FOTOS.filter(tem).length;
    if (vista.altura >= 334) {
      escrever(`${total} de ${FOTOS.length} fotos`, 90, vista.altura - 39, '#f0c8a0', { al: 'c' });
    }
  });
  navegacao(0, pagina, paginas, diario);
  // a própria foto é o botão que a abre
  daPagina.forEach((f, i) => {
    if (!tem(f)) return;
    const [x, y] = posicao(i);
    botao(x, y, 84, 81, f.titulo, () => abrirFoto(f), { desenhaExtra: () => polaroid(f, x, y) });
  });
}

const MEDALHAS = {
  bronze: ['#d8905c', '#8a4a30', '#ffc090'],
  prata: ['#c8d0e4', '#6a7298', '#ffffff'],
  ouro: ['#ffc83c', '#a86c10', '#fff0a0'],
  platina: ['#9fe8ff', '#2a7a98', '#ffffff'],
};

function textosDa(conquista) {
  if (temConquista(conquista.id)) return [conquista.nome, conquista.desc, true];
  const chegou = conquista.capitulo === undefined || save.zerou || save.caps >= conquista.capitulo;
  if (conquista.secreta) return ['Conquista secreta', conquista.secreta, false];
  if (!chegou) return ['???', 'Continue a história para descobrir.', false];
  return [conquista.nome, conquista.desc, false];
}

function linhaDeConquista(conquista, y) {
  const [nome, desc, obtida] = textosDa(conquista);
  const [base, sombra, luz] = obtida
    ? MEDALHAS[conquista.nivel]
    : ['#8a7c9c', '#5c5070', '#a89cc0'];
  caixa(4, y - 1, 172, 46, '#1a1028');
  caixa(5, y, 170, 44, obtida ? '#fbf1e0' : '#d8cce0');
  elipse(18, y + 17, 9, 9, sombra);
  elipse(17, y + 16, 8, 8, base);
  if (obtida) {
    desenharIcone(conquista.nivel === 'platina' ? 'estrela' : 'trofeu', 12, y + 11);
    elipse(13, y + 11, 2, 1, luz);
  } else desenharIcone('cadeado', 12, y + 12);
  escrever(nome, 31, y + 4, '#2a1830');
  const temMeta = conquista.meta && !obtida && nome === conquista.nome;
  quebrarLinhas(desc, temMeta ? 108 : 140)
    .slice(0, 2)
    .forEach((linha, i) => escrever(linha, 31, y + 16 + i * 11, '#5c4668'));
  if (temMeta) {
    const feito = Math.min(contador(conquista.id), conquista.meta);
    caixa(143, y + 29, 29, 7, '#5c5070');
    retangulo(144, y + 30, Math.round((27 * feito) / conquista.meta), 5, '#4cbc86');
    escrever(`${feito}/${conquista.meta}`, 171, y + 18, '#553c8a', { al: 'd' });
  }
}

export function conquistasAbertas(pagina = 0) {
  aborta();
  // a platina abre a lista
  const ordem = [...LISTA].sort((a, b) => (b.id === 'platina') - (a.id === 'platina'));
  const porPagina = CONQUISTAS_POR_PAGINA;
  const paginas = Math.ceil(ordem.length / porPagina);
  const daPagina = ordem.slice(pagina * porPagina, (pagina + 1) * porPagina);
  telaCheia(() => {
    papelDeParede();
    const feitas = totalObtidas();
    escrever(`${feitas} de ${LISTA.length}`, 10, 32, '#ffe8c8');
    caixa(62, 31, 110, 9, '#2c1c28');
    retangulo(63, 32, Math.round((108 * feitas) / LISTA.length), 7, '#ffc83c');
    daPagina.forEach((c, i) => linhaDeConquista(c, 46 + i * 49));
    if (vista.altura >= 334) {
      escrever(`página ${pagina + 1} de ${paginas}`, 90, vista.altura - 37, '#f0c8a0', { al: 'c' });
    }
  });
  navegacao(1, pagina, paginas, conquistasAbertas);
}
