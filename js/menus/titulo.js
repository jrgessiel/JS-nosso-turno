/** Capa, primeira abertura (o presente) e menu principal. */
import { escrever, quebrarLinhas } from '../arte/fonte.js';
import { desenharLogo } from '../arte/logo.js';
import { adulto } from '../arte/personagens/adulto.js';
import { tocarSom } from '../audio/efeitos.js';
import { definirClimaMusical } from '../audio/musica.js';
import { brilho } from '../cenarios/elementos.js';
import { casalNaCapa, cenaDoTitulo, seloPlatina } from '../cenarios/titulo.js';
import { PRESENTE } from '../config/mensagens.js';
import { casaHub } from '../depois/casa.js';
import { CAPS, jogar } from '../historia/indice.js';
import { caixa, desenharImagem, elipse, pixel, retangulo, ruido } from '../nucleo/desenho.js';
import { aborta, cenario, jogo } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { conquistar, temPlatina, totalObtidas } from '../sistemas/conquistas.js';
import { LISTA } from '../sistemas/lista-conquistas.js';
import { gemeosRevelados, novoSave, salvar, save, substituirSave } from '../sistemas/save.js';
import { botao } from '../ui/botoes.js';
import { cartao } from '../ui/cartoes.js';
import { confete } from '../ui/efeitos.js';
import { conquistasAbertas, diario } from './diario.js';
import { ajustes } from './pausa.js';
import { rever } from './rever.js';

export function telaCheia(desenhar, musica = 'titulo') {
  cenario(desenhar, { hud: false, musica });
  jogo.cena.cheia = true;
}

/** Nome do jogo na tela: some o "em Dobro" até a surpresa acontecer. */
export const nomeDoJogo = () => (gemeosRevelados() ? 'Turno em Dobro' : 'Nosso Turno');

function capa(chao) {
  cenaDoTitulo(chao);
  casalNaCapa(chao + 38);
  const balanco = Math.round(Math.sin(relogio.quadro / 30));
  desenharLogo(14 + balanco, gemeosRevelados());
  if (temPlatina()) seloPlatina(168, 14);
}

export function titulo() {
  aborta();
  jogo.portador = null;
  const ficha = jogo.ficha;
  telaCheia(() => {
    capa(vista.altura - 88);
    const y = vista.altura - 30;
    if (((relogio.quadro / 18) | 0) % 2 === 0) return;
    caixa(35, y - 6, 110, 19, 'rgba(20,10,40,.75)');
    escrever('toque para começar', 90, y, '#ffffff', { al: 'c' });
  });
  jogo.mini = {
    toque() {
      if (ficha !== jogo.ficha) return;
      jogo.mini = null;
      tocarSom('brilho');
      if (save.comecou) inicio();
      else presente();
    },
  };
}

function fundoDeCarta() {
  retangulo(0, 0, LARGURA, vista.altura, '#3a2650');
  for (let i = 0; i < 36; i++) {
    if (((relogio.quadro / 10 + i) | 0) % 6) {
      pixel(ruido(i) * LARGURA, ruido(i + 2) * vista.altura, '#8a7ab0');
    }
  }
}

/** Primeira vez: o jogo se apresenta como um presente. */
export async function presente() {
  aborta();
  definirClimaMusical('titulo');
  const ficha = jogo.ficha;

  await cartao((t) => {
    fundoDeCarta();
    const y = vista.altura / 2 - 40 + Math.round(Math.sin(t / 14) * 3);
    brilho(90, y + 38, 60, '255,200,140', 0.05);
    caixa(40, y, 100, 76, '#1a1028');
    caixa(42, y + 2, 96, 72, '#e2607a');
    retangulo(84, y + 2, 12, 72, '#ffd44a');
    retangulo(42, y + 28, 96, 12, '#ffd44a');
    elipse(78, y - 4, 10, 7, '#ffd44a');
    elipse(102, y - 4, 10, 7, '#ffd44a');
    elipse(90, y, 6, 5, '#e8a830');
    escrever('Um presente para', 90, y - 44, '#f0e0ff', { al: 'c' });
    escrever(PRESENTE.para, 90, y - 30, '#ffffff', { al: 'c', e: 2, sombra: '#8668c0' });
    escrever(PRESENTE.de, 90, y + 88, '#ffd9a0', { al: 'c' });
    if (t > 20 && ((relogio.quadro / 15) | 0) % 2) {
      escrever('toque para abrir', 90, vista.altura - 30, '#c8a8f0', { al: 'c' });
    }
  }, 0.5);

  confete(70);
  tocarSom('certo');
  await cartao((t) => {
    fundoDeCarta();
    caixa(14, 40, 152, vista.altura - 90, '#1a1028');
    caixa(16, 42, 148, vista.altura - 94, '#fbf1e0');
    let y = 56;
    let letras = t * 1.6;
    for (const paragrafo of PRESENTE.abertura) {
      for (const linha of quebrarLinhas(paragrafo, 132)) {
        if (letras > 0) escrever(linha.slice(0, letras), 24, y, '#33203c');
        letras -= linha.length;
        y += 12;
      }
      y += 9;
    }
    desenharImagem(adulto('lucas', { ex: 'sorri' }), 36, vista.altura - 112);
    desenharImagem(adulto('larissa', { ex: 'sorri' }), 108, vista.altura - 112);
    if (letras > 30 && ((relogio.quadro / 15) | 0) % 2) {
      escrever('toque para continuar', 90, vista.altura - 30, '#c8a8f0', { al: 'c' });
    }
  }, 1.5);

  if (ficha !== jogo.ficha) return;
  quemComeca();
}

function quemComeca() {
  telaCheia(() => {
    fundoDeCarta();
    const meio = vista.altura / 2;
    const alterna = ((relogio.quadro / 24) | 0) % 2;
    escrever('Quem está com', 90, meio - 92, '#ffffff', { al: 'c', e: 2 });
    escrever('o celular agora?', 90, meio - 70, '#ffffff', { al: 'c', e: 2 });
    const lucas = adulto('lucas', { ex: 'sorri', pose: alterna ? 'acena' : '' });
    const larissa = adulto('larissa', { ex: 'sorri', pose: alterna ? '' : 'acena' });
    desenharImagem(lucas, 8, meio - 48, 2);
    desenharImagem(larissa, 96, meio - 48, 2);
  });
  const escolhe = (quem) => {
    jogo.portador = quem;
    substituirSave(novoSave());
    save.comecou = true;
    salvar();
    jogar(0, 0);
  };
  const y = vista.altura / 2 + 80;
  botao(10, y, 76, 26, 'Lucas', () => escolhe('lucas'), { estilo: 'lucas' });
  botao(94, y, 76, 26, 'Larissa', () => escolhe('larissa'), { estilo: 'larissa' });
}

/** Ao sair de um capítulo revisto, o progresso volta a ser o de antes. */
export function restaura() {
  if (!jogo.antes) return;
  substituirSave(JSON.parse(jogo.antes));
  jogo.antes = null;
  salvar();
}

/** Quem já jogava antes das conquistas existirem não perde o que fez. */
function reconhecerCapitulos() {
  const feitos = save.zerou ? CAPS.length : save.caps;
  for (let i = 0; i < feitos; i++) conquistar(`cap${i + 1}`);
}

let lembrouOndeParou = false;

/** Na primeira vez que continua, o jogo relembra o ponto da história. */
async function continuar() {
  const { cap, cena } = save;
  if (!lembrouOndeParou && cap > 0) {
    aborta();
    await cartao((t) => {
      fundoDeCarta();
      const meio = vista.altura / 2;
      escrever('Até aqui...', 90, meio - 70, '#ffd9a0', { al: 'c', e: 2 });
      caixa(14, meio - 44, 152, 80, '#1a1028');
      caixa(16, meio - 42, 148, 76, '#fbf1e0');
      quebrarLinhas(CAPS[cap - 1].resumo, 136).forEach((linha, i) =>
        escrever(linha, 90, meio - 32 + i * 12, '#33203c', { al: 'c' }),
      );
      escrever(`Capítulo ${cap + 1}: ${CAPS[cap].titulo}`, 90, meio + 52, '#ffffff', { al: 'c' });
      if (t > 15 && ((relogio.quadro / 15) | 0) % 2) {
        escrever('toque para continuar', 90, vista.altura - 30, '#c8a8f0', { al: 'c' });
      }
    }, 0.5);
  }
  lembrouOndeParou = true;
  jogar(cap, cena);
}

export function inicio() {
  restaura();
  aborta();
  jogo.portador = null;
  reconhecerCapitulos();

  const temCapitulos = save.caps > 0 || save.zerou;
  const alturaPainel = 96;
  telaCheia(() => {
    const topo = vista.altura - alturaPainel - 4;
    capa(topo - 42);
    caixa(5, topo - 1, 170, alturaPainel + 2, '#1a1028');
    caixa(6, topo, 168, alturaPainel, '#fbf1e0');
    retangulo(8, topo + 1, 164, 1, '#ffffff');
    // pesponto na borda
    for (let x = 12; x < 168; x += 6) {
      retangulo(x, topo + 3, 3, 1, '#d8c4a4');
      retangulo(x, topo + alturaPainel - 4, 3, 1, '#d8c4a4');
    }
  });

  const y = vista.altura - alturaPainel + 3;
  const principal = save.zerou
    ? { rot: 'Nossa casa', sub: save.dia ? `dia ${save.dia}` : 'a vida continua', acao: casaHub }
    : { rot: 'Continuar', sub: CAPS[save.cap].titulo, acao: continuar };
  botao(12, y, 156, 30, principal.rot, principal.acao, { estilo: 'ouro', sub: principal.sub });

  const opcao = (coluna, linha, rot, icone, acao, desab = false) =>
    botao(12 + coluna * 80, y + 36 + linha * 26, 76, 23, rot, acao, {
      icone,
      desab,
      estilo: 'creme',
    });
  opcao(0, 0, 'Diário', 'livro', () => diario(0));
  opcao(1, 0, `${totalObtidas()}/${LISTA.length}`, 'trofeu', () => conquistasAbertas(0));
  opcao(0, 1, 'Capítulos', 'voltar', rever, !temCapitulos);
  opcao(1, 1, 'Ajustes', 'engrenagem', () => ajustes(() => (jogo.menu = null)));
}
