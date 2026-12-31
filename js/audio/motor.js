/**
 * Base do áudio: tudo é sintetizado com a Web Audio API, sem arquivos.
 * A música tem o próprio barramento, baixo, para ficar atrás da conversa.
 */
import { config } from '../sistemas/save.js';

export const audio = {
  ctx: null,
  ganhoMusica: null,
  ganhoEfeitos: null,
  ruido: null,
  clima: 'casa',
  proximaNota: 0,
  passo: 0,
};

/** Volumes por nível: desligado, baixo, médio, alto. */
const VOLUME_MUSICA = [0, 0.035, 0.07, 0.12];
const VOLUME_EFEITOS = [0, 0.22, 0.45, 0.75];

/** Navegadores só liberam som depois de um toque: chamado em todo toque. */
export function ligarSom() {
  if (audio.ctx) {
    if (audio.ctx.state === 'suspended') audio.ctx.resume();
    return;
  }
  const Contexto = window.AudioContext || window.webkitAudioContext;
  if (!Contexto) return;
  try {
    const ctx = new Contexto();
    const filtro = ctx.createBiquadFilter();
    filtro.type = 'lowpass';
    filtro.frequency.value = 2200;
    audio.ctx = ctx;
    audio.ganhoMusica = ctx.createGain();
    audio.ganhoEfeitos = ctx.createGain();
    audio.ganhoMusica.connect(filtro);
    filtro.connect(ctx.destination);
    audio.ganhoEfeitos.connect(ctx.destination);
    volumes();
    audio.ruido = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const amostras = audio.ruido.getChannelData(0);
    for (let i = 0; i < amostras.length; i++) amostras[i] = Math.random() * 2 - 1;
    audio.proximaNota = ctx.currentTime + 0.2;
  } catch {
    audio.ctx = null;
  }
}

export function volumes() {
  if (!audio.ctx) return;
  audio.ganhoMusica.gain.value = VOLUME_MUSICA[config.musica] ?? 0;
  audio.ganhoEfeitos.gain.value = VOLUME_EFEITOS[config.efeitos] ?? 0;
}

export function pausarAudio(pausado) {
  if (!audio.ctx) return;
  if (pausado) audio.ctx.suspend();
  else audio.ctx.resume();
}

export function nota(
  freq,
  duracao,
  { tipo = 'sine', vol = 0.2, em = 0, ate = 0, bus, ataque = 0.008 } = {},
) {
  const { ctx } = audio;
  if (ctx?.state !== 'running') return;
  const t = ctx.currentTime + em;
  const osc = ctx.createOscillator();
  const ganho = ctx.createGain();
  osc.type = tipo;
  osc.frequency.setValueAtTime(freq, t);
  if (ate) osc.frequency.exponentialRampToValueAtTime(ate, t + duracao);
  ganho.gain.setValueAtTime(0, t);
  ganho.gain.linearRampToValueAtTime(vol, t + ataque);
  ganho.gain.exponentialRampToValueAtTime(0.001, t + duracao);
  osc.connect(ganho);
  ganho.connect(bus || audio.ganhoEfeitos);
  osc.start(t);
  osc.stop(t + duracao + 0.02);
}

/** Ruído filtrado: passos, água, páginas, vento. */
export function chiado(duracao, freq, { vol = 0.2, em = 0, tipo = 'bandpass', ate = 0 } = {}) {
  const { ctx } = audio;
  if (ctx?.state !== 'running') return;
  const t = ctx.currentTime + em;
  const fonte = ctx.createBufferSource();
  const filtro = ctx.createBiquadFilter();
  const ganho = ctx.createGain();
  fonte.buffer = audio.ruido;
  filtro.type = tipo;
  filtro.frequency.setValueAtTime(freq, t);
  if (ate) filtro.frequency.linearRampToValueAtTime(ate, t + duracao);
  ganho.gain.setValueAtTime(0, t);
  ganho.gain.linearRampToValueAtTime(vol, t + Math.min(0.03, duracao / 3));
  ganho.gain.exponentialRampToValueAtTime(0.001, t + duracao);
  fonte.connect(filtro);
  filtro.connect(ganho);
  ganho.connect(audio.ganhoEfeitos);
  fonte.start(t, Math.random() * 0.4);
  fonte.stop(t + duracao + 0.02);
}

export const sequencia = (frequencias, intervalo, opcoes = {}) =>
  frequencias.forEach((f, i) => nota(f, opcoes.dur || 0.25, { ...opcoes, em: i * intervalo }));
