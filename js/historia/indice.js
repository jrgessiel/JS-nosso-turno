/** Lista de capítulos e a condução da história, cena a cena. */
import { conquistar } from '../sistemas/conquistas.js';
import { casaHub } from '../depois/casa.js';
import { c1_nomes, c1_teste, c1_ultrassom } from './capitulo1.js';
import { c2_bercos, c2_parede, c2_prateleira, c2_trabalho, c2_vos } from './capitulo2.js';
import { c3_avos, c3_bolsa, c3_carro, c3_colo, c3_mala, c3_parto } from './capitulo3.js';
import { c4_berco, c4_cama, c4_ellie, c4_joel } from './capitulo4.js';
import { c5_bico, c5_contas, c5_folga, c5_mercado, c5_palpites } from './capitulo5.js';
import { c6_amanhece, c6_briga, c6_choro, c6_ninar, c6_paz, c6_segredo } from './capitulo6.js';
import { c7_balcao, c7_cafe, c7_casa, c7_quadro, c7_volta } from './capitulo7.js';
import { c8_album, c8_festa } from './capitulo8.js';
import { inicio, restaura } from '../menus/titulo.js';
import { aborta, cenario, jogo, zeraTela } from '../nucleo/estado.js';
import { salvar, save } from '../sistemas/save.js';
import { cartaoCap } from '../ui/cartoes.js';

export const CAPS = [
  {
    titulo: 'O teste',
    resumo: 'Dois risquinhos, um susto bom e um envelope: vem aí o Joel e a Ellie.',
    curto: 'Semana 4',
    quando: 'Semana 4',
    cenas: [c1_teste, c1_ultrassom, c1_nomes],
  },
  {
    titulo: 'O ninho',
    resumo: 'O quarto ficou pronto: prateleira no nível, parede pintada, estrelas e dois berços.',
    curto: 'Semana 28',
    quando: 'Semana 28',
    cenas: [c2_vos, c2_prateleira, c2_parede, c2_trabalho, c2_bercos],
  },
  {
    titulo: 'O grande dia',
    resumo: 'A bolsa estourou de madrugada. Joel chegou primeiro, a Ellie três minutos depois.',
    curto: 'Semana 36',
    quando: 'Semana 36',
    cenas: [c3_bolsa, c3_mala, c3_carro, c3_parto, c3_colo, c3_avos],
  },
  {
    titulo: 'Três da manhã',
    resumo: 'A primeira semana em casa: mamadas, arrotos, fralda e medo dividido.',
    curto: '1ª semana',
    quando: 'A primeira semana',
    cenas: [c4_joel, c4_berco, c4_ellie, c4_cama],
  },
  {
    titulo: 'Contas e palpites',
    resumo: 'Contas, mercado, palpites de vó e uma hora inteira de folga.',
    curto: '2º mês',
    quando: 'Segundo mês',
    cenas: [c5_bico, c5_contas, c5_mercado, c5_palpites, c5_folga],
  },
  {
    titulo: 'A noite da cólica',
    resumo: 'A cólica apertou, a conversa também. E vocês saíram do mesmo lado.',
    curto: '3º mês',
    quando: 'Terceiro mês',
    cenas: [c6_choro, c6_ninar, c6_briga, c6_segredo, c6_paz, c6_amanhece],
  },
  {
    titulo: 'De volta ao balcão',
    resumo: 'Larissa voltou ao balcão, Lucas segurou a casa, e veio o primeiro sorriso.',
    curto: '4º mês',
    quando: 'Quarto mês',
    cenas: [c7_quadro, c7_cafe, c7_casa, c7_balcao, c7_volta],
  },
  {
    titulo: 'Um ano',
    resumo: 'Um ano de Joel e Ellie.',
    curto: 'Um ano',
    quando: 'Doze meses depois',
    cenas: [c8_festa, c8_album],
  },
];

export async function jogar(cap, cena, rev) {
  const mantem = jogo.portador;
  aborta();
  jogo.portador = mantem;
  const f = jogo.ficha;
  jogo.hud = true;
  const fimCap = rev ? cap + 1 : CAPS.length;
  for (let c = cap; c < fimCap; c++) {
    if (!rev) {
      save.cap = c;
      save.cena = cena;
      save.caps = Math.max(save.caps, c);
      salvar();
    }
    if (!cena) {
      save.quando = null;
      cenario(null);
      await cartaoCap('Capítulo ' + (c + 1), CAPS[c].titulo, CAPS[c].quando);
    }
    for (let s = cena; s < CAPS[c].cenas.length; s++) {
      if (!rev) {
        save.cena = s;
        salvar();
      }
      zeraTela();
      jogo.hud = true;
      await CAPS[c].cenas[s]();
      if (f !== jogo.ficha) return;
    }
    conquistar(`cap${c + 1}`);
    cena = 0;
  }
  if (rev) {
    restaura();
    inicio();
  } else casaHub();
}
