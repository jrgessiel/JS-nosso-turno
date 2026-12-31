/**
 * Trilha original gerada em tempo real: violão dedilhado (síntese Karplus-Strong)
 * de dia e caixinha de música à noite. Cada clima tem sua harmonia e melodia.
 */
import { audio, nota } from './motor.js';
import { config } from '../sistemas/save.js';

/** Nota MIDI para hertz. */
export const frequencia = (midi) => 440 * 2 ** ((midi - 69) / 12);

const HARMONIA = {
  casa: [
    [45, 52, 57, 60],
    [41, 48, 53, 57],
    [48, 52, 55, 60],
    [43, 50, 55, 59],
  ],
  titulo: [
    [48, 55, 60, 64],
    [45, 52, 57, 60],
    [41, 48, 57, 60],
    [43, 50, 55, 59],
  ],
  festa: [
    [48, 55, 60, 64],
    [43, 50, 59, 62],
    [45, 52, 60, 64],
    [41, 48, 57, 60],
  ],
  hospital: [
    [41, 48, 57, 60],
    [43, 50, 59, 62],
    [40, 47, 55, 59],
    [45, 52, 57, 60],
  ],
};

/** 0 é pausa. */
const MELODIA = {
  casa: [76, 0, 72, 69, 0, 72, 79, 76, 0, 74, 0, 71],
  titulo: [72, 76, 79, 76, 0, 72, 77, 0, 76, 74, 0, 0],
  festa: [79, 76, 72, 74, 79, 83, 81, 0, 76, 77, 0, 72],
  hospital: [69, 0, 72, 71, 0, 74, 71, 0, 67, 69, 0, 0],
  noite: [84, 0, 0, 0, 88, 0, 83, 0, 0, 0, 86, 0],
};

const DEDILHADO = [0, 1, 2, 3, 2, 1];
const cordas = new Map();

/** Som de corda pinçada, calculado uma vez por nota e reaproveitado. */
function amostraDeCorda(midi) {
  let buffer = cordas.get(midi);
  if (buffer) return buffer;
  const { ctx } = audio;
  const periodo = Math.round(ctx.sampleRate / frequencia(midi));
  buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const dados = buffer.getChannelData(0);
  let anterior = 0;
  for (let i = 0; i < periodo; i++) {
    anterior = (anterior + Math.random() * 2 - 1) / 2;
    dados[i] = anterior * 1.8;
  }
  for (let i = periodo; i < dados.length; i++) {
    dados[i] = (dados[i - periodo] + dados[i - periodo + 1]) * 0.498;
  }
  cordas.set(midi, buffer);
  return buffer;
}

function corda(midi, em, volume) {
  const { ctx } = audio;
  const fonte = ctx.createBufferSource();
  const ganho = ctx.createGain();
  fonte.buffer = amostraDeCorda(midi);
  ganho.gain.value = volume;
  fonte.connect(ganho);
  ganho.connect(audio.ganhoMusica);
  fonte.start(ctx.currentTime + em);
}

function caixinhaDeMusica(passo, em) {
  const acorde = HARMONIA.casa[Math.floor(passo / 6) % 4];
  const melodia = MELODIA.noite[passo % 12];
  const bus = audio.ganhoMusica;
  if (melodia) nota(frequencia(melodia), 1.8, { vol: 0.16, em, bus });
  nota(frequencia(acorde[DEDILHADO[passo % 6]] + 12), 1.2, {
    tipo: 'triangle',
    vol: 0.11,
    em,
    bus,
    ataque: 0.03,
  });
}

function violao(clima, passo, em) {
  const acorde = HARMONIA[clima][Math.floor(passo / 6) % 4];
  const tempo = passo % 6;
  corda(acorde[DEDILHADO[tempo]], em, tempo ? 0.2 : 0.3);
  const melodia = MELODIA[clima][passo % 12];
  if (melodia) corda(melodia, em, 0.2);
}

export function definirClimaMusical(clima) {
  audio.clima = clima;
}

/** Chamada a cada quadro: agenda as próximas notas com um pouco de folga. */
export function agendarMusica() {
  const { ctx } = audio;
  if (ctx?.state !== 'running' || !config.musica || !audio.clima) return;
  if (audio.proximaNota < ctx.currentTime) audio.proximaNota = ctx.currentTime + 0.05;
  while (audio.proximaNota < ctx.currentTime + 0.3) {
    const em = audio.proximaNota - ctx.currentTime;
    if (audio.clima === 'noite') {
      caixinhaDeMusica(audio.passo, em);
      audio.proximaNota += 0.62;
    } else {
      violao(audio.clima, audio.passo, em);
      audio.proximaNota += audio.clima === 'festa' ? 0.25 : 0.34;
    }
    audio.passo++;
  }
}
