/* Service worker versionné — change CACHE (et les ?v=) pour invalider l’ancien cache. */
const CACHE = 'lt-camille-v13';
const ASSETS = [
  './',
  './index.html',
  './style.css?v=lt-camille-v13',
  './js/main.js?v=lt-camille-v13',
  './js/save.js?v=lt-camille-v13',
  './js/quiz.js?v=lt-camille-v13',
  './js/audio.js?v=lt-camille-v13',
  './js/chapters.js?v=lt-camille-v13',
  './js/chapters/content.js?v=lt-camille-v13',
  './js/logic/formula.js?v=lt-camille-v13',
  './js/logic/engine.js?v=lt-camille-v13',
  './js/logic/proofs.js?v=lt-camille-v13',
  './js/proofplay.js?v=lt-camille-v13',
  './js/ui/art.js?v=lt-camille-v13',
  './js/ui/assets.js?v=lt-camille-v13',
  './js/ui/motion.js?v=lt-camille-v13',
  './js/ui/treeview.js?v=lt-camille-v13',
  './js/liens.js?v=lt-camille-v13',
  './liens.css?v=lt-camille-v13',
  './liens.json',
  './assets/audio/music-loop.mp3',
  './simple/index.html',
  './favicon.svg',
  './manifest.webmanifest',
  // Illustrations peintes (partie A, Atelier assets). Les icônes .svg sont en ligne dans art.js.
  './assets/art/johnniac-hero.webp',
  './assets/art/johnniac-head.webp',
  './assets/art/johnniac-idle.webp',
  './assets/art/johnniac-thinking.webp',
  './assets/art/johnniac-happy.webp',
  './assets/art/johnniac-oops.webp',
  './assets/art/ch1-machine.webp',
  './assets/art/ch2-workshop.webp',
  './assets/art/ch3-rules.webp',
  './assets/art/ch4-proof-workshop.webp',
  './assets/art/ch5-why-it-matters.webp',
];

// Un .js/.css/.json vide (ex. déploiement GitHub Pages raté) n’est jamais mis en cache.
const CODE = /\.(js|css|json)$/;
async function isEmpty(url, r) {
  if (!CODE.test(new URL(url, location.href).pathname)) return false;
  if (r.headers.get('content-length') === '0') return true;
  return (await r.clone().arrayBuffer()).byteLength === 0;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      // cache: 'reload' → on contourne le cache HTTP pour ne pas précacher un vieux module.
      for (const url of ASSETS) {
        const req = new Request(url, { cache: 'reload' });
        const res = await fetch(req);
        // Fichier de base absent ou vide : l’installation échoue, l’ancienne version reste en place.
        if (!res.ok || (await isEmpty(req.url, res))) throw new Error('install : fichier absent ou vide ' + url);
        await cache.put(req, res);
      }
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      // Seulement les anciens caches de ce jeu : les autres applis du site gardent les leurs.
      Promise.all(keys.filter((k) => k.startsWith('lt-camille-') && k !== CACHE).map((k) => caches.delete(k))),
    ).then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  // Les requêtes partielles (Range, ex. audio) passent directement au réseau.
  if (req.headers.has('range')) return;
  event.respondWith(
    caches.match(req).then((cached) => {
      const fetched = fetch(req)
        .then(async (res) => {
          if (res && res.ok && res.status === 200 && !(await isEmpty(req.url, res))) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || fetched;
    }),
  );
});
