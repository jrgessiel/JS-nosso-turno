/** A casa depois do final: o ponto de partida de tudo no pós-jogo. */
import { tocarSom } from '../audio/efeitos.js';
import { ator, lugar } from '../cena/atores.js';
import { cachorro, sala } from '../cenarios/casa.js';
import { planta, quadrinho, sofa } from '../cenarios/moveis.js';
import { diario } from '../menus/diario.js';
import { inicio, restaura } from '../menus/titulo.js';
import { ruido } from '../nucleo/desenho.js';
import { aborta, jogo } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { vista } from '../nucleo/tela.js';
import { contar, temPlatina } from '../sistemas/conquistas.js';
import { salvar, save } from '../sistemas/save.js';
import { botao } from '../ui/botoes.js';
import { falar } from '../ui/dialogo.js';
import { coracoes, flutua } from '../ui/efeitos.js';
import { viverDia } from './dia.js';
import { loja } from './loja.js';
import { cenaDaPlatina } from './platina.js';
import {
  conferirConquistas,
  fantasiaDasCriancas,
  reconhecerCompras,
  roupaDe,
} from './progresso.js';

export function casaCom(hora) {
  sala(hora, save.casa);
  sofa(vista.chao + 6, save.sofa || 0);
  if (save.casa.planta) planta(14, vista.chao + 16);
  if (save.casa.desenho) quadrinho(116, vista.chao - 70, 18, 16, 'bebes');
}

export const FALAS_CASA = {
  lucas: [
    'Se eu sentar agora, eu não levanto mais.',
    'Minha nega, cadê o outro pé dessa meia?',
    'Olha eles. Ontem cabiam num braço só.',
    'Semana que vem eu conserto aquela torneira. Juro.',
    'Nosso turno não acaba. Ainda bem que é em dupla.',
  ],
  larissa: [
    'Meu nego, para um segundo e olha isso.',
    'Alguém mexeu na minha xícara. Alguém pequeno.',
    'Cansa. E eu não trocava por nada.',
    'Tem uma meia na geladeira. Não pergunte.',
    'Você já comeu hoje? Comer em pé não vale.',
  ],
};

const HORAS = ['manha', 'dia', 'tarde', 'noite'];

/** Quem chega pela primeira vez entende o que dá pra fazer. */
async function apresentarCasa() {
  const ficha = jogo.ficha;
  await falar(
    'larissa',
    'A história fechou, mas a casa continua. Cada dia a gente divide o turno.',
    'feliz',
  );
  await falar(
    'lucas',
    'E o que sobrar vira coisa pra casa, roupa, passeio e um sonho grande.',
    'riso',
  );
  if (ficha !== jogo.ficha) return;
  save.escolhas.conheceuCasa = true;
  salvar();
  casaHub();
}

export function casaHub() {
  restaura();
  aborta();
  jogo.portador = null;
  reconhecerCompras();
  conferirConquistas();
  if (temPlatina() && !save.escolhas.platinaVista) {
    const ficha = jogo.ficha;
    cenaDaPlatina().then(() => {
      if (ficha === jogo.ficha) casaHub();
    });
    return;
  }

  const fantasia = fantasiaDasCriancas();
  const lu = ator('lucas', 46, vista.chao + 44, { ex: 'sorri', roupa: roupaDe('lucas') }),
    la = ator('larissa', 136, vista.chao + 44, { ex: 'sorri', roupa: roupaDe('larissa') }),
    jo = ator('joel', 76, vista.chao + 36, { bebe: 'sentado', ex: 'riso', fantasia }),
    el = ator('ellie', 108, vista.chao + 44, { bebe: 'pe', fantasia });
  const brinca = () => {
    for (const b of [jo, el]) {
      if (b.alvo == null && ruido(relogio.quadro + b.q.length) > 0.96) {
        if (ruido(relogio.quadro * 3) > 0.5) {
          b.alvo = 50 + ruido(relogio.quadro * 7 + b.q.length) * 80;
          b.chegou = () => {
            b.bebe = ruido(relogio.quadro) > 0.5 ? 'sentado' : 'pe';
            b.ex = ruido(relogio.quadro + 1) > 0.5 ? 'riso' : '';
          };
        } else {
          b.bebe = ruido(relogio.quadro) > 0.5 ? 'sentado' : 'engatinha';
        }
      }
    }
  };
  lugar(
    () => {
      casaCom(HORAS[save.dia % 4]);
      brinca();
    },
    [lu, la, jo, el],
    {
      musica: 'casa',
      frente: () => {
        if (save.casa.cachorro) cachorro(16, vista.chao + 45);
      },
    },
  );
  jogo.hud = true;
  if (!save.escolhas.conheceuCasa) {
    apresentarCasa();
    return;
  }
  jogo.instrucao = {
    quem: '',
    t: save.fraldas <= 1 ? 'Fralda no fim: passem na loja.' : 'Toquem em alguém da casa.',
    curto: true,
  };

  const falaCurta = async (a) => {
    const ficha = jogo.ficha;
    const falas = FALAS_CASA[a.q];
    contar('carinho');
    await falar(a.q, falas[Math.floor(Math.random() * falas.length)]);
    if (ficha !== jogo.ficha) return;
    casaHub();
  };
  jogo.mini = {
    toque(x, y) {
      const alguem = [el, jo, lu, la].find(
        (a) => Math.abs(x - a.x) < 14 && y > a.y - (a.bebe ? 30 : 56) && y < a.y + 3,
      );
      if (alguem?.bebe) {
        alguem.ex = 'riso';
        tocarSom('riso');
        coracoes(alguem.x, alguem.y - 24, 6);
        contar('cocegas');
      } else if (alguem) {
        falaCurta(alguem);
      } else if (save.casa.cachorro && x < 34 && y > vista.chao + 22 && y < vista.chao + 50) {
        tocarSom('riso');
        flutua('au au!', 24, vista.chao + 20, '#ffe8a0');
      } else if (x > 152 && y > vista.chao - 30 && y < vista.chao + 14) {
        tocarSom('folha');
        flutua('fsh', 166, vista.chao - 24, '#a8e890');
        contar('samambaia');
      }
    },
  };

  const topo = vista.alturaCena;
  botao(6, topo + 24, 168, 22, 'Viver mais um dia', viverDia, { estilo: 'ouro' });
  botao(6, topo + 51, 82, 21, 'Loja', () => loja('casa'), { icone: 'loja' });
  botao(92, topo + 51, 82, 21, 'Passeios', () => loja('passeios'), { icone: 'mapa' });
  botao(6, topo + 77, 54, 20, 'Diário', () => diario(0), { icone: 'livro' });
  botao(63, topo + 77, 54, 20, 'Sonhos', () => loja('sonhos'), { icone: 'estrela' });
  botao(120, topo + 77, 54, 20, 'Início', inicio, { estilo: 'escuro' });
}
