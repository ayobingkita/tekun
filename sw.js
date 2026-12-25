// Offline support: cache the whole app once, serve it from cache, swap caches when VERSION changes.
const VERSION = 'tekun-afeb9d6852';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './js/app.js',
  './js/blocks.js',
  './js/kubi.js',
  './js/scenes.js',
  './js/tiles.js',
  './js/calendar.js',
  './js/course.js',
  './js/data/level1.js',
  './js/data/level2.js',
  './js/data/level3.js',
  './js/data/pretest.js',
  './js/data/toolbox.js',
  './js/facts.js',
  './js/homework.js',
  './js/labs.js',
  './js/placement.js',
  './js/quiz.js',
  './js/schedule.js',
  './js/store.js',
  './js/ui.js',
  './js/views/course.js',
  './js/views/homework.js',
  './js/views/parts.js',
  './js/views/progress.js',
  './js/views/session.js',
  './js/views/today.js',
  './js/views/toolbox.js',
  './js/views/welcome.js',
  './js/views/work.js',
  './fonts/gabarito.woff2',
  './fonts/figtree-latin.woff2',
  './fonts/figtree-latin-ext.woff2',
  './icons/favicon.svg',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      // Other apps live on this web address too, so only Tekun's own old caches are deleted.
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('tekun-') && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const hit = await cache.match(request, { ignoreSearch: true });
      if (hit) return hit;
      if (request.mode === 'navigate') return fetch(request).catch(() => cache.match('./index.html'));
      return fetch(request);
    }),
  );
});
