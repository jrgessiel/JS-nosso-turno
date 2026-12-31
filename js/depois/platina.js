/** Recompensa de quem conquistou tudo: a foto de família e a carta. */
import { escrever, quebrarLinhas } from '../arte/fonte.js';
import { adulto } from '../arte/personagens/adulto.js';
import { bebe } from '../arte/personagens/bebe.js';
import { tocarSom } from '../audio/efeitos.js';
import { definirClimaMusical } from '../audio/musica.js';
import { CARTA_PLATINA } from '../config/mensagens.js';
import { cachorro } from '../cenarios/casa.js';
import { festa } from '../cenarios/exteriores.js';
import { estrela } from '../cenarios/moveis.js';
import { caixa, desenharImagem, retangulo } from '../nucleo/desenho.js';
import { relogio } from '../nucleo/relogio.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { salvar, save } from '../sistemas/save.js';
import { cartao } from '../ui/cartoes.js';
import { confete } from '../ui/efeitos.js';

function fotoDeFamilia() {
  festa();
  const y = vista.chao - 62;
  const gente = (quem, x, dy, o = {}) =>
    desenharImagem(adulto(quem, { ex: 'riso', chapeu: '', ...o }), x, y + dy);
  gente('neneco', -2, 0, { roupa: 'festa' });
  gente('flavia', 30, 6, { roupa: 'festa' });
  gente('alessandra', 112, 6, { roupa: 'festa' });
  gente('assis', 144, 0, { roupa: 'festa' });
  gente('lucas', 52, 34, { roupa: 'dourado' });
  gente('larissa', 92, 34, { roupa: 'dourado' });
  desenharImagem(bebe('joel', 'sentado', 'riso', 'dourado'), 62, vista.chao + 34, 1);
  desenharImagem(bebe('ellie', 'sentado', 'riso', 'dourado'), 96, vista.chao + 34, 1);
  if (save.casa.cachorro) cachorro(90, vista.chao + 82);
}

export async function cenaDaPlatina() {
  save.escolhas.platinaVista = true;
  salvar();
  definirClimaMusical('titulo');
  tocarSom('certo');
  confete(120);
  await cartao((t) => {
    fotoDeFamilia();
    for (let i = 0; i < 5; i++) {
      if (((relogio.quadro / 10 + i * 3) | 0) % 5) estrela(18 + i * 36, 20 + (i % 2) * 8);
    }
    caixa(19, 27, 142, 55, '#1a1028');
    caixa(20, 28, 140, 53, '#1d3a58');
    escrever('PLATINA', 90, 36, '#ffffff', { al: 'c', e: 3, sombra: '#1d5a78' });
    escrever('A família toda na foto', 90, 66, '#9fe8ff', { al: 'c' });
    if (t > 40 && ((relogio.quadro / 15) | 0) % 2) {
      escrever('toque para continuar', 90, vista.altura - 20, '#ffffff', {
        al: 'c',
        sombra: '#2a1830',
      });
    }
  }, 2.5);
  await cartao((t) => {
    retangulo(0, 0, LARGURA, vista.altura, '#1d3a58');
    caixa(14, 26, 152, vista.altura - 66, '#1a1028');
    caixa(16, 28, 148, vista.altura - 70, '#fbf1e0');
    let y = 44;
    let letras = t * 1.6;
    for (const paragrafo of CARTA_PLATINA) {
      for (const linha of quebrarLinhas(paragrafo, 128)) {
        if (letras > 0) escrever(linha.slice(0, letras), 26, y, '#33203c');
        letras -= linha.length;
        y += 12;
      }
      y += 7;
    }
    escrever('Roupas de ouro liberadas na loja.', 90, vista.altura - 30, '#ffd44a', { al: 'c' });
    if (letras > 20 && ((relogio.quadro / 15) | 0) % 2) {
      escrever('toque para continuar', 90, vista.altura - 16, '#9fd4f0', { al: 'c' });
    }
  }, 3);
}
