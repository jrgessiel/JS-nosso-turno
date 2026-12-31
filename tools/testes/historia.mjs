/** Joga a história inteira, do primeiro toque até a casa do pós-jogo. */
import { preparar } from './comum.mjs';

const [largura, altura] = [Number(process.argv[2]) || 360, Number(process.argv[3]) || 740];
const t = await preparar('historia');
const pagina = await t.abrir(largura, altura);
await pagina.evaluate(async () => {
  localStorage.clear();
  await window.__bot.frames(5);
  await window.__bot.tap(90, 100);
});

let telas = 0;
let ultima = '';
for (; telas < 900; telas++) {
  const chave = await pagina.evaluate(() => window.__bot.proxima(500));
  const e = await pagina.evaluate(() => window.__jogo.estado);
  if (chave === null) {
    await t.foto(pagina, 'PAROU');
    console.log('PAROU', JSON.stringify(e).slice(0, 500));
    process.exitCode = 1;
    break;
  }
  await t.foto(pagina, `${e.cap}-${e.cena}`);
  ultima = chave;
  if (/Viver mais um dia/.test(chave) || t.erros.length) break;
}
console.log('telas', telas, '| última:', ultima.slice(0, 120));
await t.encerrar();
