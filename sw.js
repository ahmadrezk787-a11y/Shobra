// Network first for the app itself, so a new push is picked up the next time he opens the app.
// The cache is only ever a fallback for when there is no internet at all.
const CACHE = 'shobra-app-v1';
const SHELL = ['./', './index.html'];

self.addEventListener('install', function (event) {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).catch(function () {}));
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    const keys = await caches.keys();
    await Promise.all(keys.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Anything not from this site (fonts, Tailwind, Firebase) goes straight to the network.
  if (url.origin !== self.location.origin) return;

  const isApp = req.mode === 'navigate' || /\/index\.html$/.test(url.pathname) || url.pathname.endsWith('/');
  if (isApp) {
    event.respondWith((async function () {
      try {
        // no-store: never let the browser's own 10 minute cache hand him an old copy.
        const fresh = await fetch(req, { cache: 'no-store' });
        const cache = await caches.open(CACHE);
        cache.put('./index.html', fresh.clone());
        return fresh;
      } catch (e) {
        const cache = await caches.open(CACHE);
        const hit = await cache.match('./index.html') || await cache.match('./');
        if (hit) return hit;
        throw e;
      }
    })());
    return;
  }

  // Everything else on our own site (logo, icons): cache first, refresh in the background.
  event.respondWith((async function () {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req);
    const net = fetch(req).then(function (res) {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    }).catch(function () { return hit; });
    return hit || net;
  })());
});
