/** Servidor estático mínimo, sem dependências, para jogar e testar localmente. */
import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ = resolve(fileURLToPath(new URL('..', import.meta.url)));

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
};

export function iniciarServidor(porta = 0, raiz = RAIZ) {
  const servidor = createServer((pedido, resposta) => {
    const caminho = decodeURIComponent(new URL(pedido.url, 'http://local').pathname);
    let arquivo = join(raiz, normalize(caminho));
    // Nada fora da pasta do projeto é servido.
    if (arquivo !== raiz && !arquivo.startsWith(raiz + sep)) return resposta.writeHead(403).end();
    try {
      if (statSync(arquivo).isDirectory()) arquivo = join(arquivo, 'index.html');
      statSync(arquivo);
    } catch {
      return resposta.writeHead(404).end('Não encontrado');
    }
    resposta.writeHead(200, {
      'Content-Type': TIPOS[extname(arquivo)] ?? 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    createReadStream(arquivo).pipe(resposta);
  });
  return new Promise((ok) => servidor.listen(porta, '127.0.0.1', () => ok(servidor)));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const servidor = await iniciarServidor(Number(process.env.PORTA) || 8080);
  console.log(`Nosso Turno em http://localhost:${servidor.address().port}`);
}
