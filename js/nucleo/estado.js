/** Estado em memória da sessão (o que é salvo em disco fica em sistemas/save.js). */
import { QUADROS_POR_SEGUNDO } from './relogio.js';
import { definirClimaMusical } from '../audio/musica.js';

export const jogo = {
  /** Muda a cada troca de tela: fluxos assíncronos antigos percebem e param. */
  ficha: 0,
  /** Função que desenha o cenário atual. */
  cena: null,
  /** Minijogo ativo (ganchos: toque, move, solta, passo, desenha, painel, pular). */
  mini: null,
  fala: null,
  instrucao: null,
  cartao: null,
  /** Sobreposição (pausa, ajustes) que congela o jogo. */
  menu: null,
  botoes: [],
  esperas: [],
  efeitos: [],
  /** Quem está com o balão de fala. */
  falando: null,
  /** Mãozinha que ensina o gesto. */
  guia: null,
  apertado: null,
  /** Quem está segurando o celular. */
  portador: null,
  hud: false,
  luz: null,
  atores: [],
  /** Cópia do progresso enquanto um capítulo é revisto. */
  antes: null,
};

/** Dedos encostados na tela: id -> [x, y, tipo]. */
export const DEDOS = new Map();

export function zeraTela() {
  Object.assign(jogo, {
    botoes: [],
    mini: null,
    fala: null,
    instrucao: null,
    cartao: null,
    guia: null,
    apertado: null,
    falando: null,
  });
}

/** Abandona o que estiver acontecendo e deixa a tela limpa. */
export function aborta() {
  jogo.ficha++;
  zeraTela();
  Object.assign(jogo, {
    esperas: [],
    efeitos: [],
    cena: null,
    luz: null,
    hud: false,
    menu: null,
    portador: null,
  });
}

/** Promessa que se resolve depois de `segundos` de jogo (parada na pausa). */
export const espera = (segundos) =>
  new Promise((ok) => jogo.esperas.push({ n: Math.round(segundos * QUADROS_POR_SEGUNDO), ok }));

export function cenario(desenhar, { luz = null, hud = true, musica } = {}) {
  jogo.cena = desenhar;
  jogo.luz = luz;
  jogo.hud = hud;
  if (musica !== undefined) definirClimaMusical(musica);
}
