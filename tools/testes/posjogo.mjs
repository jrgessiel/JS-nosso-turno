/**
 * Vive vários dias depois da história: tarefas, marcos, visitas, fralda no fim,
 * dia de pagamento e conquistas. Depois compra, passeia e realiza os sonhos.
 */
import { preparar } from './comum.mjs';

const [largura, altura] = [Number(process.argv[2]) || 360, Number(process.argv[3]) || 740];
const DIAS = Number(process.env.DIAS) || 9;
const t = await preparar('posjogo');
const pagina = await t.abrir(largura, altura);

await pagina.evaluate(() => localStorage.clear());
await pagina.recarregar();
await pagina.evaluate(() => {
  const s = window.__jogo.salvamento;
  Object.assign(s.save, { comecou: true, zerou: true, cap: 7, caps: 8, fraldas: 0, dinheiro: 100 });
  s.salvar();
  window.__jogo.casaHub();
});

let telas = 0;
let ultimoDia = 0;
for (; telas < 1500; telas++) {
  const chave = await pagina.evaluate(() => window.__bot.proxima(600));
  const { dia, estado } = await pagina.evaluate(() => ({
    dia: window.__jogo.S.dia,
    estado: window.__jogo.estado,
  }));
  if (chave === null) {
    await t.foto(pagina, 'PAROU');
    console.log('PAROU', JSON.stringify(estado).slice(0, 500));
    process.exitCode = 1;
    break;
  }
  await t.foto(pagina, `dia${dia}`);
  if ((chave.includes('Viver mais um dia') && dia >= DIAS) || t.erros.length) break;
  // cada dia repete telas: esquece as já vistas quando o dia vira
  if (dia !== ultimoDia) {
    ultimoDia = dia;
    await pagina.evaluate(() => window.__bot.vistas.clear());
  }
}

const resumo = await pagina.evaluate(() => {
  const { S, LISTA, temConquista } = window.__jogo;
  return {
    dia: S.dia,
    dinheiro: S.dinheiro,
    fraldas: S.fraldas,
    lembrancas: S.lembrancas.join(' '),
    conquistas: LISTA.filter((c) => temConquista(c.id))
      .map((c) => c.id)
      .join(' '),
  };
});
console.log('telas', telas, resumo);
await t.encerrar();
