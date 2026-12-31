/** Utilidades dos testes: servidor, navegador, robô e capturas de tela. */
import { mkdirSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { RAIZ, iniciarServidor } from '../servidor.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
export const CAPTURAS = process.env.CAPTURAS || join(RAIZ, 'tools/testes/capturas');

export async function preparar(nome) {
  const servidor = await iniciarServidor();
  const url = `http://127.0.0.1:${servidor.address().port}/`;
  const navegador = await chromium.launch();
  const erros = [];
  const pasta = join(CAPTURAS, nome);
  rmSync(pasta, { recursive: true, force: true });
  mkdirSync(pasta, { recursive: true });
  let contador = 0;

  async function ligarRobo(pagina) {
    await pagina.addScriptTag({ url: `${url}tools/testes/porta.js`, type: 'module' });
    await pagina.waitForFunction(() => window.__jogo);
    await pagina.addScriptTag({ url: `${url}tools/testes/robo.js` });
  }

  async function abrir(largura = 360, altura = 740, opcoes = {}) {
    const contexto = await navegador.newContext({
      viewport: { width: largura, height: altura },
      deviceScaleFactor: 2,
      ...opcoes,
    });
    const pagina = await contexto.newPage();
    pagina.on('pageerror', (e) => erros.push(`${e.message} ${(e.stack || '').split('\n')[1]}`));
    pagina.on('console', (m) => m.type() === 'error' && erros.push(m.text()));
    await pagina.goto(url);
    await ligarRobo(pagina);
    pagina.recarregar = async () => {
      await pagina.reload();
      await ligarRobo(pagina);
    };
    return pagina;
  }

  async function foto(pagina, rotulo) {
    await pagina.evaluate(() => window.__jogo.desenha());
    const arquivo = `${String(contador++).padStart(3, '0')}-${rotulo}.png`;
    await pagina.screenshot({ path: join(pasta, arquivo) });
  }

  /** Toca no botão cujo rótulo começa com `rotulo`. */
  const clicar = (pagina, rotulo) =>
    pagina.evaluate(async (r) => {
      const botoes = window.__jogo.estado.botoes;
      const b = botoes.find((x) => x.rot?.startsWith(r));
      if (!b) return botoes.map((x) => x.rot);
      await window.__bot.tap(b.x + b.w / 2, b.y + b.h / 2);
      await window.__bot.frames(8);
      return true;
    }, rotulo);

  async function encerrar() {
    await navegador.close();
    servidor.close();
    console.log('erros:', erros.length ? erros.slice(0, 8) : 'nenhum');
    if (erros.length) process.exitCode = 1;
  }

  return { abrir, foto, clicar, encerrar, erros, pasta };
}
