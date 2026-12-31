/**
 * Desenha, no navegador, cada arte do jogo em um canvas próprio.
 * Só é usado por `tools/exportar-artes.mjs`; o jogo não carrega este arquivo.
 * Cada entrada: { pasta, nome, quadros: [canvas], nomes: [string], origem: {x, y} }.
 */
import { ACENTOS, GLIFOS, escrever, larguraChar } from '../../js/arte/fonte.js';
import { ICONES, desenharIcone } from '../../js/arte/icones.js';
import { desenharLogo } from '../../js/arte/logo.js';
import { adulto } from '../../js/arte/personagens/adulto.js';
import { FANTASIAS, PANO, bebe } from '../../js/arte/personagens/bebe.js';
import { CABELO, PELE, ROUPA } from '../../js/arte/personagens/paleta.js';
import * as casa from '../../js/cenarios/casa.js';
import * as comercio from '../../js/cenarios/comercio.js';
import * as exteriores from '../../js/cenarios/exteriores.js';
import { hospital, camaHospital } from '../../js/cenarios/hospital.js';
import * as moveis from '../../js/cenarios/moveis.js';
import * as passeios from '../../js/cenarios/passeios.js';
import { cenaDoTitulo } from '../../js/cenarios/titulo.js';
import { FOTOS, imagemDaFoto } from '../../js/menus/fotos.js';
import { criarCanvas, desenharEm, desenharImagem, retangulo } from '../../js/nucleo/desenho.js';
import { jogo } from '../../js/nucleo/estado.js';
import { vista } from '../../js/nucleo/tela.js';
import { desenharGuia } from '../../js/ui/guia.js';

const LARGURA = 180;
const ALTURA_FUNDO = 240;

vista.altura = 366;
vista.alturaCena = ALTURA_FUNDO;
vista.chao = ALTURA_FUNDO - 46;

const artes = [];
const somar = (pasta, nome, quadros, extra = {}) => artes.push({ pasta, nome, quadros, ...extra });

/* ---------- personagens ---------- */
const PESSOAS = Object.keys(ROUPA);
const MOVIMENTO = {
  parado: { ex: 'sorri' },
  respirando: { ex: 'sorri', resp: 1 },
  passo1: { ex: 'sorri', passo: 1 },
  passo2: { ex: 'sorri', passo: 2 },
};
const EXPRESSOES = [
  'sorri',
  'feliz',
  'riso',
  'triste',
  'bravo',
  'susto',
  'chora',
  'cansado',
  'pisca',
  'fala',
];
const POSES = ['acena', 'acima', 'colo', 'frente'];
const PES = { x: 19, y: 58 };

for (const quem of PESSOAS) {
  for (const roupa of Object.keys(ROUPA[quem])) {
    const pasta = `personagens/${quem}`;
    const strip = (tipo, lista) =>
      somar(
        pasta,
        `spr_${quem}_${roupa}_${tipo}`,
        lista.map(([, o]) => adulto(quem, { roupa, ...o })),
        { nomes: lista.map(([n]) => n), origem: PES },
      );
    strip('movimento', Object.entries(MOVIMENTO));
    strip(
      'expressoes',
      EXPRESSOES.map((ex) => [ex, { ex }]),
    );
    strip(
      'poses',
      POSES.map((pose) => [pose, { pose, ex: 'sorri' }]),
    );
    if (roupa === 'gestante')
      strip(
        'barriga',
        [1, 2].map((b) => [`barriga${b}`, { barriga: b, pose: 'barriga', ex: 'sorri' }]),
      );
  }
}

/* ---------- bebês ---------- */
const HUMORES = ['', 'riso', 'chora', 'dorme', 'o'];
const nomeHumor = (e) => e || 'calmo';
for (const q of Object.keys(PANO)) {
  const pasta = `bebes/${q}`;
  for (const pose of ['manta', 'deitado', 'sentado', 'engatinha'])
    somar(
      pasta,
      `spr_${q}_${pose}`,
      HUMORES.map((ex) => bebe(q, pose, ex)),
      { nomes: HUMORES.map(nomeHumor), origem: { x: 12, y: 29 } },
    );
  somar(
    pasta,
    `spr_${q}_andando`,
    ['pe', 'anda1', 'anda2'].map((p) => bebe(q, p, 'riso')),
    { nomes: ['de_pe', 'passo1', 'passo2'], origem: { x: 12, y: 29 } },
  );
  const fantasias = Object.keys(FANTASIAS);
  somar(
    pasta,
    `spr_${q}_fantasias`,
    fantasias.map((f) => bebe(q, 'sentado', 'riso', f)),
    { nomes: fantasias, origem: { x: 12, y: 29 } },
  );
}

/* ---------- desenhos soltos: recortados na área usada ---------- */
function recortar(desenho, lado = 420) {
  const tela = desenharEm(criarCanvas(lado, lado), () => {
    vista.ctx.translate(lado / 2, lado / 2);
    desenho();
  });
  const { data } = tela.getContext('2d').getImageData(0, 0, lado, lado);
  let x0 = lado,
    y0 = lado,
    x1 = -1,
    y1 = -1;
  for (let y = 0; y < lado; y++)
    for (let x = 0; x < lado; x++)
      if (data[(y * lado + x) * 4 + 3]) {
        x0 = Math.min(x0, x);
        y0 = Math.min(y0, y);
        x1 = Math.max(x1, x);
        y1 = Math.max(y1, y);
      }
  if (x1 < 0) return null;
  const corte = criarCanvas(x1 - x0 + 1, y1 - y0 + 1);
  corte.getContext('2d').drawImage(tela, -x0, -y0);
  return { corte, origem: { x: lado / 2 - x0, y: lado / 2 - y0 } };
}

function objeto(nome, ...desenhos) {
  const lado = 420;
  const cortes = desenhos.map((d) => recortar(d, lado)).filter(Boolean);
  if (!cortes.length) throw new Error(`arte vazia: ${nome}`);
  // quadros de um mesmo strip precisam do mesmo tamanho
  const w = Math.max(...cortes.map((c) => c.corte.width));
  const h = Math.max(...cortes.map((c) => c.corte.height));
  const quadros = cortes.map(({ corte }) => {
    const tela = criarCanvas(w, h);
    tela.getContext('2d').drawImage(corte, 0, h - corte.height);
    return tela;
  });
  somar('objetos', `spr_${nome}`, quadros, { origem: cortes[0].origem });
}

// funções que recebem só a altura desenham em posições fixas da tela
const centrado = (fn) => () => {
  vista.ctx.translate(-90, 0);
  fn();
};

objeto('movel', () => casa.movel(0, 0));
objeto('aquario', () => casa.aquario(0, 0));
objeto('estante', () => casa.estante(0, 0));
objeto('cachorro', () => casa.cachorro(0, 0));
objeto(
  'luzinhas',
  centrado(() => casa.luzinhas(0)),
);
objeto('fogao', () => casa.fogao(0));
objeto('banheira', () => casa.banheira(0, 0, '#8ed0f0'));
objeto('planta', () => moveis.planta(0, 0));
objeto('quadro_coracao', () => moveis.quadrinho(0, 0, 26, 22, 'coracao'));
objeto('quadro_bebes', () => moveis.quadrinho(0, 0, 22, 18, 'bebes'));
objeto('quadro_familia', () => moveis.quadrinho(0, 0, 32, 28, 'familia'));
objeto('coracao', () => moveis.coracao(0, 0));
objeto('lampada', () => moveis.lampada(0, 0));
objeto('sofa', ...[0, 1, 2].map((cor) => centrado(() => moveis.sofa(0, cor))));
objeto('sofa_frente', ...[0, 1, 2].map((cor) => centrado(() => moveis.sofaFrente(0, cor))));
objeto('cercado', () => moveis.cercado(0, 0));
objeto('estrela', () => moveis.estrela(0, 0));
objeto('berco_fundo', () => moveis.bercoFundo(0, 0));
objeto('berco_frente', () => moveis.bercoFrente(0, 0));
objeto(
  'mesa_bolo',
  () => exteriores.mesaBolo(0, 0, 0),
  () => exteriores.mesaBolo(0, 0, 1),
);
objeto('carro', () => exteriores.carro(0, 0, { vazio: true }));
objeto('carro_com_familia', () => exteriores.carro(0, 0));
objeto(
  'varal',
  centrado(() => exteriores.varal(0)),
);
objeto('roupinhas', ...[0, 1, 2, 3].map((i) => () => exteriores.roupinha(i, 0, 0)));
objeto('cama_hospital', () => camaHospital(0, 0));
objeto(
  'balcao_farmacia',
  centrado(() => comercio.balcao(0)),
);
objeto('banca_feira', () => passeios.banca(0, 0, 0));
objeto(
  'galinha',
  () => passeios.galinha(0, 0, 0),
  () => passeios.galinha(0, 0, 2),
);
objeto('castelo_areia', ...[1, 2, 3].map((n) => () => passeios.castelo(0, 0, n)));
objeto('mesa_jantar', () => passeios.mesaDeJantar(0, 0));
objeto('mao', () => {
  jogo.guia = [0, 0, 'arrasta', 0, 0];
  desenharGuia();
  jogo.guia = null;
});

/* ---------- cenários ---------- */
const fundo = (nome, desenho, altura = ALTURA_FUNDO) =>
  somar('cenarios', `bg_${nome}`, [desenharEm(criarCanvas(LARGURA, altura), desenho)]);

for (const hora of ['manha', 'dia', 'tarde', 'noite']) fundo(`sala_${hora}`, () => casa.sala(hora));
fundo('cozinha_manha', () => casa.cozinha('manha'));
fundo('cozinha_noite', () => casa.cozinha('noite'));
fundo('banheiro', () => casa.banheiro('dia'));
fundo('quarto_bebe_vazio', () => casa.quartoBebe('dia'));
fundo('quarto_casal_noite', () => casa.quarto('madrugada', false));
fundo('hospital', () => hospital());
fundo('hospital_espera', () => hospital('espera'));
fundo('hospital_parto', () => hospital('parto'));
fundo('farmacia', () => comercio.farmacia([], []));
fundo('quintal_dia', () => exteriores.quintal('dia'));
fundo('quintal_tarde', () => exteriores.quintal('tarde'));
fundo('obra', () => exteriores.obra(0));
fundo('rua', () => exteriores.rua(0));
fundo('festa', () => exteriores.festa());
fundo('fachada', () => exteriores.fachada());
fundo('praca', () => passeios.praca(0));
fundo('feira', () => passeios.feira());
fundo('sitio', () => passeios.sitio());
fundo('praia', () => passeios.praia());
fundo('restaurante', () => passeios.restaurante());
fundo('titulo', () => cenaDoTitulo(vista.chao));

/* ---------- interface ---------- */
for (const nome of Object.keys(ICONES)) {
  const tela = desenharEm(criarCanvas(13, ICONES[nome].length), () => desenharIcone(nome, 1, 1));
  somar('interface/icones', `ico_${nome}`, [tela]);
}

for (const [nome, revelado] of [
  ['logo_nosso_turno', false],
  ['logo_turno_em_dobro', true],
]) {
  const { corte, origem } = recortar(centrado(() => desenharLogo(0, revelado)));
  somar('interface', nome, [corte], { origem });
}

const caracteres = [...new Set([...Object.keys(GLIFOS), ...Object.keys(ACENTOS)])].filter(
  (c) => c !== ' ' && c !== 'ı',
);
const larguraCelula = Math.max(...caracteres.map(larguraChar));
somar(
  'interface',
  'spr_fonte',
  caracteres.map((c) =>
    desenharEm(criarCanvas(larguraCelula, 12), () => escrever(c, 0, 3, '#ffffff')),
  ),
  { nomes: caracteres },
);

/* ---------- fotos do diário ---------- */
for (const foto of FOTOS) {
  const tela = criarCanvas(80, 66);
  desenharEm(tela, () => desenharImagem(imagemDaFoto(foto), 0, 0));
  somar('fotos', `foto_${foto.id}`, [tela]);
}

/* ---------- ícones do aplicativo ---------- */
function iconeDoApp(margem) {
  const base = 48 + margem * 2;
  return desenharEm(criarCanvas(base, base), () => {
    retangulo(0, 0, base, base, '#1e1434');
    vista.ctx.translate(margem, margem);
    moveis.coracao(20, 5);
    for (const [quem, x] of [
      ['lucas', 1],
      ['larissa', 24],
    ])
      vista.ctx.drawImage(adulto(quem, { ex: 'feliz' }), 7, 0, 24, 30, x, 15, 23, 29);
  });
}

function ampliar(origem, lado) {
  const tela = criarCanvas(lado, lado);
  const ctx = tela.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(origem, 0, 0, lado, lado);
  return tela;
}

for (const [nome, margem, lado] of [
  ['icone-192', 0, 192],
  ['icone-512', 0, 512],
  ['icone-maskable-512', 14, 512],
  ['apple-touch-icon', 2, 180],
  ['favicon-32', 0, 32],
])
  somar('icons', nome, [ampliar(iconeDoApp(margem), lado)]);

/* ---------- paleta ---------- */
const paleta = { pele: PELE, cabelo: CABELO, roupas: ROUPA, bebes: PANO };

/** Junta os quadros lado a lado, como o GMS2 espera em nomes `_stripN`. */
window.__artes = () => ({
  paleta,
  artes: artes.map(({ pasta, nome, quadros, nomes, origem }) => {
    const { width, height } = quadros[0];
    const folha = criarCanvas(width * quadros.length, height);
    quadros.forEach((q, i) => folha.getContext('2d').drawImage(q, i * width, 0));
    return {
      pasta,
      arquivo: quadros.length > 1 ? `${nome}_strip${quadros.length}.png` : `${nome}.png`,
      quadros: quadros.length,
      largura: width,
      altura: height,
      origem: origem ?? { x: 0, y: 0 },
      nomes,
      png: folha.toDataURL('image/png'),
    };
  }),
});
