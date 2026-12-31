/** Porta de acesso para os testes. Só é carregada por eles: o jogo não a inclui. */
import * as audio from '../../js/audio/motor.js';
import { casaHub } from '../../js/depois/casa.js';
import { loja } from '../../js/depois/loja.js';
import { passear } from '../../js/depois/passeios.js';
import { realizarSonho } from '../../js/depois/sonhos.js';
import { cenaDaPlatina } from '../../js/depois/platina.js';
import { viverDia } from '../../js/depois/dia.js';
import { MARCOS } from '../../js/depois/marcos.js';
import { c8_album } from '../../js/historia/capitulo8.js';
import { CAPS, jogar } from '../../js/historia/indice.js';
import { diario } from '../../js/menus/diario.js';
import { conquistasAbertas } from '../../js/menus/diario.js';
import { FOTOS } from '../../js/menus/fotos.js';
import { conquistar, temConquista, totalObtidas } from '../../js/sistemas/conquistas.js';
import { LISTA } from '../../js/sistemas/lista-conquistas.js';
import { ajustes, pausa } from '../../js/menus/pausa.js';
import { rever } from '../../js/menus/rever.js';
import { inicio, titulo } from '../../js/menus/titulo.js';
import { offY } from '../../js/nucleo/entrada.js';
import { jogo } from '../../js/nucleo/estado.js';
import { controle, desenha, passo } from '../../js/nucleo/laco.js';
import { vista } from '../../js/nucleo/tela.js';
import * as salvamento from '../../js/sistemas/save.js';

controle.manual = true;

window.__jogo = {
  get mini() {
    return jogo.mini;
  },
  get S() {
    return salvamento.save;
  },
  get estado() {
    const botoes = jogo.menu ? jogo.menu.botoes : jogo.botoes;
    return {
      fala: !!jogo.fala,
      cartao: !!jogo.cartao,
      menu: !!jogo.menu,
      mini: !!jogo.mini,
      botoes: botoes.map((b) => ({
        x: b.x,
        y: b.y,
        w: b.w,
        h: b.h,
        rot: b.rot ?? b.id,
        desab: !!b.desab,
      })),
      instr: jogo.instrucao?.t,
      H: vista.altura,
      SH: vista.alturaCena,
      FY: vista.chao,
      off: jogo.menu ? 0 : offY(),
      cap: salvamento.save.cap,
      cena: salvamento.save.cena,
      mao: jogo.guia,
    };
  },
  passo,
  desenha,
  jogar,
  casaHub,
  inicio,
  viverDia,
  CAPS,
  MARCOS,
  FOTOS,
  LISTA,
  conquistar,
  temConquista,
  totalObtidas,
  conquistasAbertas,
  passear,
  realizarSonho,
  cenaDaPlatina,
  diario,
  titulo,
  pausa,
  ajustes: () => ajustes(() => (jogo.menu = null)),
  loja,
  rever,
  c8_album,
  audio,
  salvamento,
};
