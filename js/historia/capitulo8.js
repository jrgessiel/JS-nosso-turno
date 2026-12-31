/** Capítulo 8, "Um ano": festa, álbum e carta. */
import { escrever, quebrarLinhas } from '../arte/fonte.js';
import { bebe } from '../arte/personagens/bebe.js';
import { tocarSom } from '../audio/efeitos.js';
import { P0, ator, lugar } from '../cena/atores.js';
import { fachada, festa, mesaBolo } from '../cenarios/exteriores.js';
import { coracao } from '../cenarios/moveis.js';
import { FOTOS, polaroid } from '../menus/fotos.js';
import { desenharLogo } from '../arte/logo.js';
import { CARTA_FINAL } from '../config/mensagens.js';
import { tarefa } from '../minijogos/base.js';
import { passinhos } from '../minijogos/brincadeiras.js';
import { juntos } from '../minijogos/saude.js';
import { caixa, desenharImagem, retangulo } from '../nucleo/desenho.js';
import { cenario, espera, jogo } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { salvar, save } from '../sistemas/save.js';
import { cartao } from '../ui/cartoes.js';
import { falar, instruir } from '../ui/dialogo.js';
import { confete, coracoes, lembrar } from '../ui/efeitos.js';

export async function c8_festa() {
  const ne = ator('neneco', 18, P0() - 22, { roupa: 'festa' }),
    al = ator('alessandra', 52, P0() - 22, { roupa: 'festa' }),
    fl = ator('flavia', 128, P0() - 22, { roupa: 'festa' }),
    as = ator('assis', 162, P0() - 22, { roupa: 'festa' }),
    lu = ator('lucas', 24, P0() + 13, { roupa: 'festa', chapeu: '', ex: 'sorri' }),
    la = ator('larissa', 156, P0() + 13, { roupa: 'festa', ex: 'sorri' });
  let vela = 0,
    andando = false;
  lugar(festa, [ne, al, fl, as, lu, la], {
    musica: 'festa',
    frente: () => {
      mesaBolo(90, vista.chao + 4, vela);
      if (!andando) {
        desenharImagem(bebe('joel', 'sentado', 'riso'), 56, vista.chao + 17);
        desenharImagem(bebe('ellie', 'sentado', ''), 100, vista.chao + 17);
      }
    },
  });
  await falar('neneco', 'Um ano! Até ontem eu ensinava esse aí a segurar um prumo.', 'feliz');
  await falar('flavia', 'Meu filho é pai de dois. Deixa eu olhar mais um pouco.', 'chora');
  await falar('alessandra', 'Essa menina é a cara da mãe.', 'riso');
  await falar('assis', 'E o rapaz já segura a colher como quem vai rebocar parede.', 'riso');
  instruir('juntos', 'Toquem no bolo pra acender a vela.');
  jogo.guia = [90, vista.chao - 12, 'toca'];
  await tarefa((fim) => ({
    toque(x, y) {
      if (Math.abs(x - 90) < 34 && y > vista.chao - 40 && y < vista.chao + 34) {
        vela = 1;
        fim();
      }
    },
  }));
  await falar('juntos', 'Agora soprem, juntos!');
  await juntos('Um dedo de cada um no seu círculo.');
  vela = 0;
  tocarSom('sopro');
  confete(110);
  ne.ex = al.ex = fl.ex = as.ex = lu.ex = la.ex = 'riso';
  await espera(1.5);
  andando = true;
  ne.ex = al.ex = fl.ex = as.ex = 'sorri';
  await passinhos();
  coracoes(90, vista.chao, 24);
  // o aviso de foto nova passa durante a fala, sem cobrir o álbum que vem depois
  lembrar('ano');
  await falar('larissa', 'Eles andaram! Um pra cada lado... não. Um pra cada colo.', 'chora');
}

export async function c8_album() {
  if (!save.lembrancas.length) save.lembrancas.push('teste');
  const lista = FOTOS.filter((f) => f.grupo === 'historia' && save.lembrancas.includes(f.id));
  cenario(() => retangulo(0, 0, LARGURA, vista.altura, '#5a3c38'), { musica: 'casa', hud: false });
  jogo.cena.cheia = true;
  jogo.efeitos = [];
  const paginas = Math.ceil(lista.length / 6);
  for (let p = 0; p < paginas; p++) {
    const fotos = lista.slice(p * 6, p * 6 + 6);
    await cartao(
      (t) => {
        retangulo(0, 0, LARGURA, vista.altura, '#5a3c38');
        escrever('O primeiro ano', 90, 8, '#ffe8c8', { al: 'c', e: 2 });
        const n = Math.min(fotos.length, Math.floor(t / 8) + 1);
        for (let i = 0; i < n; i++) {
          polaroid(fotos[i], 5 + (i % 2) * 86, 30 + Math.floor(i / 2) * 84);
        }
        if (t > fotos.length * 8 + 10 && ((relogio.quadro / 15) | 0) % 2) {
          const texto = p < paginas - 1 ? 'toque para virar a página' : 'toque para continuar';
          escrever(texto, 90, vista.altura - 12, '#ffe8c8', { al: 'c' });
        }
      },
      (fotos.length * 8) / 30 + 0.4,
    );
  }
  tocarSom('pagina');
  await cartao((t) => {
    retangulo(0, 0, LARGURA, vista.altura, '#3a2650');
    caixa(14, 30, 152, vista.altura - 70, '#1a1028');
    caixa(16, 32, 148, vista.altura - 74, '#fbf1e0');
    let y = 50,
      k = t * 1.6;
    for (const par of CARTA_FINAL) {
      for (const l of quebrarLinhas(par, 128)) {
        if (k > 0) escrever(l.slice(0, k), 26, y, '#33203c');
        k -= l.length;
        y += 13;
      }
      y += 8;
    }
    desenharImagem(bebe('joel', 'sentado', 'riso'), 62, vista.altura - 94);
    desenharImagem(bebe('ellie', 'sentado', 'riso'), 94, vista.altura - 94);
    coracao(90, vista.altura - 84, '#e8466a');
    if (k > 20 && ((relogio.quadro / 15) | 0) % 2)
      escrever('toque para continuar', 90, vista.altura - 24, '#c8a8f0', { al: 'c' });
  }, 3);
  save.zerou = true;
  salvar();
  await cartao((t) => {
    fachada();
    desenharLogo(14, true);
    escrever('Obrigado por jogarem juntos.', 90, 84, '#ffd9a0', { al: 'c' });
    if (t > 40) {
      caixa(12, vista.altura - 74, 156, 44, '#1a1028');
      caixa(13, vista.altura - 73, 154, 42, '#fbf1e0');
      escrever('E a vida continua.', 90, vista.altura - 64, '#33203c', { al: 'c' });
      escrever('Nossa casa foi liberada.', 90, vista.altura - 50, '#553c8a', { al: 'c' });
    }
  }, 1.6);
}
