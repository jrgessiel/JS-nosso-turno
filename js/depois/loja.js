/** Loja do pós-jogo: casa, roupas, ajudas, passeios e sonhos. */
import { escrever, quebrarLinhas } from '../arte/fonte.js';
import { desenharIcone } from '../arte/icones.js';
import { tocarSom } from '../audio/efeitos.js';
import { imagemDaFoto, fotoPorId } from '../menus/fotos.js';
import { telaCheia } from '../menus/titulo.js';
import { caixa, retangulo } from '../nucleo/desenho.js';
import { aborta, jogo } from '../nucleo/estado.js';
import { LARGURA, vista } from '../nucleo/tela.js';
import { temPlatina } from '../sistemas/conquistas.js';
import { salvar, save } from '../sistemas/save.js';
import { botao } from '../ui/botoes.js';
import { confete } from '../ui/efeitos.js';
import { casaHub } from './casa.js';
import { AJUDAS, CASA, PASSEIOS, ROUPAS, SONHOS } from './catalogo.js';
import { passear } from './passeios.js';
import {
  alternarRoupa,
  conferirConquistas,
  estaUsando,
  juntado,
  sonhoFeito,
  temItem,
  temRoupa,
} from './progresso.js';
import { realizarSonho } from './sonhos.js';

const ABAS = [
  ['casa', 'casa', 'Pra casa'],
  ['roupas', 'roupa', 'Guarda-roupa'],
  ['ajudas', 'engrenagem', 'Ajudinhas'],
  ['passeios', 'mapa', 'Passeios'],
  ['sonhos', 'estrela', 'Sonhos'],
];

const reais = (v) => `R$ ${v}`;

function fundo(titulo) {
  retangulo(0, 0, LARGURA, vista.altura, '#2a1e44');
  retangulo(0, 0, LARGURA, 17, '#1a1028');
  escrever(titulo, 6, 5, '#ffffff');
  escrever(reais(save.dinheiro), 174, 5, '#8ce8b0', { al: 'd' });
}

/** Aviso curto por cima da loja. */
function recado(texto) {
  const menu = {
    botoes: [],
    toque: () => (jogo.menu = null),
    desenha() {
      const y = Math.round(vista.altura / 2 - 30);
      retangulo(0, 0, LARGURA, vista.altura, 'rgba(18,10,34,.7)');
      caixa(19, y - 1, 142, 62, '#1a1028');
      caixa(20, y, 140, 60, '#fbf1e0');
      quebrarLinhas(texto, 128).forEach((linha, i) =>
        escrever(linha, 90, y + 14 + i * 12, '#33203c', { al: 'c' }),
      );
      escrever('toque para voltar', 90, y + 46, '#8a6a4c', { al: 'c' });
    },
  };
  jogo.menu = menu;
}

/** Confirmação antes de gastar, para ninguém comprar sem querer. */
function confirmar(pergunta, sim) {
  const menu = { botoes: [] };
  const y = () => Math.round(vista.altura / 2 - 40);
  menu.desenha = () => {
    retangulo(0, 0, LARGURA, vista.altura, 'rgba(18,10,34,.75)');
    caixa(13, y() - 1, 154, 84, '#1a1028');
    caixa(14, y(), 152, 82, '#fbf1e0');
    quebrarLinhas(pergunta, 138).forEach((linha, i) =>
      escrever(linha, 90, y() + 11 + i * 12, '#33203c', { al: 'c' }),
    );
  };
  botao(20, y() + 50, 66, 24, 'Agora não', () => (jogo.menu = null), { lista: menu.botoes });
  botao(
    94,
    y() + 50,
    66,
    24,
    'Comprar',
    () => {
      jogo.menu = null;
      sim();
    },
    { lista: menu.botoes, estilo: 'ouro' },
  );
  jogo.menu = menu;
}

function gastar(valor) {
  save.dinheiro -= valor;
  salvar();
  tocarSom('moeda');
}

function cartaoDeItem(item, legenda, cor) {
  return (b, p) => {
    const y = b.y + p;
    retangulo(b.x + 3, y + 3, b.w - 6, b.h - 30, '#f1dfc4');
    item.arte(b.x + b.w / 2, y + 3 + Math.floor((b.h - 30) / 2));
    escrever(item.nome, b.x + b.w / 2, y + b.h - 23, '#2a1830', { al: 'c' });
    escrever(legenda, b.x + b.w / 2, y + b.h - 12, cor, { al: 'c' });
  };
}

/** O que o cartão diz e o que acontece ao tocar, conforme o tipo. */
function situacao(aba, item, repintar) {
  const comprar = (guardar) => () => {
    if (save.dinheiro < item.preco) {
      recado(`Faltam ${reais(item.preco - save.dinheiro)} pra levar: ${item.nome}.`);
      return;
    }
    confirmar(`${item.nome} por ${reais(item.preco)}?`, () => {
      gastar(item.preco);
      guardar();
      salvar();
      conferirConquistas();
      confete(40);
      tocarSom('certo');
      repintar();
    });
  };

  if (aba === 'casa') {
    if (!temItem(item.id)) {
      return {
        legenda: reais(item.preco),
        acao: comprar(() => {
          save.casa[item.id] = true;
          if (item.grupo === 'sofa') save.sofa = Number(item.id.slice(-1));
          if (item.grupo === 'parede') save.casa.parede = item.id;
        }),
      };
    }
    if (item.grupo === 'sofa') {
      const n = Number(item.id.slice(-1));
      const emUso = save.sofa === n;
      return {
        legenda: emUso ? 'em uso' : 'usar',
        estilo: 'verde',
        acao: () => {
          save.sofa = emUso ? 0 : n;
          salvar();
          repintar();
        },
      };
    }
    if (item.grupo === 'parede') {
      const emUso = save.casa.parede === item.id;
      return {
        legenda: emUso ? 'em uso' : 'pintar',
        estilo: 'verde',
        acao: () => {
          save.casa.parede = emUso ? 'padrao' : item.id;
          salvar();
          repintar();
        },
      };
    }
    return { legenda: 'já é nosso', estilo: 'verde', acao: () => recado('Já está em casa!') };
  }

  if (aba === 'roupas') {
    if (item.platina && !temPlatina()) {
      return {
        legenda: 'só na platina',
        acao: () => recado('Presente guardado pra quem conquistar tudo.'),
      };
    }
    if (!item.platina && !temRoupa(item.id)) {
      return {
        legenda: reais(item.preco),
        acao: comprar(() => {
          save.guardaRoupa.push(item.id);
          alternarRoupa(item);
        }),
      };
    }
    return {
      legenda: estaUsando(item) ? 'vestindo' : 'vestir',
      estilo: 'verde',
      acao: () => {
        alternarRoupa(item);
        tocarSom('folha');
        repintar();
      },
    };
  }

  // ajudas
  if (item.repetivel) {
    return {
      legenda: `${reais(item.preco)} (${save.fraldas})`,
      acao: comprar(() => (save.fraldas += 8)),
    };
  }
  if (temItem(item.id))
    return { legenda: 'ativa', estilo: 'verde', acao: () => recado(item.efeito) };
  const comprarAjuda = comprar(() => (save.casa[item.id] = true));
  return {
    legenda: reais(item.preco),
    acao: () => {
      if (save.dinheiro < item.preco)
        recado(`${item.efeito} Faltam ${reais(item.preco - save.dinheiro)}.`);
      else comprarAjuda();
    },
  };
}

function grade(aba, itens, pagina, area) {
  const linhas = Math.max(2, Math.min(3, Math.floor(area.altura / 68)));
  const porPagina = linhas * 2;
  const paginas = Math.ceil(itens.length / porPagina);
  const atual = Math.min(pagina, paginas - 1);
  const altura = Math.min(84, Math.floor(area.altura / linhas) - 4);
  itens.slice(atual * porPagina, (atual + 1) * porPagina).forEach((item, i) => {
    const s = situacao(aba, item, () => loja(aba, atual));
    const cor =
      s.estilo === 'verde' ? '#0e4a34' : save.dinheiro >= item.preco ? '#2a6c4c' : '#a03450';
    botao(
      5 + (i % 2) * 87,
      area.y + Math.floor(i / 2) * (altura + 4),
      83,
      altura,
      item.nome,
      s.acao,
      {
        estilo: s.estilo ?? 'creme',
        desenhaExtra: cartaoDeItem(item, s.legenda, cor),
      },
    );
  });
  return paginas;
}

/** Recorte largo da foto do diário, usado como vitrine. */
function vitrine(id, x, y, altura) {
  const imagem = imagemDaFoto(fotoPorId(id));
  const corte = Math.min(altura, imagem.height);
  // enquadra os rostos, que ficam no terço de cima da foto
  vista.ctx.drawImage(imagem, 0, Math.min(8, imagem.height - corte), 80, corte, x, y, 80, corte);
}

function listaDePasseios(area) {
  const altura = Math.min(46, Math.floor(area.altura / PASSEIOS.length) - 4);
  PASSEIOS.forEach((passeio, i) => {
    const feito = save.passeios.includes(passeio.id);
    const pode = save.dinheiro >= passeio.preco;
    botao(
      6,
      area.y + i * (altura + 4),
      168,
      altura,
      passeio.nome,
      () => {
        if (!pode) {
          recado(`Faltam ${reais(passeio.preco - save.dinheiro)} pro passeio.`);
          return;
        }
        confirmar(`Passear (${passeio.nome}) por ${reais(passeio.preco)}?`, () => {
          gastar(passeio.preco);
          passear(passeio.id);
        });
      },
      {
        desenhaExtra: (b, p) => {
          const y = b.y + p;
          vitrine(passeio.id, b.x + 3, y + 3, b.h - 8);
          escrever(passeio.nome, b.x + 90, y + Math.floor(b.h / 2) - 11, '#2a1830');
          escrever(
            reais(passeio.preco),
            b.x + 90,
            y + Math.floor(b.h / 2) + 2,
            pode ? '#2a6c4c' : '#a03450',
          );
          if (feito) desenharIcone('estrela', b.x + b.w - 17, y + 4);
        },
      },
    );
  });
  return 1;
}

function depositar(sonho, valor, repintar) {
  const falta = sonho.preco - juntado(sonho.id);
  const quantia = Math.min(valor, falta, save.dinheiro);
  if (quantia <= 0) {
    recado('Sem dinheiro por enquanto. Vivam mais um dia!');
    return;
  }
  gastar(quantia);
  save.sonhos[sonho.id] = juntado(sonho.id) + quantia;
  salvar();
  if (sonhoFeito(sonho)) realizarSonho(sonho.id);
  else repintar();
}

function listaDeSonhos(area) {
  const altura = Math.min(76, Math.floor(area.altura / SONHOS.length) - 5);
  SONHOS.forEach((sonho, i) => {
    const y = area.y + i * (altura + 5);
    const feito = sonhoFeito(sonho);
    const repintar = () => loja('sonhos');
    botao(
      6,
      y,
      168,
      altura,
      sonho.nome,
      () => {
        if (feito) recado(`${sonho.nome}: realizado!`);
        else depositar(sonho, 100, repintar);
      },
      {
        estilo: feito ? 'verde' : 'creme',
        desenhaExtra: (b, p) => {
          const topo = b.y + p;
          vitrine(sonho.id, b.x + 3, topo + 3, Math.min(48, b.h - 22));
          escrever(sonho.nome, b.x + 89, topo + 7, '#2a1830');
          quebrarLinhas(sonho.texto, 76)
            .slice(0, 2)
            .forEach((l, k) => escrever(l, b.x + 89, topo + 20 + k * 11, '#5c4668'));
          const fim = topo + b.h - 16;
          caixa(b.x + 4, fim, b.w - 8, 10, '#5c5070');
          retangulo(
            b.x + 5,
            fim + 1,
            Math.round(((b.w - 10) * juntado(sonho.id)) / sonho.preco),
            8,
            '#4cbc86',
          );
          const texto = feito ? 'realizado!' : `${juntado(sonho.id)} de ${sonho.preco}`;
          escrever(texto, b.x + b.w / 2, fim + 2, '#ffffff', { al: 'c', sombra: '#2a1830' });
        },
      },
    );
  });
  return 1;
}

export function loja(aba = 'casa', pagina = 0) {
  aborta();
  jogo.portador = null;
  const titulo = ABAS.find(([id]) => id === aba)[2];
  telaCheia(() => {
    fundo(titulo);
    if (aba === 'sonhos') {
      escrever('toque: guardar R$ 100', 90, vista.altura - 39, '#c8a8f0', { al: 'c' });
    }
  }, 'casa');

  ABAS.forEach(([id, icone], i) => {
    botao(4 + i * 35, 21, 32, 21, id, () => loja(id), {
      estilo: id === aba ? 'ouro' : 'escuro',
      desenhaExtra: (b, p) => desenharIcone(icone, b.x + 10, b.y + p + 4),
    });
  });

  const area = { y: 48, altura: vista.altura - 48 - 44 };
  let paginas = 1;
  if (aba === 'casa') paginas = grade(aba, CASA, pagina, area);
  else if (aba === 'roupas') paginas = grade(aba, ROUPAS, pagina, area);
  else if (aba === 'ajudas') paginas = grade(aba, AJUDAS, pagina, area);
  else if (aba === 'passeios') paginas = listaDePasseios(area);
  else paginas = listaDeSonhos(area);

  const y = vista.altura - 26;
  botao(50, y, 80, 21, 'Voltar', casaHub, { estilo: 'roxo' });
  if (paginas > 1) {
    const atual = Math.min(pagina, paginas - 1);
    botao(6, y, 36, 21, '◀', () => loja(aba, (atual + paginas - 1) % paginas));
    botao(138, y, 36, 21, '▶', () => loja(aba, (atual + 1) % paginas));
  }
}
