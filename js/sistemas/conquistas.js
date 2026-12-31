/**
 * Conquistas e contadores. Ficam numa chave própria do armazenamento para que
 * rever um capítulo (que restaura o progresso) nunca apague o que foi obtido.
 */
import { gravar, lerArmazenado, save } from './save.js';
import { avisarConquista } from '../ui/avisos.js';
import { LISTA } from './lista-conquistas.js';

const CHAVE = 'nosso-turno:conquistas';

const registro = { obtidas: {}, contadores: {} };

export function carregarConquistas() {
  const dados = lerArmazenado(CHAVE);
  if (dados && typeof dados.obtidas === 'object') registro.obtidas = { ...dados.obtidas };
  if (dados && typeof dados.contadores === 'object') registro.contadores = { ...dados.contadores };
}

const persistir = () => gravar(CHAVE, registro);

export function apagarConquistas() {
  registro.obtidas = {};
  registro.contadores = {};
  persistir();
}

export const temConquista = (id) => Boolean(registro.obtidas[id]);
export const contador = (id) => registro.contadores[id] ?? 0;
export const totalObtidas = () => LISTA.filter((c) => temConquista(c.id)).length;
export const temPlatina = () => temConquista('platina');

export function conquistar(id) {
  const conquista = LISTA.find((c) => c.id === id);
  if (!conquista || temConquista(id)) return;
  registro.obtidas[id] = { dia: save.dia };
  persistir();
  avisarConquista(conquista);
  if (id !== 'platina' && totalObtidas() === LISTA.length - 1) conquistar('platina');
}

/** Soma ao contador e concede a conquista quando a meta é alcançada. */
export function contar(id, quanto = 1) {
  const conquista = LISTA.find((c) => c.id === id);
  if (!conquista || temConquista(id)) return;
  registro.contadores[id] = contador(id) + quanto;
  persistir();
  if (registro.contadores[id] >= conquista.meta) conquistar(id);
}

/** Para metas que são um total atual (itens comprados, dias vividos...). */
export function atingir(id, valor) {
  const conquista = LISTA.find((c) => c.id === id);
  if (!conquista || temConquista(id) || valor <= contador(id)) return;
  registro.contadores[id] = valor;
  persistir();
  if (valor >= conquista.meta) conquistar(id);
}

/** Conquista de habilidade: só vale se a tarefa foi feita sem erro e sem pular. */
export function semErros(id, resultado) {
  if (resultado && !resultado.pulou && resultado.erros === 0) conquistar(id);
}
