/** Ponto de entrada: monta a tela, carrega o progresso e abre o título. */
import { pausarAudio } from './audio/motor.js';
import { titulo } from './menus/titulo.js';
import { pausa } from './menus/pausa.js';
import { iniciarEntrada } from './nucleo/entrada.js';
import { jogo } from './nucleo/estado.js';
import { iniciarLaco } from './nucleo/laco.js';
import { ajustarTela } from './nucleo/tela.js';
import { carregarConquistas } from './sistemas/conquistas.js';
import { manterTelaAcesa, registrarModoOffline } from './sistemas/dispositivo.js';
import { carregar } from './sistemas/save.js';

/** Sair do app pausa o jogo e silencia o som. */
function aoMudarVisibilidade() {
  if (document.hidden && jogo.hud && !jogo.menu) pausa();
  pausarAudio(document.hidden);
}

function iniciar() {
  carregar();
  carregarConquistas();
  ajustarTela();
  addEventListener('resize', ajustarTela);
  document.addEventListener('visibilitychange', aoMudarVisibilidade);
  iniciarEntrada();
  manterTelaAcesa();
  registrarModoOffline();
  titulo();
  iniciarLaco();
}

iniciar();
