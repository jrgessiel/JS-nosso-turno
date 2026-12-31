/**
 * Regras do pós-jogo que não dependem de tela: o que é nosso, o que está em uso
 * e quais conquistas o estado atual já garante.
 */
import { FOTOS } from '../menus/fotos.js';
import { atingir, conquistar } from '../sistemas/conquistas.js';
import { salvar, save } from '../sistemas/save.js';
import { CASA, PASSEIOS, ROUPAS, SONHOS } from './catalogo.js';

export const temItem = (id) => Boolean(save.casa[id]);
export const temRoupa = (id) => save.guardaRoupa.includes(id);
export const juntado = (id) => save.sonhos[id] ?? 0;
export const sonhoFeito = (sonho) => juntado(sonho.id) >= sonho.preco;

/** Roupa de ficar em casa: a comprada em uso ou a do dia a dia. */
export const roupaDe = (quem) => save.vestindo[quem] ?? 'casa';
export const fantasiaDasCriancas = () => save.vestindo.criancas ?? '';

export function estaUsando(item) {
  if (item.quem === 'casal') {
    return roupaDe('lucas') === item.peca && roupaDe('larissa') === item.peca;
  }
  return save.vestindo[item.quem] === item.peca;
}

/** Veste a roupa; tocar de novo volta para a do dia a dia. */
export function alternarRoupa(item) {
  const quem = item.quem === 'casal' ? ['lucas', 'larissa'] : [item.quem];
  const tirar = estaUsando(item);
  for (const q of quem) {
    if (tirar) delete save.vestindo[q];
    else save.vestindo[q] = item.peca;
  }
  salvar();
}

/** Saves antigos guardavam só o sofá em uso. */
export function reconhecerCompras() {
  if (save.sofa) save.casa[`sofa${save.sofa}`] = true;
}

/** Conquistas calculadas a partir do que já existe no save (valem retroativas). */
export function conferirConquistas() {
  atingir('semana', save.dia);
  atingir('rotina', save.dia);
  atingir('lar', CASA.filter((i) => temItem(i.id)).length);
  atingir('estilo', ROUPAS.filter((i) => !i.platina && temRoupa(i.id)).length);
  atingir('passeios', PASSEIOS.filter((p) => save.passeios.includes(p.id)).length);
  const sonhos = SONHOS.filter(sonhoFeito).length;
  if (sonhos) conquistar('sonho');
  atingir('sonhos', sonhos);
  if (FOTOS.every((f) => save.lembrancas.includes(f.id))) conquistar('album');
}
