/**
 * Atualiza em `sw.js` a lista de arquivos do modo sem internet e a versão do cache.
 * Uso: npm run sw            grava a lista
 *      npm run sw -- --conferir   só falha se ela estiver desatualizada
 */
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import prettier from 'prettier';
import { RAIZ } from './servidor.mjs';

const listar = (pasta) =>
  readdirSync(join(RAIZ, pasta), { withFileTypes: true }).flatMap((e) => {
    const caminho = join(pasta, e.name);
    return e.isDirectory() ? listar(caminho) : [caminho];
  });

const arquivos = [
  'index.html',
  'manifest.webmanifest',
  ...listar('css'),
  ...listar('js'),
  ...listar(join('assets', 'icons')),
]
  .map((a) => relative(RAIZ, join(RAIZ, a)).split(sep).join('/'))
  .sort();

const hash = createHash('sha256');
// quebras de linha do Windows não mudam a versão
for (const a of arquivos) {
  const conteudo = readFileSync(join(RAIZ, a));
  hash.update(a).update(a.endsWith('.png') ? conteudo : String(conteudo).replace(/\r\n/g, '\n'));
}

const alvo = join(RAIZ, 'sw.js');
const atual = readFileSync(alvo, 'utf8').replace(/\r\n/g, '\n');
const bloco = [
  '/* inicio-gerado */',
  `const VERSAO = '${hash.digest('hex').slice(0, 10)}';`,
  `const ARQUIVOS = ${JSON.stringify(['./', ...arquivos])};`,
  '/* fim-gerado */',
].join('\n');
const opcoes = await prettier.resolveConfig(alvo);
const novo = await prettier.format(
  atual.replace(/\/\* inicio-gerado \*\/[\s\S]*\/\* fim-gerado \*\//, bloco),
  { ...opcoes, parser: 'babel' },
);

if (process.argv.includes('--conferir')) {
  if (novo !== atual) {
    console.error('sw.js está desatualizado: rode "npm run sw".');
    process.exitCode = 1;
  }
} else {
  writeFileSync(alvo, novo);
  console.log(`sw.js: ${arquivos.length} arquivos`);
}
