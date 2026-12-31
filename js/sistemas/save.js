/**
 * Progresso e preferências, guardados no localStorage.
 * Tudo o que vem do disco passa por `normalizar` antes de entrar no jogo.
 */
const CHAVE_SAVE = 'nosso-turno:progresso';
const CHAVE_CONFIG = 'nosso-turno:ajustes';
const CHAVE_ANTIGA = 'turno2';
export const VERSAO_SAVE = 3;

export const novoSave = () => ({
  versao: VERSAO_SAVE,
  cap: 0,
  cena: 0,
  quando: null,
  dinheiro: 600,
  coracoes: 0,
  /** Tarefas feitas: [Lucas, Larissa]. */
  feitos: [0, 0],
  escolhas: {},
  lembrancas: [],
  zerou: false,
  comecou: false,
  dia: 0,
  /** Itens da casa já comprados: id -> true. */
  casa: {},
  sofa: 0,
  /** Roupas compradas e roupa em uso por pessoa. */
  guardaRoupa: [],
  vestindo: {},
  passeios: [],
  fraldas: 6,
  sonhos: {},
  caps: 0,
});

export const save = novoSave();
export const config = { musica: 1, efeitos: 2, rapido: false, vibra: true };

const ehObjeto = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

/** Aceita só os campos conhecidos e com o tipo certo; o resto volta ao padrão. */
function normalizar(dados, padrao) {
  const limpo = { ...padrao };
  if (!ehObjeto(dados)) return limpo;
  for (const [chave, base] of Object.entries(padrao)) {
    const valor = dados[chave];
    if (valor === undefined) continue;
    if (base === null) limpo[chave] = typeof valor === 'string' ? valor : null;
    else if (typeof base === 'number') limpo[chave] = Number.isFinite(valor) ? valor : base;
    else if (Array.isArray(base)) limpo[chave] = Array.isArray(valor) ? valor : base;
    else if (ehObjeto(base)) limpo[chave] = ehObjeto(valor) ? valor : base;
    else if (typeof valor === typeof base) limpo[chave] = valor;
  }
  return limpo;
}

/** Saves do protótipo anterior usavam nomes curtos. */
function migrar(antigo) {
  if (!ehObjeto(antigo) || antigo.v !== 2) return null;
  const { din, cor, mem, esc, casa, ...resto } = antigo;
  return {
    ...resto,
    dinheiro: din,
    coracoes: cor,
    lembrancas: mem,
    escolhas: esc,
    casa,
    sofa: casa?.sofa ?? 0,
  };
}

/** Troca todo o progresso sem trocar o objeto que os módulos importaram. */
export function substituirSave(dados) {
  const limpo = normalizar(dados, novoSave());
  limpo.cap = Math.max(0, Math.min(7, Math.trunc(limpo.cap)));
  limpo.cena = Math.max(0, Math.trunc(limpo.cena));
  limpo.versao = VERSAO_SAVE;
  for (const chave of Object.keys(save)) delete save[chave];
  Object.assign(save, limpo);
}

export function lerArmazenado(chave) {
  try {
    return JSON.parse(localStorage.getItem(chave));
  } catch {
    return null;
  }
}

export function gravar(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch {
    // Sem armazenamento (modo privado, cota cheia): o jogo segue sem salvar.
  }
}

export const salvar = () => gravar(CHAVE_SAVE, save);
export const salvarConfig = () => gravar(CHAVE_CONFIG, config);

export function carregar() {
  const dados = lerArmazenado(CHAVE_SAVE) ?? migrar(lerArmazenado(CHAVE_ANTIGA));
  if (dados) substituirSave(dados);
  Object.assign(config, normalizar(lerArmazenado(CHAVE_CONFIG), config));
}

/** O casal já descobriu que são gêmeos? Antes disso, nada pode entregar a surpresa. */
export const gemeosRevelados = () => save.caps > 0 || save.lembrancas.includes('gemeos');
