/**
 * Modo sem internet. A rede vem primeiro, para que uma atualização publicada
 * apareça na hora; o cache só responde quando não há conexão.
 * A lista e a versão abaixo são geradas por `npm run sw`.
 */

/* inicio-gerado */
const VERSAO = '89e0f65b47';
const ARQUIVOS = [
  './',
  'assets/icons/apple-touch-icon.png',
  'assets/icons/favicon-32.png',
  'assets/icons/icone-192.png',
  'assets/icons/icone-512.png',
  'assets/icons/icone-maskable-512.png',
  'css/style.css',
  'index.html',
  'js/arte/fonte.js',
  'js/arte/icones.js',
  'js/arte/logo.js',
  'js/arte/personagens/adulto.js',
  'js/arte/personagens/bebe.js',
  'js/arte/personagens/cabelo.js',
  'js/arte/personagens/corpo.js',
  'js/arte/personagens/paleta.js',
  'js/arte/personagens/rosto.js',
  'js/arte/sprite.js',
  'js/audio/efeitos.js',
  'js/audio/motor.js',
  'js/audio/musica.js',
  'js/cena/atores.js',
  'js/cenarios/casa.js',
  'js/cenarios/comercio.js',
  'js/cenarios/elementos.js',
  'js/cenarios/exteriores.js',
  'js/cenarios/hospital.js',
  'js/cenarios/moveis.js',
  'js/cenarios/passeios.js',
  'js/cenarios/titulo.js',
  'js/config/mensagens.js',
  'js/depois/casa.js',
  'js/depois/catalogo.js',
  'js/depois/dia.js',
  'js/depois/loja.js',
  'js/depois/marcos.js',
  'js/depois/passeios.js',
  'js/depois/platina.js',
  'js/depois/progresso.js',
  'js/depois/sonhos.js',
  'js/historia/capitulo1.js',
  'js/historia/capitulo2.js',
  'js/historia/capitulo3.js',
  'js/historia/capitulo4.js',
  'js/historia/capitulo5.js',
  'js/historia/capitulo6.js',
  'js/historia/capitulo7.js',
  'js/historia/capitulo8.js',
  'js/historia/comum.js',
  'js/historia/indice.js',
  'js/menus/diario.js',
  'js/menus/fotos.js',
  'js/menus/pausa.js',
  'js/menus/rever.js',
  'js/menus/titulo.js',
  'js/minijogos/base.js',
  'js/minijogos/bebe.js',
  'js/minijogos/brincadeiras.js',
  'js/minijogos/casa.js',
  'js/minijogos/gestos.js',
  'js/minijogos/obra.js',
  'js/minijogos/quadro.js',
  'js/minijogos/saude.js',
  'js/minijogos/trabalho.js',
  'js/nucleo/desenho.js',
  'js/nucleo/entrada.js',
  'js/nucleo/estado.js',
  'js/nucleo/laco.js',
  'js/nucleo/relogio.js',
  'js/nucleo/tela.js',
  'js/script.js',
  'js/sistemas/conquistas.js',
  'js/sistemas/dispositivo.js',
  'js/sistemas/lista-conquistas.js',
  'js/sistemas/save.js',
  'js/ui/avisos.js',
  'js/ui/botoes.js',
  'js/ui/cartoes.js',
  'js/ui/dialogo.js',
  'js/ui/efeitos.js',
  'js/ui/guia.js',
  'js/ui/hud.js',
  'js/ui/identidade.js',
  'manifest.webmanifest',
];
/* fim-gerado */

const CACHE = `nosso-turno-${VERSAO}`;

self.addEventListener('install', (evento) => {
  evento.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(ARQUIVOS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((chaves) =>
        Promise.all(
          chaves
            .filter((c) => c.startsWith('nosso-turno-') && c !== CACHE)
            .map((c) => caches.delete(c)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

async function redeDepoisCache(pedido) {
  const cache = await caches.open(CACHE);
  try {
    const resposta = await fetch(pedido);
    if (resposta.ok) await cache.put(pedido, resposta.clone());
    return resposta;
  } catch (erro) {
    const guardada = await cache.match(pedido, { ignoreSearch: true });
    if (guardada) return guardada;
    throw erro;
  }
}

self.addEventListener('fetch', (evento) => {
  const { request } = evento;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  evento.respondWith(redeDepoisCache(request));
});
