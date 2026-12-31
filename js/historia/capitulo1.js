/** Capítulo 1, "O teste": o resultado, o primeiro ultrassom e o envelope. */
import { bebe } from '../arte/personagens/bebe.js';
import { tocarSom } from '../audio/efeitos.js';
import { P0, anda, ator, lugar, tempo } from '../cena/atores.js';
import { sala } from '../cenarios/casa.js';
import { camaHospital, hospital } from '../cenarios/hospital.js';
import { coracao } from '../cenarios/moveis.js';
import { juntos, respirar, testeGravidez, ultrassom } from '../minijogos/saude.js';
import { caixa, desenharImagem, pixel } from '../nucleo/desenho.js';
import { espera } from '../nucleo/estado.js';
import { relogio } from '../nucleo/relogio.js';
import { vista } from '../nucleo/tela.js';
import { save } from '../sistemas/save.js';
import { passar } from '../ui/cartoes.js';
import { falar } from '../ui/dialogo.js';
import { confete, coracoes, ganhaCoracao, lembrar } from '../ui/efeitos.js';

export async function c1_teste() {
  const la = ator('larissa', 120, P0(), { ex: 'triste' }),
    lu = ator('lucas', -24, P0(), { chapeu: '' });
  lugar(() => sala('manha', save.casa), [la, lu], { musica: 'casa' });
  await falar('larissa', 'Meu nego... vem cá um minutinho?');
  await anda(lu, 62);
  await falar('lucas', 'Fala, minha nega. Que cara é essa?');
  await falar(
    'larissa',
    'Atrasou. Passei na farmácia e peguei um teste. Fica aqui comigo enquanto sai o resultado?',
  );
  await passar('larissa');
  await testeGravidez();
  la.ex = 'riso';
  lu.ex = 'susto';
  tocarSom('brilho');
  await falar('larissa', 'Dois risquinhos, Lucas. Dois.');
  await falar('lucas', 'Eu... vou sentar. Não, vou levantar. Cadê o chão?', 'susto');
  await falar('larissa', 'Ei. Respira comigo.');
  await respirar(3);
  la.ex = 'sorri';
  lu.ex = 'sorri';
  la.x = 106;
  lu.x = 74;
  coracoes(90, vista.chao - 20, 14);
  await falar('larissa', 'Ninguém precisa saber tudo hoje.');
  await falar('lucas', 'Então a gente aprende junto, minha nega.', 'feliz');
  lembrar('teste');
  ganhaCoracao(1);
  await espera(1.6);
}

export async function c1_ultrassom() {
  await tempo('Semana 12', 'O primeiro ultrassom');
  const la = ator('larissa', 62, vista.chao + 4, {
      roupa: 'hospital',
      ex: 'triste',
      semSombra: true,
    }),
    lu = ator('lucas', 28, P0() + 8, { roupa: 'passeio', chapeu: '' }),
    dr = ator('marina', 152, P0(), {});
  lugar(
    () => {
      hospital();
      camaHospital(32, vista.chao + 4);
    },
    [dr, la, lu],
    { musica: 'hospital' },
  );
  await falar('marina', 'Bom dia! Deitadinha, Larissa. Papai, hoje quem segura o aparelho é você.');
  await falar('lucas', 'Eu? Tá. Devagar, né?', 'susto');
  await passar('lucas');
  await ultrassom();
  await falar('marina', 'Achamos um... e olha aqui: mais um. Parabéns, são gêmeos!');
  la.ex = 'riso';
  lu.ex = 'susto';
  coracoes(90, vista.chao - 30, 18);
  await falar('larissa', 'DOIS?', 'susto');
  await falar('lucas', 'Dois risquinhos. Eu devia ter desconfiado.', 'riso');
  lembrar('gemeos');
  await espera(1.4);
}

export async function c1_nomes() {
  await tempo('Semana 20', 'O envelope');
  const la = ator('larissa', 110, P0(), {
      roupa: 'gestante',
      barriga: 1,
      ex: 'sorri',
      pose: 'barriga',
    }),
    lu = ator('lucas', 70, P0(), { ex: 'sorri' });
  let aberto = false;
  lugar(() => sala('tarde', save.casa), [la, lu], {
    musica: 'casa',
    frente: () => {
      if (!aberto) {
        const y = vista.chao - 46 + Math.round(Math.sin(relogio.quadro / 14) * 2);
        caixa(68, y, 44, 28, '#1a1028');
        caixa(69, y + 1, 42, 26, '#fbf1e0');
        for (let i = 0; i < 21; i++) {
          pixel(69 + i, y + 1 + i * 0.62, '#c2a98a');
          pixel(110 - i, y + 1 + i * 0.62, '#c2a98a');
        }
        coracao(90, y + 10);
      } else {
        desenharImagem(bebe('joel', 'manta', 'dorme'), 38, vista.chao - 60, 2);
        desenharImagem(bebe('ellie', 'manta', 'dorme'), 100, vista.chao - 60, 2);
      }
    },
  });
  await falar('larissa', 'Chegou o envelope. Menino, menina, ou um de cada. Abrimos juntos?');
  await juntos('Um dedo de cada um no seu círculo, ao mesmo tempo.');
  aberto = true;
  la.ex = 'riso';
  lu.ex = 'riso';
  la.pose = '';
  confete(90);
  tocarSom('certo');
  await falar('lucas', 'Um menino e uma menina!');
  await falar('larissa', 'Joel... e Ellie.', 'feliz');
  await falar(
    'lucas',
    'Vou ligar pro meu pai. E pra minha mãe. Pra cada um separado, senão dá briga de quem soube primeiro.',
    'riso',
  );
  lembrar('nomes');
  await espera(1);
}
