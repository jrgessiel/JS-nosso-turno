/**
 * Junta o jogo inteiro em `dist/nosso-turno.html`, um único arquivo que abre
 * com dois cliques, sem servidor. Uso: npm run build
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'esbuild';
import { RAIZ } from './servidor.mjs';

const ler = (...p) => readFileSync(join(RAIZ, ...p), 'utf8');

const { outputFiles } = await build({
  entryPoints: [join(RAIZ, 'js/script.js')],
  bundle: true,
  format: 'iife',
  minify: true,
  charset: 'utf8',
  target: 'es2020',
  write: false,
});

const script = outputFiles[0].text.replaceAll('</script', '<\\/script');
const estilo = ler('css/style.css');

const html = ler('index.html')
  // a política de segurança e os links externos valem para a versão publicada
  .replace(/\s*<meta\s+http-equiv="Content-Security-Policy"[\s\S]*?\/>/, '')
  .replace(/\s*<link rel="(manifest|icon|apple-touch-icon)"[\s\S]*?\/>/g, '')
  .replace(/<link rel="stylesheet"[^>]*>/, () => `<style>\n${estilo}</style>`)
  .replace(/\s*<script type="module"[^>]*><\/script>/, '')
  .replace('</body>', () => `<script>\n${script}</script>\n  </body>`);

mkdirSync(join(RAIZ, 'dist'), { recursive: true });
writeFileSync(join(RAIZ, 'dist/nosso-turno.html'), html);
console.log(`dist/nosso-turno.html: ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB`);
