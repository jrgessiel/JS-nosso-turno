/** Ciclo de vida comum das tarefas jogáveis. */
import { tocarSom } from '../audio/efeitos.js';
import { DEDOS, espera, jogo } from '../nucleo/estado.js';
import { vibra } from '../ui/efeitos.js';

/** Um tropeço do jogador: toca o aviso e conta para as conquistas de habilidade. */
export function errou() {
  jogo.erros++;
  tocarSom('errado');
}

/**
 * Roda uma tarefa até `fim()`. `monta` devolve os ganchos do minijogo.
 * Toda tarefa pode ser pulada pelo menu de pausa: ninguém fica preso.
 * Resolve com `{ erros, pulou }`.
 */
export function tarefa(monta, { festa = true } = {}) {
  const ficha = jogo.ficha;
  jogo.erros = 0;
  return new Promise((ok) => {
    let feito = false;
    const fim = async (pulou = false) => {
      if (feito || ficha !== jogo.ficha) return;
      feito = true;
      const resultado = { erros: jogo.erros, pulou };
      jogo.mini = null;
      jogo.guia = null;
      DEDOS.clear();
      if (festa) {
        tocarSom('certo');
        vibra(30);
      }
      await espera(festa ? 0.7 : 0.1);
      jogo.instrucao = null;
      ok(resultado);
    };
    const mini = monta(() => fim()) || {};
    mini.pular = () => fim(true);
    jogo.mini = mini;
  });
}

export const distancia = (x, y, a, b) => Math.hypot(x - a, y - b);
