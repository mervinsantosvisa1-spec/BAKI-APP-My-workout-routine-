/* Baki App v11 — offline-ready and update-aware GitHub Pages service worker */
const CACHE = 'baki-app-finished-v11';
const FILES = [
  "./",
  "./index.html",
  "./app.css",
  "./app-data.js",
  "./app.js",
  "./manifest.webmanifest",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png",
  "./assets/a-bench.jpg",
  "./assets/a-cable-lateral.jpg",
  "./assets/a-curl.jpg",
  "./assets/a-decline-crunch.jpg",
  "./assets/a-dips.jpg",
  "./assets/a-extension.jpg",
  "./assets/a-fly.jpg",
  "./assets/a-hammer.jpg",
  "./assets/a-incline.jpg",
  "./assets/a-lateral.jpg",
  "./assets/a-leg-raise.jpg",
  "./assets/a-lunge.jpg",
  "./assets/a-press.jpg",
  "./assets/a-squat.jpg",
  "./assets/baki-header.jpg",
  "./assets/home-back.jpg",
  "./assets/home-chest.jpg",
  "./assets/home-legs.jpg",
  "./assets/muscle-abdominals.jpg",
  "./assets/muscle-anteriorDelts.jpg",
  "./assets/muscle-biceps.jpg",
  "./assets/muscle-chest.jpg",
  "./assets/muscle-glutes.jpg",
  "./assets/muscle-hamstrings.jpg",
  "./assets/muscle-lateralDelts.jpg",
  "./assets/muscle-lats.jpg",
  "./assets/muscle-lowerback.jpg",
  "./assets/muscle-midback.jpg",
  "./assets/muscle-quadriceps.jpg",
  "./assets/muscle-rearDelts.jpg",
  "./assets/muscle-triceps.jpg",
  "./assets/p-extension.jpg",
  "./assets/p-hip.jpg",
  "./assets/p-lat.jpg",
  "./assets/p-lying-curl.jpg",
  "./assets/p-overhead.jpg",
  "./assets/p-pushdown.jpg",
  "./assets/p-rdl.jpg",
  "./assets/p-rear.jpg",
  "./assets/p-row.jpg",
  "./assets/p-wide-row.jpg"
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('baki-') && key !== CACHE).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  const isCode = request.mode === 'navigate' || ['script', 'style', 'manifest'].includes(request.destination);
  if (isCode) {
    // Prefer newly published GitHub files but remain functional offline.
    event.respondWith(fetch(request).then(response => {
      if (response.ok) caches.open(CACHE).then(cache => cache.put(request, response.clone()));
      return response;
    }).catch(() => caches.match(request).then(hit => hit || (request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
  } else {
    // Photo-style exercise images and anatomy diagrams work offline on first visit.
    event.respondWith(caches.match(request).then(hit => hit || fetch(request).then(response => {
      if (response.ok) caches.open(CACHE).then(cache => cache.put(request, response.clone()));
      return response;
    })));
  }
});
