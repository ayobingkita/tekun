// Offline support: cache the whole app once, serve it from cache, swap caches when VERSION changes.
const VERSION = 'tekun-2e713b1d11';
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
  './js/demos.js',
  './js/data/en/unit01.js',
  './js/data/en/unit02.js',
  './js/data/en/unit03.js',
  './js/data/en/unit04.js',
  './js/data/en/unit05.js',
  './js/data/en/unit06.js',
  './js/data/en/unit07.js',
  './js/data/en/unit08.js',
  './js/data/en/unit09.js',
  './js/data/en/unit10.js',
  './js/data/en/unit11.js',
  './js/data/en/unit12.js',
  './js/data/en/unit13.js',
  './js/data/en/unit14.js',
  './js/data/en/unit15.js',
  './js/data/en/unit16.js',
  './js/data/en/unit17.js',
  './js/data/en/unit18.js',
  './js/data/id/unit01.js',
  './js/data/id/unit02.js',
  './js/data/id/unit03.js',
  './js/data/id/unit04.js',
  './js/data/id/unit05.js',
  './js/data/id/unit06.js',
  './js/data/id/unit07.js',
  './js/data/id/unit08.js',
  './js/data/id/unit09.js',
  './js/data/id/unit10.js',
  './js/data/id/unit11.js',
  './js/data/id/unit12.js',
  './js/data/id/unit13.js',
  './js/data/id/unit14.js',
  './js/data/id/unit15.js',
  './js/data/id/unit16.js',
  './js/data/id/unit17.js',
  './js/data/id/unit18.js',
  './js/data/en/glossary.js',
  './js/data/id/glossary.js',
  './js/data/pretest.js',
  './js/data/toolbox.js',
  './js/facts.js',
  './js/i18n.js',
  './js/homework.js',
  './js/labs.js',
  './js/placement.js',
  './js/quiz.js',
  './js/schedule.js',
  './js/store.js',
  './js/ui.js',
  './js/views/course.js',
  './js/views/gloss.js',
  './js/views/homework.js',
  './js/views/parts.js',
  './js/views/progress.js',
  './js/views/session.js',
  './js/views/today.js',
  './js/views/toolbox.js',
  './js/views/welcome.js',
  './js/views/work.js',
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
      // Other apps live on this web address too, so only SENP.AI's own old caches are deleted.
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
