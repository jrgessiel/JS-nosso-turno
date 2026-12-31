/**
 * Gera a pasta `assets/` a partir do código de desenho do jogo.
 * Uso: npm run artes
 */
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { RAIZ, iniciarServidor } from './servidor.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const DESTINO = join(RAIZ, 'assets');

const servidor = await iniciarServidor();
const navegador = await chromium.launch();
try {
  const pagina = await navegador.newPage();
  const erros = [];
  pagina.on('pageerror', (e) => erros.push(e.message));
  await pagina.goto(`http://127.0.0.1:${servidor.address().port}/tools/artes/pagina.html`);
  await pagina
    .waitForFunction(() => window.__artes)
    .catch(() => {
      throw new Error(erros.join('\n') || 'a página de artes não respondeu');
    });
  const { artes, paleta } = await pagina.evaluate(() => window.__artes());

  rmSync(DESTINO, { recursive: true, force: true });
  const manifesto = [];
  for (const { png, pasta, arquivo, ...meta } of artes) {
    mkdirSync(join(DESTINO, pasta), { recursive: true });
    writeFileSync(join(DESTINO, pasta, arquivo), Buffer.from(png.split(',')[1], 'base64'));
    manifesto.push({ arquivo: `${pasta}/${arquivo}`, ...meta });
  }
  writeFileSync(join(DESTINO, 'manifesto.json'), JSON.stringify(manifesto, null, 1) + '\n');
  writeFileSync(join(DESTINO, 'paleta.json'), JSON.stringify(paleta, null, 2) + '\n');
  console.log(`${manifesto.length} artes em assets/`);
} finally {
  await navegador.close();
  servidor.close();
}
