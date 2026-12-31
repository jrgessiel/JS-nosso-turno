/** Laço principal: simulação em passos fixos e desenho a cada quadro da tela. */
import { caixa, retangulo } from './desenho.js';
import { botaoPausa, offY } from './entrada.js';
import { jogo } from './estado.js';
import { QUADROS_POR_SEGUNDO, relogio } from './relogio.js';
import { LARGURA, contextoBase, vista } from './tela.js';
import { tocarVoz } from '../audio/efeitos.js';
import { agendarMusica } from '../audio/musica.js';
import { movimenta } from '../cena/atores.js';
import { config } from '../sistemas/save.js';
import { desenharAvisos, passoAvisos } from '../ui/avisos.js';
import { desenhaBotao } from '../ui/botoes.js';
import { desenhaPainel } from '../ui/dialogo.js';
import { desenharGuia } from '../ui/guia.js';
import { hud } from '../ui/hud.js';

const DURACAO_PASSO = 1000 / QUADROS_POR_SEGUNDO;

/** Usado pelos testes automáticos para avançar o jogo quadro a quadro. */
export const controle = { manual: false };

export function passo() {
  relogio.quadro++;
  if (jogo.menu) {
    passoAvisos();
    return;
  }
  if (jogo.cartao) jogo.cartao.t++;

  const fala = jogo.fala;
  if (fala) {
    const total = fala.linhas.slice(fala.pag, fala.pag + 5).join('').length;
    if (fala.k < total) {
      fala.k += config.rapido ? 3 : 1.2;
      if (relogio.quadro % 3 === 0) tocarVoz(fala.quem);
    }
  } else jogo.falando = null;

  jogo.mini?.passo?.();

  for (const e of jogo.esperas) e.n--;
  const prontas = jogo.esperas.filter((e) => e.n <= 0);
  jogo.esperas = jogo.esperas.filter((e) => e.n > 0);
  prontas.forEach((e) => e.ok());

  for (const f of jogo.efeitos) f.t++;
  jogo.efeitos = jogo.efeitos.filter((f) => f.t < f.v);
  movimenta();
  passoAvisos();
}

function desenhaJogo() {
  const { ctx } = vista;
  const desloc = offY();
  ctx.save();
  ctx.translate(0, desloc);
  if (jogo.cena) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, LARGURA, jogo.cena.cheia ? vista.altura : vista.alturaCena);
    ctx.clip();
    jogo.cena();
    jogo.mini?.desenha?.();
    jogo.luz?.();
    ctx.restore();
  }
  if (jogo.cena && !jogo.cena.cheia) {
    desenhaPainel();
    jogo.mini?.painel?.();
  }
  for (const b of jogo.botoes) desenhaBotao(b);
  desenharGuia();
  ctx.restore();
  if (jogo.hud) hud();

  // Efeitos "fixos" (avisos) ignoram o deslocamento da cena.
  ctx.save();
  ctx.translate(0, desloc);
  for (const f of jogo.efeitos) if (!f.fixo) f.d(f.t);
  ctx.restore();
  for (const f of jogo.efeitos) if (f.fixo) f.d(f.t);
}

export function desenha() {
  vista.ctx = contextoBase;
  retangulo(0, 0, LARGURA, vista.altura, '#1e1434');
  if (!jogo.cartao) desenhaJogo();
  else {
    jogo.cartao.desenha(jogo.cartao.t);
    if (jogo.hud) desenhaIconePausa();
    for (const f of jogo.efeitos) f.d(f.t);
  }
  if (jogo.menu) {
    jogo.menu.desenha();
    for (const b of jogo.menu.botoes) desenhaBotao(b);
  }
  desenharAvisos();
}

export function desenhaIconePausa() {
  const { x, y, w, h } = botaoPausa;
  caixa(x, y, w, h, '#1a1028');
  caixa(x + 1, y + 1, w - 2, h - 2, '#fbf1e0');
  retangulo(x + 6, y + 5, 3, 8, '#553c8a');
  retangulo(x + 11, y + 5, 3, 8, '#553c8a');
}

export function iniciarLaco() {
  let anterior = 0;
  let acumulado = 0;
  const quadro = (agora) => {
    requestAnimationFrame(quadro);
    acumulado += Math.min(200, agora - anterior);
    anterior = agora;
    if (controle.manual) acumulado = 0;
    while (acumulado >= DURACAO_PASSO) {
      passo();
      acumulado -= DURACAO_PASSO;
    }
    desenha();
    agendarMusica();
  };
  requestAnimationFrame((agora) => {
    anterior = agora;
    requestAnimationFrame(quadro);
  });
}
