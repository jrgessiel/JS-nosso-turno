/** Pausa e ajustes: desenhados por cima, com o jogo parado. */
import { escrever } from '../arte/fonte.js';
import { desenharIcone } from '../arte/icones.js';
import { tocarSom } from '../audio/efeitos.js';
import { volumes } from '../audio/motor.js';
import { caixa, retangulo } from '../nucleo/desenho.js';
import { jogo } from '../nucleo/estado.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { apagarConquistas } from '../sistemas/conquistas.js';
import { config, novoSave, salvar, salvarConfig, save, substituirSave } from '../sistemas/save.js';
import { botao } from '../ui/botoes.js';
import { vibra } from '../ui/efeitos.js';
import { inicio, titulo } from './titulo.js';

/** Cartão central com faixa de título. */
export function quadro(topo, altura, texto) {
  caixa(9, topo - 1, 162, altura + 2, '#1a1028');
  caixa(10, topo, 160, altura, '#fbf1e0');
  caixa(10, topo, 160, 24, '#553c8a');
  retangulo(12, topo + 1, 156, 1, '#8668c0');
  escrever(texto, 90, topo + 6, '#ffffff', { al: 'c', e: 2 });
}

const NIVEIS = ['desligado', 'baixo', 'médio', 'alto'];

/** Três degraus que acendem conforme o volume. */
function degraus(nivel) {
  return (b, p) => {
    const y = b.y + p;
    desenharIcone(b.icone, b.x + 7, y + 5);
    escrever(b.rot, b.x + 25, y + 7, '#33203c');
    for (let i = 0; i < 3; i++) {
      const altura = 5 + i * 3;
      caixa(b.x + 76 + i * 9, y + 17 - altura, 7, altura, i < nivel ? '#4cbc86' : '#d8c8b0');
    }
    escrever(NIVEIS[nivel], b.x + b.w - 5, y + 7, '#8a6a4c', { al: 'd' });
  };
}

function chave(valor) {
  return (b, p, cor) => {
    const y = b.y + p;
    desenharIcone(b.icone, b.x + 7, y + 5);
    escrever(b.rot, b.x + 25, y + 7, cor);
    escrever(valor, b.x + b.w - 7, y + 7, '#553c8a', { al: 'd' });
  };
}

export function ajustes(voltar) {
  const menu = { botoes: [] };
  let confirmar = false;
  const topo = () => Math.max(30, Math.round(vista.altura / 2 - 120));

  const monta = () => {
    menu.botoes = [];
    const linha = (i, rot, acao, extra) =>
      botao(17, topo() + 32 + i * 29, 146, 25, rot, acao, {
        lista: menu.botoes,
        estilo: 'creme',
        ...extra,
      });
    const ciclar = (campo, aoMudar) => () => {
      config[campo] = (config[campo] + 1) % 4;
      volumes();
      salvarConfig();
      aoMudar?.();
      monta();
    };
    const alternar = (campo, aoMudar) => () => {
      config[campo] = !config[campo];
      salvarConfig();
      aoMudar?.();
      monta();
    };
    linha(0, 'Música', ciclar('musica'), { icone: 'musica', desenhaExtra: degraus(config.musica) });
    linha(
      1,
      'Efeitos',
      ciclar('efeitos', () => tocarSom('certo')),
      {
        icone: 'som',
        desenhaExtra: degraus(config.efeitos),
      },
    );
    linha(2, 'Texto', alternar('rapido'), {
      icone: 'texto',
      desenhaExtra: chave(config.rapido ? 'rápido' : 'normal'),
    });
    linha(
      3,
      'Vibração',
      alternar('vibra', () => vibra(40)),
      {
        icone: 'vibra',
        desenhaExtra: chave(config.vibra ? 'sim' : 'não'),
      },
    );
    linha(
      4,
      confirmar ? 'Toque de novo pra apagar' : 'Apagar progresso',
      () => {
        if (!confirmar) {
          confirmar = true;
          monta();
          return;
        }
        substituirSave(novoSave());
        apagarConquistas();
        jogo.antes = null;
        salvar();
        titulo();
      },
      { estilo: confirmar ? 'vinho' : 'escuro' },
    );
    botao(40, topo() + 182, 100, 25, 'Pronto', voltar, { lista: menu.botoes, estilo: 'ouro' });
  };

  menu.desenha = () => {
    retangulo(0, 0, LARGURA, vista.altura, 'rgba(18,10,34,.88)');
    quadro(topo(), 214, 'Ajustes');
  };
  monta();
  jogo.menu = menu;
}

export function pausa() {
  tocarSom('folha');
  jogo.apertado = null;
  const menu = { botoes: [] };
  const monta = () => {
    menu.botoes = [];
    jogo.menu = menu;
    const itens = [['Continuar', 'ouro', 'casa', () => (jogo.menu = null)]];
    if (jogo.mini) {
      itens.push([
        'Pular esta tarefa',
        'creme',
        'estrela',
        () => {
          jogo.menu = null;
          jogo.mini?.pular?.();
        },
      ]);
    }
    itens.push(['Ajustes', 'creme', 'engrenagem', () => ajustes(monta)]);
    itens.push([
      'Voltar ao início',
      'roxo',
      'voltar',
      () => {
        jogo.menu = null;
        salvar();
        inicio();
      },
    ]);
    const altura = 38 + itens.length * 31;
    menu.topo = Math.round((vista.altura - altura) / 2);
    menu.altura = altura;
    itens.forEach(([rot, estilo, icone, acao], i) =>
      botao(22, menu.topo + 32 + i * 31, 136, 26, rot, acao, {
        estilo,
        icone,
        lista: menu.botoes,
      }),
    );
  };
  menu.desenha = () => {
    retangulo(0, 0, LARGURA, vista.altura, 'rgba(18,10,34,.9)');
    quadro(menu.topo, menu.altura, 'Pausa');
    const nota = save.zerou ? 'A casa espera vocês.' : 'O progresso é salvo sozinho.';
    escrever(nota, 90, menu.topo + menu.altura + 8, '#a898c8', { al: 'c' });
  };
  monta();
}
