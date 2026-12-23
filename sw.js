// Golf Assist service worker. SHELL holds the app (replaced on every release); LIB holds the tracking library and model.
const VERSION = '4.0.0';
const SHELL = 'golf-assist-app-' + VERSION, LIB = 'golf-assist-lib-1';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-180.png'];
const isLib = u => u.hostname === 'cdn.jsdelivr.net' || u.hostname === 'storage.googleapis.com';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-store' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => { e.waitUntil((async () => {
  const lib = await caches.open(LIB);
  for (const k of await caches.keys()) {
    if (k === SHELL || k === LIB || !k.startsWith('golf-assist')) continue;
    // carry the downloaded tracking model over from older versions so the app still works offline
    const old = await caches.open(k);
    for (const rq of await old.keys()) if (isLib(new URL(rq.url)) && !(await lib.match(rq))) await lib.put(rq, await old.match(rq));
    await caches.delete(k);
  }
  await self.clients.claim();
})()); });
async function app(req) {
  // newest copy first; fall back to the saved copy when offline or when reception is too slow
  const cache = await caches.open(SHELL), hit = await cache.match(req, { ignoreSearch: true });
  const net = fetch(req.url, { cache: 'no-store' }).then(r => { if (r.ok) cache.put(req.url.split('?')[0], r.clone()); return r; });
  if (!hit) return net;
  net.catch(() => {});
  return Promise.race([net.then(r => r.ok ? r : hit).catch(() => hit), new Promise(r => setTimeout(() => r(hit), 5000))]);
}
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin === location.origin) { if (!u.pathname.endsWith('/version.json')) e.respondWith(app(e.request)); }
  else if (isLib(u)) e.respondWith(caches.open(LIB).then(async c => (await c.match(e.request)) || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; })));
});
