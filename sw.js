// App files: network first, so a push shows up on the next launch; cache when offline or slow.
// Fonts: cache first, since they never change.
const CACHE = 'ebb-v4';
const FILES = ['./', 'course.js', 'technique.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => /^(chords|ebb)-/.test(k) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) e.respondWith(font(request));
  else if (url.origin === location.origin) e.respondWith(fresh(e));
});

async function font(request) {
  const cache = await caches.open(CACHE), hit = await cache.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok || res.type === 'opaque') cache.put(request, res.clone());
  return res;
}

async function fresh(e) {
  const cache = await caches.open(CACHE);
  const key = e.request.mode === 'navigate' ? './' : e.request;
  const live = fetch(e.request.url, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await cache.put(key, res.clone());
    return res;
  });
  e.waitUntil(live.catch(() => {}));
  const saved = await cache.match(key);
  if (!saved) return live;
  const slow = new Promise(done => setTimeout(done, 3000, saved));
  return Promise.race([live.catch(() => saved), slow]);
}
