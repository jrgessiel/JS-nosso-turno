/** Fotografa os menus e o pós-jogo para conferir o visual. */
import { preparar } from './comum.mjs';

const [largura, altura] = [Number(process.argv[2]) || 360, Number(process.argv[3]) || 740];
const t = await preparar(`telas-${largura}x${altura}`);
const pagina = await t.abrir(largura, altura);

const ir = async (rotulo, fn, quadros = 40) => {
  await pagina.evaluate(fn);
  await pagina.evaluate((n) => window.__bot.frames(n), quadros);
  await t.foto(pagina, rotulo);
};
const tocar = async (x, y, quadros = 40) => {
  await pagina.evaluate(
    async ([px, py, n]) => {
      await window.__bot.tap(px, py);
      await window.__bot.frames(n);
    },
    [x, y, quadros],
  );
};

await pagina.evaluate(() => localStorage.clear());
await pagina.recarregar();
await ir('capa-primeira', () => {}, 30);
await tocar(90, 150, 60);
await t.foto(pagina, 'presente');
await tocar(90, 150, 90);
await t.foto(pagina, 'presente-carta');
await tocar(90, 250, 60);
await t.foto(pagina, 'quem-comeca');

await ir('menu-meio', () => {
  const s = window.__jogo.salvamento;
  Object.assign(s.save, {
    comecou: true,
    cap: 2,
    caps: 2,
    lembrancas: ['teste', 'gemeos', 'nomes'],
  });
  s.salvar();
  window.__jogo.inicio();
});
await ir('rever', () => window.__jogo.rever());
await ir('conquistas-1', () => window.__jogo.conquistasAbertas(0));
await ir('conquistas-3', () => window.__jogo.conquistasAbertas(3));
await ir('pausa', () => {
  window.__jogo.inicio();
  window.__jogo.pausa();
});
await ir('ajustes', () => window.__jogo.ajustes());

await ir('menu-final', () => {
  const s = window.__jogo.salvamento;
  Object.assign(s.save, {
    zerou: true,
    cap: 7,
    caps: 8,
    dia: 12,
    dinheiro: 1500,
    coracoes: 60,
    lembrancas: window.__jogo.FOTOS.map((f) => f.id),
    escolhas: { conheceuCasa: true },
  });
  s.salvar();
  window.__jogo.inicio();
});
for (let p = 0; p < 5; p++) {
  await ir(`fotos-${p}`, new Function(`window.__jogo.diario(${p})`), 20);
}
await ir('foto-aberta', () => window.__jogo.diario(0), 10);
await tocar(46, 70, 20);
await t.foto(pagina, 'foto-aberta');

await ir('casa', () => {
  const s = window.__jogo.salvamento.save;
  s.casa = {};
  window.__jogo.casaHub();
});
await ir('loja-casa', () => window.__jogo.loja('casa'));
await ir('loja-casa-2', () => window.__jogo.loja('casa', 1));
await ir('loja-casa-3', () => window.__jogo.loja('casa', 2));
await ir('loja-roupas', () => window.__jogo.loja('roupas'));
await ir('loja-roupas-2', () => window.__jogo.loja('roupas', 1));
await ir('loja-ajudas', () => window.__jogo.loja('ajudas'));
await ir('loja-passeios', () => window.__jogo.loja('passeios'));
await ir('loja-sonhos', () => {
  window.__jogo.salvamento.save.sonhos = { varanda: 800, viagem: 600 };
  window.__jogo.loja('sonhos');
});
await ir('casa-mobiliada', () => {
  const s = window.__jogo.salvamento.save;
  for (const id of [
    'planta',
    'luminaria',
    'cortina',
    'luzinhas',
    'tapete',
    'movel',
    'quadro',
    'aquario',
    'cavalo',
    'estante',
    'parede1',
    'cachorro',
    'sofa1',
  ])
    s.casa[id] = true;
  s.casa.parede = 'parede1';
  s.sofa = 1;
  s.vestindo = { lucas: 'florida', larissa: 'florido', criancas: 'abelha' };
  s.dia = 13;
  window.__jogo.casaHub();
});
await ir('casa-dino', () => {
  const s = window.__jogo.salvamento.save;
  s.vestindo = { lucas: 'moletom', larissa: 'moletom', criancas: 'dino' };
  s.dia = 14;
  window.__jogo.casaHub();
});

for (const id of ['praca', 'feira', 'sitio', 'praia', 'encontro']) {
  await pagina.evaluate(() => (window.__jogo.salvamento.save.vestindo = {}));
  await pagina.evaluate((i) => {
    window.__jogo.passear(i);
  }, id);
  await pagina.evaluate(() => window.__bot.frames(20));
  await tocar(90, 200, 40);
  await t.foto(pagina, `passeio-${id}`);
  await tocar(90, 300, 20);
  await t.foto(pagina, `passeio-${id}-b`);
}
for (const id of ['varanda', 'viagem', 'chave']) {
  await pagina.evaluate((i) => {
    window.__jogo.realizarSonho(i);
  }, id);
  await pagina.evaluate(() => window.__bot.frames(20));
  await tocar(90, 200, 40);
  await t.foto(pagina, `sonho-${id}`);
}
await pagina.evaluate(() => {
  window.__jogo.cenaDaPlatina();
});
await pagina.evaluate(() => window.__bot.frames(100));
await t.foto(pagina, 'platina');
await tocar(90, 200, 120);
await t.foto(pagina, 'platina-carta');

await t.encerrar();
