const CACHE_NAME = 'english-buddy-v1';
const ASSETS = [
  '/english-buddy/',
  '/english-buddy/index.html',
  '/english-buddy/css/style.css',
  '/english-buddy/js/config.js',
  '/english-buddy/js/storage.js',
  '/english-buddy/js/vocab.js',
  '/english-buddy/js/srs.js',
  '/english-buddy/js/ai.js',
  '/english-buddy/js/speech.js',
  '/english-buddy/js/translator.js',
  '/english-buddy/js/ui.js',
  '/english-buddy/js/main.js',
  '/english-buddy/manifest.json'
];

// Install: cache all static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Activate: clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: cache-first for static assets, network-first for API
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.pathname.includes('/api/') || url.hostname.includes('generativelanguage')) {
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
